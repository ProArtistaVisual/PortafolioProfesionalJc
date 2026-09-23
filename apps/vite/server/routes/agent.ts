import type { Request, Response } from "express"
import path from "path"
import fs from "fs"
import { runOrchestrator } from "../agent/orchestrator.js"

// Base directory all projectPaths must live under.
// Set SAKURA_ALLOWED_BASE in .env to restrict to your workspace root.
// TODO: add per-request auth (Bearer token / session) before any non-local deployment.
const ALLOWED_BASE = process.env.SAKURA_ALLOWED_BASE
  ? path.resolve(process.env.SAKURA_ALLOWED_BASE)
  : null

function validateProjectPath(raw: string): { ok: true; resolved: string } | { ok: false; error: string } {
  if (!raw || typeof raw !== "string") return { ok: false, error: "projectPath is required" }
  const resolved = path.resolve(raw)
  if (ALLOWED_BASE && !resolved.startsWith(ALLOWED_BASE + path.sep) && resolved !== ALLOWED_BASE) {
    return { ok: false, error: `projectPath must be inside ${ALLOWED_BASE}` }
  }
  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isDirectory()) {
    return { ok: false, error: `projectPath does not exist or is not a directory: ${resolved}` }
  }
  return { ok: true, resolved }
}

export async function handleAgent(req: Request, res: Response) {
  const { projectPath, prompt } = req.body as { projectPath: string; prompt: string }

  const validation = validateProjectPath(projectPath)
  if (!validation.ok) {
    res.status(400).json({ error: validation.error })
    return
  }
  if (!prompt) {
    res.status(400).json({ error: "prompt is required" })
    return
  }

  const safePath = validation.resolved

  // Set SSE headers
  res.setHeader("Content-Type", "text/event-stream")
  res.setHeader("Cache-Control", "no-cache")
  res.setHeader("Connection", "keep-alive")
  res.flushHeaders()

  try {
    await runOrchestrator(safePath, prompt, res)
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    res.write(`event: error\ndata: ${JSON.stringify({ error: msg })}\n\n`)
  } finally {
    res.end()
  }
}

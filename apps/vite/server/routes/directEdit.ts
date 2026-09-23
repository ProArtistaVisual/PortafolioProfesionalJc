import type { Request, Response } from "express"
import fs from "fs"
import { promises as fsp } from "fs"
import path from "path"

// Safety limits to keep the endpoint responsive on large projects.
const MAX_FILES = 500
const MAX_FILE_BYTES = 512 * 1024  // 512 KB per file — avoids reading minified bundles etc.

const SKIP_DIRS = new Set(["node_modules", ".git", "dist", ".next", ".turbo", "build", ".cache", "coverage", ".vite", "out"])
const EDITABLE_EXTS = new Set([".tsx", ".ts", ".jsx", ".js", ".css", ".scss", ".json", ".html"])

// Mirror the same allowlist used in agent.ts — set SAKURA_ALLOWED_BASE in .env to restrict writes.
const ALLOWED_BASE = process.env.SAKURA_ALLOWED_BASE
  ? path.resolve(process.env.SAKURA_ALLOWED_BASE)
  : null

interface Replacement {
  from: string
  to: string
}

/** Async recursive file collector — skips symlinks and stops at MAX_FILES to avoid blocking the event loop. */
async function collectFiles(dir: string, root: string, results: string[] = []): Promise<string[]> {
  if (results.length >= MAX_FILES) return results
  let entries: fs.Dirent[]
  try {
    entries = await fsp.readdir(dir, { withFileTypes: true })
  } catch {
    return results
  }
  for (const e of entries) {
    if (results.length >= MAX_FILES) break
    if (SKIP_DIRS.has(e.name)) continue
    // Skip symlinks — they can point outside the project root.
    if (e.isSymbolicLink()) continue
    const full = path.join(dir, e.name)
    // Extra guard: resolved path must stay inside root.
    if (!full.startsWith(root + path.sep) && full !== root) continue
    if (e.isDirectory()) {
      await collectFiles(full, root, results)
    } else if (EDITABLE_EXTS.has(path.extname(e.name).toLowerCase())) {
      results.push(full)
    }
  }
  return results
}

export async function handleDirectEdit(req: Request, res: Response) {
  const { projectPath, replacements } = req.body as {
    projectPath: string
    replacements: unknown
  }

  // Validate projectPath
  if (!projectPath || typeof projectPath !== "string") {
    res.status(400).json({ error: "projectPath is required" })
    return
  }
  const resolvedPath = path.resolve(projectPath)
  if (ALLOWED_BASE && !resolvedPath.startsWith(ALLOWED_BASE + path.sep) && resolvedPath !== ALLOWED_BASE) {
    res.status(400).json({ error: `projectPath must be inside ${ALLOWED_BASE}` })
    return
  }
  if (!fs.existsSync(resolvedPath) || !fs.statSync(resolvedPath).isDirectory()) {
    res.status(400).json({ error: `Project path not found or not a directory: ${resolvedPath}` })
    return
  }

  // Validate replacements is a proper array of {from: string, to: string}
  if (!Array.isArray(replacements) || replacements.length === 0) {
    res.status(400).json({ error: "replacements must be a non-empty array" })
    return
  }
  const typedReplacements = replacements as unknown[]
  if (!typedReplacements.every((r) => r !== null && typeof r === "object" && typeof (r as Record<string, unknown>).from === "string" && typeof (r as Record<string, unknown>).to === "string")) {
    res.status(400).json({ error: "each replacement must be { from: string, to: string }" })
    return
  }

  // Filter out no-op replacements
  const validReplacements = (replacements as Replacement[]).filter((r) => r.from && r.to && r.from !== r.to)
  if (!validReplacements.length) {
    res.json({ files: [], totalReplacements: 0, message: "Nothing changed" })
    return
  }

  const files = await collectFiles(resolvedPath, resolvedPath)
  const changedFiles: string[] = []
  let totalReplacements = 0

  for (const file of files) {
    let content: string
    try {
      const stat = await fsp.stat(file)
      if (stat.size > MAX_FILE_BYTES) continue   // skip large files (minified bundles etc.)
      content = await fsp.readFile(file, "utf-8")
    } catch {
      continue
    }

    let newContent = content
    let fileChanges = 0

    for (const { from, to } of validReplacements) {
      // Case-insensitive search for hex colors, exact match for everything else
      const isHex = /^#[0-9a-f]{3,8}$/i.test(from)
      const regex = isHex
        ? new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi")
        : new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")

      const replaced = newContent.replace(regex, to)
      if (replaced !== newContent) {
        fileChanges += (newContent.match(regex) ?? []).length
        newContent = replaced
      }
    }

    if (newContent !== content) {
      try {
        await fsp.writeFile(file, newContent, "utf-8")
        changedFiles.push(path.relative(resolvedPath, file))
        totalReplacements += fileChanges
      } catch {
        // skip files we can't write
      }
    }
  }

  res.json({
    files: changedFiles,
    totalReplacements,
    message: changedFiles.length
      ? `Updated ${totalReplacements} occurrence(s) across ${changedFiles.length} file(s)`
      : "No occurrences found — try Apply with AI instead",
  })
}

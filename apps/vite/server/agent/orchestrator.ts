import { query } from "@anthropic-ai/claude-agent-sdk"
import { buildFileTree } from "./tools.js"
import type { Response } from "express"

const SYSTEM_PROMPT = `You are an expert full-stack developer. The user will describe a change to make.
You will be given the full project file tree at the start so you know exactly where everything is.

Steps:
1. Look at the file tree to identify which file(s) are relevant.
2. Read the specific file(s) you need to understand before editing.
3. Write back the modified file(s) with the complete updated content.
4. Briefly summarize what you changed and why.

Rules:
- Only edit files inside the project. Never escape the project root.
- Prefer surgical edits — change only what is needed.
- Keep code clean, typed, and consistent with the existing style.
- Preserve all existing imports, structure, and content unless explicitly asked to change them.`

function sse(res: Response, event: string, data: unknown) {
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
}

const log = (label: string, msg: string) =>
  console.log(`\x1b[36m[Agent]\x1b[0m ${label} ${msg}`)

export async function runOrchestrator(
  projectPath: string,
  userPrompt: string,
  res: Response
) {
  const fileTree = buildFileTree(projectPath)
  const prompt = `Project file tree:\n\`\`\`\n${fileTree}\n\`\`\`\n\nUser request: ${userPrompt}`

  log("▶", `Starting — project: ${projectPath}`)
  log("?", userPrompt.slice(0, 120))
  sse(res, "status", { text: "Thinking…" })

  try {
    for await (const message of query({
      prompt,
      options: {
        cwd: projectPath,
        systemPrompt: SYSTEM_PROMPT,
        permissionMode: "acceptEdits",
        // Note - @ibansal - Bash omitted — arbitrary shell execution = RCE risk; add back behind auth + projectPath allowlist if needed.
        allowedTools: ["Read", "Edit", "Glob", "Grep"],
        maxTurns: 10,
        ...(process.env.ANTHROPIC_MODEL_ID ? { model: process.env.ANTHROPIC_MODEL_ID } : {}),
      },
    })) {
      if (message.type === "assistant") {
        for (const block of message.message.content) {
          if (block.type === "text" && block.text) {
            log("←", block.text.slice(0, 200).replace(/\n/g, " "))
            sse(res, "text", { text: block.text })
          } else if (block.type === "tool_use") {
            const input = block.input as Record<string, unknown>
            const detail = input?.path ?? input?.command ?? input?.pattern ?? ""
            log(`🔧 ${block.name}`, String(detail).slice(0, 100))
            sse(res, "tool", { name: block.name, input: block.input })
          }
        }
      } else if (message.type === "result") {
        if (message.subtype === "success") {
          log("✓", "Done")
          sse(res, "done", { text: "Done" })
        } else {
          const errors = "errors" in message ? (message.errors as string[]) : []
          log("✗", errors.join(", ") || message.subtype)
          sse(res, "error", { error: errors.join(", ") || message.subtype })
          sse(res, "done", { text: "Done" })
        }
      }
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    log("✗", msg)
    sse(res, "error", { error: msg })
    sse(res, "done", { text: "Done" })
  }
}

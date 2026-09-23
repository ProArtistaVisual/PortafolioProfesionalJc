import fs from "fs"
import path from "path"

// Note - @ibansal: directEdit.ts has a parallel SKIP_DIRS set — consolidate into a shared config if this list grows.
const TREE_IGNORE = new Set([
  "node_modules", ".git", "dist", ".next", ".turbo", "build",
  ".cache", "coverage", ".vite", "out",
])

/** @ibansal - Recursively build an indented file tree string for Claude's context; revisit with grep-based pre-seeding or embeddings when projects grow large. */
export function buildFileTree(dir: string, prefix = "", depth = 0, maxDepth = 4): string {
  if (depth > maxDepth) return ""
  let entries: fs.Dirent[]
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true })
  } catch {
    return ""
  }
  const lines: string[] = []
  for (const e of entries) {
    if (TREE_IGNORE.has(e.name)) continue
    if (e.isDirectory()) {
      lines.push(`${prefix}${e.name}/`)
      lines.push(buildFileTree(path.join(dir, e.name), prefix + "  ", depth + 1, maxDepth))
    } else {
      lines.push(`${prefix}${e.name}`)
    }
  }
  return lines.filter(Boolean).join("\n")
}

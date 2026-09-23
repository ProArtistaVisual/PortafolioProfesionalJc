import "dotenv/config"
import express from "express"
import cors from "cors"
import path from "path"
import { fileURLToPath } from "url"
import { handlePing } from "./routes/ping"
import { handleAgent } from "./routes/agent"
import { handleDirectEdit } from "./routes/directEdit"

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Restrict CORS to localhost origins only.
// Set SAKURA_ALLOWED_ORIGINS in .env (comma-separated) to expand for non-local use + add auth first.
const ALLOWED_ORIGINS = process.env.SAKURA_ALLOWED_ORIGINS
  ? process.env.SAKURA_ALLOWED_ORIGINS.split(",").map((o) => o.trim())
  : ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://127.0.0.1:5173"]

export function createServer() {
  const app = express()

  app.use(cors({
    origin: (origin: string | undefined, cb: (err: Error | null, allow?: boolean) => void) => {
      // Allow requests with no origin (curl, same-origin SSE reads) or from the allowlist.
      if (!origin || ALLOWED_ORIGINS.some((o) => origin.startsWith(o))) return cb(null, true)
      cb(new Error(`CORS: origin ${origin} not allowed`))
    },
  }))
  app.use(express.json())

  // Serve the Sakura bridge script — bridge.js is a public dev asset, localhost origins only.
  app.get("/bridge.js", (_req, res) => {
    res.setHeader("Content-Type", "application/javascript")
    res.setHeader("Cache-Control", "no-cache")
    res.sendFile(path.join(__dirname, "bridge/bridge.js"))
  })

  // API routes
  app.get("/api/ping", handlePing)
  app.post("/api/agent", handleAgent)
  app.post("/api/direct-edit", handleDirectEdit)

  return app
}

const app = createServer()
const port = process.env.PORT ?? 3001

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`)
})

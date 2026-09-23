import type { RequestHandler } from "express"
import type { PingResponse } from "@shared/api"

export const handlePing: RequestHandler = (_req, res) => {
  const response: PingResponse = {
    message: "pong",
    timestamp: Date.now(),
  }
  res.json(response)
}

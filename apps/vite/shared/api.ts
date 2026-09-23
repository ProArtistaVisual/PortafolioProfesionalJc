/**
 * Shared types between client and server.
 * Import in both: import { PingResponse } from "@shared/api"
 */

export interface PingResponse {
  message: string
  timestamp: number
}

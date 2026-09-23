import { createContext, useContext } from "react"
import type { Slide } from "../../data/slides"

export interface GoOptions {
  dir?: 1 | -1
  instant?: boolean
}

export interface DeckApi {
  go: (target: string, options?: GoOptions) => void
  next: () => void
  prev: () => void
  current: Slide | null
  index: number
  isOverview: boolean
  reduced: boolean
}

export const DeckContext = createContext<DeckApi | null>(null)

export function useDeck(): DeckApi {
  const ctx = useContext(DeckContext)
  if (!ctx) throw new Error("useDeck must be used inside DeckLayout")
  return ctx
}

/** Lets drag controls tell the cursor to show its left-right arrow state. */
export function signalDrag(active: boolean) {
  window.dispatchEvent(new CustomEvent<boolean>("deck:drag", { detail: active }))
}

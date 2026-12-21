import type { CSSProperties } from "react"

/** The four permitted color values. Everything in the deck resolves to one of these. */
export type Field = "black" | "white" | "yellow" | "orange"

export const colors: Record<Field, string> = {
  black: "var(--foreground)",
  white: "var(--background)",
  yellow: "var(--secondary)",
  orange: "var(--primary)",
}

/** Semantic theme classes that map 1:1 onto the four values above. */
export const fieldBg: Record<Field, string> = {
  black: "bg-foreground",
  white: "bg-background",
  yellow: "bg-secondary",
  orange: "bg-primary",
}

export const fieldText: Record<Field, string> = {
  black: "text-foreground",
  white: "text-background",
  yellow: "text-secondary",
  orange: "text-primary",
}

export const colorVar: Record<Field, string> = {
  black: "var(--deck-black)",
  white: "var(--deck-white)",
  yellow: "var(--deck-yellow)",
  orange: "var(--deck-orange)",
}

export const ease = {
  out: "cubic-bezier(0.22, 1, 0.36, 1)",
  inOut: "cubic-bezier(0.83, 0, 0.17, 1)",
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
} as const

export const duration = {
  cursor: 120,
  element: 200,
  route: 420,
  photo: 900,
  blackFrame: 80,
} as const

/** Margin as a fraction of frame width (applied on all four sides). */
export const margin = 0.04

export const typeScale = {
  display: { tracking: "-0.03em", leading: 0.85, weight: 900 },
  body: { size: "20px", leading: 1.4, weight: 400, measure: "52ch" },
  footer: { size: "9px", tracking: "0.06em", weight: 500 },
} as const

/** Exposed as CSS custom properties on the deck shell. */
export const deckVars = {
  "--deck-black": colors.black,
  "--deck-white": colors.white,
  "--deck-yellow": colors.yellow,
  "--deck-orange": colors.orange,
  "--ease-out": ease.out,
  "--ease-in-out": ease.inOut,
  "--ease-spring": ease.spring,
  "--dur-cursor": `${duration.cursor}ms`,
  "--dur-element": `${duration.element}ms`,
  "--dur-route": `${duration.route}ms`,
  "--dur-photo": `${duration.photo}ms`,
  "--deck-margin": `${margin * 100}cqw`,
} as CSSProperties

import type { ComponentType } from "react"
import { overviewRoute, slides } from "./slides"

type PageModule = { default: ComponentType }
type Loader = () => Promise<PageModule>

/** One loader per slide id. Page files stay independent; order lives in slides.ts. */
export const pageLoaders: Record<string, Loader> = {
  "01-cover": () => import("../pages/Slide01Cover"),
  "02-contents": () => import("../pages/Slide02Contents"),
  "03-opening": () => import("../pages/Slide03Opening"),
  "04-trend-1": () => import("../pages/Slide04Trend1"),
  "05-trend-1-detail": () => import("../pages/Slide05Trend1Detail"),
  "06-trend-2": () => import("../pages/Slide06Trend2"),
  "07-trend-2-detail": () => import("../pages/Slide07Trend2Detail"),
  "08-trend-3": () => import("../pages/Slide08Trend3"),
  "09-trend-3-detail": () => import("../pages/Slide09Trend3Detail"),
  "10-galeria-bn": () => import("../pages/Slide10GalleryBN"),
  "11-galeria-color": () => import("../pages/Slide11GalleryColor"),
  "12-efectos-photoshop": () => import("../pages/Slide12EfectosPhotoshop"),
  "13-proyectos-ia": () => import("../pages/Slide13ProyectosIA"),
  "14-tematica-social": () => import("../pages/Slide14TematicaSocial"),
  "10-close": () => import("../pages/Slide10Close"),
  overview: () => import("../pages/Overview"),
}

const cache = new Map<string, Promise<PageModule>>()

export function prefetchPage(id: string): Promise<PageModule> {
  const existing = cache.get(id)
  if (existing) return existing
  const loader = pageLoaders[id]
  if (!loader) return Promise.reject(new Error(`No page for ${id}`))
  const promise = loader().catch((error) => {
    cache.delete(id)
    throw error
  })
  cache.set(id, promise)
  return promise
}

export function pageIdForPath(pathname: string): string | null {
  if (pathname === overviewRoute) return "overview"
  if (pathname === "/" || pathname === "") return slides[0].id
  return slides.find((s) => s.route === pathname)?.id ?? null
}

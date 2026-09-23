import type { Field } from "../styles/tokens"

export type Template = "cover" | "index" | "statement" | "detail"

export interface SlideStat {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  label: string
  source: string
}

export interface SlideImage {
  src: string
  alt: string
  caption: string
}

export interface RoleCopy {
  role: string
  copy: string
}

export interface TimelineItem {
  month: string
  short: string
  quarter: string
  title: string
  copy: string
}

export interface Slide {
  id: string
  route: string
  number: string
  section: string
  template: Template
  field: Field
  ink: Field
  accent: Field
  headline: string[]
  body?: string
  contentsLabel?: string
  trend?: number
  trendStart?: boolean
  trendLabel?: string
  stat?: SlideStat
  image?: SlideImage
  roles?: RoleCopy[]
  timeline?: TimelineItem[]
}

export const deck = {
  title: "Design Trends 2027",
  audience: "for Design Leadership",
  dateIntro: "Today is the",
  date: "23 September 2026",
  presenterIntro: "Presentation by",
  presenter: "Studio Meridian",
}

const IMG = {
  cover:
    "https://images.unsplash.com/photo-1565470921607-2fabedd2dd86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MzYzODN8MHwxfHNlYXJjaHw0fHx3b21hbiUyMGhhaXIlMjB3aW5kJTIwcG9ydHJhaXR8ZW58MHwwfHx8MTc5MDE4MjMwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
  hand:
    "https://images.unsplash.com/photo-1498075702571-ecb018f3752d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MzYzODN8MHwxfHNlYXJjaHwzfHxoYW5kJTIwZHJhd24lMjBpbmslMjBza2V0Y2glMjBwYXBlcnxlbnwwfDB8fHwxNzkwMTgyNDUxfDA&ixlib=rb-4.1.0&q=80&w=1080",
  modular:
    "https://images.unsplash.com/photo-1524347056892-b804ce62bf38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MzYzODN8MHwxfHNlYXJjaHwzfHxtb2R1bGFyJTIwZ3JpZCUyMGFyY2hpdGVjdHVyZSUyMGZhY2FkZXxlbnwwfDB8fHwxNzkwMTgyNDUyfDA&ixlib=rb-4.1.0&q=80&w=1080",
}

/**
 * The deck, in order. Reorder or add slides here — routes, the contents page,
 * the overview grid and the footer counter all read this list.
 */
export const slides: Slide[] = [
  {
    id: "01-cover",
    route: "/01-cover",
    number: "01",
    section: "Cover",
    template: "cover",
    field: "black",
    ink: "yellow",
    accent: "white",
    headline: ["FORECAST"],
    body: "Three shifts shaping how design teams will work in 2027.",
    image: {
      src: IMG.cover,
      alt: "Portrait of a woman with wind-blown hair falling across her face",
      caption: "Forecast 2027",
    },
  },
  {
    id: "02-contents",
    route: "/02-contents",
    number: "02",
    section: "Table of Contents",
    template: "index",
    field: "white",
    ink: "black",
    accent: "orange",
    headline: ["CONTENTS"],
  },
  {
    id: "03-opening",
    route: "/03-opening",
    number: "03",
    section: "Opening",
    template: "statement",
    field: "orange",
    ink: "black",
    accent: "white",
    headline: ["WHEN ANYONE", "CAN MAKE IT,", "TASTE BECOMES", "THE ADVANTAGE"],
    contentsLabel: "THE SHIFT",
  },
  {
    id: "04-trend-1",
    route: "/04-trend-1",
    number: "04",
    section: "Trend 01 — Made by Hand",
    template: "statement",
    field: "yellow",
    ink: "black",
    accent: "orange",
    headline: ["MADE BY HAND", "IS THE NEW", "PREMIUM"],
    contentsLabel: "MADE BY HAND",
    trend: 1,
    trendStart: true,
  },
  {
    id: "05-trend-1-detail",
    route: "/05-trend-1-detail",
    number: "05",
    section: "Trend 01 — Detail",
    template: "detail",
    field: "white",
    ink: "black",
    accent: "orange",
    headline: ["IMPERFECT", "ON PURPOSE"],
    trend: 1,
    trendLabel: "Trend 01 / Made by Hand",
    body: "As generated imagery floods every feed, the visible trace of a person becomes the clearest signal of care. Expect hand-drawn marks, uneven type and physical process to move from mood boards into product surfaces and brand systems.",
    stat: {
      value: 64,
      suffix: "%",
      label: "of people say work that looks human-made feels more trustworthy.",
      source: "Illustrative projection · Studio Meridian panel, 2026",
    },
    image: {
      src: IMG.hand,
      alt: "A hand lettering on tracing paper with a mechanical pencil",
      caption: "After — lettering on tracing paper",
    },
  },
  {
    id: "06-trend-2",
    route: "/06-trend-2",
    number: "06",
    section: "Trend 02 — Shapeshift Systems",
    template: "statement",
    field: "black",
    ink: "white",
    accent: "yellow",
    headline: ["SYSTEMS THAT", "SHAPESHIFT", "PER ROLE"],
    contentsLabel: "SHAPESHIFT",
    trend: 2,
    trendStart: true,
  },
  {
    id: "07-trend-2-detail",
    route: "/07-trend-2-detail",
    number: "07",
    section: "Trend 02 — Detail",
    template: "detail",
    field: "white",
    ink: "black",
    accent: "orange",
    headline: ["ONE SYSTEM,", "MANY SHAPES"],
    trend: 2,
    trendLabel: "Trend 02 / Shapeshift Systems",
    stat: {
      value: 2.4,
      decimals: 1,
      suffix: "×",
      label: "faster handoff when components adapt to the role consuming them.",
      source: "Illustrative projection · internal benchmark, 12 teams",
    },
    image: {
      src: IMG.modular,
      alt: "White and orange modular building facade",
      caption: "One grid, many configurations",
    },
    roles: [
      {
        role: "Designer",
        copy: "Your components stop being static artboards. Tokens, density and tone adjust to context, so you design the rules once and review outcomes instead of every variant.",
      },
      {
        role: "Manager",
        copy: "Adaptive systems collapse the gap between spec and ship. One source of truth serves every product, cutting rework and making roadmaps predictable again.",
      },
      {
        role: "Engineer",
        copy: "Components read role, device and intent at runtime. You maintain one typed API with variants instead of forking a library for every new surface.",
      },
    ],
  },
  {
    id: "08-trend-3",
    route: "/08-trend-3",
    number: "08",
    section: "Trend 03 — Slow Screens",
    template: "statement",
    field: "orange",
    ink: "black",
    accent: "white",
    headline: ["SLOW SCREENS", "WIN BACK", "ATTENTION"],
    contentsLabel: "SLOW SCREENS",
    trend: 3,
    trendStart: true,
  },
  {
    id: "09-trend-3-detail",
    route: "/09-trend-3-detail",
    number: "09",
    section: "Trend 03 — Detail",
    template: "detail",
    field: "white",
    ink: "black",
    accent: "orange",
    headline: ["JANUARY", "2027"],
    trend: 3,
    trendLabel: "Trend 03 / Slow Screens",
    body: "Interfaces that ask for less attention start to outperform the ones that fight for it. Drag through the year to see calm design move from principle to practice.",
    stat: {
      value: 41,
      suffix: "%",
      label: "fewer notifications shipped by teams using attention budgets.",
      source: "Illustrative projection · pilot programme, 2026",
    },
    timeline: [
      { month: "JANUARY", short: "Jan", quarter: "Q1", title: "Notification budgets", copy: "Product teams cap pings per person per week and treat the cap like a performance budget." },
      { month: "FEBRUARY", short: "Feb", quarter: "Q1", title: "Quiet defaults", copy: "Autoplay, badges and streaks ship switched off. Opt-in becomes the respectful baseline." },
      { month: "MARCH", short: "Mar", quarter: "Q1", title: "Batch delivery", copy: "Updates arrive in two daily digests instead of a constant drip." },
      { month: "APRIL", short: "Apr", quarter: "Q2", title: "Attention metrics", copy: "Dashboards add time well spent next to time on site, and leadership starts asking about both." },
      { month: "MAY", short: "May", quarter: "Q2", title: "Low-stimulus modes", copy: "Grayscale and calm themes graduate from accessibility menus to first-run choices." },
      { month: "JUNE", short: "Jun", quarter: "Q2", title: "Offline-first flows", copy: "Core tasks finish without a connection, so nobody waits on a spinner." },
      { month: "JULY", short: "Jul", quarter: "Q3", title: "Ambient status", copy: "Glanceable surfaces replace alerts. Information waits politely at the edge of the screen." },
      { month: "AUGUST", short: "Aug", quarter: "Q3", title: "Feeds with an end", copy: "Infinite scroll gets a bottom. Products design a satisfying place to stop." },
      { month: "SEPTEMBER", short: "Sep", quarter: "Q3", title: "Calm audits", copy: "Design reviews add a stimulus score alongside contrast and performance checks." },
      { month: "OCTOBER", short: "Oct", quarter: "Q4", title: "Regulation lands", copy: "Dark-pattern rules tighten, and calm design becomes a compliance advantage." },
      { month: "NOVEMBER", short: "Nov", quarter: "Q4", title: "Slower launches", copy: "Release notes shrink. Fewer, finished features replace weekly novelty." },
      { month: "DECEMBER", short: "Dec", quarter: "Q4", title: "Measured delight", copy: "Fewer sessions, longer retention, happier people. Slow wins the year." },
    ],
  },
  {
    id: "10-close",
    route: "/10-close",
    number: "10",
    section: "Close",
    template: "statement",
    field: "orange",
    ink: "black",
    accent: "white",
    headline: ["MAKE 2027", "FEEL", "UNMISTAKABLY", "HUMAN"],
    contentsLabel: "NEXT MOVES",
  },
]

export const overviewRoute = "/overview"

export function getSlide(id: string): Slide {
  const slide = slides.find((s) => s.id === id)
  if (!slide) throw new Error(`Unknown slide: ${id}`)
  return slide
}

export function slideIndexByPath(pathname: string): number {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname
  return slides.findIndex((s) => s.route === clean)
}

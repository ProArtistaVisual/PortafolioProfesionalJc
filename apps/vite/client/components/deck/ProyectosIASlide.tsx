import { useEffect, useRef, type CSSProperties, type SyntheticEvent } from "react";
import type { Slide } from "../../data/slides";

/** Per-photo depth in px for the mosaic (varied so layers separate). */
const MOSAIC_DEPTH = [4, 3, 4, 2, 3, 2, 4];

/** Per-tile layout hooks for the fashion and character mosaics (3 cols × 2 rows each). */
const FASHION_TILE = ["row-span-2", "", "", "", ""];
const CHARACTER_TILE = ["row-span-2", "row-span-2", "", ""];

/** Shared transform: reads --px / --py (−1…1) set on the section, scaled by each layer's --depth. */
const layerStyle = (depth: number): CSSProperties =>
({
  "--depth": depth,
  transform:
  "translate3d(calc(var(--px, 0) * var(--depth) * -1px), calc(var(--py, 0) * var(--depth) * -1px), 0)"
} as CSSProperties);

/**
 * Pointer + scroll parallax. One rAF loop lerps two numbers and writes them as CSS
 * variables on the section; the browser composites every layer's transform on the GPU.
 * No React re-renders, passive listeners, loop sleeps when settled, honours reduced motion.
 */
function useParallax() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { x: 0, y: 0, s: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      const ty = Math.max(-1, Math.min(1, target.y * 0.7 + target.s * 0.7));
      current.x += (target.x - current.x) * 0.08;
      current.y += (ty - current.y) * 0.08;
      el.style.setProperty("--px", current.x.toFixed(4));
      el.style.setProperty("--py", current.y.toFixed(4));
      if (Math.abs(target.x - current.x) > 0.001 || Math.abs(ty - current.y) > 0.001) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      wake();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      wake();
    };
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      target.s = max > 0 ? (el.scrollTop / max) * 2 - 1 : 0;
      wake();
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  return ref;
}

/**
 * Plum field. Header row, then three disciplines side by side:
 * events engineering (wide render), branding (portrait), photography (seven-photo mosaic).
 * Gallery order: [0] events, [1] branding, [2..8] photography.
 */
export default function ProyectosIASlide({ slide }: {slide: Slide;}) {
  const g = slide.gallery ?? [];
  const sectionRef = useParallax();
  const fallback = (event: SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.hidden = true;
  };

  return (
    <section ref={sectionRef} className="absolute inset-0 flex flex-col p-[var(--deck-margin)] pb-[calc(var(--deck-margin)+48px)] max-md:overflow-y-auto max-md:pb-[calc(var(--deck-margin)+72px)]">
      <div className="flex items-end justify-between gap-[2.4cqw] max-md:flex-col max-md:items-start max-md:gap-[12px]">
        <div>
          <p className="text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-secondary">{slide.trendLabel}</p>
          <h1 className="deck-display mt-[1cqw] max-md:mt-[10px]" style={{ fontSize: "max(4.4cqw, 30px)" }}>
            {slide.headline.map((line, i) =>
            <span key={i} className="deck-mask">
                <span className="deck-rise whitespace-nowrap" style={{ "--delay": `${i * 70}ms` } as CSSProperties}>
                  {line}
                </span>
              </span>
            )}
          </h1>
        </div>
        <div className="flex max-w-[52ch] flex-col items-start gap-[10px]">
          <ul className="flex flex-wrap gap-[6px]">
            <li className="bg-secondary px-[10px] py-[4px] text-[13px] font-black uppercase leading-[1.1] tracking-[0.02em] text-foreground">Fashion</li>
            <li className="bg-primary px-[10px] py-[4px] text-[13px] font-black uppercase leading-[1.1] tracking-[0.02em] text-foreground">Creación de personajes</li>
            <li className="border border-background px-[10px] py-[4px] text-[13px] font-medium uppercase leading-[1.1] tracking-[0.02em]">Fotografía</li>
            <li className="border border-background px-[10px] py-[4px] text-[13px] font-medium uppercase leading-[1.1] tracking-[0.02em]">Branding</li>
            <li className="border border-background px-[10px] py-[4px] text-[13px] font-medium uppercase leading-[1.1] tracking-[0.02em]">Eventos</li>
          </ul>
          <p className="text-[18px] font-normal leading-[1.4] max-md:text-[16px]">{slide.body}</p>
        </div>
      </div>

      <div className="mt-[1.6cqw] grid min-h-0 flex-1 grid-cols-12 grid-rows-2 gap-x-[1.2cqw] gap-y-[1.2cqw] max-md:mt-[20px] max-md:flex max-md:flex-none max-md:flex-col max-md:gap-y-[24px]">
        {/* 01 — Events */}
        <div className="col-span-4 flex min-h-0 flex-col">
          <h2 className="border-t-[3px] border-secondary pt-[8px] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]">
            01 — Ingeniería industrial para eventos
          </h2>
          <figure className="group relative mt-[0.6cqw] min-h-0 flex-1 overflow-hidden bg-foreground max-md:mt-[8px] max-md:h-[240px] max-md:flex-none">
            <div className="pointer-events-none absolute inset-[-4px] will-change-transform" style={layerStyle(4)}>
              {g[0] &&
              <img src={g[0].src} alt={g[0].alt} onError={fallback} className="h-full w-full object-cover object-[center_25%] transition-transform duration-[400ms] ease-[var(--ease-out)] group-hover:scale-[1.03]" />
              }
            </div>
            <figcaption className="absolute bottom-0 left-0 z-10 border-t-[3px] border-secondary bg-foreground px-[10px] py-[6px] text-[13px] font-bold uppercase leading-[1.2] tracking-[0.04em] text-background">
              {g[0]?.caption}
            </figcaption>
          </figure>
        </div>

        {/* 02 — Branding */}
        <div className="col-span-3 flex min-h-0 flex-col">
          <h2 className="border-t-[3px] border-secondary pt-[8px] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]">
            02 — Branding
          </h2>
          <div className="mt-[0.6cqw] grid min-h-0 flex-1 grid-cols-2 gap-[0.4cqw] max-md:mt-[8px] max-md:h-[320px] max-md:flex-none max-md:gap-[4px]">
          <figure className="group flex min-h-0 flex-col overflow-hidden bg-foreground">
            <div className="relative min-h-0 flex-1 overflow-hidden">
              <div className="pointer-events-none absolute inset-[-4px] will-change-transform" style={layerStyle(3)}>
                {g[1] &&
                <img src={g[1].src} alt={g[1].alt} onError={fallback} className="h-full w-full object-cover object-[center_25%] transition-transform duration-[400ms] ease-[var(--ease-out)] group-hover:scale-[1.02]" />
                }
              </div>
            </div>
            <figcaption className="relative z-10 border-t-[3px] border-primary bg-secondary px-[10px] py-[6px] text-[13px] font-black uppercase leading-[1.2] tracking-[0.04em] text-foreground">
              {g[1]?.caption}
            </figcaption>
          </figure>
          <figure className="group flex min-h-0 flex-col overflow-hidden bg-foreground">
            <div className="relative min-h-0 flex-1 overflow-hidden">
              <div className="pointer-events-none absolute inset-[-4px] will-change-transform" style={layerStyle(3)}>
                {g[18] &&
                <img src={g[18].src} alt={g[18].alt} onError={fallback} className="h-full w-full object-cover object-[center_25%] transition-transform duration-[400ms] ease-[var(--ease-out)] group-hover:scale-[1.02]" />
                }
              </div>
            </div>
            <figcaption className="relative z-10 border-t-[3px] border-primary bg-secondary px-[10px] py-[6px] text-[13px] font-black uppercase leading-[1.2] tracking-[0.04em] text-foreground">
              {g[18]?.caption}
            </figcaption>
          </figure>
          </div>
        </div>

        {/* 03 — Photography */}
        <div className="col-span-5 flex min-h-0 flex-col">
          <h2 className="border-t-[3px] border-secondary pt-[8px] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]">
            03 — Fotografía
          </h2>
          <div className="mt-[0.6cqw] grid min-h-0 flex-1 grid-cols-4 grid-rows-2 gap-[0.4cqw] max-md:mt-[8px] max-md:h-[360px] max-md:flex-none max-md:gap-[4px]">
            {g.slice(2, 9).map((img, index) =>
            <figure
              key={img.src}
              title={img.caption}
              className={`group relative min-h-0 overflow-hidden bg-foreground ${index === 0 ? "row-span-2" : ""}`}>
                <div className="pointer-events-none absolute inset-[-4px] will-change-transform" style={layerStyle(MOSAIC_DEPTH[index] ?? 10)}>
                  <img src={img.src} alt={img.alt} onError={fallback} className="h-full w-full object-cover object-[center_25%] transition-transform duration-[400ms] ease-[var(--ease-out)] group-hover:scale-[1.05]" />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 z-10 translate-y-full border-t-[3px] border-secondary bg-foreground px-[8px] py-[5px] text-[12px] font-bold uppercase leading-[1.2] tracking-[0.04em] text-background transition-transform duration-[240ms] ease-[var(--ease-out)] group-hover:translate-y-0">
                  {img.caption}
                </figcaption>
              </figure>
            )}
          </div>
        </div>

        {/* 04 — Fashion */}
        <div className="col-span-7 flex min-h-0 flex-col">
          <h2 className="border-t-[3px] border-secondary pt-[8px] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]">
            04 — Fashion
          </h2>
          <div className="mt-[0.6cqw] grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-[0.4cqw] max-md:mt-[8px] max-md:h-[360px] max-md:flex-none max-md:gap-[4px]">
            {g.slice(9, 14).map((img, index) =>
            <figure
              key={img.src}
              title={img.caption}
              className={`group relative min-h-0 overflow-hidden bg-foreground ${FASHION_TILE[index] ?? ""}`}>
                <div className="pointer-events-none absolute inset-[-4px] will-change-transform" style={layerStyle(MOSAIC_DEPTH[(index + 2) % MOSAIC_DEPTH.length])}>
                  <img src={img.src} alt={img.alt} onError={fallback} className="h-full w-full object-cover object-[center_25%] transition-transform duration-[400ms] ease-[var(--ease-out)] group-hover:scale-[1.05]" />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 z-10 translate-y-full border-t-[3px] border-secondary bg-foreground px-[8px] py-[5px] text-[12px] font-bold uppercase leading-[1.2] tracking-[0.04em] text-background transition-transform duration-[240ms] ease-[var(--ease-out)] group-hover:translate-y-0">
                  {img.caption}
                </figcaption>
              </figure>
            )}
          </div>
        </div>

        {/* 05 — Character creation */}
        <div className="col-span-5 flex min-h-0 flex-col">
          <h2 className="border-t-[3px] border-primary pt-[8px] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]">
            05 — Creación de personajes
          </h2>
          <div className="mt-[0.6cqw] grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-[0.4cqw] max-md:mt-[8px] max-md:h-[360px] max-md:flex-none max-md:gap-[4px]">
            {g.slice(14, 18).map((img, index) =>
            <figure
              key={img.src}
              title={img.caption}
              className={`group relative min-h-0 overflow-hidden bg-foreground ${CHARACTER_TILE[index] ?? ""}`}>
                <div className="pointer-events-none absolute inset-[-4px] will-change-transform" style={layerStyle(MOSAIC_DEPTH[(index + 4) % MOSAIC_DEPTH.length])}>
                  <img src={img.src} alt={img.alt} onError={fallback} className="h-full w-full object-cover object-[center_25%] transition-transform duration-[400ms] ease-[var(--ease-out)] group-hover:scale-[1.05]" />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 z-10 translate-y-full border-t-[3px] border-secondary bg-foreground px-[8px] py-[5px] text-[12px] font-bold uppercase leading-[1.2] tracking-[0.04em] text-background transition-transform duration-[240ms] ease-[var(--ease-out)] group-hover:translate-y-0">
                  {img.caption}
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </div>
    </section>);
}

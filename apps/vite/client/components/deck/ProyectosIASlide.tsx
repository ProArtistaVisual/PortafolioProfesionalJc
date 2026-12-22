import type { CSSProperties, SyntheticEvent } from "react";
import type { Slide } from "../../data/slides";

/**
 * Plum field. Header row, then three disciplines side by side:
 * events engineering (wide render), branding (portrait), photography (seven-photo mosaic).
 * Gallery order: [0] events, [1] branding, [2..8] photography.
 */
export default function ProyectosIASlide({ slide }: {slide: Slide;}) {
  const g = slide.gallery ?? [];
  const fallback = (event: SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.hidden = true;
  };

  return (
    <section className="absolute inset-0 flex flex-col p-[var(--deck-margin)] pb-[calc(var(--deck-margin)+48px)] max-md:overflow-y-auto max-md:pb-[calc(var(--deck-margin)+72px)]">
      <div className="flex items-end justify-between gap-[2.4cqw] max-md:flex-col max-md:items-start max-md:gap-[12px]">
        <div>
          <p className="text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-secondary">{slide.trendLabel}</p>
          <h1 className="deck-display mt-[1.4cqw] max-md:mt-[10px]" style={{ fontSize: "max(5.4cqw, 30px)" }}>
            {slide.headline.map((line, i) =>
            <span key={i} className="deck-mask">
                <span className="deck-rise whitespace-nowrap" style={{ "--delay": `${i * 70}ms` } as CSSProperties}>
                  {line}
                </span>
              </span>
            )}
          </h1>
        </div>
        <p className="max-w-[44ch] text-[20px] font-normal leading-[1.4] max-md:text-[16px]">{slide.body}</p>
      </div>

      <div className="mt-[2.4cqw] grid min-h-0 flex-1 grid-cols-12 gap-x-[1.4cqw] max-md:mt-[20px] max-md:flex max-md:flex-none max-md:flex-col max-md:gap-y-[24px]">
        {/* 01 — Events */}
        <div className="col-span-5 flex min-h-0 flex-col">
          <h2 className="border-t-[3px] border-secondary pt-[8px] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]">
            01 — Ingeniería industrial para eventos
          </h2>
          <figure className="group relative mt-[0.8cqw] min-h-0 flex-1 overflow-hidden bg-background max-md:mt-[8px] max-md:h-[240px] max-md:flex-none">
            {g[0] &&
            <img src={g[0].src} alt={g[0].alt} onError={fallback} className="h-full w-full object-cover transition-transform duration-[400ms] ease-[var(--ease-out)] group-hover:scale-[1.03]" />
            }
            <figcaption className="absolute bottom-0 left-0 bg-foreground px-[8px] py-[4px] text-[12px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-background">
              {g[0]?.caption}
            </figcaption>
          </figure>
        </div>

        {/* 02 — Branding */}
        <div className="col-span-2 flex min-h-0 flex-col">
          <h2 className="border-t-[3px] border-secondary pt-[8px] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]">
            02 — Branding
          </h2>
          <figure className="group relative mt-[0.8cqw] min-h-0 flex-1 overflow-hidden bg-background max-md:mt-[8px] max-md:h-[320px] max-md:flex-none">
            {g[1] &&
            <img src={g[1].src} alt={g[1].alt} onError={fallback} className="h-full w-full object-cover transition-transform duration-[400ms] ease-[var(--ease-out)] group-hover:scale-[1.03]" />
            }
            <figcaption className="absolute bottom-0 left-0 bg-foreground px-[8px] py-[4px] text-[12px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-background">
              {g[1]?.caption}
            </figcaption>
          </figure>
        </div>

        {/* 03 — Photography */}
        <div className="col-span-5 flex min-h-0 flex-col">
          <h2 className="border-t-[3px] border-secondary pt-[8px] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]">
            03 — Fotografía
          </h2>
          <div className="mt-[0.8cqw] grid min-h-0 flex-1 grid-cols-4 grid-rows-2 gap-[0.6cqw] max-md:mt-[8px] max-md:h-[360px] max-md:flex-none max-md:gap-[4px]">
            {g.slice(2).map((img, index) =>
            <figure
              key={img.src}
              title={img.caption}
              className={`group relative min-h-0 overflow-hidden bg-background ${index === 0 ? "row-span-2" : ""}`}>
                <img src={img.src} alt={img.alt} onError={fallback} className="h-full w-full object-cover transition-transform duration-[400ms] ease-[var(--ease-out)] group-hover:scale-[1.05]" />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-foreground px-[6px] py-[3px] text-[11px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-background transition-transform duration-[240ms] ease-[var(--ease-out)] group-hover:translate-y-0">
                  {img.caption}
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </div>
    </section>);
}

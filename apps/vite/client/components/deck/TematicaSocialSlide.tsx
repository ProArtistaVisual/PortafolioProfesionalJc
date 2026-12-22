import type { CSSProperties, SyntheticEvent } from "react";
import type { Slide } from "../../data/slides";
import { layerStyle, useParallax } from "../../lib/useParallax";

/** Per-photo depth (px) and grid placement hooks for the 4×2 mosaic. */
const PHOTO_DEPTH = [10, 14, 8, 12, 9, 13, 11];
const PHOTO_TILE = ["", "", "col-span-2", "", "", "", ""];

/**
 * Cream field. Header, then two columns: a stack of charged words that drift
 * at different depths (soft parallax), and a black-and-white street mosaic.
 */
export default function TematicaSocialSlide({ slide }: {slide: Slide;}) {
  const g = slide.gallery ?? [];
  const sectionRef = useParallax<HTMLElement>(0.04);
  const fallback = (event: SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.hidden = true;
  };

  return (
    <section ref={sectionRef} className="absolute inset-0 flex flex-col p-[var(--deck-margin)] pb-[calc(var(--deck-margin)+48px)] max-md:overflow-y-auto max-md:pb-[calc(var(--deck-margin)+72px)]">
      <div className="flex items-end justify-between gap-[2.4cqw] max-md:flex-col max-md:items-start max-md:gap-[12px]">
        <div>
          <p className="text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-foreground">{slide.trendLabel}</p>
          <h1 className="deck-display uppercase mt-[1cqw] max-md:mt-[10px]" style={{ fontSize: "max(4.4cqw, 30px)" }}>
            {slide.headline.map((line, i) =>
            <span key={i} className="deck-mask">
                <span className="deck-rise whitespace-nowrap" style={{ "--delay": `${i * 70}ms` } as CSSProperties}>
                  {line}
                </span>
              </span>
            )}
          </h1>
        </div>
        <p className="max-w-[52ch] text-[18px] font-normal leading-[1.4] max-md:text-[16px]">{slide.body}</p>
      </div>

      <div className="mt-[1.6cqw] grid min-h-0 flex-1 grid-cols-12 gap-x-[2cqw] max-md:mt-[24px] max-md:flex max-md:flex-none max-md:flex-col max-md:gap-y-[28px]">
        {/* Words — each line on its own parallax depth */}
        <ul aria-label="Temas" className="relative z-10 col-span-5 flex min-h-0 flex-col justify-center gap-[0.6cqw] border-t-[3px] border-foreground pt-[1cqw] max-md:gap-[8px] max-md:pt-[12px]">
          <li className="deck-display uppercase self-start bg-background px-[0.8cqw] pt-[0.6cqw] pb-[0.3cqw] will-change-transform text-foreground" style={{ ...layerStyle(-10), fontSize: "max(7cqw, 44px)" }}>
            Guerra
          </li>
          <li className="deck-display uppercase ml-[3cqw] self-start bg-background px-[0.8cqw] pt-[0.6cqw] pb-[0.3cqw] will-change-transform text-foreground" style={{ ...layerStyle(6), fontSize: "max(5.2cqw, 34px)" }}>
            Injusticia
          </li>
          <li className="deck-display uppercase ml-[14cqw] self-start bg-background px-[0.8cqw] pt-[0.6cqw] pb-[0.3cqw] will-change-transform text-primary max-md:ml-[30%]" style={{ ...layerStyle(-15), fontSize: "max(9cqw, 56px)" }}>
            Paz
          </li>
          <li className="deck-display uppercase self-start bg-background px-[0.8cqw] pt-[0.6cqw] pb-[0.3cqw] will-change-transform text-foreground" style={{ ...layerStyle(9), fontSize: "max(4.6cqw, 30px)" }}>
            Desplazados
          </li>
          <li className="deck-display uppercase self-start bg-secondary px-[0.8cqw] pt-[0.6cqw] pb-[0.3cqw] will-change-transform text-foreground" style={{ ...layerStyle(-5), fontSize: "max(4.4cqw, 28px)" }}>
            El rebusque
          </li>
        </ul>

        {/* Mosaic */}
        <div className="col-span-7 grid min-h-0 grid-cols-4 grid-rows-2 gap-[0.6cqw] max-md:h-[480px] max-md:gap-[4px]">
          {g.slice(0, 7).map((img, index) =>
          <figure
            key={img.src}
            title={img.caption}
            className={`group relative min-h-0 overflow-hidden bg-foreground ${PHOTO_TILE[index] ?? ""}`}>
              <div className="pointer-events-none absolute inset-[-16px] will-change-transform" style={layerStyle(PHOTO_DEPTH[index] ?? 10)}>
                <img src={img.src} alt={img.alt} onError={fallback} className="h-full w-full object-cover object-top grayscale transition-transform duration-[400ms] ease-[var(--ease-out)] group-hover:scale-[1.04]" />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 z-10 translate-y-full border-t-[3px] border-primary bg-secondary px-[8px] py-[5px] text-[12px] font-black uppercase leading-[1.2] tracking-[0.04em] text-foreground transition-transform duration-[240ms] ease-[var(--ease-out)] group-hover:translate-y-0">
                {img.caption}
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>);
}

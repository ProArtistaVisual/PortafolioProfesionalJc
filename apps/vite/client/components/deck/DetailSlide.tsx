import type { CSSProperties, ReactNode } from "react";
import type { Slide } from "../../data/slides";
import RevealLines from "./RevealLines";
import Stat from "./Stat";

interface DetailSlideProps {
  slide: Slide;
  media: ReactNode;
  headline?: ReactNode;
  body?: ReactNode;
}

/** White field. Trend name upper left, copy in the left third, media in the right two thirds. */
export default function DetailSlide({ slide, media, headline, body }: DetailSlideProps) {
  return (
    <section className="absolute inset-0 grid grid-cols-3 gap-x-[2.4cqw] p-[var(--deck-margin)] text-foreground max-md:flex max-md:flex-col max-md:gap-y-[16px] max-md:pb-[calc(var(--deck-margin)+64px)]">
      <div className="flex min-h-0 flex-col pb-[3cqw] max-md:shrink-0 max-md:pb-0">
        <p className="text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]">{slide.trendLabel}</p>
        <h1 className="deck-display mt-[2.2cqw]" style={{ fontSize: "max(4.6cqw, 34px)" }}>
          {headline ??
          slide.headline.map((line, i) =>
          <span key={i} className="deck-mask">
                <span className="deck-rise whitespace-nowrap" style={{ "--delay": `${i * 70}ms` } as CSSProperties}>
                  {line}
                </span>
              </span>
          )}
        </h1>
        {body ??
        <RevealLines
          text={slide.body ?? ""}
          className="mt-[1.8cqw] max-w-[52ch] text-[20px] font-normal leading-[1.4] max-md:mt-[12px] max-md:text-[16px]" />

        }
        {slide.stat && <Stat stat={slide.stat} />}
      </div>
      <div className="relative col-span-2 min-h-0 max-md:min-h-[200px] max-md:flex-1">{media}</div>
    </section>);

}
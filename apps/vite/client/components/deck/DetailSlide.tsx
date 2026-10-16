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
    <section className="absolute inset-0 grid grid-cols-3 gap-x-[2.4cqw] p-[var(--deck-margin)] text-foreground" data-oid="b0d1cbd4d4" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
      <div className="flex min-h-0 flex-col pb-[3cqw]" data-oid="667b03825d" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="element:p|element:h1|expression:0227aa626c76|expression:d85168cb8044">
        <p className="text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]" data-oid="77c704b183" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{slide.trendLabel}</p>
        <h1 className="deck-display mt-[2.2cqw]" style={{ fontSize: "4.6cqw" }} data-oid="0c228a65b2" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          {headline ??
          slide.headline.map((line, i) =>
          <span key={i} className="deck-mask" data-oid="51870cb21a" data-oid-shared="true">
                <span className="deck-rise whitespace-nowrap" style={{ "--delay": `${i * 70}ms` } as CSSProperties} data-oid="976d7b0115" data-oid-shared="true" data-oid-style-dynamic="--delay">
                  {line}
                </span>
              </span>
          )}
        </h1>
        {body ??
        <RevealLines
          text={slide.body ?? ""}
          className="mt-[1.8cqw] max-w-[52ch] text-[20px] font-normal leading-[1.4]" />

        }
        {slide.stat && <Stat stat={slide.stat} />}
      </div>
      <div className="relative col-span-2 min-h-0" data-oid="fb0e6925dd" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{media}</div>
    </section>);

}
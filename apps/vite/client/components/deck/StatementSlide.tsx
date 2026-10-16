import { Fragment, useRef, type CSSProperties } from "react";
import type { Slide } from "../../data/slides";
import { colorVar } from "../../styles/tokens";
import { useFitText } from "../../lib/useFitText";
import FollowCircle from "./FollowCircle";

/** One flat field, headline flush left, vertically centred. Nothing else. */
export default function StatementSlide({ slide }: {slide: Slide;}) {
  const rootRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const size = useFitText(
    rootRef,
    textRef,
    (w, h) => ({ width: w * 0.92, height: h - w * 0.08 - 36 }),
    slide.id
  );

  return (
    <section
      ref={rootRef}
      className="absolute inset-0 flex items-center"
      style={{ "--slide-accent": colorVar[slide.accent] } as CSSProperties} data-oid="9b97e3a881" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-style-dynamic="--slide-accent">
      
      <h1
        ref={textRef}
        className="deck-display relative z-10 px-[var(--deck-margin)]"
        style={{ fontSize: size ? `${size}px` : "12cqw" }} data-oid="d7938c51fd" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-style-dynamic="fontSize">
        
        {slide.headline.map((line, i) =>
        <span key={i} className="deck-mask" data-oid="adc066a552" data-oid-shared="true">
            <span
            data-fit-line
            className="deck-rise whitespace-nowrap"
            style={{ "--delay": `${i * 70}ms` } as CSSProperties} data-oid="bbac4b3474" data-oid-shared="true" data-oid-style-dynamic="--delay">
            
              {line.split(" ").map((word, j) =>
            <Fragment key={j}>
                  {j > 0 ? " " : null}
                  <span className="deck-word" data-oid="ed203389cf" data-oid-shared="true">{word}</span>
                </Fragment>
            )}
            </span>
          </span>
        )}
      </h1>
      <FollowCircle />
    </section>);

}
import { useRef, type CSSProperties } from "react";
import type { Slide } from "../../data/slides";
import { useFitText } from "../../lib/useFitText";

/** One word, enormous, over a full-bleed photograph. Outer letters may clip. */
export default function CoverSlide({ slide }: {slide: Slide;}) {
  const rootRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const word = slide.headline[0];
  const size = useFitText(rootRef, textRef, (w, h) => ({ width: w * 1.025, height: h * 0.6 }), slide.id);

  return (
    <section ref={rootRef} className="absolute inset-0 overflow-hidden bg-foreground" data-oid="8721b7b2dc" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#c4cdd2]" data-oid="8771a7eacb" />
      <div className="deck-photo absolute inset-x-0 top-[8%] bottom-0 bg-[#c4cdd2]" data-oid="8a1819aa38" data-oid-text-editable="false" data-oid-text-source="expression:4ea483655b05|element:div">
        {slide.image &&
        <img
          src={slide.image.src}
          alt={slide.image.alt}
          className="deck-drift h-full w-full object-cover object-top"
          onError={(event) => {
            event.currentTarget.hidden = true;
          }} data-oid="8485a42cc2" />

        }
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[12%] bg-gradient-to-b from-[#c4cdd2] to-transparent" data-oid="d8e7e47905" />
      </div>
      <h1
        ref={textRef}
        aria-label={word}
        className="deck-display relative z-10 -ml-[1.25%] pt-[3.2%] text-secondary"
        style={{ fontSize: size ? `${size}px` : "24cqw" }} data-oid="874f57ddd9" data-oid-style-dynamic="fontSize">
        
        <span data-fit-line aria-hidden="true" className="inline-block whitespace-nowrap" data-oid="c9199e49ce">
          {word.split("").map((ch, i) =>
          <span key={i} className="deck-mask-inline" data-oid="a6a72543ca" data-oid-shared="true">
              <span className="deck-rise" style={{ "--dur": "200ms", "--delay": `${120 + i * 25}ms` } as CSSProperties} data-oid="ba776abd2f" data-oid-shared="true" data-oid-style-dynamic="--delay">
                {ch}
              </span>
            </span>
          )}
        </span>
      </h1>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 border-secondary" style={{ borderWidth: "1.1cqw" }} data-oid="e2db9aa3db" />
    </section>);

}
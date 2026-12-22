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
    (w, h) =>
    w < 768 ?
    // Phones: headline spans the full width above the photo, which drops to the lower part of the screen.
    { width: w * 0.92, height: slide.image ? h * 0.42 : h - w * 0.08 - 96 } :
    { width: w * (slide.image ? 0.6 : 0.92), height: h - w * 0.08 - 36 },
    slide.id
  );

  return (
    <section
      ref={rootRef}
      className="absolute inset-0 flex items-center max-md:items-start max-md:pt-[calc(var(--deck-margin)*3)]"
      style={{ "--slide-accent": colorVar[slide.accent] } as CSSProperties}>
      
      <h1
        ref={textRef}
        className="deck-display relative z-10 px-[var(--deck-margin)]"
        style={{ fontSize: size ? `${size}px` : "12cqw" }}>
        
        {slide.headline.map((line, i) =>
        <span key={i} className="deck-mask">
            <span
            data-fit-line
            className="deck-rise whitespace-nowrap"
            style={{ "--delay": `${i * 70}ms` } as CSSProperties}>
            
              {line.split(" ").map((word, j) =>
            <Fragment key={j}>
                  {j > 0 ? " " : null}
                  <span className="deck-word">{word}</span>
                </Fragment>
            )}
            </span>
          </span>
        )}
      </h1>
      {slide.image &&
      <figure className="absolute bottom-[var(--deck-margin)] right-[var(--deck-margin)] top-[var(--deck-margin)] w-[30%] overflow-hidden bg-foreground max-md:bottom-[calc(var(--deck-margin)+64px)] max-md:left-[var(--deck-margin)] max-md:top-auto max-md:h-[36%] max-md:w-auto">
          <img
          src={slide.image.src}
          alt={slide.image.alt}
          className="deck-drift h-full w-full object-cover"
          onError={(event) => {
            event.currentTarget.hidden = true;
          }} />
          <figcaption className="absolute bottom-0 left-0 bg-foreground px-[0.8cqw] py-[0.4cqw] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-background max-md:px-[6px] max-md:py-[3px] max-md:text-[12px]">
            {slide.image.caption}
          </figcaption>
        </figure>
      }
      <FollowCircle />
    </section>);

}
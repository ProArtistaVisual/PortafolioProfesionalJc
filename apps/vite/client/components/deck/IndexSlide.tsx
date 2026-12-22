import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { slides, type Slide } from "../../data/slides";
import { useFitText } from "../../lib/useFitText";
import { useFinePointer } from "../../lib/useMedia";
import { useDeck } from "./deckContext";
import CountUp from "./CountUp";
import SlideThumb from "./SlideThumb";

/** White field; narrow number column, label column, stacked at 0.85 as a solid mass. */
export default function IndexSlide({ slide }: {slide: Slide;}) {
  const { go } = useDeck();
  const fine = useFinePointer();
  const rows = slides.filter((s) => s.contentsLabel);
  const rootRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLOListElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<Slide | null>(null);
  const size = useFitText(
    rootRef,
    textRef,
    (w, h) =>
    w < 768 ?
    // Phones: photo hidden, number column narrowed so the labels get the width.
    { width: w * 0.92 * (1 - 0.18), height: h - w * 0.08 - 96 } :
    { width: w * (slide.image ? 0.6 : 0.92) * (1 - 0.337), height: h - w * 0.08 - 40 },
    slide.id
  );

  const place = (x: number, y: number) => {
    if (thumbRef.current) thumbRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  useEffect(() => {
    if (!hovered) return;
    const onMove = (e: PointerEvent) => place(e.clientX + 28, e.clientY + 20);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [hovered]);

  const onEnter = (row: Slide, e: MouseEvent) => {
    place(e.clientX + 28, e.clientY + 20);
    setHovered(row);
  };
  const onFocus = (row: Slide, e: FocusEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    place(r.right - 200, r.top);
    setHovered(row);
  };

  return (
    <section ref={rootRef} className="absolute inset-0 px-[var(--deck-margin)] pt-[var(--deck-margin)]">
      <h1 className="sr-only">Contenido</h1>
      {slide.image &&
      <figure className="absolute bottom-[var(--deck-margin)] right-[var(--deck-margin)] top-[var(--deck-margin)] w-[30%] overflow-hidden bg-foreground max-md:hidden">
          <img
          src={slide.image.src}
          alt={slide.image.alt}
          className="h-full w-full object-cover"
          onError={(event) => {
            event.currentTarget.hidden = true;
          }} />
          <figcaption className="absolute bottom-0 left-0 bg-foreground px-[0.8cqw] py-[0.4cqw] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-background">
            {slide.image.caption}
          </figcaption>
        </figure>
      }
      <nav aria-label="Contenido" className={slide.image ? "relative w-[64%] max-md:w-full" : "relative"}>
        <ol ref={textRef} className="deck-display" style={{ fontSize: size ? `${size}px` : "8cqw" }}>
          {rows.map((row, i) =>
          <li key={row.id}>
              <Link
              to={row.route}
              onClick={(e) => {
                e.preventDefault();
                go(row.route);
              }}
              onMouseEnter={(e) => onEnter(row, e)}
              onMouseLeave={() => setHovered(null)}
              onFocus={(e) => onFocus(row, e)}
              onBlur={() => setHovered(null)}
              className="group relative flex w-full items-baseline text-foreground outline-none">
              
                <span
                aria-hidden="true"
                className="absolute inset-y-0 -left-[var(--deck-margin)] -right-[var(--deck-margin)] origin-left scale-x-0 bg-foreground transition-transform duration-[220ms] ease-[var(--ease-out)] group-hover:scale-x-100 group-focus-visible:scale-x-100" />
              
                <span className="relative w-[33.7%] max-md:w-[18%] shrink-0 transition-[transform,color] duration-[220ms] ease-[var(--ease-out)] group-hover:translate-x-[24px] group-hover:text-background group-focus-visible:translate-x-[24px] group-focus-visible:text-background">
                  <CountUp to={parseInt(row.number, 10)} duration={400} delay={i * 40} pad={2} />
                </span>
                <span className="deck-mask-x relative">
                  <span
                  data-fit-line
                  className="deck-wipe-x whitespace-nowrap transition-colors duration-[120ms] group-hover:text-background group-hover:delay-[80ms] group-focus-visible:text-background"
                  style={{ "--delay": `${i * 40}ms` } as CSSProperties}>
                  
                    {row.contentsLabel}
                  </span>
                </span>
                <span className="sr-only">
                  {` — diapositiva ${row.number}: ${row.headline.join(" ")}`}
                </span>
              </Link>
            </li>
          )}
        </ol>
      </nav>
      {hovered && fine &&
      <div
        ref={thumbRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-30 w-[180px]"
        style={{ transition: "transform var(--dur-cursor) var(--ease-spring)" }}>
        
          <SlideThumb slide={hovered} />
        </div>
      }
    </section>);

}
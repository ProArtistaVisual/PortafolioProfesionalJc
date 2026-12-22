import { useRef, useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import SlideThumb from "../components/deck/SlideThumb";
import { useDeck } from "../components/deck/deckContext";
import { slides, type Slide } from "../data/slides";

export default function Overview() {
  const { go, reduced } = useDeck();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLOListElement>(null);
  const [zoom, setZoom] = useState<{origin: string;scale: number;} | null>(null);

  const open = (e: MouseEvent<HTMLAnchorElement>, slide: Slide) => {
    e.preventDefault();
    const grid = gridRef.current?.getBoundingClientRect();
    const frame = sectionRef.current?.getBoundingClientRect();
    const thumb = e.currentTarget.querySelector("[data-thumb]")?.getBoundingClientRect();
    if (reduced || !grid || !frame || !thumb) {
      go(slide.route, { instant: true });
      return;
    }
    const ox = thumb.left + thumb.width / 2 - grid.left;
    const oy = thumb.top + thumb.height / 2 - grid.top;
    setZoom({ origin: `${ox}px ${oy}px`, scale: frame.width / thumb.width });
    window.setTimeout(() => go(slide.route, { instant: true }), 400);
  };

  return (
    <section ref={sectionRef} className="absolute inset-0 overflow-hidden p-[var(--deck-margin)] text-foreground max-md:overflow-y-auto max-md:pb-[96px]">
      <div className="flex items-baseline justify-between max-md:flex-col max-md:gap-[8px]">
        <h1 className="deck-display" style={{ fontSize: "max(5cqw, 34px)" }}>Vista general</h1>
        <p className="text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]">
          {slides.length} diapositivas — Esc para volver
        </p>
      </div>
      <ol
        ref={gridRef}
        className="mt-[2.4cqw] grid grid-cols-5 gap-x-[1.4cqw] gap-y-[2cqw] max-md:mt-[16px] max-md:grid-cols-2 max-md:gap-x-[10px] max-md:gap-y-[16px]"
        style={{
          transformOrigin: zoom?.origin,
          transform: zoom ? `scale(${zoom.scale})` : undefined,
          transition: "transform var(--dur-route) var(--ease-in-out)"
        }}>
        
        {slides.map((slide, index) =>
        <li key={slide.id} data-index={index}>
            <Link to={slide.route} onClick={(e) => open(e, slide)} className="group block">
              <div data-thumb className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-[1.06] group-focus-visible:scale-[1.06]">
                <SlideThumb slide={slide} />
              </div>
              <span className="mt-[0.8cqw] block text-[12px] font-medium uppercase leading-[1.15] tracking-[0.06em]">
                {slide.number} — {slide.section}
              </span>
            </Link>
          </li>
        )}
      </ol>
    </section>);

}
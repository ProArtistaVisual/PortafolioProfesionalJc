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
    <section ref={sectionRef} className="absolute inset-0 overflow-hidden p-[var(--deck-margin)] text-foreground" data-oid="b18b270676" data-oid-component-root="true">
      <div className="flex items-baseline justify-between" data-oid="2b75ae72a2">
        <h1 className="deck-display" style={{ fontSize: "5cqw" }} data-oid="6d8d5054f5">Overview</h1>
        <p className="text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]" data-oid="38443df4b8" data-oid-text-editable="false" data-oid-text-source="expression:bc90fdcc5bb5|text">
          {slides.length} slides — Esc returns
        </p>
      </div>
      <ol
        ref={gridRef}
        className="mt-[2.4cqw] grid grid-cols-5 gap-x-[1.4cqw] gap-y-[2cqw]"
        style={{
          transformOrigin: zoom?.origin,
          transform: zoom ? `scale(${zoom.scale})` : undefined,
          transition: "transform var(--dur-route) var(--ease-in-out)"
        }} data-oid="ce1bf84b5c" data-oid-style-dynamic="transformOrigin,transform">
        
        {slides.map((slide, index) =>
        <li key={slide.id} data-index={index} data-oid="49c410cb9a" data-oid-shared="true">
            <Link to={slide.route} onClick={(e) => open(e, slide)} className="group block" data-oid="a77e33a7f5" data-oid-shared="true">
              <div data-thumb className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-[1.06] group-focus-visible:scale-[1.06]" data-oid="309d57f5aa" data-oid-shared="true">
                <SlideThumb slide={slide} />
              </div>
              <span className="mt-[0.8cqw] block text-[12px] font-medium uppercase leading-[1.15] tracking-[0.06em]" data-oid="f47158da4e" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:e9f04d3c2027|text|expression:f3c63da155af">
                {slide.number} — {slide.section}
              </span>
            </Link>
          </li>
        )}
      </ol>
    </section>);

}
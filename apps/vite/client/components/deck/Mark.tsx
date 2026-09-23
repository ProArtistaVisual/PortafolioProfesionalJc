import { useRef } from "react";
import { slides } from "../../data/slides";
import { useDeck } from "./deckContext";

/** Circular studio mark, bottom right. Spins 1 turn / 20s, 1 turn / s on hover. */
export default function Mark() {
  const { go } = useDeck();
  const ref = useRef<SVGSVGElement>(null);
  const setRate = (rate: number) => {
    ref.current?.getAnimations().forEach((a) => a.updatePlaybackRate(rate));
  };

  return (
    <button
      type="button"
      aria-label="Back to cover"
      onClick={() => go(slides[0].route, { dir: -1 })}
      onMouseEnter={() => setRate(20)}
      onMouseLeave={() => setRate(1)}
      onFocus={() => setRate(20)}
      onBlur={() => setRate(1)}
      className="absolute bottom-[var(--deck-margin)] right-[var(--deck-margin)] z-20 h-[24px] w-[24px]" data-oid="527b211b46" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      
      <svg ref={ref} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="deck-mark-spin block h-full w-full" aria-hidden="true" data-oid="7b5002e2d3">
        <circle cx="12" cy="12" r="10.6" />
        <path d="M7.4 17.4V11.6a4.6 4.6 0 0 1 9.2 0v5.8" />
        <path d="M7.4 17.4h2.4M14.2 17.4h2.4" />
      </svg>
    </button>);

}
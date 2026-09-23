import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { SlideImage } from "../../../data/slides";
import { signalDrag } from "../deckContext";

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const DOTS = Array.from({ length: 84 }, (_, i) => i);

/** Before/after comparison with a draggable 2px divider. Transform-only clipping. */
export default function BeforeAfter({ image }: {image: SlideImage;}) {
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [pos, setPos] = useState(50);
  const [active, setActive] = useState(false);

  const update = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos(clamp((clientX - r.left) / r.width * 100, 0, 100));
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    setActive(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    update(e.clientX);
    signalDrag(true);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) update(e.clientX);
  };
  const onUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    setActive(false);
    signalDrag(false);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") setPos((p) => clamp(p - step, 0, 100));else
    if (e.key === "ArrowRight" || e.key === "ArrowUp") setPos((p) => clamp(p + step, 0, 100));else
    if (e.key === "Home") setPos(0);else
    if (e.key === "End") setPos(100);else
    return;
    e.preventDefault();
  };

  const glide = active ? "none" : "transform var(--dur-element) var(--ease-out)";

  return (
    <div
      ref={ref}
      data-no-nav
      data-cursor="link"
      className="relative h-full w-full touch-none select-none overflow-hidden bg-background"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp} data-oid="e6bd50502f" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      
      {/* After: the photograph */}
      <div className="absolute inset-0 bg-foreground" data-oid="2922d70309">
        <img
          src={image.src}
          alt={image.alt}
          draggable={false}
          className="h-full w-full object-cover"
          onError={(event) => {
            event.currentTarget.hidden = true;
          }} data-oid="f85608af04" />
        
      </div>
      <p className="absolute right-[1.2cqw] top-[1.2cqw] bg-foreground px-[0.8cqw] py-[0.4cqw] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-background" data-oid="8a3163feb7">
        After — made by hand
      </p>

      {/* Before: generated perfection, revealed from the left */}
      <div className="absolute inset-0 overflow-hidden" style={{ transform: `translate3d(${pos - 100}%, 0, 0)`, transition: glide }} data-oid="419d14dc54" data-oid-style-dynamic="transform,transition">
        <div className="absolute inset-0 bg-foreground" style={{ transform: `translate3d(${100 - pos}%, 0, 0)`, transition: glide }} data-oid="000f19b7d3" data-oid-style-dynamic="transform,transition">
          <div aria-hidden="true" className="grid h-full w-full grid-cols-12 place-items-center p-[2cqw]" data-oid="b66e8157e4">
            {DOTS.map((d) =>
            <span key={d} className="block h-[2.2cqw] w-[2.2cqw] rounded-full bg-background" data-oid="054ab21f00" data-oid-shared="true" />
            )}
          </div>
          <p className="absolute left-[1.2cqw] top-[1.2cqw] bg-background px-[0.8cqw] py-[0.4cqw] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-foreground" data-oid="14a745650b">
            Before — generated
          </p>
        </div>
      </div>

      {/* Divider + handle */}
      <div className="pointer-events-none absolute inset-0" style={{ transform: `translate3d(${pos - 100}%, 0, 0)`, transition: glide }} data-oid="69ed98a853" data-oid-style-dynamic="transform,transition">
        <div className="absolute inset-y-0 right-0 w-[2px] translate-x-1/2 bg-foreground" data-oid="e74440a9bf" />
        <div
          role="slider"
          tabIndex={0}
          aria-label="Compare before and after"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% before, ${100 - Math.round(pos)}% after`}
          onKeyDown={onKey}
          className="pointer-events-auto absolute right-0 top-1/2 flex h-[3.2cqw] w-[3.2cqw] -translate-y-1/2 translate-x-1/2 items-center justify-center bg-foreground text-[18px] font-medium text-background outline-none focus-visible:outline-offset-4" data-oid="d2141295d1">
          
          <span aria-hidden="true" data-oid="066c1f1613">‹›</span>
        </div>
      </div>
    </div>);

}
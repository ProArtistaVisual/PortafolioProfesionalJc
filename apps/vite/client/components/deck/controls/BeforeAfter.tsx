import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { SlideImage } from "../../../data/slides";
import { signalDrag } from "../deckContext";

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Before/after comparison with a draggable 2px divider. Transform-only clipping. */
export default function BeforeAfter({ image, before }: {image: SlideImage;before?: SlideImage;}) {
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
      onPointerCancel={onUp}>
      
      {/* After: the photograph */}
      <div className="absolute inset-0 bg-foreground">
        <img
          src={image.src}
          alt={image.alt}
          draggable={false}
          className="h-full w-full object-cover"
          onError={(event) => {
            event.currentTarget.hidden = true;
          }} />
        
      </div>
      <p className="absolute right-[1.2cqw] top-[1.2cqw] bg-foreground px-[0.8cqw] py-[0.4cqw] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-background">
        {image.caption}
      </p>

      {/* Before: generated perfection, revealed from the left */}
      <div className="absolute inset-0 overflow-hidden" style={{ transform: `translate3d(${pos - 100}%, 0, 0)`, transition: glide }}>
        <div className="absolute inset-0 bg-foreground" style={{ transform: `translate3d(${100 - pos}%, 0, 0)`, transition: glide }}>
          {before &&
          <img
            src={before.src}
            alt={before.alt}
            draggable={false}
            className="h-full w-full object-cover"
            onError={(event) => {
              event.currentTarget.hidden = true;
            }} />
          }
          <p className="absolute left-[1.2cqw] top-[1.2cqw] bg-background px-[0.8cqw] py-[0.4cqw] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-foreground">
            {before?.caption ?? "Antes"}
          </p>
        </div>
      </div>

      {/* Divider + handle */}
      <div className="pointer-events-none absolute inset-0" style={{ transform: `translate3d(${pos - 100}%, 0, 0)`, transition: glide }}>
        <div className="absolute inset-y-0 right-0 w-[2px] translate-x-1/2 bg-foreground" />
        <div
          role="slider"
          tabIndex={0}
          aria-label="Comparar antes y después"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% antes, ${100 - Math.round(pos)}% después`}
          onKeyDown={onKey}
          className="pointer-events-auto absolute right-0 top-1/2 flex h-[3.2cqw] w-[3.2cqw] -translate-y-1/2 translate-x-1/2 items-center justify-center bg-foreground text-[18px] font-medium text-background outline-none focus-visible:outline-offset-4">
          
          <span aria-hidden="true">‹›</span>
        </div>
      </div>
    </div>);

}
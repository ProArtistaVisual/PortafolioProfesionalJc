import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import type { TimelineItem } from "../../../data/slides";
import { signalDrag } from "../deckContext";

interface TimelineProps {
  items: TimelineItem[];
  value: number;
  onChange: (index: number) => void;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Twelve-month horizontal timeline; drag the handle to reveal each window. */
export default function Timeline({ items, value, onChange }: TimelineProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const n = items.length;
  const [pos, setPos] = useState((value + 0.5) / n);
  const [active, setActive] = useState(false);
  const item = items[value];

  const setFromX = (clientX: number) => {
    const r = trackRef.current?.getBoundingClientRect();
    if (!r) return;
    const p = clamp((clientX - r.left) / r.width, 0, 0.9999);
    setPos(p);
    const i = Math.floor(p * n);
    if (i !== value) onChange(i);
  };
  const jump = (i: number) => {
    const next = clamp(i, 0, n - 1);
    setPos((next + 0.5) / n);
    if (next !== value) onChange(next);
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    setActive(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromX(e.clientX);
    signalDrag(true);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) setFromX(e.clientX);
  };
  const onUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    setActive(false);
    signalDrag(false);
    setPos((Math.floor(pos * n) + 0.5) / n);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") jump(value + 1);else
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") jump(value - 1);else
    if (e.key === "Home") jump(0);else
    if (e.key === "End") jump(n - 1);else
    return;
    e.preventDefault();
  };

  return (
    <div data-no-nav className="flex h-full flex-col" data-oid="5c59fee304" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="min-h-0 flex-1" data-oid="cfa6d2bbf3">
        <p className="text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]" data-oid="5da6c3b9db" data-oid-text-editable="false" data-oid-text-source="expression:9a87789b7b6c|text|expression:a58c847cda51|text|expression:d1854cae891e">
          {item.quarter} 2027 — window {value + 1} of {n}
        </p>
        <div key={value} data-oid="9cef2c4d93">
          <h2 className="deck-display mt-[1.6cqw]" style={{ fontSize: "6.4cqw" }} data-oid="91b4e715a2">
            <span className="deck-mask" data-oid="2b205b898b">
              <span className="deck-rise" style={{ "--dur": "260ms" } as CSSProperties} data-oid="672e4a65af" data-oid-style-dynamic="*">
                {item.title}
              </span>
            </span>
          </h2>
          <p className="mt-[1.6cqw] max-w-[40ch] text-[22px] font-normal leading-[1.4]" data-oid="fff599e544">{item.copy}</p>
        </div>
      </div>

      <div
        ref={trackRef}
        data-cursor="link"
        className="relative mt-[1.6cqw] h-[8cqw] touch-none select-none"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp} data-oid="17376a6970">
        
        <ol className="grid h-full grid-cols-12" data-oid="f8c0333e49">
          {items.map((it, i) =>
          <li
            key={it.month}
            data-active={i === value}
            className="flex items-end border-l-2 border-foreground pb-[0.5cqw] pl-[0.5cqw] text-[12px] font-medium uppercase leading-[1.15] tracking-[0.06em] text-foreground transition-colors duration-200 data-[active=true]:bg-foreground data-[active=true]:text-background" data-oid="ff2f349a2c" data-oid-shared="true">
            
              {it.short}
            </li>
          )}
        </ol>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            transform: `translate3d(${pos * 100}%, 0, 0)`,
            transition: active ? "none" : "transform var(--dur-element) var(--ease-out)"
          }} data-oid="216a2f2ce1" data-oid-style-dynamic="transform,transition">
          
          <div className="absolute -top-[1.4cqw] bottom-0 left-0 w-[2px] -translate-x-1/2 bg-primary" data-oid="a35e9507d7" />
          <span className="absolute -top-[3cqw] left-0 -translate-x-1/2 bg-primary px-[0.6cqw] py-[0.3cqw] text-[10px] font-medium uppercase tracking-[0.06em] text-foreground" data-oid="cbc7dbbd08">
            Drag
          </span>
        </div>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Month in 2027"
          aria-valuemin={0}
          aria-valuemax={n - 1}
          aria-valuenow={value}
          aria-valuetext={`${item.month}: ${item.title}. ${item.copy}`}
          onKeyDown={onKey}
          className="absolute inset-0 outline-none focus-visible:outline-offset-4" data-oid="02082d54ea" />
        
      </div>
    </div>);

}
import { useEffect, useRef, useState } from "react";

type Mode = "default" | "link" | "image" | "text" | "drag" | "prev" | "next";

function resolve(target: EventTarget | null, x: number): {mode: Mode;line?: number;} {
  if (!(target instanceof Element)) return { mode: "default" };
  const tagged = target.closest<HTMLElement>("[data-cursor]");
  if (tagged) return { mode: tagged.dataset.cursor as Mode || "default" };
  if (target.closest("a,button,[role='button'],[role='slider'],input,select,textarea,label")) return { mode: "link" };
  const p = target.closest("p");
  if (p) {
    const lh = parseFloat(getComputedStyle(p).lineHeight);
    return { mode: "text", line: Number.isFinite(lh) ? lh : 24 };
  }
  const frame = target.closest<HTMLElement>(".deck-frame[data-nav='true']");
  if (frame) {
    const rect = frame.getBoundingClientRect();
    const right = x - rect.left > rect.width / 2;
    if (right && frame.dataset.canNext === "true") return { mode: "next" };
    if (!right && frame.dataset.canPrev === "true") return { mode: "prev" };
  }
  return { mode: "default" };
}

/** 16px difference-blended dot. Lives in the layout so it survives route changes. */
export default function Cursor() {
  const posRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("default");
  const [line, setLine] = useState(28);
  const [visible, setVisible] = useState(false);
  const dragging = useRef(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (posRef.current) posRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      setVisible(true);
      if (dragging.current) return;
      const next = resolve(e.target, e.clientX);
      setMode(next.mode);
      if (next.line) setLine(next.line);
    };
    const onDrag = (e: Event) => {
      const active = (e as CustomEvent<boolean>).detail;
      dragging.current = active;
      setMode(active ? "drag" : "link");
    };
    const onLeave = () => setVisible(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("deck:drag", onDrag);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deck:drag", onDrag);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={posRef}
      aria-hidden="true"
      className="deck-cursor pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
      style={{
        transition: "transform var(--dur-cursor) var(--ease-spring), opacity var(--dur-cursor) linear",
        opacity: visible ? 1 : 0
      }} data-oid="d2652040b1" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-style-dynamic="opacity">
      
      <div
        data-mode={mode}
        className="deck-cursor-dot absolute -left-[36px] -top-[36px] flex h-[72px] w-[72px] items-center justify-center rounded-full bg-background" data-oid="98482172aa">
        
        <span className="deck-cursor-label deck-cursor-open absolute text-[12px] font-medium tracking-[0.06em] text-foreground" data-oid="aae2c2ec1d">OPEN</span>
        <span className="deck-cursor-label deck-cursor-prev absolute text-[22px] font-medium leading-none text-foreground" data-oid="41ae162b77">←</span>
        <span className="deck-cursor-label deck-cursor-next absolute text-[22px] font-medium leading-none text-foreground" data-oid="20b12cdf2e">→</span>
        <span className="deck-cursor-label deck-cursor-drag absolute text-[28px] font-medium leading-none text-foreground" data-oid="5c3de88f88">‹ ›</span>
      </div>
      <div
        data-mode={mode}
        className="deck-cursor-bar absolute -left-[1px] w-[2px] bg-background"
        style={{ height: `${line}px`, top: `${-line / 2}px` }} data-oid="a4a06584f6" data-oid-style-dynamic="height,top" />
      
    </div>);

}
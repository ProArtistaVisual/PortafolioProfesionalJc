import { useEffect, useRef, type CSSProperties } from "react";

/** Transform driven by --px / --py (−1…1) on an ancestor, scaled by the layer's depth in px. */
export const layerStyle = (depth: number): CSSProperties =>
({
  "--depth": depth,
  transform:
  "translate3d(calc(var(--px, 0) * var(--depth) * -1px), calc(var(--py, 0) * var(--depth) * -1px), 0)"
} as CSSProperties);

/**
 * Soft pointer + scroll parallax. A rAF loop eases two numbers and writes them as CSS
 * variables on the returned element; layers read them via `layerStyle`. Sleeps when settled
 * and honours prefers-reduced-motion.
 */
export function useParallax<T extends HTMLElement = HTMLElement>(smoothing = 0.06) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { x: 0, y: 0, s: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      const ty = Math.max(-1, Math.min(1, target.y * 0.7 + target.s * 0.7));
      current.x += (target.x - current.x) * smoothing;
      current.y += (ty - current.y) * smoothing;
      el.style.setProperty("--px", current.x.toFixed(4));
      el.style.setProperty("--py", current.y.toFixed(4));
      if (Math.abs(target.x - current.x) > 0.001 || Math.abs(ty - current.y) > 0.001) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      wake();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      wake();
    };
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      target.s = max > 0 ? (el.scrollTop / max) * 2 - 1 : 0;
      wake();
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("scroll", onScroll);
    };
  }, [smoothing]);

  return ref;
}

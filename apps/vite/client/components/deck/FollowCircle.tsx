import { useEffect, useRef } from "react";
import { useFinePointer, useReducedMotion } from "../../lib/useMedia";

/** Hard-edged circle (40% of frame height) trailing the cursor at half speed, difference-blended. */
export default function FollowCircle() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const enabled = fine && !reduced;

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!enabled || !el || !parent) return;
    const rect = parent.getBoundingClientRect();
    let tx = rect.width * 0.72;
    let ty = rect.height * 0.62;
    let x = tx;
    let y = ty;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      const cx = r.width / 2;
      const cy = r.height / 2;
      tx = cx + (e.clientX - r.left - cx) * 0.5;
      ty = cy + (e.clientY - r.top - cy) * 0.5;
    };
    const tick = () => {
      if (document.visibilityState === "visible") {
        x += (tx - x) * 0.09;
        y += (ty - y) * 0.09;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="deck-follow pointer-events-none absolute left-0 top-0 z-20 aspect-square h-[40%] rounded-full bg-background mix-blend-difference" data-oid="99d1d6511c" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" />);


}
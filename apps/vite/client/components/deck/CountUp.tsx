import { useEffect, useState } from "react";
import { useReducedMotion } from "../../lib/useMedia";

interface CountUpProps {
  to: number;
  duration: number;
  delay?: number;
  pad?: number;
  decimals?: number;
}

/** Counts from zero on --ease-out; tabular figures so nothing reflows. */
export default function CountUp({ to, duration, delay = 0, pad = 0, decimals = 0 }: CountUpProps) {
  const reduced = useReducedMotion();
  const [value, setValue] = useState(reduced ? to : 0);

  useEffect(() => {
    if (reduced) {
      setValue(to);
      return;
    }
    let raf = 0;
    const start = performance.now() + delay;
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(to * eased);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, duration, delay, reduced]);

  const format = (n: number) => n.toFixed(decimals).padStart(pad, "0");
  return (
    <span className="tabular-nums" data-oid="9e893274eb" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true">
      <span aria-hidden="true" data-oid="028d505038" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{format(value)}</span>
      <span className="sr-only" data-oid="d0f986993c" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{format(to)}</span>
    </span>);

}
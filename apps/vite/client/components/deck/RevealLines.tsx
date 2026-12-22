import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";

interface RevealLinesProps {
  text: string;
  className?: string;
  stagger?: number;
}

/** Splits a paragraph into its rendered lines and reveals them upward, one mask per line. */
export default function RevealLines({ text, className, stagger = 30 }: RevealLinesProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  const [lines, setLines] = useState<string[] | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !el.parentElement) return;
    const compute = () => {
      const parent = el.parentElement;
      if (!parent || el.clientWidth === 0) return;
      const probe = document.createElement("p");
      probe.className = el.className;
      probe.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;margin:0;width:${el.clientWidth}px;`;
      const spans = words.map((word) => {
        const span = document.createElement("span");
        span.textContent = `${word} `;
        probe.appendChild(span);
        return span;
      });
      parent.appendChild(probe);
      const out: string[] = [];
      let top = Number.NaN;
      spans.forEach((span, i) => {
        if (span.offsetTop !== top) {
          out.push(words[i]);
          top = span.offsetTop;
        } else {
          out[out.length - 1] += ` ${words[i]}`;
        }
      });
      probe.remove();
      setLines((prev) => prev && prev.join("|") === out.join("|") ? prev : out);
    };
    compute();
    const observer = new ResizeObserver(compute);
    observer.observe(el);
    document.fonts?.ready.then(compute).catch(() => undefined);
    return () => observer.disconnect();
  }, [words]);

  return (
    <p ref={ref} className={className}>
      {lines ?
      lines.map((line, i) =>
      <span key={i} className="deck-mask">
              <span className="deck-rise" style={{ "--delay": `${120 + i * stagger}ms` } as CSSProperties}>
                {line}
              </span>
            </span>
      ) :
      text}
    </p>);

}
import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import type { Slide } from "../../data/slides";
import { useFitText } from "../../lib/useFitText";

/** One word, enormous, over a full-bleed photograph. Outer letters may clip. */
export default function CoverSlide({ slide }: {slide: Slide;}) {
  const rootRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const word = slide.headline[0];
  const size = useFitText(rootRef, textRef, (w, h) => ({ width: w * 1.025, height: h * 0.6 }), slide.id);
  const letters = word.split("");
  const center = (letters.length - 1) / 2;

  /** Pointer position → --px / --py in the range -1…1, consumed by the parallax layers. */
  const handleMove = (event: PointerEvent<HTMLElement>) => {
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--px", (((event.clientX - rect.left) / rect.width - 0.5) * 2).toFixed(3));
    el.style.setProperty("--py", (((event.clientY - rect.top) / rect.height - 0.5) * 2).toFixed(3));
  };
  const handleLeave = () => {
    rootRef.current?.style.setProperty("--px", "0");
    rootRef.current?.style.setProperty("--py", "0");
  };

  /** Scroll (wheel / trackpad / touch drag / page scroll) → --sy in the range -1…1, easing back to 0 when idle. */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let sy = 0;
    let idle = 0;
    let touchY: number | null = null;
    let lastPageY = window.scrollY;
    const apply = (delta: number) => {
      sy = Math.max(-1, Math.min(1, sy + delta));
      el.style.setProperty("--sy", sy.toFixed(3));
      window.clearTimeout(idle);
      idle = window.setTimeout(() => {
        sy = 0;
        el.style.setProperty("--sy", "0");
      }, 650);
    };
    const onWheel = (e: WheelEvent) => apply(e.deltaY / 500);
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (e: TouchEvent) => {
      const y = e.touches[0]?.clientY;
      if (touchY == null || y == null) return;
      apply((touchY - y) / 300);
      touchY = y;
    };
    const onScroll = () => {
      apply((window.scrollY - lastPageY) / 300);
      lastPageY = window.scrollY;
    };
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(idle);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      ref={rootRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="absolute inset-0 overflow-hidden bg-foreground">
      <div
        className="absolute inset-0 transition-transform duration-[700ms] ease-[var(--ease-out)] will-change-transform"
        style={{ transform: "translate3d(calc(var(--px, 0) * -1.2cqw), calc(var(--py, 0) * -0.8cqw + var(--sy, 0) * -2cqw), 0) scale(1.05)" }}>
      <div
        className="deck-photo absolute inset-x-0 top-[8%] bottom-0"
        style={{
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 6%, #000 18%)",
          maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 6%, #000 18%)",
        }}>
        {slide.image &&
        <img
          src={slide.image.src}
          alt={slide.image.alt}
          className="deck-drift h-full w-full object-cover object-top"
          onError={(event) => {
            event.currentTarget.hidden = true;
          }} />

        }
      </div>
      </div>
      <h1
        ref={textRef}
        aria-label={word}
        className="deck-display relative z-10 -ml-[1.25%] pt-[3.2%] text-secondary"
        style={{ fontSize: size ? `${size}px` : "24cqw" }}>
        
        <span data-fit-line aria-hidden="true" className="inline-block whitespace-nowrap">
          {letters.map((ch, i) => {
            const depth = 1.4 + Math.abs(i - center) * 0.7 + (i % 2) * 0.9;
            return (
              <span
                key={i}
                className="inline-block transition-transform duration-[500ms] ease-[var(--ease-out)] will-change-transform"
                style={{ transform: `translate3d(calc(var(--px, 0) * ${depth}cqw), calc(var(--py, 0) * ${depth * 0.8}cqw + var(--sy, 0) * ${depth * 2.2}cqw), 0)` }}>
                <span className="deck-mask-inline">
                  <span className="deck-rise" style={{ "--dur": "200ms", "--delay": `${120 + i * 25}ms` } as CSSProperties}>
                    {ch}
                  </span>
                </span>
              </span>);
          })}
        </span>
      </h1>
      <div className="absolute bottom-[calc(var(--deck-margin)+56px)] left-[calc(1.1cqw+var(--deck-margin))] z-20 flex flex-col items-start gap-[6px]">
        <p className="bg-secondary px-[12px] pt-[8px] pb-[4px] text-[max(2.6cqw,28px)] font-black uppercase leading-[0.85] tracking-[-0.03em] text-foreground">JULIO CESAR M</p>
        <p className="bg-foreground px-[12px] py-[6px] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-secondary">Artista visual</p>
        <p className="bg-foreground px-[12px] py-[6px] text-[14px] font-medium leading-[1.2] tracking-[0.02em] text-background">
          Trabajos — escribir a{" "}
          <a href="mailto:julio.cesarochoa@yahoo.com.co" className="font-black text-secondary underline underline-offset-[3px] hover:text-primary">julio.cesarochoa@yahoo.com.co</a>
        </p>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 border-secondary" style={{ borderWidth: "1.1cqw" }} />
    </section>);

}
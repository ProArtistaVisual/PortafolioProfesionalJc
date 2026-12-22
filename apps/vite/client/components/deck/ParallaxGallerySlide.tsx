import { useRef, type CSSProperties, type PointerEvent } from "react";
import type { Slide, SlideImage } from "../../data/slides";

/** Depth per photo: how far each layer travels with the pointer (in cqw). */
const DEPTHS = [1.6, -1.1, 2.2, -1.8, 1.2, -2.4];
/** Resting vertical offsets so the poster wall reads staggered. */
const OFFSETS = ["0cqw", "4cqw", "1.2cqw", "5.2cqw", "0.4cqw", "3.4cqw"];

function ParallaxPhoto({ image, index }: {image?: SlideImage;index: number;}) {
  if (!image) return null;
  const depth = DEPTHS[index] ?? 1;
  return (
    <div
      className="min-w-0 flex-1 transition-transform duration-[600ms] ease-[var(--ease-out)] will-change-transform"
      style={{
        marginTop: OFFSETS[index],
        transform: `translate3d(calc(var(--px, 0) * ${depth}cqw), calc(var(--py, 0) * ${depth}cqw), 0)`
      }}>
      <figure className="group relative aspect-[4/5] overflow-hidden bg-foreground">
        <img
          src={image.src}
          alt={image.alt}
          className="absolute inset-[-8%] h-[116%] w-[116%] max-w-none object-cover transition-transform duration-[600ms] ease-[var(--ease-out)]"
          style={{
            transform: `translate3d(calc(var(--px, 0) * ${-depth * 0.9}cqw), calc(var(--py, 0) * ${-depth * 0.9}cqw), 0)`
          }}
          onError={(event) => {
            event.currentTarget.hidden = true;
          }} />
        <figcaption className="absolute bottom-0 left-0 bg-foreground px-[0.8cqw] py-[0.4cqw] text-[12px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-background max-md:px-[4px] max-md:py-[2px] max-md:text-[10px]">
          {image.caption}
        </figcaption>
      </figure>
    </div>);
}

/** Header row + six portrait posters that drift in layered parallax with the pointer. */
export default function ParallaxGallerySlide({ slide }: {slide: Slide;}) {
  const ref = useRef<HTMLElement>(null);
  const g = slide.gallery ?? [];

  const handleMove = (event: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--px", (x * 2).toFixed(3));
    el.style.setProperty("--py", (y * 2).toFixed(3));
  };
  const handleLeave = () => {
    ref.current?.style.setProperty("--px", "0");
    ref.current?.style.setProperty("--py", "0");
  };

  return (
    <section
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="absolute inset-0 flex flex-col p-[var(--deck-margin)] pb-[calc(var(--deck-margin)+48px)] max-md:pb-[calc(var(--deck-margin)+64px)]">
      <div className="flex items-end justify-between gap-[2.4cqw] max-md:flex-col max-md:items-start max-md:gap-[12px]">
        <div>
          <p className="text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]">{slide.trendLabel}</p>
          <h1 className="deck-display mt-[1.4cqw]" style={{ fontSize: "max(5.4cqw, 30px)" }}>
            {slide.headline.map((line, i) =>
            <span key={i} className="deck-mask">
                <span className="deck-rise whitespace-nowrap" style={{ "--delay": `${i * 70}ms` } as CSSProperties}>
                  {line}
                </span>
              </span>
            )}
          </h1>
        </div>
        <p className="max-w-[40ch] text-[20px] font-normal leading-[1.4] max-md:text-[16px]">{slide.body}</p>
      </div>
      <div className="mt-[2.4cqw] flex min-h-0 flex-1 items-start gap-[1.2cqw] max-md:mt-[16px] max-md:grid max-md:grid-cols-3 max-md:content-start max-md:gap-[6px]">
        <ParallaxPhoto image={g[0]} index={0} />
        <ParallaxPhoto image={g[1]} index={1} />
        <ParallaxPhoto image={g[2]} index={2} />
        <ParallaxPhoto image={g[3]} index={3} />
        <ParallaxPhoto image={g[4]} index={4} />
        <ParallaxPhoto image={g[5]} index={5} />
      </div>
    </section>);
}

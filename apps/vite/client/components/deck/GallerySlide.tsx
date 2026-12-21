import type { CSSProperties } from "react";
import type { Slide, SlideImage } from "../../data/slides";

function Photo({ image, className }: {image?: SlideImage;className: string;}) {
  if (!image) return null;
  return (
    <figure className={`group relative min-h-0 overflow-hidden bg-foreground ${className}`}>
      <img
        src={image.src}
        alt={image.alt}
        className="h-full w-full object-cover transition-transform duration-[400ms] ease-[var(--ease-out)] group-hover:scale-[1.03]"
        onError={(event) => {
          event.currentTarget.hidden = true;
        }} />
      <figcaption className="absolute bottom-0 left-0 bg-foreground px-[0.8cqw] py-[0.4cqw] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-background">
        {image.caption}
      </figcaption>
    </figure>);
}

/** Flat field. Title column on the left, four photographs in an asymmetric grid. */
export default function GallerySlide({ slide }: {slide: Slide;}) {
  const g = slide.gallery ?? [];
  return (
    <section className="absolute inset-0 grid grid-cols-4 gap-x-[2.4cqw] p-[var(--deck-margin)] pb-[calc(var(--deck-margin)+48px)]">
      <div className="flex min-h-0 flex-col">
        <p className="text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em]">{slide.trendLabel}</p>
        <h1 className="deck-display mt-[2.2cqw]" style={{ fontSize: "4.6cqw" }}>
          {slide.headline.map((line, i) =>
          <span key={i} className="deck-mask">
              <span className="deck-rise whitespace-nowrap" style={{ "--delay": `${i * 70}ms` } as CSSProperties}>
                {line}
              </span>
            </span>
          )}
        </h1>
        <p className="mt-[1.8cqw] max-w-[52ch] text-[20px] font-normal leading-[1.4]">{slide.body}</p>
      </div>
      <div className="col-span-3 grid min-h-0 grid-cols-3 grid-rows-2 gap-[1cqw]">
        <Photo image={g[0]} className="row-span-2" />
        <Photo image={g[1]} className="" />
        <Photo image={g[2]} className="" />
        <Photo image={g[3]} className="col-span-2" />
      </div>
    </section>);
}

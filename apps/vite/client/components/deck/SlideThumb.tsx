import { cn } from "@vibe/ui";
import { slides, type Slide } from "../../data/slides";
import { fieldBg, fieldText } from "../../styles/tokens";

/** Miniature render of any slide, driven entirely by its content entry. */
export default function SlideThumb({ slide }: {slide: Slide;}) {
  const bg = slide.template === "cover" ? "bg-foreground" : fieldBg[slide.field];
  return (
    <div aria-hidden="true" className={cn("@container relative aspect-video w-full overflow-hidden", bg, fieldText[slide.ink])}>
      {slide.template === "cover" && <CoverThumb slide={slide} />}
      {slide.template === "statement" && <StatementThumb slide={slide} />}
      {slide.template === "index" && <IndexThumb />}
      {slide.template === "detail" && <DetailThumb slide={slide} />}
      {slide.template === "gallery" && <GalleryThumb slide={slide} />}
    </div>);

}

function CoverThumb({ slide }: {slide: Slide;}) {
  const word = slide.headline[0];
  return (
    <>
      {slide.image &&
      <img src={slide.image.src} alt="" className="absolute inset-0 h-full w-full object-cover" onError={(e) => {e.currentTarget.hidden = true;}} />
      }
      <p className="deck-display absolute left-[-1%] top-[3cqw] whitespace-nowrap text-secondary" style={{ fontSize: `${102 / (word.length * 0.56)}cqw` }}>
        {word}
      </p>
      <div className="absolute inset-0 border-secondary" style={{ borderWidth: "1.1cqw" }} />
    </>);

}

function StatementThumb({ slide }: {slide: Slide;}) {
  const longest = Math.max(...slide.headline.map((l) => l.length));
  const size = Math.min(92 / (longest * 0.56), 56.25 * 0.8 / (slide.headline.length * 0.85));
  return (
    <div className="absolute inset-0 flex items-center px-[4cqw]">
      <p className="deck-display" style={{ fontSize: `${size}cqw` }}>
        {slide.headline.map((line, i) =>
        <span key={i} className="block whitespace-nowrap">{line}</span>
        )}
      </p>
    </div>);

}

function IndexThumb() {
  const rows = slides.filter((s) => s.contentsLabel);
  return (
    <ol className="deck-display absolute inset-x-[4cqw] top-[4cqw] text-foreground" style={{ fontSize: "8.4cqw" }}>
      {rows.map((row) =>
      <li key={row.id} className="flex whitespace-nowrap">
          <span className="w-[33.7%]">{row.number}</span>
          <span>{row.contentsLabel}</span>
        </li>
      )}
    </ol>);

}

function GalleryThumb({ slide }: {slide: Slide;}) {
  const g = slide.gallery ?? [];
  return (
    <div className="absolute inset-0 grid grid-cols-4 gap-x-[2.4cqw] p-[4cqw]">
      <p className="deck-display" style={{ fontSize: "4.2cqw" }}>
        {slide.headline.map((line, i) =>
        <span key={i} className="block whitespace-nowrap">{line}</span>
        )}
      </p>
      <div className="col-span-3 grid grid-cols-3 grid-rows-2 gap-[1cqw]">
        {g.slice(0, 4).map((img, i) =>
        <div key={i} className={`relative overflow-hidden bg-foreground ${i === 0 ? "row-span-2" : i === 3 ? "col-span-2" : ""}`}>
            <img src={img.src} alt="" className="absolute inset-0 h-full w-full object-cover" onError={(e) => {e.currentTarget.hidden = true;}} />
          </div>
        )}
      </div>
    </div>);

}

function DetailThumb({ slide }: {slide: Slide;}) {
  return (
    <div className="absolute inset-0 grid grid-cols-3 gap-x-[2.4cqw] p-[4cqw] text-foreground">
      <div>
        <p className="font-medium uppercase" style={{ fontSize: "1.3cqw" }}>{slide.trendLabel}</p>
        <p className="deck-display mt-[2cqw]" style={{ fontSize: "4.2cqw" }}>
          {slide.headline.map((line, i) =>
          <span key={i} className="block whitespace-nowrap">{line}</span>
          )}
        </p>
        <p className="mt-[2cqw] line-clamp-5 leading-[1.4]" style={{ fontSize: "1.3cqw" }}>
          {slide.body ?? slide.roles?.[0]?.copy}
        </p>
      </div>
      <div className="relative col-span-2 bg-foreground">
        {slide.image ?
        <img src={slide.image.src} alt="" className="absolute inset-0 h-full w-full object-cover" onError={(e) => {e.currentTarget.hidden = true;}} /> :

        <p className="deck-display absolute bottom-[2cqw] left-[2cqw] text-background" style={{ fontSize: "5cqw" }}>12 months</p>
        }
      </div>
    </div>);

}
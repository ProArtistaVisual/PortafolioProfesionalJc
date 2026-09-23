import { cn } from "@vibe/ui";
import { slides, type Slide } from "../../data/slides";
import { fieldBg, fieldText } from "../../styles/tokens";

/** Miniature render of any slide, driven entirely by its content entry. */
export default function SlideThumb({ slide }: {slide: Slide;}) {
  const bg = slide.template === "cover" ? "bg-foreground" : fieldBg[slide.field];
  return (
    <div aria-hidden="true" className={cn("@container relative aspect-video w-full overflow-hidden", bg, fieldText[slide.ink])} data-oid="f80180d429" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:df0c921e6cef|expression:ec2b041c1f57|expression:d97132b7b18a|expression:e1f3b100ac43" data-oid-classname-dynamic="true">
      {slide.template === "cover" && <CoverThumb slide={slide} />}
      {slide.template === "statement" && <StatementThumb slide={slide} />}
      {slide.template === "index" && <IndexThumb />}
      {slide.template === "detail" && <DetailThumb slide={slide} />}
    </div>);

}

function CoverThumb({ slide }: {slide: Slide;}) {
  const word = slide.headline[0];
  return (
    <>
      {slide.image &&
      <img src={slide.image.src} alt="" className="absolute inset-0 h-full w-full object-cover" onError={(e) => {e.currentTarget.hidden = true;}} data-oid="b426ddcc50" />
      }
      <p className="deck-display absolute left-[-1%] top-[3cqw] whitespace-nowrap text-secondary" style={{ fontSize: `${102 / (word.length * 0.56)}cqw` }} data-oid="49dd7b682d" data-oid-style-dynamic="fontSize">
        {word}
      </p>
      <div className="absolute inset-0 border-secondary" style={{ borderWidth: "1.1cqw" }} data-oid="41ff21c8fd" />
    </>);

}

function StatementThumb({ slide }: {slide: Slide;}) {
  const longest = Math.max(...slide.headline.map((l) => l.length));
  const size = Math.min(92 / (longest * 0.56), 56.25 * 0.8 / (slide.headline.length * 0.85));
  return (
    <div className="absolute inset-0 flex items-center px-[4cqw]" data-oid="80a8da6c8f" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <p className="deck-display" style={{ fontSize: `${size}cqw` }} data-oid="af2ec8fcc1" data-oid-style-dynamic="fontSize">
        {slide.headline.map((line, i) =>
        <span key={i} className="block whitespace-nowrap" data-oid="7d79ac2cb3" data-oid-shared="true">{line}</span>
        )}
      </p>
    </div>);

}

function IndexThumb() {
  const rows = slides.filter((s) => s.contentsLabel);
  return (
    <ol className="deck-display absolute inset-x-[4cqw] top-[4cqw] text-foreground" style={{ fontSize: "8.4cqw" }} data-oid="59507028ae" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      {rows.map((row) =>
      <li key={row.id} className="flex whitespace-nowrap" data-oid="51e8dd072d" data-oid-shared="true">
          <span className="w-[33.7%]" data-oid="9fe1406b38" data-oid-shared="true">{row.number}</span>
          <span data-oid="0694ca0e84" data-oid-shared="true">{row.contentsLabel}</span>
        </li>
      )}
    </ol>);

}

function DetailThumb({ slide }: {slide: Slide;}) {
  return (
    <div className="absolute inset-0 grid grid-cols-3 gap-x-[2.4cqw] p-[4cqw] text-foreground" data-oid="f3b365f6eb" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div data-oid="974d57e5e9">
        <p className="font-medium uppercase" style={{ fontSize: "1.3cqw" }} data-oid="f0f5d943a8">{slide.trendLabel}</p>
        <p className="deck-display mt-[2cqw]" style={{ fontSize: "4.2cqw" }} data-oid="155eff9091">
          {slide.headline.map((line, i) =>
          <span key={i} className="block whitespace-nowrap" data-oid="698cd6711e" data-oid-shared="true">{line}</span>
          )}
        </p>
        <p className="mt-[2cqw] line-clamp-5 leading-[1.4]" style={{ fontSize: "1.3cqw" }} data-oid="3ce7577dd0">
          {slide.body ?? slide.roles?.[0]?.copy}
        </p>
      </div>
      <div className="relative col-span-2 bg-foreground" data-oid="f6743a730c">
        {slide.image ?
        <img src={slide.image.src} alt="" className="absolute inset-0 h-full w-full object-cover" onError={(e) => {e.currentTarget.hidden = true;}} data-oid="a20293b6ab" /> :

        <p className="deck-display absolute bottom-[2cqw] left-[2cqw] text-background" style={{ fontSize: "5cqw" }} data-oid="5e9c2ad483">12 months</p>
        }
      </div>
    </div>);

}
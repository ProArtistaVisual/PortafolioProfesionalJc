import { useRef, useState } from "react";
import { deck, slides } from "../../data/slides";
import { useDeck } from "./deckContext";

/** Fixed furniture, bottom left. Rendered once by the layout. */
export default function Footer() {
  const { current, index, isOverview, go } = useDeck();
  const [open, setOpen] = useState(false);
  const timer = useRef<number>();

  const show = () => {
    window.clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), 400);
  };

  if (current?.template === "cover") {
    return (
      <div className="absolute inset-x-0 bottom-[var(--deck-margin)] z-20 text-[9px] font-medium uppercase leading-[1.15] tracking-[0.06em]" data-oid="a6bf7378d5" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
        <p className="absolute bottom-0 left-[var(--deck-margin)]" data-oid="104ff84c63" data-oid-text-editable="false" data-oid-text-source="expression:6acd2275db14|element:br|expression:a961f43dba25">
          {deck.title}
          <br data-oid="2f4e96abe5" />
          {deck.audience}
        </p>
        <p className="absolute bottom-0 left-[33.5%]" data-oid="bac2f02842" data-oid-text-editable="false" data-oid-text-source="expression:37e161d630aa|element:br|element:time">
          {deck.dateIntro}
          <br data-oid="35b8db17cb" />
          <time dateTime="2026-09-23" data-oid="7cebecf804">{deck.date}</time>
        </p>
        <p className="absolute bottom-0 left-[62.5%]" data-oid="ccc1eda1e3" data-oid-text-editable="false" data-oid-text-source="expression:65cd9561fd3f|element:br|expression:281115e940e1">
          {deck.presenterIntro}
          <br data-oid="71ca483e52" />
          {deck.presenter}
        </p>
      </div>);

  }

  return (
    <div
      className="absolute bottom-[var(--deck-margin)] left-[var(--deck-margin)] z-20 text-[9px] font-medium uppercase leading-[1.15] tracking-[0.06em]"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide} data-oid="443fe988c7" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      
      <div className="flex items-end gap-[12px]" data-oid="9abf3fbdfa">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="deck-ticks"
          onClick={() => setOpen((o) => !o)}
          className="text-[9px] font-medium uppercase leading-[1.15] tracking-[0.06em]" data-oid="392faf3723">
          
          {isOverview ? "Overview" : `Page ${current?.number ?? "—"}`}
        </button>
        <ol
          id="deck-ticks"
          aria-label="Jump to slide"
          data-open={open}
          className="pointer-events-none flex h-[18px] origin-left scale-x-0 items-end gap-[4px] opacity-0 transition-[transform,opacity] duration-200 ease-[var(--ease-out)] data-[open=true]:pointer-events-auto data-[open=true]:scale-x-100 data-[open=true]:opacity-100" data-oid="0867e3ac15">
          
          {slides.map((s, i) =>
          <li key={s.id} data-oid="8300a379b8" data-oid-shared="true" data-oid-instance-targetable="true">
              <button
              type="button"
              tabIndex={open ? 0 : -1}
              data-current={i === index}
              aria-current={i === index ? "page" : undefined}
              aria-label={`Slide ${s.number}: ${s.section}`}
              onClick={() => go(s.route)}
              className="group flex h-[18px] w-[8px] items-end justify-center" data-oid="2380add62a" data-oid-shared="true" data-oid-instance-targetable="true">
              
                <span className="block h-[18px] w-[2px] origin-bottom scale-y-[0.3333] bg-current transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-y-100 group-data-[current=true]:scale-y-100" data-oid="ed8dda23e5" data-oid-shared="true" data-oid-instance-targetable="true" />
              </button>
            </li>
          )}
        </ol>
      </div>
      <p data-oid="ddeff9827b">{isOverview ? "All slides" : current?.section}</p>
      <p data-oid="e9638d5a92">{deck.title}</p>
    </div>);

}
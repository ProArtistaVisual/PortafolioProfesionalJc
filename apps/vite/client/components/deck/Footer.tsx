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
      <div className="absolute inset-x-0 bottom-[var(--deck-margin)] z-20 text-[9px] font-medium uppercase leading-[1.15] tracking-[0.06em] max-md:flex max-md:flex-col max-md:items-start max-md:gap-[6px] max-md:px-[var(--deck-margin)] max-md:text-[11px]">
        <p className="absolute bottom-0 left-[var(--deck-margin)] max-md:static bg-foreground px-[6px] py-[4px] text-background">
          {deck.title}
          <br />
          {deck.audience}
        </p>
        <p className="absolute bottom-0 left-[33.5%] max-md:static bg-foreground px-[6px] py-[4px] text-background">
          {deck.dateIntro}
          <br />
          <time dateTime="2026-09-23">{deck.date}</time>
        </p>
        <p className="absolute bottom-0 left-[62.5%] max-md:static bg-foreground px-[6px] py-[4px] text-background">
          {deck.presenterIntro}
          <br />
          {deck.presenter}
        </p>
      </div>);

  }

  return (
    <div
      className="absolute bottom-[var(--deck-margin)] left-[var(--deck-margin)] z-20 text-[9px] font-medium uppercase leading-[1.15] tracking-[0.06em] max-md:right-[calc(var(--deck-margin)+36px)] max-md:text-[11px]"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}>
      
      <div className="flex items-end gap-[12px]">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="deck-ticks"
          onClick={() => setOpen((o) => !o)}
          className="text-[9px] font-medium uppercase leading-[1.15] tracking-[0.06em] max-md:text-[11px]">
          
          {isOverview ? "Vista general" : `Página ${current?.number ?? "—"}`}
        </button>
        <ol
          id="deck-ticks"
          aria-label="Ir a diapositiva"
          data-open={open}
          className="pointer-events-none flex h-[18px] origin-left scale-x-0 items-end gap-[4px] opacity-0 transition-[transform,opacity] duration-200 ease-[var(--ease-out)] data-[open=true]:pointer-events-auto data-[open=true]:scale-x-100 data-[open=true]:opacity-100">
          
          {slides.map((s, i) =>
          <li key={s.id}>
              <button
              type="button"
              tabIndex={open ? 0 : -1}
              data-current={i === index}
              aria-current={i === index ? "page" : undefined}
              aria-label={`Slide ${s.number}: ${s.section}`}
              onClick={() => go(s.route)}
              className="group flex h-[18px] w-[8px] items-end justify-center">
              
                <span className="block h-[18px] w-[2px] origin-bottom scale-y-[0.3333] bg-current transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-y-100 group-data-[current=true]:scale-y-100" />
              </button>
            </li>
          )}
        </ol>
      </div>
      <p>{isOverview ? "Todas las diapositivas" : current?.section}</p>
      <p>{deck.title}</p>
    </div>);

}
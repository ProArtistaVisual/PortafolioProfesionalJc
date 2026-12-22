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
      <div className="absolute inset-x-0 bottom-0 z-20 grid grid-cols-3 gap-x-[2.4cqw] px-[var(--deck-margin)] pb-[1.8cqw] pt-[1.4cqw] pr-[calc(var(--deck-margin)+48px)] text-background max-md:grid-cols-1 max-md:gap-y-[12px] max-md:pb-[20px] max-md:pt-[16px]">
        <div className="border-t-[3px] border-secondary pt-[8px]">
          <p className="w-fit bg-foreground/90 px-[8px] py-[4px] text-[11px] font-medium uppercase leading-[1.15] tracking-[0.06em] text-background">{deck.audience}</p>
          <p className="mt-[4px] w-fit bg-foreground/90 px-[8px] py-[6px] text-[20px] font-black uppercase leading-[1] tracking-[-0.01em] max-md:text-[16px]">{deck.title}</p>
        </div>
        <div className="border-t-[3px] border-secondary pt-[8px]">
          <p className="w-fit bg-foreground/90 px-[8px] py-[4px] text-[11px] font-medium uppercase leading-[1.15] tracking-[0.06em] text-background">{deck.dateIntro}</p>
          <p className="mt-[4px] w-fit bg-foreground/90 px-[8px] py-[6px] text-[20px] font-black uppercase leading-[1] tracking-[-0.01em] max-md:text-[16px]">
            <time dateTime="2026-09-23">{deck.date}</time>
          </p>
        </div>
        <div className="border-t-[3px] border-secondary pt-[8px]">
          <p className="w-fit bg-foreground/90 px-[8px] py-[4px] text-[11px] font-medium uppercase leading-[1.15] tracking-[0.06em] text-background">{deck.presenterIntro}</p>
          <p className="mt-[4px] w-fit bg-foreground/90 px-[8px] py-[6px] text-[20px] font-black uppercase leading-[1] tracking-[-0.01em] max-md:text-[16px]">{deck.presenter}</p>
        </div>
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
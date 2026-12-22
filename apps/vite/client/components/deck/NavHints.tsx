import { ArrowLeft, ArrowRight } from "lucide-react";

type Side = "left" | "right" | null;

/**
 * Quiet wayfinding: hairline arrows at the left/right edges that brighten when
 * the pointer is over that half, plus a tiny keyboard hint beside the mark.
 */
export default function NavHints({ side, canPrev, canNext }: {side: Side;canPrev: boolean;canNext: boolean;}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
      {canPrev &&
      <div
        data-active={side === "left"}
        className="absolute left-[calc(var(--deck-margin)*0.35)] top-1/2 flex -translate-y-1/2 items-center gap-[8px] opacity-25 transition-[opacity,transform] duration-200 ease-[var(--ease-out)] data-[active=true]:-translate-x-[4px] data-[active=true]:opacity-80">
          <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.5} />
        </div>
      }
      {canNext &&
      <div
        data-active={side === "right"}
        className="absolute right-[calc(var(--deck-margin)*0.35)] top-1/2 flex -translate-y-1/2 items-center gap-[8px] opacity-25 transition-[opacity,transform] duration-200 ease-[var(--ease-out)] data-[active=true]:translate-x-[4px] data-[active=true]:opacity-80">
          <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.5} />
        </div>
      }
      <p className="absolute bottom-[calc(var(--deck-margin)+6px)] right-[calc(var(--deck-margin)+40px)] flex items-center gap-[6px] text-[9px] font-medium uppercase leading-[1.15] tracking-[0.06em] opacity-60 max-md:hidden">
        <kbd className="inline-flex h-[14px] min-w-[14px] items-center justify-center border border-current px-[2px] font-[inherit] text-[9px] leading-none">←</kbd>
        <kbd className="inline-flex h-[14px] min-w-[14px] items-center justify-center border border-current px-[2px] font-[inherit] text-[9px] leading-none">→</kbd>
        <span>or click either side</span>
      </p>
    </div>);

}

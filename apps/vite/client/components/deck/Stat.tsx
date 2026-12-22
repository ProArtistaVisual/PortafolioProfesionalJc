import type { SlideStat } from "../../data/slides";
import CountUp from "./CountUp";

/** Supporting number. Hover or focus slides its source line up from underneath. */
export default function Stat({ stat }: {stat: SlideStat;}) {
  return (
    <div tabIndex={0} data-cursor="link" className="group mt-auto pt-[1.4cqw]">
      <p className="deck-display tabular-nums" style={{ fontSize: "max(8cqw, 44px)" }}>
        {stat.prefix}
        <CountUp to={stat.value} duration={600} delay={150} decimals={stat.decimals ?? 0} />
        {stat.suffix}
      </p>
      <div className="overflow-hidden">
        <p className="translate-y-full pt-[4px] text-[9px] max-md:text-[11px] font-medium uppercase leading-[1.15] tracking-[0.06em] transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-y-0 group-focus-visible:translate-y-0">
          {stat.source}
        </p>
      </div>
      <p className="mt-[0.6cqw] max-w-[34ch] text-[16px] font-medium leading-[1.3] max-md:text-[14px]">{stat.label}</p>
    </div>);

}
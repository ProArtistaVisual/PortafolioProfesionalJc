import type { SlideStat } from "../../data/slides";
import CountUp from "./CountUp";

/** Supporting number. Hover or focus slides its source line up from underneath. */
export default function Stat({ stat }: {stat: SlideStat;}) {
  return (
    <div tabIndex={0} data-cursor="link" className="group mt-auto pt-[1.4cqw]" data-oid="5d453e2261" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <p className="deck-display tabular-nums" style={{ fontSize: "8cqw" }} data-oid="6bf85fe628" data-oid-text-editable="false">
        {stat.prefix}
        <CountUp to={stat.value} duration={600} delay={150} decimals={stat.decimals ?? 0} />
        {stat.suffix}
      </p>
      <div className="overflow-hidden" data-oid="d0c31babd8">
        <p className="translate-y-full pt-[4px] text-[9px] font-medium uppercase leading-[1.15] tracking-[0.06em] transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-y-0 group-focus-visible:translate-y-0" data-oid="8c867d6a02">
          {stat.source}
        </p>
      </div>
      <p className="mt-[0.6cqw] max-w-[34ch] text-[16px] font-medium leading-[1.3]" data-oid="bc84962d80">{stat.label}</p>
    </div>);

}
import { useRef, useState } from "react";
import type { RoleCopy } from "../../../data/slides";
import { useReducedMotion } from "../../../lib/useMedia";

/** Role filters: selecting wipes the copy out left and the replacement in from the right. */
export default function RoleFilters({ roles }: {roles: RoleCopy[];}) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");
  const timer = useRef<number>();

  const select = (i: number) => {
    if (i === active) return;
    setActive(i);
    window.clearTimeout(timer.current);
    if (reduced) {
      setShown(i);
      return;
    }
    setPhase("out");
    timer.current = window.setTimeout(() => {
      setShown(i);
      setPhase("in");
    }, 150);
  };

  const phaseClass = phase === "out" ? "deck-role-out" : phase === "in" ? "deck-role-in" : "";
  const buttonClass =
  "-ml-[2px] border-2 border-foreground bg-background px-[1cqw] py-[0.5cqw] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-foreground transition-colors duration-200 first:ml-0 hover:bg-secondary aria-pressed:bg-foreground aria-pressed:text-background";

  return (
    <div className="mt-[1.8cqw]" data-oid="f7fe30fa15" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div role="group" aria-label="View by role" className="flex" data-oid="487700932d">
        <button type="button" aria-pressed={active === 0} onClick={() => select(0)} className={buttonClass} data-oid="a4a9282cee" data-oid-classname-dynamic="true">
          {roles[0]?.role}
        </button>
        <button type="button" aria-pressed={active === 1} onClick={() => select(1)} className={buttonClass} data-oid="d94a6013d5" data-oid-classname-dynamic="true">
          {roles[1]?.role}
        </button>
        <button type="button" aria-pressed={active === 2} onClick={() => select(2)} className={buttonClass} data-oid="581cb31774" data-oid-classname-dynamic="true">
          {roles[2]?.role}
        </button>
      </div>
      <div className="mt-[1.4cqw] overflow-hidden" aria-live="polite" data-oid="a195fc49a9">
        <p
          key={shown}
          className={`max-w-[52ch] text-[20px] font-normal leading-[1.4] ${phaseClass}`}
          onAnimationEnd={() => phase === "in" && setPhase("idle")} data-oid="9c231fc359" data-oid-classname-dynamic="true">
          
          {roles[shown]?.copy}
        </p>
      </div>
    </div>);

}
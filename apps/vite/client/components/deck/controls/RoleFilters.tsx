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
  "-ml-[2px] border-2 border-foreground bg-background px-[1cqw] py-[0.5cqw] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-foreground transition-colors duration-200 first:ml-0 hover:bg-secondary aria-pressed:bg-foreground aria-pressed:text-background max-md:px-[10px] max-md:py-[8px] max-md:text-[12px]";

  return (
    <div className="mt-[1.8cqw]">
      <div role="group" aria-label="Ver por rol" className="flex max-md:flex-wrap">
        <button type="button" aria-pressed={active === 0} onClick={() => select(0)} className={buttonClass}>
          {roles[0]?.role}
        </button>
        <button type="button" aria-pressed={active === 1} onClick={() => select(1)} className={buttonClass}>
          {roles[1]?.role}
        </button>
        <button type="button" aria-pressed={active === 2} onClick={() => select(2)} className={buttonClass}>
          {roles[2]?.role}
        </button>
      </div>
      <div className="mt-[1.4cqw] overflow-hidden" aria-live="polite">
        <p
          key={shown}
          className={`max-w-[52ch] text-[20px] font-normal leading-[1.4] max-md:text-[16px] ${phaseClass}`}
          onAnimationEnd={() => phase === "in" && setPhase("idle")}>
          
          {roles[shown]?.copy}
        </p>
      </div>
    </div>);

}
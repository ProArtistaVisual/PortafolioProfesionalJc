import { cn } from "@vibe/ui";
import { fieldBg, type Field } from "../../styles/tokens";

export interface WipeState {
  key: number;
  phase: "black" | "wipe";
  color: Field;
  dir: 1 | -1;
}

/** Hard-edged color wipe drawn above both pages; covers the route swap. */
export default function Transition({ wipe }: {wipe: WipeState | null;}) {
  if (!wipe) return null;
  return (
    <div
      key={wipe.key}
      aria-hidden="true"
      className={cn(
        "deck-wipe-overlay pointer-events-none absolute inset-0 z-40",
        fieldBg[wipe.color],
        wipe.phase === "wipe" && (wipe.dir > 0 ? "deck-wipe-from-right" : "deck-wipe-from-left")
      )} data-oid="769ca638a3" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-classname-dynamic="true" />);


}
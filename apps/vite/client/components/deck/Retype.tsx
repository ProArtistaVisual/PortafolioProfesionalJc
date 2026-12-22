import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../lib/useMedia";

/** Deletes back to the shared prefix, then types the new text. */
export default function Retype({ text }: {text: string;}) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(text);
  const target = useRef(text);

  useEffect(() => {
    target.current = text;
    if (reduced) {
      setShown(text);
      return;
    }
    const id = window.setInterval(() => {
      setShown((cur) => {
        const t = target.current;
        if (cur === t) {
          window.clearInterval(id);
          return cur;
        }
        if (!t.startsWith(cur)) return cur.slice(0, -1);
        return t.slice(0, cur.length + 1);
      });
    }, 32);
    return () => window.clearInterval(id);
  }, [text, reduced]);

  return (
    <span className="block whitespace-nowrap">
      {shown || " "}
      <span aria-hidden="true" className="deck-caret">_</span>
    </span>);

}
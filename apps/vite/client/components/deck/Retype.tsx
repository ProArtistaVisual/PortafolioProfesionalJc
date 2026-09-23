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
    <span className="block whitespace-nowrap" data-oid="cf1c91ea79" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-text-editable="false" data-oid-text-source="expression:991abd1fe412|element:span">
      {shown || " "}
      <span aria-hidden="true" className="deck-caret" data-oid="ce9299135c">_</span>
    </span>);

}
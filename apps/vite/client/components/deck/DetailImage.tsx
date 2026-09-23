import { useEffect, useState } from "react";
import type { SlideImage } from "../../data/slides";

/** Detail media: scales 1.03 on hover, caption strip slides up. Click opens it full frame. */
export default function DetailImage({ image }: {image: SlideImage;}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open]);

  return (
    <>
      <button
        type="button"
        data-cursor="image"
        onClick={() => setOpen(true)}
        className="group relative block h-full w-full overflow-hidden bg-foreground text-left" data-oid="67676dccff">
        
        <img
          src={image.src}
          alt={image.alt}
          className="h-full w-full object-cover transition-transform duration-[400ms] ease-[var(--ease-out)] group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
          onError={(event) => {
            event.currentTarget.hidden = true;
          }} data-oid="ebccec28ad" />
        
        <span className="absolute inset-x-0 bottom-0 block translate-y-full bg-foreground px-[1.2cqw] py-[0.9cqw] text-[14px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-background transition-transform duration-[240ms] ease-[var(--ease-out)] group-hover:translate-y-0 group-focus-visible:translate-y-0" data-oid="18b60229d0">
          {image.caption}
        </span>
      </button>
      {open &&
      <div data-no-nav className="fixed inset-0 z-[60] bg-foreground" data-oid="fd05edafd5">
          <button type="button" onClick={() => setOpen(false)} className="block h-full w-full" aria-label="Close image" data-oid="07bcdfc090">
            <img src={image.src} alt={image.alt} className="h-full w-full object-contain" data-oid="7c1419a6df" />
          </button>
          <p className="pointer-events-none absolute bottom-[3%] left-[3%] text-[14px] font-medium uppercase tracking-[0.02em] text-background" data-oid="5747e14a50" data-oid-text-editable="false" data-oid-text-source="expression:ea1220603ffe|text">
            {image.caption} — click or Esc to close
          </p>
        </div>
      }
    </>);

}
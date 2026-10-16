import {
  Suspense,
  startTransition,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type TouchEvent } from
"react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@vibe/ui";
import { deck, overviewRoute, slideIndexByPath, slides } from "../../data/slides";
import { pageIdForPath, prefetchPage } from "../../data/pageLoaders";
import { deckVars, duration, fieldBg, fieldText, type Field } from "../../styles/tokens";
import { useFinePointer, useReducedMotion } from "../../lib/useMedia";
import { DeckContext, type DeckApi, type GoOptions } from "./deckContext";
import Transition, { type WipeState } from "./Transition";
import Footer from "./Footer";
import Mark from "./Mark";
import Cursor from "./Cursor";
import NavHints from "./NavHints";
import "../../styles/deck.css";

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));
const NO_NAV = "a,button,input,select,textarea,label,[role='slider'],[data-no-nav]";

export default function DeckLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const pathname = location.pathname;
  const index = slideIndexByPath(pathname);
  const isOverview = pathname === overviewRoute;
  const current = index >= 0 ? slides[index] : null;

  const [wipe, setWipe] = useState<WipeState | null>(null);
  const [side, setSide] = useState<"left" | "right" | null>(null);
  const wipeRef = useRef<WipeState | null>(null);
  wipeRef.current = wipe;
  const busy = useRef(false);
  const pathRef = useRef(pathname);
  pathRef.current = pathname;
  const lastSlide = useRef(slides[0].route);
  const frameRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{x: number;y: number;skip: boolean;} | null>(null);

  const go = useCallback(
    async (target: string, options: GoOptions = {}) => {
      const from = pathRef.current;
      if (busy.current || target === from) return;
      const fromSlide = slides[slideIndexByPath(from)];
      const toIndex = slideIndexByPath(target);
      const toSlide = toIndex >= 0 ? slides[toIndex] : null;
      const id = pageIdForPath(target);
      const load = id ? prefetchPage(id).catch(() => undefined) : Promise.resolve(undefined);
      busy.current = true;

      if (reduced || options.instant) {
        await load;
        startTransition(() => navigate(target));
        busy.current = false;
        return;
      }

      const fromIndex = slideIndexByPath(from);
      const dir = options.dir ?? (fromIndex >= 0 && toIndex >= 0 && toIndex < fromIndex ? -1 : 1);
      const color: Field = toSlide ? toSlide.template === "cover" ? "black" : toSlide.field : "white";

      if (toSlide?.trendStart && fromSlide?.trend !== toSlide.trend) {
        setWipe({ key: Date.now(), phase: "black", color: "black", dir });
        await wait(duration.blackFrame);
      }
      setWipe({ key: Date.now() + 1, phase: "wipe", color, dir });
      // Hold the outgoing slide until both the wipe has covered it and the page is ready.
      await Promise.all([wait(duration.route), load]);
      startTransition(() => navigate(target));
      window.setTimeout(() => {
        if (busy.current && wipeRef.current) {
          setWipe(null);
          busy.current = false;
        }
      }, 2500);
    },
    [navigate, reduced]
  );

  const next = useCallback(() => {
    const i = slideIndexByPath(pathRef.current);
    if (i >= 0 && i < slides.length - 1) go(slides[i + 1].route, { dir: 1 });
  }, [go]);

  const prev = useCallback(() => {
    const i = slideIndexByPath(pathRef.current);
    if (i > 0) go(slides[i - 1].route, { dir: -1 });
  }, [go]);

  // Route committed: drop the wipe once the new page has painted underneath it.
  useEffect(() => {
    if (index >= 0) lastSlide.current = pathname;
    const title = current ? `${current.number} ${current.section} — ${deck.title}` : isOverview ? `Overview — ${deck.title}` : deck.title;
    document.title = title;
    frameRef.current?.focus({ preventScroll: true });
    if (!wipeRef.current) return;
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => {
        setWipe(null);
        busy.current = false;
      });
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Prefetch neighbours as soon as the page settles.
  useEffect(() => {
    if (wipe) return;
    const t = window.setTimeout(() => {
      if (index > 0) prefetchPage(slides[index - 1].id).catch(() => undefined);
      if (index >= 0 && index < slides.length - 1) prefetchPage(slides[index + 1].id).catch(() => undefined);
      prefetchPage("overview").catch(() => undefined);
    }, 200);
    return () => window.clearTimeout(t);
  }, [index, wipe]);

  // Custom cursor only on fine pointers with motion allowed.
  const customCursor = fine && !reduced;
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("deck-custom-cursor", customCursor);
    return () => root.classList.remove("deck-custom-cursor");
  }, [customCursor]);

  // Keyboard.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target instanceof HTMLElement ? e.target : null;
      if (t?.closest("input,textarea,select,[contenteditable='true']")) return;
      const onSlider = !!t?.closest("[role='slider']");
      const onControl = !!t?.closest("button,a");
      switch (e.key) {
        case "ArrowRight":
          if (onSlider) return;
          e.preventDefault();
          next();
          break;
        case " ":
          if (onSlider || onControl) return;
          e.preventDefault();
          next();
          break;
        case "ArrowLeft":
          if (onSlider) return;
          e.preventDefault();
          prev();
          break;
        case "Escape":
        case "g":
        case "G":
          e.preventDefault();
          if (pathRef.current === overviewRoute) go(lastSlide.current);else
          go(overviewRoute);
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, next, prev]);

  const onFrameClick = (e: MouseEvent<HTMLDivElement>) => {
    if (isOverview) return;
    const target = e.target as HTMLElement;
    if (target.closest(NO_NAV)) return;
    if (window.getSelection()?.toString()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.clientX - rect.left > rect.width / 2) next();else
    prev();
  };

  const onFrameMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isOverview) return;
    const target = e.target as HTMLElement;
    if (target.closest(NO_NAV)) {
      if (side) setSide(null);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const next = e.clientX - rect.left > rect.width / 2 ? "right" : "left";
    if (next !== side) setSide(next);
  };

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    const target = e.target as HTMLElement;
    touch.current = { x: t.clientX, y: t.clientY, skip: !!target.closest("[role='slider'],[data-no-nav]") };
  };
  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touch.current;
    touch.current = null;
    if (!start || start.skip || isOverview) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) next();else
      prev();
    }
  };

  const field: Field = current ? current.template === "cover" ? "black" : current.field : "white";
  const ink: Field = current ? current.ink : "black";

  const api = useMemo<DeckApi>(
    () => ({ go, next, prev, current, index, isOverview, reduced }),
    [go, next, prev, current, index, isOverview, reduced]
  );

  return (
    <DeckContext.Provider value={api}>
      <main className="deck-shell flex h-screen min-h-screen w-full items-center justify-center overflow-hidden bg-foreground" style={deckVars} data-oid="8d63fa295d" data-oid-text-editable="false" data-oid-text-source="element:div|expression:0a629d5fcd3e" data-oid-style-dynamic="*">
        <div
          ref={frameRef}
          tabIndex={-1}
          aria-label={deck.title}
          className={cn("deck-frame outline-none", fieldBg[field], fieldText[ink])}
          onClick={onFrameClick}
          onMouseMove={onFrameMove}
          onMouseLeave={() => setSide(null)}
          data-nav={!isOverview && index >= 0}
          data-can-prev={index > 0}
          data-can-next={index >= 0 && index < slides.length - 1}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd} data-oid="6e0509b6fe" data-oid-classname-dynamic="true" data-oid-text-editable="false">
          
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
          {!isOverview && index >= 0 &&
          <NavHints side={side} canPrev={index > 0} canNext={index < slides.length - 1} />
          }
          <Footer />
          <Mark />
          <Transition wipe={wipe} />
        </div>
        {customCursor && <Cursor />}
      </main>
    </DeckContext.Provider>);

}
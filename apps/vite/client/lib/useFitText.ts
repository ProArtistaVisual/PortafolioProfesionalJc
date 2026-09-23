import { useLayoutEffect, useRef, useState, type RefObject } from "react"

export type FitBox = (width: number, height: number) => { width: number; height: number }

/**
 * Sizes display type so the widest `[data-fit-line]` lands on the target width,
 * capped so all lines (at the given leading) fit the target height.
 */
export function useFitText(
  rootRef: RefObject<HTMLElement>,
  textRef: RefObject<HTMLElement>,
  getBox: FitBox,
  key: string,
  leading = 0.85,
): number | null {
  const [size, setSize] = useState<number | null>(null)
  const boxRef = useRef(getBox)
  boxRef.current = getBox

  useLayoutEffect(() => {
    const root = rootRef.current
    const text = textRef.current
    if (!root || !text) return
    let alive = true

    const measure = () => {
      if (!alive) return
      const lines = Array.from(text.querySelectorAll<HTMLElement>("[data-fit-line]"))
      if (!lines.length || root.clientWidth === 0) return
      const previous = text.style.fontSize
      text.style.fontSize = "100px"
      const widest = Math.max(...lines.map((line) => line.offsetWidth))
      text.style.fontSize = previous
      if (!widest) return
      const box = boxRef.current(root.clientWidth, root.clientHeight)
      const next = Math.min((100 * box.width) / widest, box.height / (lines.length * leading))
      setSize(Math.floor(next * 10) / 10)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    document.fonts?.ready.then(measure).catch(() => undefined)
    return () => {
      alive = false
      observer.disconnect()
    }
  }, [rootRef, textRef, key, leading])

  return size
}

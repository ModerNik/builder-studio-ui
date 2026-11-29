// Overflow fitting and measurement: how many items fit a row, an element's width, token and rem sizes in px.
// Pure functions first (tested in layout.test.ts), then the React hooks that feed them.
import { useEffect, useState, type RefObject } from 'react'

/**
 * How many leading items fit in `available` px. When not all of them fit, room is kept for a More button.
 * `pinned` px stay reserved for items that never overflow (a primary action at the end).
 */
export function fitCount(
  widths: number[],
  available: number,
  gap: number,
  moreWidth: number,
  pinned = 0
): number {
  const room = available - pinned
  const total = widths.reduce((sum, w, i) => sum + w + (i ? gap : 0), 0)
  if (total <= room) return widths.length
  let used = moreWidth
  for (let i = 0; i < widths.length; i++) {
    used += widths[i] + gap
    if (used > room) return i
  }
  return widths.length
}

/**
 * When a kept item (e.g. the active tab) would overflow, returns how many leading items fit beside
 * that kept item (`keepWidth`) and the More button without clipping either.
 */
export function fitLeadingWithKept(
  widths: number[],
  available: number,
  gap: number,
  moreWidth: number,
  keepWidth: number
): number {
  let used = moreWidth + keepWidth + gap
  if (used > available) return 0
  for (let i = 0; i < widths.length; i++) {
    used += widths[i] + gap
    if (used > available) return i
  }
  return widths.length
}

/** The element's layout width (unaffected by CSS transforms, so scaled kit previews report their real width). */
export function useContainerWidth(ref: RefObject<HTMLElement | null>): number {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])
  return width
}

/**
 * Overflow by measurement: `measure` holds an inert, invisible copy of every item in one row; the hook
 * returns how many fit in `container` beside a More button of `moreWidth` px.
 */
export function useFit(
  container: RefObject<HTMLElement | null>,
  measure: RefObject<HTMLElement | null>,
  {
    moreWidth,
    pinned = 0,
    keepIndex,
    keepExtra = 0
  }: { moreWidth: number; pinned?: number; keepIndex?: number; keepExtra?: number }
): number | null {
  const [count, setCount] = useState<number | null>(null)
  useEffect(() => {
    const box = container.current
    const row = measure.current
    if (!box || !row) return
    const update = (): void => {
      const items = [...row.children] as HTMLElement[]
      const widths = items.map((el) => el.offsetWidth)
      const gap = parseFloat(getComputedStyle(row).columnGap) || 0
      const base = fitCount(widths, box.clientWidth, gap, moreWidth, pinned)
      if (
        keepIndex !== undefined &&
        keepIndex >= 0 &&
        keepIndex < widths.length &&
        base < widths.length &&
        keepIndex >= base
      ) {
        const kept = widths[keepIndex] + keepExtra
        const leading = fitLeadingWithKept(
          widths.slice(0, keepIndex),
          box.clientWidth - pinned,
          gap,
          moreWidth,
          kept
        )
        // return leading + 1 so the caller's `[...screens.slice(0, fit - 1), current]` keeps `leading` items
        setCount(leading + 1)
        return
      }
      setCount(base)
    }
    const observer = new ResizeObserver(update)
    observer.observe(box)
    observer.observe(row)
    return () => observer.disconnect()
  }, [container, measure, moreWidth, pinned, keepIndex, keepExtra])
  return count
}

/** A token's length in px (e.g. `--dock-editor`), read from the document. */
export function tokenPx(token: string, fallback: number): number {
  if (typeof document === 'undefined') return fallback
  const v = getComputedStyle(document.documentElement).getPropertyValue(token).trim()
  const ref = /^var\((--[\w-]+)\)$/.exec(v)
  if (ref) return tokenPx(ref[1], fallback)
  const n = parseFloat(v)
  if (Number.isNaN(n)) return fallback
  return v.endsWith('rem') ? n * remPx() : n
}

/** The root font size in px; it grows with the window, so rem tokens do too. */
export function remPx(): number {
  if (typeof document === 'undefined') return 16
  return parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
}

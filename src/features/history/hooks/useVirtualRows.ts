import { useEffect, useState, type RefObject } from 'react'

export const ROW_HEIGHT = 64
const OVERSCAN = 5

export function useVirtualRows(viewport: RefObject<HTMLDivElement | null>, total: number) {
  const [range, setRange] = useState({ first: 0, size: 12 })

  useEffect(() => {
    const element = viewport.current
    if (!element) return

    const update = () => {
      const first = Math.floor(element.scrollTop / ROW_HEIGHT)
      // Include a partially visible row. The sticky header stays inside the viewport.
      const size = Math.ceil(element.clientHeight / ROW_HEIGHT) + 1
      setRange(previous =>
        previous.first === first && previous.size === size ? previous : { first, size }
      )
    }

    const observer = new ResizeObserver(update)
    observer.observe(element)
    element.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      element.removeEventListener('scroll', update)
    }
  }, [viewport])

  const first = Math.min(range.first, Math.max(0, total - 1))
  const start = Math.max(0, first - OVERSCAN)
  const end = Math.min(total, first + range.size + OVERSCAN)
  return {
    start,
    end,
    top: start * ROW_HEIGHT,
    bottom: (total - end) * ROW_HEIGHT,
  }
}

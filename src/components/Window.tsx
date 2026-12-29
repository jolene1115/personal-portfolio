import { useLayoutEffect, useRef, useState } from 'react'
import type { PointerEvent, ReactNode } from 'react'

type WindowProps = {
  title: string
  onClose: () => void
  onActivate: () => void
  layer: number
  offset: number
  active: boolean
  children: ReactNode
  size: 'welcome' | 'compact' | 'standard'
}

const widths = { welcome: 'welcome-window', compact: 'w-[420px]', standard: 'w-[800px]' }

type Point = { x: number; y: number }

function withinDesktop(frame: HTMLElement, point: Point) {
  const desktop = frame.parentElement!
  return {
    x: Math.max(0, Math.min(point.x, desktop.clientWidth - frame.offsetWidth)),
    y: Math.max(0, Math.min(point.y, desktop.clientHeight - frame.offsetHeight)),
  }
}

function Window({ title, onClose, onActivate, layer, offset, active, children, size }: WindowProps) {
  const frame = useRef<HTMLElement>(null)
  const moved = useRef(false)
  const drag = useRef<{ id: number; offset: Point } | null>(null)
  const [position, setPosition] = useState<Point | null>(null)

  useLayoutEffect(() => {
    const element = frame.current!
    const desktop = element.parentElement!

    function fit() {
      // On mobile CSS puts the active window in normal document flow.
      if (getComputedStyle(element).position !== 'absolute') return
      // Keep untouched windows centered in the available space as the viewport changes.
      const freeHeight = desktop.clientHeight - element.offsetHeight
      const initial = {
        x: (desktop.clientWidth - element.offsetWidth) / 2 + offset,
        y: freeHeight / 2 + offset,
      }
      setPosition(current => withinDesktop(element, moved.current && current ? current : initial))
    }

    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(desktop)
    observer.observe(element)
    return () => observer.disconnect()
  }, [offset])

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    const element = frame.current!
    if (!event.isPrimary || event.button !== 0 || getComputedStyle(element).position !== 'absolute') return
    if ((event.target as HTMLElement).closest('button')) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      id: event.pointerId,
      offset: { x: event.clientX - element.offsetLeft, y: event.clientY - element.offsetTop },
    }
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return
    moved.current = true
    const { offset } = drag.current
    setPosition(withinDesktop(frame.current!, {
      x: event.clientX - offset.x,
      y: event.clientY - offset.y,
    }))
  }

  return (
    <section
      ref={frame}
      aria-label={title}
      data-active={active}
      onPointerDownCapture={onActivate}
      onFocusCapture={onActivate}
      style={{ left: position?.x, top: position?.y, zIndex: layer }}
      className={`${active ? '' : 'hidden md:block'} md:absolute ${widths[size]} max-w-[90vw] md:max-w-full overflow-hidden glass-window`}
    >
      <div
        onPointerDown={startDrag}
        onPointerMove={move}
        onLostPointerCapture={() => { drag.current = null }}
        className="window-bar select-none md:touch-none md:cursor-grab md:active:cursor-grabbing"
      >
        <button
          type="button"
          onClick={onClose}
          className="window-close"
          aria-label={`Close ${title}`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
        <p className="truncate">{title}</p>
      </div>
      <div className="window-body overflow-y-auto">
        {children}
      </div>
    </section>
  )
}

export default Window

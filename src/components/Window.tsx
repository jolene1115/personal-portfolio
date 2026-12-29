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
  compact?: boolean
}

type Point = { x: number; y: number }

function withinDesktop(frame: HTMLElement, point: Point) {
  const desktop = frame.parentElement!
  return {
    x: Math.max(0, Math.min(point.x, desktop.clientWidth - frame.offsetWidth)),
    y: Math.max(0, Math.min(point.y, desktop.clientHeight - frame.offsetHeight)),
  }
}

function Window({ title, onClose, onActivate, layer, offset, active, children, compact = false }: WindowProps) {
  const frame = useRef<HTMLElement>(null)
  const drag = useRef<{ id: number; offset: Point } | null>(null)
  const [position, setPosition] = useState<Point | null>(null)

  useLayoutEffect(() => {
    const element = frame.current!
    const desktop = element.parentElement!

    function fit() {
      // On mobile CSS puts the active window in normal document flow.
      if (getComputedStyle(element).position !== 'absolute') return
      // Leave space above and below the center for the folder cascade.
      const freeHeight = desktop.clientHeight - element.offsetHeight
      const initial = {
        x: (window.innerWidth - element.offsetWidth) / 2 - desktop.offsetLeft + offset,
        y: freeHeight / 2 + offset,
      }
      setPosition(current => withinDesktop(element, current ?? initial))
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
      onPointerDownCapture={onActivate}
      onFocusCapture={onActivate}
      style={{ left: position?.x, top: position?.y, zIndex: layer }}
      className={`${active ? '' : 'hidden md:block'} md:absolute ${compact ? 'w-[400px]' : 'w-[800px]'} max-w-[90vw] md:max-w-full overflow-hidden rounded-2xl border-2 border-blue-300 shadow-xl`}
    >
      <div
        onPointerDown={startDrag}
        onPointerMove={move}
        onLostPointerCapture={() => { drag.current = null }}
        className="relative flex items-center border-b border-sky-400 bg-linear-to-b from-white via-sky-100 to-sky-300 p-4 select-none md:touch-none md:cursor-grab md:active:cursor-grabbing"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            className="relative h-4 w-4 rounded-full bg-[#FF605C] cursor-pointer after:absolute after:-inset-2"
            aria-label={`Close ${title}`}
          />
          <span className="h-4 w-4 rounded-full bg-[#FFBD44]" aria-hidden="true" />
          <span className="h-4 w-4 rounded-full bg-[#00CA4E]" aria-hidden="true" />
        </div>
        <p className="ml-3 truncate min-[400px]:absolute min-[400px]:left-1/2 min-[400px]:ml-0 min-[400px]:-translate-x-1/2">{title}</p>
      </div>
      <div className="max-h-[65dvh] md:max-h-[min(65dvh,calc(100dvh-5rem))] overflow-y-auto bg-white p-6">
        {children}
      </div>
    </section>
  )
}

export default Window

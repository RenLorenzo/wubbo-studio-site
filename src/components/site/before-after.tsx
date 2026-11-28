"use client"

import { MoveHorizontal } from "lucide-react"
import { useCallback, useRef, useState } from "react"

export function BeforeAfter({ before, after, alt }: { before: string; after: string; alt: string }) {
  const [pos, setPos] = useState(50)
  const box = useRef<HTMLDivElement>(null)
  const drag = useRef(false)

  const move = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect()
    if (!r) return
    setPos(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)))
  }, [])

  return (
    <div
      ref={box}
      className="relative size-full touch-pan-y overflow-hidden rounded-2xl select-none"
      onPointerDown={(e) => {
        drag.current = true
        ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
        move(e.clientX)
      }}
      onPointerMove={(e) => drag.current && move(e.clientX)}
      onPointerUp={() => (drag.current = false)}
      onPointerCancel={() => (drag.current = false)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after} alt={`${alt}, film look`} className="absolute inset-0 size-full object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt={`${alt}, before`} className="absolute inset-0 size-full object-cover" draggable={false} />
      </div>
      <span className="absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium backdrop-blur">Before</span>
      <span className="absolute top-3 right-3 rounded-full bg-crab/90 px-2.5 py-1 text-[11px] font-semibold text-white">Film look</span>
      <div className="absolute inset-y-0 w-0.5 bg-white/90 shadow-[0_0_12px_rgb(0_0_0/0.6)]" style={{ left: `${pos}%` }}>
        <input
          type="range"
          min={4}
          max={96}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare before and after"
          className="absolute top-1/2 left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize opacity-0"
        />
        <span className="pointer-events-none absolute top-1/2 left-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow-lg">
          <MoveHorizontal className="size-4" />
        </span>
      </div>
    </div>
  )
}

"use client"

import { cn } from "@/lib/utils"
import { useEffect, useRef } from "react"

const rowA = [1, 2, 3, 4, 5, 6, 7, 8]
const rowB = [9, 10, 11, 12, 13, 14, 15, 16]

function Clip({ n }: { n: number }) {
  const id = String(n).padStart(2, "0")
  return (
    <div className="relative aspect-[400/437] w-44 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-panel shadow-[0_20px_40px_-15px_rgb(0_0_0/0.8)] sm:w-56">
      <video data-src={`/wall/w${id}.mp4`} poster={`/wall/w${id}.jpg`} muted loop playsInline preload="none" className="size-full object-cover" />
    </div>
  )
}

function Row({ ids, reverse }: { ids: number[]; reverse?: boolean }) {
  // the list is doubled so the loop is seamless
  return (
    <div className="flex w-max gap-4">
      <div className={cn("flex w-max gap-4 pr-4", reverse ? "animate-marquee-rev" : "animate-marquee")}>
        {[...ids, ...ids].map((n, i) => (
          <Clip key={i} n={n} />
        ))}
      </div>
    </div>
  )
}

/** Two rows of real moments from finished shorts, sliding in opposite directions. */
export function VideoWall() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    const vids = Array.from(root.querySelectorAll<HTMLVideoElement>("video"))
    const io = new IntersectionObserver(
      ([e]) => {
        vids.forEach((v) => {
          if (e.isIntersecting) {
            if (!v.src) v.src = v.dataset.src!
            if (!reduce) v.play().catch(() => {})
          } else v.pause()
        })
      },
      { rootMargin: "200px" },
    )
    io.observe(root)
    return () => io.disconnect()
  }, [])

  return (
    <section aria-label="Moments from shorts made with the pipeline" className="relative overflow-hidden py-6">
      <div ref={ref} className="marquee-paused fade-x -rotate-2 space-y-4 py-6">
        <Row ids={rowA} />
        <Row ids={rowB} reverse />
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Every frame above was made by the pipeline. <span className="text-foreground">No hand animation.</span>{" "}
        <a href="#pricing" className="font-medium text-crab underline-offset-4 hover:underline">
          Make shorts like these →
        </a>
      </p>
    </section>
  )
}

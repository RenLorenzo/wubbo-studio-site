"use client"

import { cn } from "@/lib/utils"
import { useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { TiltIn } from "./motion-bits"
import { Section, SectionHeading } from "./section"

type Line = { t: string; c?: string; indent?: boolean }

const script: Line[] = [
  { t: "> /shot next", c: "text-foreground" },
  { t: "● shot-worker-hook  S07  “Then one morning…”", c: "text-sun" },
  { t: "staging still 1/2 · target 31% of frame width ✓", indent: true },
  { t: "acting: jump → land → look up · cut on action", indent: true },
  { t: "Shot.finish → feet on floor ✓  clips 0 ✓  motion ✓", indent: true },
  { t: "preview 25% · 8 samples · 2m 41s", indent: true },
  { t: "✓ S07 ready · board → preview", c: "text-mint" },
  { t: "> /shot next", c: "text-foreground" },
  { t: "● shot-worker  S08  hallway, 2 cuts", c: "text-sun" },
  { t: "staging still 1/2 · rule of thirds ✓  headroom ✓", indent: true },
]

type Status = "approved" | "preview" | "render"
const board: { n: string; s: Status }[] = [
  { n: "S01", s: "approved" },
  { n: "S02", s: "approved" },
  { n: "S03", s: "approved" },
  { n: "S04", s: "approved" },
  { n: "S05", s: "approved" },
  { n: "S06", s: "preview" },
  { n: "S07", s: "preview" },
  { n: "S08", s: "render" },
  { n: "S09", s: "approved" },
  { n: "S10", s: "preview" },
  { n: "S11", s: "preview" },
  { n: "S12", s: "render" },
]

const chip: Record<Status, string> = {
  approved: "bg-mint/15 text-mint",
  preview: "bg-sun/15 text-sun",
  render: "bg-crab/20 text-crab",
}

function Terminal() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: "-80px" })
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce ? script.length : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const t = setInterval(() => {
      setShown((s) => (s >= script.length + 6 ? 0 : s + 1)) // pause on the full log, then loop
    }, 650)
    return () => clearInterval(t)
  }, [inView, reduce])

  return (
    <div ref={ref} className="flex h-full flex-col bg-[#0b0a09] font-mono text-[12.5px] leading-6">
      <div className="flex items-center gap-2 border-b border-white/6 px-4 py-2.5 text-[11px] text-dim">
        <span className="size-2 rounded-full bg-crab" /> claude · roblox-shorts-pipeline
      </div>
      <div className="flex-1 space-y-0.5 overflow-hidden p-4 text-muted-foreground">
        {script.slice(0, Math.min(shown, script.length)).map((l, i) => (
          <div key={i} className={cn("truncate", l.indent && "pl-4 text-muted-foreground/80", l.c)}>
            {l.indent ? "└ " : ""}
            {l.t}
          </div>
        ))}
        <span className="animate-blink inline-block h-4 w-2 translate-y-0.5 bg-foreground/70" />
      </div>
    </div>
  )
}

export function Studio() {
  return (
    <Section id="studio" className="overflow-hidden">
      <SectionHeading
        pill="Watch it work"
        title="Your studio."
        sub="Running on your own PC."
        lead="The agents report every step in Claude Code, and every shot lands as a preview with a review strip, so you always know what's done and what's next."
      />

      <TiltIn className="relative mt-16">
        <div aria-hidden className="absolute inset-x-[10%] -top-10 h-40 rounded-full bg-crab/20 blur-[90px]" />
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-panel shadow-[0_50px_120px_-30px_rgb(0_0_0/0.9)]">
          {/* window chrome */}
          <div className="flex items-center gap-2 border-b border-white/8 bg-panel-2 px-4 py-3">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 text-xs text-muted-foreground">my-channel · 3 shorts in progress</span>
            <span className="ml-auto hidden rounded-full bg-white/6 px-2.5 py-1 text-[11px] text-muted-foreground sm:block">today: 31 approved · 16 preview · 3 rendering</span>
          </div>

          <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
            <div className="h-[340px] border-b border-white/8 lg:h-auto lg:border-r lg:border-b-0">
              <Terminal />
            </div>

            <div className="p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="font-semibold">Shot board</span>
                <span className="flex gap-3 text-muted-foreground">
                  <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-mint" />approved</span>
                  <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-sun" />preview</span>
                  <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-crab" />rendering</span>
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                {board.map((b, i) => (
                  <div key={b.n} className="group relative overflow-hidden rounded-xl border border-white/8 bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/board/b${String(i + 1).padStart(2, "0")}.jpg`} alt="" loading="lazy" className={cn("aspect-[9/10] w-full object-cover transition-transform duration-500 group-hover:scale-105", b.s === "render" && "opacity-50 saturate-50")} />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/90 to-transparent px-1.5 pt-4 pb-1">
                      <span className="text-[10px] font-semibold">{b.n}</span>
                      <span className={cn("rounded-full px-1.5 text-[9px] font-semibold", chip[b.s])}>{b.s === "render" ? "52%" : b.s}</span>
                    </div>
                    {b.s === "render" && <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10"><div className="h-full w-[52%] bg-crab" /></div>}
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-white/8 bg-panel-2 p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold">Review strip · S14</span>
                  <span className="text-muted-foreground">25% preview</span>
                </div>
                <div className="mt-2.5 grid grid-cols-6 gap-1.5">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={n} src={`/stills/strip_${n}.jpg`} alt="" loading="lazy" className="aspect-[9/11] w-full rounded-lg object-cover" />
                  ))}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-1.5 text-[11px] sm:grid-cols-4">
                  {["framing ✓", "feet on floor ✓", "clips 0 ✓", "motion alive ✓"].map((t) => (
                    <span key={t} className="rounded-lg bg-mint/10 px-2 py-1 text-center text-mint">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </TiltIn>
    </Section>
  )
}

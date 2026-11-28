"use client"

import { Play } from "lucide-react"
import { useRef, useState } from "react"
import { BuyButton } from "./buy"
import { Reveal } from "./reveal"
import { Section, SectionHeading } from "./section"

/** One whole finished short, with sound and controls: the proof. */
export function FullShort() {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  return (
    <Section id="watch" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/4 mx-auto h-[520px] max-w-4xl rounded-full bg-crab/15 blur-[140px]" />
      <div className="relative grid items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div>
          <SectionHeading
            align="left"
            pill="The result"
            title="Watch a whole short."
            sub="Then imagine it's yours."
            lead="This is a complete short, exactly as the pipeline delivered it: lit, animated, graded, captioned and mixed. No editing afterwards."
          />
          <Reveal delay={0.1} className="mt-8 grid max-w-md grid-cols-3 gap-2 text-center">
            {[
              ["1:31", "long"],
              ["45", "shots"],
              ["0", "hand-animated"],
            ].map(([v, l]) => (
              <div key={l} className="card-tex rounded-2xl border border-white/8 bg-panel py-4">
                <div className="text-3xl font-semibold tracking-tight text-sun">{v}</div>
                <div className="text-xs text-muted-foreground">{l}</div>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.15} className="mt-8">
            <BuyButton>Make shorts like this</BuyButton>
          </Reveal>
        </div>

        <Reveal y={40} className="mx-auto">
          <div className="relative aspect-[9/16] w-[min(340px,82vw)] overflow-hidden rounded-[40px] border-[9px] border-[#26211e] bg-black shadow-[0_0_0_1px_rgb(255_255_255/0.06),0_50px_100px_-30px_rgb(0_0_0/0.95)]">
            <video
              ref={ref}
              src="/media/full-short.mp4"
              poster="/media/full-short.jpg"
              controls={started}
              playsInline
              preload="none"
              className="size-full object-cover"
            />
            {!started && (
              <button
                type="button"
                onClick={() => {
                  setStarted(true)
                  ref.current?.play().catch(() => {})
                }}
                className="group absolute inset-0 grid place-items-center bg-black/25 transition-colors hover:bg-black/10"
                aria-label="Play the full short with sound"
              >
                <span className="grid size-20 place-items-center rounded-full bg-crab text-white shadow-[0_0_0_10px_rgb(255_75_62/0.25),0_20px_40px_-10px_rgb(0_0_0/0.8)] transition-transform group-hover:scale-110">
                  <Play className="size-8 translate-x-0.5 fill-current" />
                </span>
                <span className="absolute bottom-6 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur">Play with sound · 1:31</span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

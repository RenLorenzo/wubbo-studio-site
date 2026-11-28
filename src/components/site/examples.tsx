"use client"

import { cn } from "@/lib/utils"
import { Volume2, VolumeX } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Section, SectionHeading } from "./section"

const clips = [
  { id: "invisible-pets", title: "Every Pet Is Invisible", tag: "Story" },
  { id: "burger-party", title: "Everybody Parties", tag: "Comedy" },
  { id: "principal-mic", title: "The Principal's Mic", tag: "Comedy" },
  { id: "burger-party-2", title: "While They're Out Partying", tag: "Comedy" },
]

export function Examples() {
  const [sound, setSound] = useState<string | null>(null)
  return (
    <Section id="examples" className="pt-10 sm:pt-16">
      <SectionHeading
        pill="Made with this pipeline"
        title="Real shorts."
        sub="Made with the new film look."
        lead="The openings of our newest shorts, made from idea to final cut by the pipeline. Tap one to hear it."
      />
      <div className="fade-x -mx-4 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-auto lg:grid lg:max-w-5xl lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:[mask-image:none]">
        {clips.map((c, i) => (
          <Phone key={c.id} {...c} offset={i % 2 === 1} sound={sound === c.id} onToggle={() => setSound((s) => (s === c.id ? null : c.id))} />
        ))}
      </div>
    </Section>
  )
}

function Phone({
  id,
  title,
  tag,
  offset,
  sound,
  onToggle,
}: {
  id: string
  title: string
  tag: string
  offset: boolean
  sound: boolean
  onToggle: () => void
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [src, setSrc] = useState<string | undefined>()

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSrc(`/media/hq/${id}.mp4`)
          if (!reduce) requestAnimationFrame(() => v.play().catch(() => {}))
        } else {
          v.pause()
        }
      },
      { threshold: 0.3 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [id])

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = !sound
    if (sound) {
      v.currentTime = 0
      v.play().catch(() => {})
    }
  }, [sound])

  return (
    <figure className={cn("w-[64%] shrink-0 snap-start sm:w-[40%] lg:w-auto", offset && "lg:translate-y-10")}>
      <button
        type="button"
        onClick={onToggle}
        aria-label={sound ? `Mute ${title}` : `Play ${title} with sound`}
        className={cn(
          "group relative block aspect-[9/16] w-full overflow-hidden rounded-[22px] border-[5px] bg-black shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] transition-all duration-300",
          sound ? "border-crab shadow-[0_0_0_4px_rgb(255_75_62/0.25),0_30px_60px_-20px_rgb(0_0_0/0.9)]" : "border-[#26211e] hover:-translate-y-1",
        )}
      >
        <video ref={ref} src={src} poster={`/media/hq/${id}.jpg`} muted loop playsInline preload="none" className="size-full object-cover" />
        <span className="absolute top-2 left-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white/85 backdrop-blur">{tag}</span>
        <span className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-transform group-hover:scale-110">
          {sound ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
        </span>
      </button>
      <figcaption className="mt-3 px-1 text-sm font-medium">{title}</figcaption>
    </figure>
  )
}

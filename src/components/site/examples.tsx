"use client"

import { cn } from "@/lib/utils"
import { Volume2, VolumeX } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Section, SectionHeading } from "./section"

const clips = [
  { id: "never-touch-ground", title: "Never Touch the Ground", tag: "Adventure" },
  { id: "brothers-wish", title: "My Brother's Wish", tag: "Family" },
  { id: "my-moms-shadow", title: "My Mom's Shadow", tag: "Mystery" },
  { id: "sneeze-rosie", title: "Every Sneeze Teleports You", tag: "Comedy" },
  { id: "rain-cloud", title: "My Sister's Rain Cloud", tag: "Heart" },
  { id: "whatever-mom-says", title: "Whatever Mom Says", tag: "Comedy" },
]

export function Examples() {
  const [sound, setSound] = useState<string | null>(null)
  return (
    <Section id="examples" className="pt-10 sm:pt-16">
      <SectionHeading
        pill="Made with this pipeline"
        title="Real shorts."
        sub="Zero hand animation."
        lead="The openings of six shorts the pipeline made from idea to final cut. Tap one to hear it."
      />
      <div className="fade-x -mx-4 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0 lg:[mask-image:none]">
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
          setSrc(`/media/${id}.mp4`)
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
    <figure className={cn("w-[62%] shrink-0 snap-start sm:w-[38%] lg:w-auto", offset && "lg:translate-y-8")}>
      <button
        type="button"
        onClick={onToggle}
        aria-label={sound ? `Mute ${title}` : `Play ${title} with sound`}
        className={cn(
          "group relative block aspect-[9/16] w-full overflow-hidden rounded-[22px] border-[5px] bg-black shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] transition-all duration-300",
          sound ? "border-crab shadow-[0_0_0_4px_rgb(255_75_62/0.25),0_30px_60px_-20px_rgb(0_0_0/0.9)]" : "border-[#26211e] hover:-translate-y-1",
        )}
      >
        <video ref={ref} src={src} poster={`/media/${id}.jpg`} muted loop playsInline preload="none" className="size-full object-cover" />
        <span className="absolute top-2 left-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white/85 backdrop-blur">{tag}</span>
        <span className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-transform group-hover:scale-110">
          {sound ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
        </span>
      </button>
      <figcaption className="mt-3 px-1 text-sm font-medium">{title}</figcaption>
    </figure>
  )
}

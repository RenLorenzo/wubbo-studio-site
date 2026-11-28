"use client"

import vo from "@/data/vo.json"
import { cn } from "@/lib/utils"
import { Check, Pause, Play, Sparkles } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { Section, SectionHeading } from "./section"

/* ── small helpers ─────────────────────────────────────────── */

function AutoVideo({ src, poster, className }: { src: string; poster?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.src) v.src = src
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {})
      } else v.pause()
    })
    io.observe(v)
    return () => io.disconnect()
  }, [src])
  return <video ref={ref} poster={poster} muted loop playsInline preload="none" className={className} />
}

function Frame({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("card-tex flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-panel", className)}>
      <div className="flex items-center gap-2 border-b border-white/8 px-4 py-2.5 font-mono text-[11px] text-dim">
        <span className="size-2 rounded-full bg-crab/80" />
        {label}
      </div>
      <div className="relative min-h-0 flex-1 p-4 sm:p-5">{children}</div>
    </div>
  )
}

/* ── the six visuals (all real files from the short "Every Pet Is Invisible") ── */

function IdeaVisual() {
  const ideas = [
    ["In this world, every pet is invisible", "11/12", true],
    ["Every sneeze teleports you", "", false],
    ["Gravity takes a day off", "", false],
  ] as const
  return (
    <Frame label="claude · /ideas">
      <div className="flex h-full flex-col justify-center gap-3">
        <div className="ml-auto w-fit rounded-2xl rounded-br-md bg-crab px-3.5 py-2 font-mono text-sm text-white">/ideas</div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Sparkles className="size-3.5 text-sun" /> 3 pitches in the channel&apos;s story formula
        </div>
        {ideas.map(([t, s, on], i) => (
          <motion.div
            key={t}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.12 }}
            className={cn("flex items-center gap-3 rounded-2xl border px-4 py-3.5", on ? "border-sun/50 bg-sun/10" : "border-white/8 bg-white/[0.03]")}
          >
            <span className={cn("grid size-6 shrink-0 place-items-center rounded-full", on ? "bg-sun text-black" : "border border-white/20")}>
              {on && <Check className="size-3.5" strokeWidth={4} />}
            </span>
            <span className={cn("text-[15px]", on ? "font-medium" : "text-muted-foreground")}>{t}</span>
            {s && <span className="ml-auto shrink-0 rounded-full bg-mint/15 px-2 py-0.5 text-[11px] font-semibold text-mint">{s}</span>}
          </motion.div>
        ))}
      </div>
    </Frame>
  )
}

const scriptLines: [string, string, string][] = [
  ["HOOK", "text-crab bg-crab/12", "In this world, every pet is invisible. Every dog. Every cat. Even the goldfish."],
  ["WORLD", "text-sun bg-sun/12", "You see, dog walkers just hold leashes that drag them down the street, around lampposts and into puddles."],
  ["WORLD", "text-sun bg-sun/12", "Pet shops sell empty cages, and somehow they still sell out."],
  ["RULE", "text-sky bg-sky/12", "But there's one rule. Never let go of the leash."],
  ["HERO", "text-mint bg-mint/12", "My name is Wubbo, and I'm eleven. My little sister Rosie has a puppy called Biscuit."],
  ["TURN", "text-crab bg-crab/12", "Then one Monday, on the way to school, the ground shook."],
]

function ScriptVisual() {
  return (
    <Frame label="script.md · scored 11/12">
      <div className="flex h-full flex-col justify-center gap-2.5">
        {scriptLines.map(([tag, cls, line], i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i }} className="flex gap-3">
            <span className={cn("mt-0.5 h-fit w-14 shrink-0 rounded-md py-0.5 text-center text-[10px] font-bold tracking-wider", cls)}>{tag}</span>
            <p className="text-pretty text-[14px] leading-relaxed text-foreground/90 sm:text-[15px]">{line}</p>
          </motion.div>
        ))}
        <p className="mt-1 text-xs text-dim">The full script follows one formula: hook, 3–5 world examples, a rule, the hero, the turn, a twist ending.</p>
      </div>
    </Frame>
  )
}

function VoiceVisual() {
  const audio = useRef<HTMLAudioElement>(null)
  const [t, setT] = useState(0)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    let raf = 0
    const tick = () => {
      if (audio.current) setT(audio.current.currentTime)
      raf = requestAnimationFrame(tick)
    }
    if (playing) raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])
  const toggle = () => {
    const a = audio.current
    if (!a) return
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {})
    else {
      a.pause()
      setPlaying(false)
    }
  }
  const p = t / vo.duration
  return (
    <Frame label="vo_MASTER.mp3 · every word timed">
      <audio ref={audio} src="/journey/vo.mp3" preload="none" onEnded={() => (setPlaying(false), setT(0))} />
      <div className="flex h-full flex-col justify-center gap-5">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause the voice-over" : "Play the voice-over"}
            className="grid size-14 shrink-0 place-items-center rounded-full bg-crab text-white shadow-[0_10px_30px_-8px_rgb(255_75_62/0.8)] transition-transform hover:scale-105"
          >
            {playing ? <Pause className="size-5 fill-current" /> : <Play className="size-5 translate-x-0.5 fill-current" />}
          </button>
          <div className="relative flex h-20 flex-1 items-center gap-[2px]">
            {vo.peaks.map((h, i) => (
              <span
                key={i}
                className={cn("flex-1 rounded-full transition-colors", i / vo.peaks.length <= p ? "bg-crab" : "bg-sky/60")}
                style={{ height: `${Math.max(6, h * 100)}%` }}
              />
            ))}
          </div>
        </div>
        <p className="flex flex-wrap gap-x-1.5 gap-y-1 text-[15px] leading-relaxed">
          {vo.words.map((w, i) => {
            const on = t >= w.s && (i === vo.words.length - 1 || t < vo.words[i + 1].s)
            const past = t >= w.s
            return (
              <span key={i} className={cn("rounded px-0.5 transition-colors", on ? "bg-crab text-white" : past ? "text-foreground" : "text-dim")}>
                {w.w}
              </span>
            )
          })}
        </p>
        <p className="text-xs text-dim">Press play: these are the real first seconds of the voice-over, with the word timings the cuts and captions use.</p>
      </div>
    </Frame>
  )
}

const plan = [
  { s: "S01", t: "0.00–2.03 s", w: "In this world, every pet is invisible.", cam: "35 mm low, eased crane down", target: "the taut leash to nothing", dur: 2.03 },
  { s: "S02", t: "2.03–2.72 s", w: "Every dog.", cam: "50 mm low side, slow track", target: "the floating tennis ball", dur: 0.69 },
  { s: "S03", t: "2.72–3.36 s", w: "Every cat.", cam: "40 mm three-quarter, slow push", target: "the yarn ball", dur: 0.64 },
  { s: "S04", t: "3.36–4.25 s", w: "Even the goldfish.", cam: "50 mm insert, slow push", target: "the empty bowl", dur: 0.89 },
]

function PlanVisual() {
  const total = plan.reduce((a, b) => a + b.dur, 0)
  return (
    <Frame label="SHOTLIST.md · 50 shots · 2:20">
      <div className="flex h-full flex-col justify-center gap-3">
        <div className="flex h-9 overflow-hidden rounded-xl border border-white/10">
          {plan.map((p, i) => (
            <div key={p.s} style={{ flex: p.dur / total }} className={cn("grid place-items-center border-r border-black/40 text-[11px] font-semibold last:border-0", i % 2 ? "bg-sun/80 text-black" : "bg-crab/85 text-white")}>
              {p.s}
            </div>
          ))}
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {plan.map((p, i) => (
            <motion.div key={p.s} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }} className="rounded-2xl border border-white/8 bg-panel-2 p-3 text-[13px]">
              <div className="flex items-center justify-between">
                <b className="font-semibold">{p.s}</b>
                <span className="font-mono text-[11px] text-dim">{p.t}</span>
              </div>
              <p className="mt-1.5 text-foreground/90">“{p.w}”</p>
              <p className="mt-1 text-muted-foreground">
                <span className="text-dim">Camera</span> {p.cam}
              </p>
              <p className="text-muted-foreground">
                <span className="text-dim">Target</span> {p.target}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  )
}

function ShotsVisual() {
  return (
    <Frame label="S05 · staging → animation → checks">
      <div className="grid h-full grid-cols-[1fr_auto] gap-3">
        <div className="flex min-w-0 flex-col gap-3">
          <div>
            <p className="mb-1.5 text-[11px] font-semibold tracking-wide text-dim uppercase">Staging stills</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/journey/stage.jpg" alt="Three staging stills of a dog walker pulled by three leashes" className="w-full rounded-xl border border-white/8" />
          </div>
          <div>
            <p className="mb-1.5 text-[11px] font-semibold tracking-wide text-dim uppercase">Review strip</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/journey/review.jpg" alt="Review strip of the animated shot" className="w-full rounded-xl border border-white/8" />
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[11px] sm:grid-cols-4">
            {["framing ✓", "feet on floor ✓", "clips 0 ✓", "motion ✓"].map((c) => (
              <span key={c} className="rounded-lg bg-mint/10 px-2 py-1 text-center font-medium text-mint">{c}</span>
            ))}
          </div>
        </div>
        <div className="flex w-[118px] flex-col sm:w-[150px]">
          <p className="mb-1.5 text-[11px] font-semibold tracking-wide text-dim uppercase">Preview</p>
          <div className="overflow-hidden rounded-xl border-2 border-[#2a2421] bg-black">
            <AutoVideo src="/journey/preview.mp4" className="aspect-[9/16] w-full object-cover" />
          </div>
        </div>
      </div>
    </Frame>
  )
}

function FinalVisual() {
  return (
    <Frame label="FINAL.mp4 · 1080×1920">
      <div className="flex h-full items-center justify-center gap-6">
        <div className="relative aspect-[9/16] w-[min(230px,58vw)] shrink-0 overflow-hidden rounded-[26px] lg:h-full lg:max-h-[460px] lg:w-auto border-[6px] border-[#2a2421] bg-black shadow-[0_30px_70px_-20px_rgb(0_0_0/0.9)]">
          <AutoVideo src="/journey/final.mp4" poster="/journey/final.jpg" className="size-full object-cover" />
        </div>
        <ul className="hidden space-y-2 text-sm sm:block">
          {["Film lighting + grade", "Word-by-word captions", "Sound effects pass", "50 shots stitched to the voice", "Ready for TikTok, Shorts, Reels"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Check className="size-4 text-mint" strokeWidth={3} /> {t}
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  )
}

/* ── the steps ─────────────────────────────────────────────── */

const steps = [
  { n: "01", who: "You", title: "Pick an idea", text: "Type /ideas. The pipeline pitches stories in a proven formula and scores each one. You pick the one you like.", V: IdeaVisual },
  { n: "02", who: "AI", title: "The script is written", text: "A ~550-word script that follows the formula beat by beat, and has to score 10 or more out of 12 before anything else happens.", V: ScriptVisual },
  { n: "03", who: "AI", title: "The voice is recorded", text: "An ElevenLabs narrator reads it at the channel's speed and pitch, and every single word gets a timestamp.", V: VoiceVisual },
  { n: "04", who: "AI", title: "50 shots are planned", text: "Each line gets its own shots, cut exactly on the words, with a camera, a target and sound notes for every one.", V: PlanVisual },
  { n: "05", who: "AI", title: "Every shot is built and checked", text: "Agents stage the set, act the characters, render a preview and check it for clipping, framing and frozen bodies.", V: ShotsVisual },
  { n: "06", who: "You", title: "You get the finished short", text: "Film-lit, graded, captioned and with sound, as a 1080×1920 MP4. You watch it, ask for fixes in plain words, and post.", V: FinalVisual },
]

export function Journey() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLDivElement | null)[]>([])
  const reduce = useReducedMotion()

  useEffect(() => {
    // the active step is the one crossing the middle of the screen
    let raf = 0
    const pick = () => {
      raf = 0
      const mid = window.innerHeight / 2
      refs.current.forEach((el, i) => {
        if (!el) return
        const r = el.getBoundingClientRect()
        if (r.top <= mid && r.bottom > mid) setActive(i)
      })
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(pick)
    }
    pick()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => {
      window.removeEventListener("scroll", on)
      window.removeEventListener("resize", on)
      cancelAnimationFrame(raf)
    }
  }, [])

  const Active = steps[active].V

  return (
    <Section id="journey" className="overflow-visible">
      <SectionHeading
        pill="One real short, start to finish"
        title="Watch a short get made."
        sub="Scroll through every step."
        lead={<>These are the real files from our short <span className="text-foreground">“Every Pet Is Invisible”</span>, exactly as the pipeline made them.</>}
      />

      <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        {/* steps */}
        <div className="relative">
          <div aria-hidden className="absolute top-2 bottom-2 left-[19px] hidden w-px bg-white/10 lg:block" />
          {steps.map((s, i) => (
            <div
              key={s.n}
              ref={(el) => {
                refs.current[i] = el
              }}
              data-i={i}
              className="relative flex flex-col justify-center py-8 lg:min-h-[78vh] lg:py-0"
            >
              <div className={cn("transition-opacity duration-500 lg:pl-14", active === i ? "opacity-100" : "lg:opacity-35")}>
                <span
                  className={cn(
                    "absolute left-0 hidden size-10 place-items-center rounded-full border text-sm font-semibold transition-all duration-500 lg:grid",
                    active === i ? "border-crab bg-crab text-white shadow-[0_0_24px_rgb(255_75_62/0.6)]" : "border-white/15 bg-background text-dim",
                  )}
                >
                  {s.n}
                </span>
                <span className={cn("text-xs font-semibold tracking-widest uppercase", s.who === "You" ? "text-sky" : "text-crab")}>
                  <span className="lg:hidden">{s.n} · </span>
                  {s.who === "You" ? "You" : "AI crew"}
                </span>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{s.title}</h3>
                <p className="mt-3 max-w-md text-pretty text-lg text-muted-foreground">{s.text}</p>
              </div>
              {/* phone/tablet: the visual sits under its step */}
              <div className="mt-6 lg:hidden">
                <s.V />
              </div>
            </div>
          ))}
        </div>

        {/* desktop: sticky visual that changes with the step */}
        <div className="hidden lg:block">
          <div className="sticky top-[14vh] h-[72vh]">
            <div aria-hidden className="absolute inset-8 rounded-full bg-crab/15 blur-[80px]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="relative h-full"
                initial={reduce ? false : { opacity: 0, y: 28, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
                exit={reduce ? undefined : { opacity: 0, y: -20, scale: 0.98, transition: { duration: 0.18, ease: "easeIn" } }}
              >
                <Active />
              </motion.div>
            </AnimatePresence>
            <div className="absolute -bottom-8 left-0 flex w-full justify-center gap-1.5">
              {steps.map((s, i) => (
                <span key={s.n} className={cn("h-1.5 rounded-full transition-all duration-500", active === i ? "w-8 bg-crab" : "w-1.5 bg-white/20")} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

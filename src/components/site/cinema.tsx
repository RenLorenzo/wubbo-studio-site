"use client"

import { cn } from "@/lib/utils"
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react"
import { useEffect, useRef, type ReactNode } from "react"

/* ───────────────────────── Viewfinder ─────────────────────────
   Frames its children like a camera monitor: corner marks, a blinking
   REC dot, a running timecode and format label. The whole frame tilts
   in 3D toward the mouse. */
export function Viewfinder({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 110, damping: 16 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 110, damping: 16 })

  useEffect(() => {
    if (reduce) return
    const on = (e: PointerEvent) => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const clamp = (v: number) => Math.max(-0.5, Math.min(0.5, v))
      mx.set(clamp((e.clientX - (r.left + r.width / 2)) / (r.width * 1.6)))
      my.set(clamp((e.clientY - (r.top + r.height / 2)) / (r.height * 1.6)))
    }
    window.addEventListener("pointermove", on, { passive: true })
    return () => window.removeEventListener("pointermove", on)
  }, [reduce, mx, my])

  return (
    <div ref={ref} className={className} style={{ perspective: 1200 }}>
      <motion.div className="relative size-full" style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
        {children}
        <div aria-hidden className="pointer-events-none absolute inset-[3%] z-10">
          {/* corner marks */}
          {["top-0 left-0 border-t-2 border-l-2", "top-0 right-0 border-t-2 border-r-2", "bottom-0 left-0 border-b-2 border-l-2", "right-0 bottom-0 border-r-2 border-b-2"].map((c) => (
            <span key={c} className={cn("absolute size-7 rounded-[3px] border-white/70 sm:size-9", c)} />
          ))}
          {/* REC + timecode */}
          <div className="label-mono absolute top-3 left-4 flex items-center gap-2 !text-[10px] text-white/85 sm:top-4 sm:left-5">
            <span className="size-2 animate-[blink_1.1s_steps(2,start)_infinite] rounded-full bg-crab shadow-[0_0_10px_#ff4b3e]" />
            REC
            <Timecode className="ml-1 text-white/60" />
          </div>
          {/* format */}
          <div className="label-mono absolute top-3 right-4 !text-[10px] text-white/60 sm:top-4 sm:right-5">1080×1920 · 24FPS</div>
          {/* centre crosshair */}
          <span className="absolute top-1/2 left-1/2 h-5 w-px -translate-1/2 bg-white/25" />
          <span className="absolute top-1/2 left-1/2 h-px w-5 -translate-1/2 bg-white/25" />
          {/* battery / take */}
          <div className="label-mono absolute bottom-3 left-4 !text-[10px] text-white/50 sm:bottom-4 sm:left-5">TAKE 01</div>
        </div>
      </motion.div>
    </div>
  )
}

/** HH:MM:SS:FF timecode that runs at 24 fps (written straight to the DOM, no re-renders). */
function Timecode({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const start = performance.now()
    const p = (n: number) => String(n).padStart(2, "0")
    const id = window.setInterval(() => {
      const f = Math.floor(((performance.now() - start) / 1000) * 24)
      const s = Math.floor(f / 24)
      if (ref.current) ref.current.textContent = `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}:${p(f % 24)}`
    }, 1000 / 24)
    return () => window.clearInterval(id)
  }, [])
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      00:00:00:00
    </span>
  )
}

/* ───────────────────────── BrickText ─────────────────────────
   Letters drop in one after another and land with a little bounce,
   like blocks being placed. */
export function BrickText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <span className={className} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="text-metal inline-block"
          initial={reduce ? false : { y: "-110%", opacity: 0, rotate: i % 2 ? 8 : -8 }}
          animate={{ y: "0%", opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 520, damping: 17, mass: 0.8, delay: delay + i * 0.035 }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  )
}

/* ───────────────────────── FilmTicker ─────────────────────────
   Two crossing strips of huge words. They drift on their own and race
   when you scroll fast, then ease back. */
const wrap = (min: number, max: number, v: number) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

function useScrollBoost() {
  const { scrollY } = useScroll()
  const v = useVelocity(scrollY)
  const smooth = useSpring(v, { damping: 50, stiffness: 400 })
  return useTransform(smooth, [-1500, 0, 1500], [-6, 0, 6], { clamp: false })
}

function Strip({ children, speed, boost, className }: { children: ReactNode; speed: number; boost: MotionValue<number>; className?: string }) {
  const reduce = useReducedMotion()
  const base = useMotionValue(0)
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`)
  useAnimationFrame((_, delta) => {
    if (reduce) return
    const b = boost.get()
    base.set(base.get() + speed * (delta / 1000) * (1 + Math.abs(b)) * (b < 0 ? -1 : 1))
  })
  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div className="flex w-max" style={{ x }}>
        {children}
        {children}
      </motion.div>
    </div>
  )
}

function Sprockets() {
  return (
    <div aria-hidden className="flex w-full justify-between gap-3 overflow-hidden px-3">
      {Array.from({ length: 70 }, (_, i) => (
        <span key={i} className="h-2.5 w-4 shrink-0 rounded-[3px] bg-white/[0.13]" />
      ))}
    </div>
  )
}

export function FilmTicker({ words }: { words: string[] }) {
  const boost = useScrollBoost()
  const row = (variant: "outline" | "solid") =>
    words.map((w, i) => (
      <span key={`${variant}-${i}`} className="flex shrink-0 items-center">
        <span
          className={cn(
            "font-heading px-5 text-[56px] leading-none font-semibold tracking-[-0.04em] uppercase sm:px-8 sm:text-[96px]",
            variant === "solid" ? "text-[#1a0806]" : i % 2 ? "text-metal" : "text-stroke",
          )}
        >
          {w}
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/wubbo.png"
          alt=""
          className={cn("size-10 shrink-0 animate-[spin_8s_linear_infinite] rounded-full object-cover sm:size-14", variant === "solid" ? "ring-2 ring-black/30" : "ring-1 ring-white/20")}
        />
      </span>
    ))

  return (
    <section aria-label={`The pipeline: ${words.join(", ")}`} className="relative h-[340px] overflow-hidden sm:h-[460px]">
      {/* back strip: a strip of film */}
      <div className="absolute inset-x-[-5%] top-[33%] -translate-y-1/2 rotate-[3deg] border-y border-white/10 bg-[#0a0908] py-3 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)]">
        <Sprockets />
        <Strip speed={-2.2} boost={boost} className="py-3 sm:py-4">
          {row("outline")}
        </Strip>
        <Sprockets />
      </div>
      {/* front strip: hot tape */}
      <div className="absolute inset-x-[-5%] top-[68%] -translate-y-1/2 -rotate-[3deg] bg-gradient-to-r from-crab via-[#ff7a45] to-sun py-3 shadow-[0_30px_80px_-20px_rgb(255_75_62/0.6)] sm:py-4">
        <Strip speed={2.6} boost={boost}>
          {row("solid")}
        </Strip>
      </div>
    </section>
  )
}

/* ───────────────────────── CreditsRoll ─────────────────────────
   Film end credits that roll upward forever inside a masked window. */
export function CreditsRoll({ credits, className }: { credits: [string, string][]; className?: string }) {
  const list = (
    <div className="space-y-4 py-6">
      <p className="label-mono text-center !text-[10px] text-muted-foreground">Wubbo Studio presents</p>
      <p className="font-heading text-center text-3xl font-semibold tracking-tight">A short by you</p>
      <div className="h-4" />
      {credits.map(([role, name]) => (
        <div key={role + name} className="grid grid-cols-2 gap-4 text-[13px] sm:text-sm">
          <span className="text-right text-muted-foreground">{role}</span>
          <span className="font-medium">{name}</span>
        </div>
      ))}
      <div className="h-6" />
    </div>
  )
  return (
    <div className={cn("relative overflow-hidden [mask-image:linear-gradient(transparent,#000_18%,#000_82%,transparent)]", className)}>
      <div className="animate-credits">
        {list}
        <div aria-hidden>{list}</div>
      </div>
    </div>
  )
}

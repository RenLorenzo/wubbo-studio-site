"use client"

import { animate, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"
import { useEffect, useRef, useState, type ReactNode } from "react"

/** Thin gradient bar at the very top that fills as you scroll the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return <motion.div aria-hidden style={{ scaleX: x }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-crab via-[#ff8a45] to-sun" />
}

/** Feeds the pointer position to the hovered `.spot` card so its highlight follows the mouse. */
export function Spotlight() {
  useEffect(() => {
    let last: HTMLElement | null = null
    let lastMagnet: HTMLElement | null = null
    const fine = matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches
    const on = (e: PointerEvent) => {
      // magnetic buttons: lean toward the cursor while hovered
      if (fine) {
        const m = (e.target as Element | null)?.closest?.(".magnet") as HTMLElement | null
        if (lastMagnet && lastMagnet !== m) lastMagnet.style.transform = ""
        lastMagnet = m
        if (m) {
          const r = m.getBoundingClientRect()
          m.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.15}px, ${(e.clientY - (r.top + r.height / 2)) * 0.3}px)`
        }
      }
      const el = (e.target as Element | null)?.closest?.(".spot") as HTMLElement | null
      if (last && last !== el) last.style.setProperty("--spot-o", "0")
      last = el
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty("--mx", `${e.clientX - r.left}px`)
      el.style.setProperty("--my", `${e.clientY - r.top}px`)
      el.style.setProperty("--spot-o", "1")
    }
    window.addEventListener("pointermove", on, { passive: true })
    return () => window.removeEventListener("pointermove", on)
  }, [])
  return null
}

/** Counts up from 0 when it scrolls into view. */
export function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const reduce = useReducedMotion()
  const [v, setV] = useState(to)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: (n) => setV(Math.round(n)) })
    return () => c.stop()
  }, [inView, reduce, to])
  return (
    <span ref={ref} className={className}>
      {v}
    </span>
  )
}

/** Splits text into words that rise in one after another. */
export function Words({ text, className, wordClassName, delay = 0 }: { text: string; className?: string; wordClassName?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={`inline-block ${wordClassName ?? ""}`}
            initial={reduce ? false : { y: "105%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "0px 0px -40px 0px" }}
            transition={{ duration: 0.75, delay: delay + i * 0.045, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
            {" "}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/** Tilts a block back in 3D and lets it settle flat as it scrolls into view. */
export function TiltIn({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.35"] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0.3, 1])
  return (
    <div ref={ref} className={className} style={{ perspective: 1400 }}>
      <motion.div style={reduce ? undefined : { rotateX, scale, opacity, transformOrigin: "50% 0%" }}>{children}</motion.div>
    </div>
  )
}

/** Moves its child up/down a little as the page scrolls (parallax). */
export function Parallax({ children, className, range = 80 }: { children: ReactNode; className?: string; range?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [range, -range])
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  )
}

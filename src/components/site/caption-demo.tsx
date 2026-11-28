"use client"

import { useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"

const words = "In this world, every pet is invisible. Every dog. Every cat.".split(" ")

export function CaptionDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!inView || reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 420)
    return () => clearInterval(t)
  }, [inView, reduce])
  return (
    <div ref={ref} className="relative grid h-full place-items-center overflow-hidden rounded-2xl bg-black">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/board/b02.jpg" alt="" className="absolute inset-0 size-full object-cover opacity-70" />
      <span
        key={i}
        className="relative animate-in zoom-in-75 fade-in text-[34px] font-black tracking-tight text-white [-webkit-text-stroke:2px_black] [paint-order:stroke] duration-150"
        style={{ fontFamily: "Verdana, Geneva, sans-serif", textShadow: "0 3px 0 #000" }}
      >
        {words[i].replace(/[.,]/g, "")}
      </span>
    </div>
  )
}

"use client"

import { site } from "@/config/site"
import { useEffect, useState } from "react"

const end = site.offerEnds ? new Date(site.offerEnds).getTime() : NaN

function fmt(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  const d = Math.floor(s / 86400)
  const h = Math.floor((s % 86400) / 3600)
  const m = Math.floor((s % 3600) / 60)
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${d ? d + "d " : ""}${pad(h)}h ${pad(m)}m ${pad(s % 60)}s`
}

/** Shows only when config.offerEnds is a real future date; hides itself when it passes. */
export function Countdown({ className, prefix }: { className?: string; prefix?: string }) {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    if (Number.isNaN(end)) return
    const tick = () => setNow(Date.now())
    const first = setTimeout(tick, 0)
    const t = setInterval(tick, 1000)
    return () => (clearTimeout(first), clearInterval(t))
  }, [])
  if (Number.isNaN(end) || now === null || end - now <= 0) return null
  return (
    <p className={className}>
      {prefix ?? site.offerText} · ends in <b className="font-semibold tabular-nums text-sun">{fmt(end - now)}</b>
    </p>
  )
}

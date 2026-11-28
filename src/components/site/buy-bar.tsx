"use client"

import { buyHref, buyIsExternal, savePct, site } from "@/config/site"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"

/** Floating buy bar: appears after the hero, hides over the pricing card and the final CTA. */
export function BuyBar() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const hero = document.getElementById("top")
    const hide = ["pricing", "final"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (!hero) return
    let past = false
    const over = new Set<Element>()
    const upd = () => setShow(past && over.size === 0)
    const a = new IntersectionObserver(([e]) => ((past = !e.isIntersecting), upd()))
    const b = new IntersectionObserver(
      (es) => {
        es.forEach((e) => (e.isIntersecting ? over.add(e.target) : over.delete(e.target)))
        upd()
      },
      { threshold: 0.15 },
    )
    a.observe(hero)
    hide.forEach((el) => b.observe(el))
    return () => (a.disconnect(), b.disconnect())
  }, [])
  const ext = buyIsExternal ? { target: "_blank", rel: "noopener" } : {}
  return (
    <div
      className={cn(
        "fixed inset-x-3 bottom-3 z-40 transition-all duration-500 md:inset-x-auto md:bottom-6 md:left-1/2 md:-translate-x-1/2",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[140%] opacity-0",
      )}
    >
      <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-[#1a1716]/85 py-2 pr-2 pl-4 shadow-[0_20px_60px_-10px_rgb(0_0_0/0.9)] backdrop-blur-xl md:rounded-full md:pl-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/wubbo.png" alt="" className="hidden size-8 rounded-full bg-[#e9e4de] md:block" />
        <span className="flex items-center gap-2 text-sm whitespace-nowrap">
          <span className="hidden text-muted-foreground lg:inline">Your own AI film crew ·</span>
          {site.compareAt && <s className="text-dim">{site.compareAt}</s>}
          <b className="text-base font-semibold">{site.price}</b>
          <span className="hidden text-muted-foreground sm:inline">{site.priceNote}</span>
          {savePct > 0 && <span className="rounded-full bg-mint/15 px-2 py-0.5 text-xs font-semibold text-mint">-{savePct}%</span>}
        </span>
        <a
          href={buyHref}
          {...ext}
          data-checkout
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-b from-[#ff6a52] to-crab px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white shadow-[0_1px_0_rgb(255_255_255/0.35)_inset,0_8px_24px_-6px_rgb(255_75_62/0.8)] transition-transform hover:-translate-y-px md:rounded-full"
        >
          Get the pipeline <ArrowRight className="size-4" />
        </a>
      </div>
    </div>
  )
}

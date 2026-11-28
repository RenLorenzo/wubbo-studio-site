"use client"

import { buyHref, buyIsExternal, site } from "@/config/site"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

/** Phone-only bottom bar: shows after the hero, hides over the pricing card. */
export function BuyBar() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const hero = document.getElementById("top")
    const pricing = document.getElementById("pricing")
    if (!hero || !pricing) return
    let past = false
    let onPricing = false
    const upd = () => setShow(past && !onPricing)
    const a = new IntersectionObserver(([e]) => ((past = !e.isIntersecting), upd()))
    const b = new IntersectionObserver(([e]) => ((onPricing = e.isIntersecting), upd()), { threshold: 0.15 })
    a.observe(hero)
    b.observe(pricing)
    return () => (a.disconnect(), b.disconnect())
  }, [])
  return (
    <div
      className={cn(
        "fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#1a1716]/90 py-2 pr-2 pl-4 shadow-[0_20px_50px_-10px_rgb(0_0_0/0.9)] backdrop-blur-xl transition-transform duration-300 md:hidden",
        show ? "translate-y-0" : "translate-y-[140%]",
      )}
    >
      <span className="text-sm">
        <b className="text-lg font-semibold">{site.price}</b> <span className="text-muted-foreground">{site.priceNote}</span>
      </span>
      <a href={buyHref} {...(buyIsExternal ? { target: "_blank", rel: "noopener" } : {})} className="rounded-xl bg-crab px-4 py-2.5 text-sm font-semibold text-white">
        Get access
      </a>
    </div>
  )
}

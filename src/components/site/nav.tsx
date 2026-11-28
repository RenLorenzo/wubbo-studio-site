"use client"

import { buyHref, buyIsExternal, site } from "@/config/site"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"
import { useEffect, useState } from "react"

const links = [
  ["Examples", "#examples"],
  ["Watch", "#watch"],
  ["How it's made", "#journey"],
  ["Pipeline", "#pipeline"],
  ["AI crew", "#crew"],
  ["Pricing", "#pricing"],
  ["FAQ", "#faq"],
] as const

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])

  return (
    <header className="rise fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div
        className={cn(
          "mx-auto flex h-14 max-w-[1200px] items-center gap-4 rounded-full border border-white/10 pl-2 pr-2 backdrop-blur-xl transition-all duration-300",
          scrolled || open ? "bg-[#141211]/85 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.8)]" : "bg-white/[0.03]",
        )}
      >
        <a href="#top" className="flex items-center gap-2.5 rounded-full pr-2 text-[17px] font-semibold tracking-tight" aria-label={`${site.brand}, back to top`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/wubbo.png" alt="" width={36} height={36} className="size-9 rounded-full bg-[#e9e4de] object-cover ring-1 ring-white/15" />
          <span className="whitespace-nowrap max-[400px]:hidden">{site.brand}</span>
        </a>

        <nav aria-label="Main" className="mx-auto hidden items-center gap-0.5 xl:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={cn(
                "rounded-full px-3 py-2 text-sm whitespace-nowrap transition-colors hover:bg-white/5 hover:text-foreground",
                href === "#pricing" ? "font-medium text-foreground" : "text-muted-foreground",
              )}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 xl:ml-0">
          <a href={site.loginUrl} target="_blank" rel="noopener" className="hidden rounded-full px-3 py-2 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground sm:block">
            Log in
          </a>
          <a
            href={buyHref}
            {...(buyIsExternal ? { target: "_blank", rel: "noopener" } : {})}
            data-checkout
            className="inline-flex h-10 items-center gap-2 rounded-full whitespace-nowrap bg-gradient-to-b from-[#ff6a52] to-crab pr-1.5 pl-4 text-sm font-semibold text-white shadow-[0_1px_0_rgb(255_255_255/0.35)_inset,0_8px_24px_-6px_rgb(255_75_62/0.8)] transition-transform hover:-translate-y-px"
          >
            Get access
            <span className="rounded-full bg-black/25 px-2.5 py-1 text-xs">{site.price}</span>
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-muted-foreground hover:bg-white/5 hover:text-foreground xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="mx-auto mt-2 grid max-w-[1200px] gap-1 rounded-3xl border border-white/10 bg-[#141211]/95 p-2 backdrop-blur-xl xl:hidden">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-[15px] font-medium hover:bg-white/5">
              {label}
            </a>
          ))}
          <a href={site.loginUrl} target="_blank" rel="noopener" className="rounded-2xl px-4 py-3 text-[15px] font-medium text-muted-foreground hover:bg-white/5">
            Log in
          </a>
          <a
            href={buyHref}
            {...(buyIsExternal ? { target: "_blank", rel: "noopener" } : {})}
            data-checkout
            onClick={() => setOpen(false)}
            className="mt-1 flex items-center justify-between rounded-2xl bg-crab px-4 py-3 text-[15px] font-semibold text-white"
          >
            Get the pipeline
            <span>
              {site.compareAt && <s className="mr-2 font-medium text-white/60">{site.compareAt}</s>}
              {site.price}
            </span>
          </a>
        </nav>
      )}
    </header>
  )
}

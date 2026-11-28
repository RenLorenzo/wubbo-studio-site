import { buyHref, buyIsExternal, savePct, site } from "@/config/site"
import { cn } from "@/lib/utils"
import { ArrowRight, Check, Lock } from "lucide-react"
import type { ReactNode } from "react"
import { Reveal } from "./reveal"

const ext = buyIsExternal ? { target: "_blank", rel: "noopener" } : {}

export function BuyButton({
  children = "Get the pipeline",
  size = "lg",
  className,
  showPrice = true,
}: {
  children?: ReactNode
  size?: "sm" | "md" | "lg"
  className?: string
  showPrice?: boolean
}) {
  return (
    <a
      href={buyHref}
      {...ext}
      data-checkout
      className={cn(
        "cta-glow group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-b from-[#ff6a52] to-crab font-semibold text-white whitespace-nowrap",
        "shadow-[0_1px_0_rgb(255_255_255/0.4)_inset,0_0_0_1px_rgb(255_120_90/0.5),0_12px_36px_-6px_rgb(255_75_62/0.75)] transition-all duration-200",
        "hover:-translate-y-0.5 hover:shadow-[0_1px_0_rgb(255_255_255/0.4)_inset,0_0_0_1px_rgb(255_140_110/0.7),0_18px_48px_-6px_rgb(255_75_62/0.95)] active:translate-y-0",
        "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sun",
        size === "sm" && "h-9 px-4 text-sm",
        size === "md" && "h-11 px-5 text-[15px]",
        size === "lg" && "magnet h-14 pl-6 pr-2 text-[17px]",
        className,
      )}
    >
      {/* shine sweep */}
      <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
      <span>{children}</span>
      {showPrice && size === "lg" ? (
        <span className="flex h-10 items-center gap-2 rounded-full bg-black/25 px-4 text-base">
          {site.compareAt && <s className="text-white/55 font-medium">{site.compareAt}</s>}
          <b className="font-bold">{site.price}</b>
        </span>
      ) : (
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      )}
    </a>
  )
}

/** Small "why it's safe to buy" line shown under buy buttons (Algrow-style). */
export function Reassure({ className, center }: { className?: string; center?: boolean }) {
  const items = [`${site.price} ${site.priceNote}`, "Instant access", "Yours to keep"]
  return (
    <p className={cn("flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-muted-foreground", center && "justify-center", className)}>
      {items.map((t) => (
        <span key={t} className="flex items-center gap-1.5">
          <Check className="size-3.5 text-mint" strokeWidth={3} />
          {t}
        </span>
      ))}
      <span className="flex items-center gap-1.5">
        <Lock className="size-3.5" /> Secure checkout by Whop
      </span>
    </p>
  )
}

/** Savings chip, e.g. "Save 20%". Hidden when there's no compare-at price. */
export function SaveChip({ className }: { className?: string }) {
  if (!savePct) return null
  return <span className={cn("rounded-full bg-mint/15 px-2 py-0.5 text-xs font-semibold text-mint", className)}>Save {savePct}%</span>
}

/** A compact buy strip placed between long sections so a buy button is never far away. */
export function InlineCta({ title, sub, cta = "Get the pipeline" }: { title: string; sub?: string; cta?: string }) {
  return (
    <section aria-label="Get the pipeline" className="px-4 py-6 sm:px-6">
      <Reveal className="relative mx-auto max-w-[1000px] overflow-hidden rounded-[28px] bg-gradient-to-r from-crab/50 via-white/10 to-sun/30 p-px">
        <div className="spot relative flex flex-col items-center gap-6 overflow-hidden rounded-[27px] bg-panel px-6 py-8 text-center sm:px-10 md:flex-row md:text-left">
          <div aria-hidden className="studs absolute inset-0 opacity-40" />
          <div aria-hidden className="absolute -right-20 -bottom-24 h-64 w-64 rounded-full bg-crab/25 blur-[90px]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/wubbo.png" alt="" width={56} height={56} className="relative size-14 shrink-0 rounded-2xl bg-[#e9e4de] object-cover ring-1 ring-white/15" />
          <div className="relative min-w-0 flex-1">
            <p className="flex flex-wrap items-center justify-center gap-2 text-xl font-semibold tracking-tight sm:text-2xl md:justify-start">
              {title}
              <SaveChip />
            </p>
            {sub && <p className="mt-1 text-pretty text-muted-foreground">{sub}</p>}
            <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[13px] text-muted-foreground md:justify-start">
              {["One-time payment", "Instant access", "Free updates"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-mint" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <BuyButton className="relative shrink-0">{cta}</BuyButton>
        </div>
      </Reveal>
    </section>
  )
}

export function LoginLink({ className }: { className?: string }) {
  return (
    <a
      href={site.loginUrl}
      target="_blank"
      rel="noopener"
      className={cn("rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground", className)}
    >
      Log in
    </a>
  )
}

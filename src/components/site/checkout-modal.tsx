"use client"

import { site } from "@/config/site"
import { loadWhop } from "@whop/elements"
import { Checkout, CheckoutElement, WhopElements } from "@whop/elements-react"
import { ExternalLink, Lock, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

type WhopLoad = ReturnType<typeof loadWhop>

/**
 * Whop's checkout, embedded on this site. Any link marked `data-checkout` (the buy buttons) opens it
 * instead of leaving for whop.com. Without JavaScript those links still open the Whop checkout page.
 */
export function CheckoutModal() {
  const [open, setOpen] = useState(false)
  const [failed, setFailed] = useState(false)
  const [mountKey, setMountKey] = useState(0)
  // Whop's script loads on the first buy click, not for every visitor.
  const [whop, setWhop] = useState<WhopLoad | null>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  // Open from any buy link. Ctrl/Cmd/middle clicks keep the normal "open in a new tab" behaviour.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = (e.target as Element | null)?.closest?.("a[data-checkout]")
      if (!link) return
      e.preventDefault()
      setWhop((w) => w ?? loadWhop())
      setOpen(true)
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  // Esc closes; lock page scroll while open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    const { overflow } = document.body.style
    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", onKey)
    closeBtn.current?.focus()
    return () => {
      document.body.style.overflow = overflow
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const close = () => {
    setOpen(false)
    // A checkout session is minted per mount: start fresh next time.
    setMountKey((k) => k + 1)
    setFailed(false)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={`Checkout: ${site.brand} pipeline`}>
      <button type="button" aria-label="Close checkout" tabIndex={-1} onClick={close} className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
      <div className="relative flex max-h-[100dvh] w-full max-w-[520px] flex-col overflow-hidden rounded-t-[28px] border border-white/10 bg-[#121010] shadow-[0_40px_120px_-20px_rgb(0_0_0/0.9)] sm:max-h-[92dvh] sm:rounded-[28px]">
        <div className="flex items-center gap-3 border-b border-white/8 px-5 py-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/wubbo.png" alt="" width={32} height={32} className="size-8 rounded-full bg-[#e9e4de]" />
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">{site.brand} pipeline</p>
            <p className="text-xs text-muted-foreground">
              {site.price} {site.priceNote} · instant access
            </p>
          </div>
          <button ref={closeBtn} type="button" onClick={close} aria-label="Close checkout" className="grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-white/10 hover:text-foreground">
            <X className="size-5" />
          </button>
        </div>

        <div className="min-h-[420px] flex-1 overflow-y-auto px-3 py-3 sm:px-4">
          {failed ? (
            <div className="grid h-full min-h-[380px] place-items-center px-6 text-center">
              <div>
                <p className="font-semibold">The checkout couldn&apos;t load here.</p>
                <p className="mt-1 text-sm text-muted-foreground">You can pay on Whop&apos;s own checkout page instead.</p>
                <a href={site.whopCheckoutUrl} className="mt-5 inline-flex items-center gap-2 rounded-full bg-crab px-5 py-3 font-semibold text-white">
                  Open checkout on whop.com <ExternalLink className="size-4" />
                </a>
              </div>
            </div>
          ) : (
            <WhopElements
              key={mountKey}
              elements={whop}
              appearance={{ theme: { appearance: "dark", accentColor: "tomato" } }}
              onLoadError={() => setFailed(true)}
            >
              <Checkout checkoutConfiguration={site.whopCheckoutConfig} returnUrl={`${window.location.origin}/thanks`} metadata={{ source: "ecimortos.dev-embed" }}>
                <CheckoutElement onError={() => setFailed(true)} />
              </Checkout>
            </WhopElements>
          )}
        </div>

        <p className="flex items-center justify-center gap-1.5 border-t border-white/8 px-5 py-3 text-center text-[11px] text-muted-foreground">
          <Lock className="size-3" /> Secure checkout by Whop. Card statements read WHOP*WUBBOSTUDIO.{" "}
          {!failed && (
            <a href={site.whopCheckoutUrl} className="underline underline-offset-2 hover:text-foreground">
              Open on whop.com
            </a>
          )}
        </p>
      </div>
    </div>
  )
}

"use client"

import { BuyButton } from "@/components/site/buy"
import { site } from "@/config/site"
import { Download, ExternalLink, FileText, LogIn, MessageCircle } from "lucide-react"
import { useSyncExternalStore } from "react"

const noSubscribe = () => () => {}
const readStatus = () => new URLSearchParams(window.location.search).get("status")

const steps = [
  {
    icon: <LogIn className="size-5 text-sun" />,
    t: "Log in to Whop",
    d: "Use the same email you paid with. Paid with Apple Pay or Google Pay? Use the email on your Whop receipt.",
  },
  {
    icon: <Download className="size-5 text-sky" />,
    t: "Open Files and download everything",
    d: "In Wubbo Studio on Whop, open Files and download the setup guide (One-Line Studio Guide.pdf) and all 7 parts of OneLineStudio_v1.0.",
  },
  {
    icon: <FileText className="size-5 text-mint" />,
    t: "Follow the setup guide",
    d: "It walks you through Blender, Python, ffmpeg and Claude Code, then your first clip.",
  },
]

/** Whop sends buyers here after checkout with `?payment=…&status=…`; a plain visit (no status) is treated as a finished purchase. */
export function ThanksBody() {
  // null while prerendering, the real query string in the browser
  const status = useSyncExternalStore(noSubscribe, readStatus, () => null)

  if (status === "failed" || status === "canceled") {
    return (
      <div className="space-y-6">
        <h1 className="h-display text-[40px] sm:text-[52px]">Payment didn&apos;t go through.</h1>
        <p className="text-lg text-muted-foreground">
          {status === "canceled" ? "The payment was cancelled." : "Your bank or payment method declined it."} Nothing was charged. You can try again, with the same or another
          payment method.
        </p>
        <BuyButton>Try again</BuyButton>
      </div>
    )
  }

  return (
    <div>
      <p className="label-mono text-mint">Payment received</p>
      <h1 className="h-display mt-3 text-[40px] sm:text-[52px]">You&apos;re in. Here&apos;s how to get your files.</h1>
      <p className="mt-3 text-lg text-muted-foreground">Your access is ready now. Whop also emails you a receipt.</p>

      <ol className="mt-10 space-y-4">
        {steps.map((s, i) => (
          <li key={s.t} className="flex gap-4 rounded-3xl border border-white/8 bg-panel p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/5">{s.icon}</span>
            <div>
              <h2 className="font-semibold">
                {i + 1}. {s.t}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>

      <a
        href={site.loginUrl}
        className="mt-8 inline-flex h-14 items-center gap-3 rounded-full bg-gradient-to-b from-[#ff6a52] to-crab px-7 text-[17px] font-semibold text-white shadow-[0_12px_36px_-6px_rgb(255_75_62/0.75)]"
      >
        Open my files on Whop <ExternalLink className="size-4" />
      </a>

      <div className="mt-12 rounded-3xl border border-white/8 bg-white/[0.03] p-5 text-sm text-muted-foreground">
        <p className="flex items-center gap-2 font-semibold text-foreground">
          <MessageCircle className="size-4" /> Can&apos;t find it?
        </p>
        <p className="mt-2">
          Most often you&apos;re logged in to Whop with a different email than the one you paid with. Log out, then log in with the email on your receipt. Still stuck? Message
          us through <strong className="text-foreground">Support</strong> in the {site.brand} Whop. If it won&apos;t run on a PC that meets the requirements, see the{" "}
          <a href={site.refundUrl} className="text-foreground underline underline-offset-2">
            refund policy
          </a>
          .
        </p>
      </div>
    </div>
  )
}

import { site } from "@/config/site"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"
import { Footer } from "./closing"

/** Logo + "back to the site" header for the plain pages. */
export function SimpleHeader() {
  return (
    <header className="mx-auto flex max-w-[760px] items-center justify-between px-4 pt-8 sm:px-6">
      <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/wubbo.png" alt="" width={32} height={32} className="size-8 rounded-full bg-[#e9e4de]" />
        {site.brand}
      </Link>
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Back to the site
      </Link>
    </header>
  )
}

/** Plain text page (refund, privacy): logo header, one readable column, the site footer. */
export function SimplePage({ title, sub, children }: { title: string; sub?: ReactNode; children: ReactNode }) {
  return (
    <>
      <SimpleHeader />
      <main id="main" className="mx-auto max-w-[760px] px-4 pt-14 pb-20 sm:px-6">
        <h1 className="h-display text-[40px] sm:text-[52px]">{title}</h1>
        {sub && <p className="mt-3 text-lg text-muted-foreground">{sub}</p>}
        <div className="prose-simple mt-10 space-y-8 text-[15px] leading-relaxed text-foreground/90">{children}</div>
      </main>
      <Footer />
    </>
  )
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight text-foreground">{title}</h2>
      <div className="mt-3 space-y-3 text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-2 [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-foreground">
        {children}
      </div>
    </section>
  )
}

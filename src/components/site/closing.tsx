import { site } from "@/config/site"
import { BuyButton, Reassure } from "./buy"
import { Countdown } from "./countdown"
import { Reveal } from "./reveal"

export function Results() {
  if (!site.results.length) return null
  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-8 sm:px-6">
      <Reveal className="grid grid-cols-2 gap-3 rounded-3xl border border-white/8 bg-panel p-4 sm:grid-cols-4">
        {site.results.map((r) => (
          <div key={r.label} className="rounded-2xl bg-panel-2 p-5 text-center">
            <div className="text-4xl font-semibold tracking-tight text-sun">{r.value}</div>
            <div className="mt-1 text-sm text-muted-foreground">{r.label}</div>
          </div>
        ))}
      </Reveal>
      <p className="mt-3 text-center text-xs text-dim">
        Our own results, not typical and not guaranteed.{" "}
        {site.channelUrl && (
          <a href={site.channelUrl} target="_blank" rel="noopener" className="underline-offset-2 hover:underline">
            See the channel ↗
          </a>
        )}
      </p>
    </section>
  )
}

export function FinalCta() {
  return (
    <section id="final" className="relative overflow-hidden px-4 pt-24 pb-28 sm:px-6">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="studs fade-y absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 mx-auto h-[420px] max-w-4xl rounded-full bg-crab/25 blur-[140px]" />
      </div>
      <div className="relative mx-auto max-w-[1100px] text-center">
        <Reveal>
          <h2 className="h-display text-[44px] sm:text-6xl lg:text-[76px]">
            <span className="text-metal">Your first short</span>
            <span className="text-fire block pb-2">starts with one idea.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="mt-10 flex flex-col items-center gap-3">
          <BuyButton>Start your studio</BuyButton>
          <Reassure center />
          <Countdown className="text-sm text-muted-foreground" />
        </Reveal>
        <Reveal delay={0.12} y={40} className="relative mx-auto mt-12 max-w-[980px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/renders/group_cast.webp" alt="Wubbo and his family, the channel's blocky cast, waving together" loading="lazy" className="mx-auto w-full object-contain drop-shadow-[0_40px_50px_rgb(0_0_0/0.7)]" />
          <div aria-hidden className="absolute inset-x-[8%] bottom-0 h-10 rounded-[50%] bg-black/70 blur-xl" />
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  const links = [
    ["Terms", site.termsUrl],
    ["Privacy", site.privacyUrl],
    ["Refunds", site.refundUrl],
    ["Contact", site.supportEmail ? `mailto:${site.supportEmail}` : ""],
  ].filter(([, h]) => h)
  return (
    <footer className="border-t border-white/8 px-4 pt-10 pb-28 sm:px-6 sm:pb-12">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/wubbo.png" alt="" width={32} height={32} className="size-8 rounded-full bg-[#e9e4de]" />
          <span className="font-semibold">{site.brand}</span>
          <span className="text-sm text-dim">© 2026</span>
        </div>
        {links.length > 0 && (
          <nav aria-label="Legal" className="flex flex-wrap gap-5 text-sm text-muted-foreground">
            {links.map(([l, h]) => (
              <a key={l} href={h} className="hover:text-foreground">
                {l}
              </a>
            ))}
          </nav>
        )}
      </div>
      <p className="mx-auto mt-6 max-w-[1200px] text-xs leading-relaxed text-dim">
        Not affiliated with or endorsed by Roblox Corporation, Anthropic, the Blender Foundation or ElevenLabs. Views and earnings are not guaranteed.
      </p>
    </footer>
  )
}

import { facts, site } from "@/config/site"
import { BadgeCheck, Check, Clock, Cpu, Infinity as InfinityIcon, KeyRound, Lock, Ticket, Wrench, Zap } from "lucide-react"
import { BuyButton, SaveChip } from "./buy"
import { Countdown } from "./countdown"
import { Reveal } from "./reveal"
import { Section, SectionHeading } from "./section"

const ticks = [
  "The complete Claude Code + Blender pipeline",
  `${facts.agents} AI agent roles with smart model routing`,
  `Asset library: ${facts.characters} characters, ${facts.props} props, ${facts.sets} sets`,
  "Film look, automatic quality checks, captions and sound tools",
  "Setup guide and cloud GPU render kit",
  "Free updates",
]

const needs = [
  { icon: <Cpu className="size-5 text-sky" />, t: "A Windows PC", d: "Windows 10 or 11, ~16 GB memory, ~50 GB free disk (a short's working files take ~10 GB). No gaming GPU needed: we make ours on built-in graphics. A phone is not enough." },
  { icon: <KeyRound className="size-5 text-sun" />, t: "AI subscriptions", d: "Claude Code on a Claude Pro or Max plan, and ElevenLabs for the voice. You pay those providers directly." },
  { icon: <Wrench className="size-5 text-mint" />, t: "Free tools", d: "Blender, Python and ffmpeg. The setup guide walks you through them." },
  { icon: <Clock className="size-5 text-crab" />, t: "Time", d: "Shots arrive as previews while the agents work. The full-resolution render runs overnight (about 4–12 h on our PC), faster on a cloud GPU." },
]

export function Pricing() {
  return (
    <Section id="pricing">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-[500px] max-w-3xl rounded-full bg-crab/15 blur-[140px]" />
      <SectionHeading pill="Pricing" title="One payment." sub="Your own studio, for good." />

      <div className="relative mt-16 grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal className="relative">
         <div className="[filter:drop-shadow(0_30px_50px_rgb(255_75_62/0.28))]">
          <div className="ticket border-spin relative rounded-[32px] bg-gradient-to-b from-crab via-crab/30 to-sun/20 p-px">
          <div className="spot relative overflow-hidden rounded-[31px] bg-panel">
            <div className="studs absolute inset-0 opacity-40" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/renders/hero_wubbo_alt.webp" alt="" loading="lazy" className="pointer-events-none absolute -top-4 -right-10 hidden w-56 object-contain opacity-95 drop-shadow-[0_20px_30px_rgb(0_0_0/0.7)] sm:block" />
            <div className="relative p-7 sm:p-9">
              <p className="label-mono mb-4 flex items-center gap-2 text-muted-foreground">
                <Ticket className="size-3.5 text-crab" /> Admit one · Lifetime pass
              </p>
              <span className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-crab/15 px-3 py-1 text-xs font-semibold text-crab">
                  {site.compareAt ? site.offerText : "Full access"}
                </span>
                <SaveChip className="py-1" />
              </span>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">{site.brand} pipeline</h3>
              <p className="mt-1 text-muted-foreground">Complete pipeline + asset library</p>
              <p className="mt-6 flex items-baseline gap-3">
                {site.compareAt && <s className="text-2xl text-dim">{site.compareAt}</s>}
                <span className="text-metal font-heading text-7xl font-semibold tracking-[-0.05em] sm:text-8xl">{site.price}</span>
                <span className="text-muted-foreground">{site.priceNote}</span>
              </p>
              <Countdown className="mt-2 text-sm text-muted-foreground" />
              <ul className="mt-7 space-y-3">
                {ticks.map((t) => (
                  <li key={t} className="flex gap-3 text-[15px]">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md bg-sun text-black">
                      <Check className="size-3.5" strokeWidth={4} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <BuyButton className="mt-8 w-full justify-between">Get instant access</BuyButton>
              {site.guarantee && (
                <p className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-mint/25 bg-mint/10 px-4 py-3 text-sm font-medium text-mint">
                  <BadgeCheck className="size-4" /> {site.guarantee}
                </p>
              )}
              <ul className="mt-5 grid grid-cols-3 gap-2 text-center text-[11px] text-muted-foreground">
                {[
                  [<Zap key="z" className="mx-auto size-4 text-sun" />, "Instant access"],
                  [<InfinityIcon key="i" className="mx-auto size-4 text-sky" />, "Pay once, keep it"],
                  [<Lock key="l" className="mx-auto size-4 text-mint" />, "Secure via Whop"],
                ].map(([icon, label]) => (
                  <li key={label as string} className="rounded-xl bg-white/[0.03] px-2 py-2.5">
                    {icon}
                    <span className="mt-1 block">{label}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
                <Lock className="mt-0.5 size-3.5 shrink-0" />
                <span>
                  Secure checkout through Whop. After paying, log in at{" "}
                  <a href={site.loginUrl} target="_blank" rel="noopener" className="text-foreground underline-offset-2 hover:underline">
                    whop.com
                  </a>{" "}
                  with the email you bought with.
                </span>
              </p>
            </div>

            {/* perforation + tear-off stub (height must match --stub in .ticket) */}
            <div aria-hidden className="relative mx-6 border-t-2 border-dashed border-white/15" />
            <div className="relative flex h-[148px] items-center justify-between gap-4 px-7 sm:px-9">
              <div className="min-w-0">
                <p className="label-mono text-crab">Admit one</p>
                <p className="font-heading mt-1 text-2xl font-semibold tracking-tight">{site.brand}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {site.price} {site.priceNote} · Seat: director&apos;s chair
                </p>
              </div>
              <div aria-hidden className="shrink-0 text-right">
                <div className="barcode h-12 w-24 text-white/70 sm:w-36" />
                <p className="label-mono mt-2 !text-[10px] text-dim">WS · 0019</p>
              </div>
            </div>
          </div>
          </div>
         </div>
        </Reveal>

        <Reveal delay={0.08} id="needs" className="spot scroll-mt-28 rounded-[32px] border border-white/8 bg-panel/80 p-7 backdrop-blur sm:p-9">
          <h3 className="text-2xl font-semibold tracking-tight">Before you buy</h3>
          <p className="mt-1 text-muted-foreground">What you need, so there are no surprises.</p>
          <ul className="mt-6 space-y-5">
            {needs.map((n) => (
              <li key={n.t} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/5">{n.icon}</span>
                <div>
                  <h4 className="font-semibold">{n.t}</h4>
                  <p className="mt-0.5 text-pretty text-sm text-muted-foreground">{n.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* what happens after you buy */}
      <Reveal delay={0.12} className="relative mt-6">
        <ol className="grid gap-3 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.t} className="flex gap-4 spot rounded-3xl border border-white/8 bg-panel/80 p-5 backdrop-blur transition-colors hover:border-white/15">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-crab/15 text-sm font-semibold text-crab">{i + 1}</span>
              <div>
                <h4 className="font-semibold">{s.t}</h4>
                <p className="mt-0.5 text-pretty text-sm text-muted-foreground">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  )
}

const steps = [
  { t: "Pay once on Whop", d: "Secure checkout. No subscription to this pipeline." },
  { t: "Log in at whop.com", d: "Use the email you bought with. Your access is there right away." },
  { t: "Set up and make a short", d: "Follow the setup guide, then pitch your first idea to the crew." },
]

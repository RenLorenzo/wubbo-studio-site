import { facts, savePct } from "@/config/site"
import { ArrowRight, Play } from "lucide-react"
import { BuyButton, Reassure } from "./buy"
import { BrickText } from "./cinema"
import { Countdown } from "./countdown"
import { CountUp } from "./motion-bits"

const stats = [
  [facts.agents, "AI agent roles"],
  [facts.props, "ready props"],
  [facts.sets, "sets"],
  [facts.characters, "characters"],
] as const

/** Compact, centered hero (like Algrow's) so the launch film right below it shows in the first screen. */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-8">
      {/* background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="studs fade-b absolute inset-0" />
        <div className="animate-drift absolute -top-40 right-[-10%] h-[720px] w-[720px] rounded-full bg-crab/25 blur-[140px]" />
        <div className="animate-drift-slow absolute top-[30%] left-[-15%] h-[520px] w-[520px] rounded-full bg-sun/10 blur-[140px]" />
        {/* light beam from the top, like Algrow's hero */}
        <div className="absolute inset-x-0 top-0 mx-auto h-[420px] max-w-[900px] bg-[radial-gradient(ellipse_at_top,rgb(255_255_255/0.08),transparent_65%)]" />
      </div>

      <div className="relative mx-auto flex max-w-[920px] flex-col items-center px-4 text-center sm:px-6">
        <div className="rise" style={{ animationDelay: "0ms" }}>
          <a
            href="#pricing"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1 pr-3 pl-1 text-[13px] font-medium text-muted-foreground backdrop-blur transition-colors hover:border-white/20 hover:text-foreground"
          >
            <span className="shrink-0 rounded-full bg-crab px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap text-white">{savePct ? `Save ${savePct}%` : "New"}</span>
            AI video pipeline for Claude Code + Blender
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <h1 className="h-display mt-4 text-[44px] sm:text-[60px] lg:text-[64px]">
          <BrickText text="One idea in." delay={0.15} className="block" />
          <span className="rise text-fire block pb-2" style={{ animationDelay: "650ms" }}>
            A finished 3D short out.
          </span>
        </h1>

        <p className="rise mt-3 max-w-3xl text-pretty text-lg leading-relaxed text-foreground/90" style={{ animationDelay: "100ms" }}>
          An AI film crew writes, voices, builds, animates, lights and captions a whole Roblox-style story short in Blender, on your own PC. No animation skills needed.
        </p>

        <div className="rise mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3" style={{ animationDelay: "150ms" }}>
          <BuyButton />
          <a href="#film" className="group inline-flex items-center gap-2.5 rounded-full px-2 py-2 font-medium text-foreground/90 hover:text-foreground">
            <span className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 transition-colors group-hover:bg-white/10">
              <Play className="size-3.5 fill-current" />
            </span>
            Watch the launch film
          </a>
        </div>
        <Reassure center className="rise mt-4" />
        <Countdown className="mt-3 text-sm text-muted-foreground" />
      </div>
    </section>
  )
}

/** The pipeline's numbers and the honest "what you need" line, shown right under the launch film. */
export function HeroStats() {
  return (
    <div className="relative mx-auto max-w-[920px] px-4 pb-6 text-center sm:px-6">
      <dl className="mx-auto grid max-w-xl grid-cols-4 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] py-4 backdrop-blur">
        {stats.map(([n, label]) => (
          <div key={label} className="px-3 text-center sm:px-4">
            <dt className="sr-only">{label}</dt>
            <dd className="font-heading text-2xl font-semibold tracking-tight text-sun tabular-nums sm:text-[30px]">
              <CountUp to={n} />
            </dd>
            <dd className="label-mono mt-1 !text-[10px] leading-tight !tracking-[0.08em] text-muted-foreground">{label}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-dim">
        Needs a Windows PC, Claude Code (Claude Pro or Max) and ElevenLabs, which are not included. Results not guaranteed.{" "}
        <a href="#needs" className="text-muted-foreground underline-offset-2 hover:underline">
          Details →
        </a>
      </p>
    </div>
  )
}

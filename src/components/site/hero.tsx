import { facts, savePct, site } from "@/config/site"
import { ArrowRight, Clapperboard, Mic, Play, Sparkles } from "lucide-react"
import { BuyButton, Reassure } from "./buy"
import { BrickText, Viewfinder } from "./cinema"
import { Countdown } from "./countdown"
import { CountUp, Parallax } from "./motion-bits"

const stats = [
  [facts.agents, "AI agent roles"],
  [facts.props, "ready props"],
  [facts.sets, "sets"],
  [facts.characters, "characters"],
] as const

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 lg:pb-28">
      {/* background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="studs fade-b absolute inset-0" />
        <div className="animate-drift absolute -top-40 right-[-10%] h-[720px] w-[720px] rounded-full bg-crab/25 blur-[140px]" />
        <div className="animate-drift-slow absolute top-[30%] left-[-15%] h-[520px] w-[520px] rounded-full bg-sun/10 blur-[140px]" />
        {/* light beam from the top, like Algrow's hero */}
        <div className="absolute inset-x-0 top-0 mx-auto h-[420px] max-w-[900px] bg-[radial-gradient(ellipse_at_top,rgb(255_255_255/0.08),transparent_65%)]" />
      </div>

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        {/* copy */}
        <div>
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
          <div>
            <h1 className="h-display mt-6 text-[48px] sm:text-[72px] lg:text-[84px]">
              <BrickText text="One idea in." delay={0.15} className="block" />
              <span className="rise text-fire block pb-2" style={{ animationDelay: "650ms" }}>
                A finished 3D short out.
              </span>
            </h1>
          </div>
          <div className="rise" style={{ animationDelay: "100ms" }}>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/90 sm:text-xl">
              An AI film crew writes, voices, builds, animates, lights and captions a whole Roblox-style story short in Blender, on your own PC.
            </p>
            <p className="mt-2 text-muted-foreground">No animation or editing skills needed. You pick the story and approve the result.</p>
          </div>

          <div className="rise mt-9 flex flex-wrap items-center gap-x-5 gap-y-4" style={{ animationDelay: "150ms" }}>
            <BuyButton />
            <a href="#film" className="group inline-flex items-center gap-2.5 rounded-full px-2 py-2 font-medium text-foreground/90 hover:text-foreground">
              <span className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 transition-colors group-hover:bg-white/10">
                <Play className="size-3.5 fill-current" />
              </span>
              Watch the launch film
            </a>
          </div>
          <Reassure className="rise mt-4" />
          <Countdown className="mt-4 text-sm text-muted-foreground" />

          <div className="rise" style={{ animationDelay: "200ms" }}>
            <dl className="mt-10 grid max-w-xl grid-cols-4 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] py-4 backdrop-blur">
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
            <p className="mt-5 text-xs text-dim">
              Needs a Windows PC, Claude Code (Claude Pro or Max) and ElevenLabs, which are not included. Results not guaranteed.{" "}
              <a href="#needs" className="text-muted-foreground underline-offset-2 hover:underline">
                Details →
              </a>
            </p>
          </div>
        </div>

        {/* art */}
        <HeroArt />
      </div>
    </section>
  )
}

function Glass({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`absolute rounded-2xl border border-white/12 bg-[#1a1716]/75 p-3 shadow-[0_20px_50px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl ${className ?? ""}`}>
      {children}
    </div>
  )
}

function HeroArt() {
  return (
    <div className="rise relative mx-auto aspect-[4/5] w-full max-w-[520px]" style={{ animationDelay: "100ms" }}>
      <Viewfinder className="absolute inset-0">
      {/* monitor glass behind the frame */}
      <div aria-hidden className="absolute inset-[3%] rounded-[28px] border border-white/[0.06] bg-[radial-gradient(120%_90%_at_50%_0%,rgb(255_255_255/0.05),transparent_60%)]" />
      {/* spotlight + stage */}
      <div aria-hidden className="absolute inset-x-[8%] top-[6%] bottom-[10%] rounded-full bg-[radial-gradient(closest-side,rgb(255_120_80/0.35),transparent)]" />
      <div aria-hidden className="absolute inset-x-[14%] bottom-[5%] h-[12%] rounded-[50%] border border-crab/40 bg-[radial-gradient(closest-side,rgb(255_75_62/0.35),transparent)] shadow-[0_0_60px_rgb(255_75_62/0.35)]" />
      <div aria-hidden className="absolute inset-x-[22%] bottom-[7.5%] h-[6%] rounded-[50%] bg-black/60 blur-md" />

      <Parallax range={40} className="absolute inset-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/renders/hero_wubbo.webp"
        alt="Wubbo, the channel's blocky main character with a red crab hat, pointing up like a film director"
        className="animate-float-slow absolute inset-x-0 bottom-[7%] mx-auto h-[90%] w-auto object-contain drop-shadow-[0_30px_40px_rgb(0_0_0/0.6)]"
        width={1400}
        height={1800}
        fetchPriority="high"
      />
      </Parallax>

      {/* floating UI */}
      <Glass className="animate-float top-[13%] -left-1 w-44 sm:top-[15%] sm:-left-6 sm:w-52">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <Mic className="size-3.5 text-sky" /> Voice-over
          <span className="ml-auto rounded-full bg-mint/15 px-2 py-0.5 text-[10px] font-semibold text-mint">approved</span>
        </div>
        <div className="mt-2.5 flex h-8 items-center gap-[3px]">
          {[4, 9, 14, 7, 18, 12, 22, 9, 15, 26, 11, 19, 8, 14, 21, 10, 6, 16, 12, 8, 18, 9, 5].map((h, i) => (
            <span key={i} className="w-[3px] rounded-full bg-sky/80" style={{ height: h }} />
          ))}
        </div>
      </Glass>

      <Glass className="animate-float-slow top-[47%] -right-2 hidden w-48 sm:block [animation-delay:-3s] sm:-right-8">
        <div className="flex items-center gap-2 text-xs font-medium">
          <Clapperboard className="size-3.5 text-crab" /> S01 preview
          <span className="ml-auto text-[10px] text-mint">ready</span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1">
          {[1, 3, 5].map((n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={n} src={`/stills/strip_${n}.jpg`} alt="" className="aspect-[9/11] w-full rounded-md object-cover" />
          ))}
        </div>
        <div className="mt-2 flex gap-1 text-[10px] text-muted-foreground">
          <span className="rounded bg-white/5 px-1.5 py-0.5">motion ok</span>
          <span className="rounded bg-white/5 px-1.5 py-0.5">0 clips</span>
        </div>
      </Glass>

      <Glass className="animate-float bottom-[16%] -left-1 hidden w-56 [animation-delay:-1.5s] sm:block sm:-left-10">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium">Rendering S27</span>
          <span className="text-muted-foreground">1080×1920</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-crab to-sun" />
        </div>
        <div className="mt-1.5 text-[10px] text-muted-foreground">film look · 32 samples</div>
      </Glass>

      <Glass className="animate-float-slow right-[4%] bottom-[24%] hidden px-3 py-2 [animation-delay:-5s] md:block">
        <div className="flex items-center gap-2 font-mono text-xs">
          <Sparkles className="size-3.5 text-sun" />
          <span className="text-crab">&gt;</span> /ideas
        </div>
      </Glass>
      </Viewfinder>
      <span className="sr-only">{site.brand}</span>
    </div>
  )
}

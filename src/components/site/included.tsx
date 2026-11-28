import { facts } from "@/config/site"
import { BookOpen, Cloud, RefreshCw, Terminal } from "lucide-react"
import { Reveal } from "./reveal"
import { Section, SectionHeading } from "./section"

const commands = [
  ["/ideas", "Pitch story ideas in the channel's formula"],
  ["/shotlist", "Script → voice-over → a 50-shot plan"],
  ["/shot next", "Build, animate and preview the next shot"],
  ["/reuse", "Save new props, sets and setups to the library"],
  ["/lookcheck", "Before/after check of the film look"],
] as const

export function Included() {
  return (
    <Section id="included">
      <SectionHeading pill="What you get" title="Everything we use." sub="Ready to run." lead="The same pipeline and library we make our own shorts with, plus the guides to set it up." />

      <div className="mt-16 grid gap-4 lg:grid-cols-3">
        <Reveal className="spot rounded-3xl border border-white/8 bg-panel transition-colors duration-300 hover:border-white/15 p-6 lg:row-span-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Terminal className="size-4 text-crab" /> Slash commands
          </div>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">One command per step.</h3>
          <p className="mt-1.5 text-muted-foreground">You never stare at an empty chat. Each step of a short is one command.</p>
          <ul className="mt-6 space-y-2">
            {commands.map(([c, d], i) => (
              <li key={c} className="flex items-center gap-3 rounded-2xl border border-white/8 bg-panel-2 px-4 py-3">
                <span className="text-xs text-dim tabular-nums">{i + 1}</span>
                <div className="min-w-0">
                  <code className="font-mono text-[14px] font-semibold text-sun">{c}</code>
                  <p className="truncate text-xs text-muted-foreground">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.05} className="spot relative overflow-hidden rounded-3xl border border-white/8 bg-panel transition-colors duration-300 hover:border-white/15 p-6">
          <h3 className="text-xl font-semibold tracking-tight">The full pipeline</h3>
          <p className="mt-1.5 text-[15px] text-muted-foreground">The Claude Code project: rules, agents, skills and tools.</p>
          <dl className="mt-6 grid grid-cols-3 gap-2 text-center">
            {[
              [facts.agents, "agents"],
              [facts.pipelineTools, "pipeline tools"],
              [facts.blenderTools, "Blender tools"],
            ].map(([n, l]) => (
              <div key={l} className="rounded-2xl bg-panel-2 py-3">
                <dt className="text-2xl font-semibold tracking-tight text-sun">{n}</dt>
                <dd className="text-[11px] text-muted-foreground">{l}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="spot relative overflow-hidden rounded-3xl border border-white/8 bg-panel transition-colors duration-300 hover:border-white/15 p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/renders/prop_mic.webp" alt="" loading="lazy" className="pointer-events-none absolute -right-6 -bottom-6 w-40 object-contain opacity-90 drop-shadow-[0_14px_20px_rgb(0_0_0/0.6)]" />
          <h3 className="text-xl font-semibold tracking-tight">The asset library</h3>
          <ul className="mt-4 space-y-1.5 text-[15px]">
            {[
              [facts.characters, "characters"],
              [facts.props, "props"],
              [facts.sets, "sets"],
              [facts.anims, "animation clips"],
              [facts.setups, "staged setups"],
            ].map(([n, l]) => (
              <li key={l} className="text-muted-foreground">
                <b className="mr-1.5 font-semibold text-foreground">{n}</b>
                {l}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2">
          {[
            { icon: <BookOpen className="size-5 text-sky" />, t: "Setup guide", d: "Install Blender, Python, ffmpeg and Claude Code, then make your first clip." },
            { icon: <Cloud className="size-5 text-sun" />, t: "Cloud render kit", d: "Send the final render to a rented GPU when your PC should stay free." },
            { icon: <RefreshCw className="size-5 text-mint" />, t: "Free updates", d: "New tools, assets and fixes as the pipeline improves." },
          ].map((c, i) => (
            <Reveal key={c.t} delay={0.05 * i} className="spot rounded-3xl border border-white/8 bg-panel transition-colors duration-300 hover:border-white/15 p-6">
              <span className="grid size-10 place-items-center rounded-xl bg-white/5">{c.icon}</span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight">{c.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

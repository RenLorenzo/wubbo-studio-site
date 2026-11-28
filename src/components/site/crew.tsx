import { cn } from "@/lib/utils"
import { Reveal } from "./reveal"
import { Section, SectionHeading } from "./section"

type Tier = "Opus" | "Sonnet" | "Haiku"
const crew: { id: string; role: string; tier: Tier; text: string; tint: string }[] = [
  { id: "MC", role: "Lead director", tier: "Opus", text: "Plans the short, reviews every shot, keeps the story straight.", tint: "from-crab/35" },
  { id: "Fam_Dad", role: "Hook shot worker", tier: "Opus", text: "The premium first 10 seconds, new sets and big moments.", tint: "from-sky/30" },
  { id: "Fam_Mom", role: "Shot worker", tier: "Sonnet", text: "Stages, animates and renders the rest of the shots.", tint: "from-sun/25" },
  { id: "Fam_Brother", role: "Fix worker", tier: "Sonnet", text: "Applies your notes: re-framing, clip fixes, spacing.", tint: "from-sky/25" },
  { id: "Fam_Grandpa", role: "Asset builder", tier: "Sonnet", text: "New characters, props, costumes and sets.", tint: "from-[#c9935a]/30" },
  { id: "Fam_Grandma", role: "Voice & timing", tier: "Sonnet", text: "Voice-over speed, word timings and the shot plan.", tint: "from-[#c9a0ff]/25" },
  { id: "Fam_Sister", role: "Records keeper", tier: "Sonnet", text: "Saves reusable assets to your library after every batch.", tint: "from-[#ff8fc0]/25" },
  { id: "Ext_Tyler", role: "Batch runner", tier: "Haiku", text: "Renders, stitches and status checks on autopilot.", tint: "from-mint/25" },
]

const tierStyle: Record<Tier, string> = {
  Opus: "bg-crab/15 text-crab border-crab/30",
  Sonnet: "bg-sun/12 text-sun border-sun/25",
  Haiku: "bg-mint/12 text-mint border-mint/25",
}

export function Crew() {
  return (
    <Section id="crew">
      <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            pill="Your AI crew"
            title="A whole studio team."
            sub="Inside Claude Code."
            lead="A lead director hands every job to the cheapest agent that can do it well, so a short doesn't burn through your plan."
          />
          <Reveal delay={0.1} className="mt-8 space-y-3">
            {[
              ["Haiku", "Fast checks, renders and stitching", "w-[30%]"],
              ["Sonnet", "Most shots, fixes, assets and records", "w-[72%]"],
              ["Opus", "Lead review, the opening and new sets", "w-[46%]"],
            ].map(([t, d, w]) => (
              <div key={t} className="rounded-2xl border border-white/8 bg-panel p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-semibold", tierStyle[t as Tier])}>{t}</span>
                  <span className="text-muted-foreground">{d}</span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/8">
                  <div className={cn("h-full rounded-full", w, t === "Opus" ? "bg-crab" : t === "Sonnet" ? "bg-sun" : "bg-mint")} />
                </div>
              </div>
            ))}
            <p className="text-xs text-dim">Usage per video depends on your Claude plan and how many fix rounds you ask for. A usage report shows where every token went.</p>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-2">
          {crew.map((c, i) => (
            <Reveal key={c.id} delay={(i % 2) * 0.06} className="spot group overflow-hidden rounded-3xl border border-white/8 bg-panel transition-colors duration-300 hover:border-white/15 transition-colors hover:border-white/15">
              <div className={cn("relative aspect-[5/4] overflow-hidden bg-gradient-to-b to-transparent", c.tint)}>
                <div className="studs absolute inset-0 opacity-50" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/renders/crew_${c.id}.webp`}
                  alt=""
                  loading="lazy"
                  className="absolute inset-x-0 bottom-0 mx-auto h-[96%] w-auto object-contain drop-shadow-[0_18px_24px_rgb(0_0_0/0.55)] transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className={cn("absolute top-3 right-3 rounded-full border px-2 py-0.5 text-[11px] font-semibold backdrop-blur", tierStyle[c.tier])}>{c.tier}</span>
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="text-[17px] font-semibold tracking-tight sm:text-lg">{c.role}</h3>
                <p className="mt-1 text-pretty text-[13px] text-muted-foreground sm:text-sm">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

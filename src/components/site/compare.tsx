import { cn } from "@/lib/utils"
import { Check, X } from "lucide-react"
import { BuyButton } from "./buy"
import { Reveal } from "./reveal"
import { Section, SectionHeading } from "./section"

const rows: [string, string, string][] = [
  ["Animation skills", "Years of Blender practice", "None. You say what you want"],
  ["Writing the story", "Blank page every time", "Pitches + a formula + a scorecard"],
  ["Characters and sets", "Model everything yourself", "A ready library that keeps growing"],
  ["~50 shots per short", "Days of posing and keyframes", "Built and checked by AI agents"],
  ["Lighting and look", "Trial and error", "A film look applied to every shot"],
  ["Captions and sound", "Hours in an editor", "Done automatically"],
  ["Your time per short", "Days to weeks", "Minutes of choices and notes"],
]

export function Compare() {
  return (
    <Section id="compare">
      <SectionHeading pill="Why it's worth it" title="The old way vs." sub="your own AI studio." />
      <Reveal className="spot mx-auto mt-14 max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-panel">
        <div className="grid grid-cols-[1.1fr_1fr_1fr] border-b border-white/8 text-xs font-semibold tracking-wide uppercase sm:text-sm">
          <div className="p-4 text-dim sm:p-5" />
          <div className="border-l border-white/8 p-4 text-muted-foreground sm:p-5">By hand</div>
          <div className="border-l border-crab/30 bg-crab/10 p-4 text-crab sm:p-5">With the pipeline</div>
        </div>
        {rows.map(([k, a, b], i) => (
          <div key={k} className={cn("grid grid-cols-[1.1fr_1fr_1fr] text-[13px] sm:text-[15px]", i < rows.length - 1 && "border-b border-white/6")}>
            <div className="p-4 font-medium sm:p-5">{k}</div>
            <div className="flex gap-2 border-l border-white/8 p-4 text-muted-foreground sm:p-5">
              <X className="mt-0.5 size-4 shrink-0 text-dim" />
              {a}
            </div>
            <div className="flex gap-2 border-l border-crab/30 bg-crab/[0.06] p-4 sm:p-5">
              <Check className="mt-0.5 size-4 shrink-0 text-mint" strokeWidth={3} />
              {b}
            </div>
          </div>
        ))}
      </Reveal>
      <Reveal delay={0.1} className="mt-10 flex justify-center">
        <BuyButton>Skip the hard part</BuyButton>
      </Reveal>
    </Section>
  )
}

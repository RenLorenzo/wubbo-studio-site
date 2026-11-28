import { Check, Loader2, User, Bot } from "lucide-react"
import { Reveal } from "./reveal"
import { Section, SectionHeading } from "./section"

function Who({ agent }: { agent?: boolean }) {
  return agent ? (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-crab/40 bg-crab/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-crab uppercase">
      <Bot className="size-3.5" /> AI agents
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
      <User className="size-3.5" /> You
    </span>
  )
}

function Card({ n, agent, title, text, children, delay }: { n: number; agent?: boolean; title: string; text: string; children: React.ReactNode; delay: number }) {
  return (
    <Reveal delay={delay} className="spot group relative flex flex-col overflow-hidden rounded-3xl border border-white/8 bg-panel transition-colors duration-300 hover:border-white/15">
      <div className="relative h-64 overflow-hidden border-b border-white/6 bg-[radial-gradient(120%_80%_at_50%_0%,rgb(255_255_255/0.05),transparent)] p-5">
        <div className="studs absolute inset-0 opacity-60" />
        <div className="relative h-full">{children}</div>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-dim">0{n}</span>
          <Who agent={agent} />
        </div>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 text-pretty text-muted-foreground">{text}</p>
      </div>
    </Reveal>
  )
}

export function How() {
  return (
    <Section id="how">
      <SectionHeading pill="How it works" title="You direct." sub="The AI crew builds it." />
      <div className="mt-16 grid gap-5 lg:grid-cols-3">
        <Card
          n={1}
          title="Pick a story"
          text="Type /ideas and get story pitches in a proven narration formula: a hook, a strange world rule, a twist and a funny ending. Pick one or bring your own."
          delay={0}
        >
          <div className="space-y-2.5 text-sm">
            <div className="ml-auto w-fit rounded-2xl rounded-br-md bg-crab px-3 py-1.5 font-mono text-[13px] text-white">/ideas</div>
            {[
              ["Every sneeze teleports you", "11/12", true],
              ["Gravity takes a day off", "10/12", false],
              ["Every pet is invisible", "10/12", false],
            ].map(([t, s, on]) => (
              <div
                key={t as string}
                className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${on ? "border-sun/50 bg-sun/10" : "border-white/8 bg-white/[0.03]"}`}
              >
                <span className={`grid size-5 place-items-center rounded-full ${on ? "bg-sun text-black" : "border border-white/20"}`}>
                  {on && <Check className="size-3" strokeWidth={4} />}
                </span>
                <span className="truncate">{t}</span>
                <span className="ml-auto shrink-0 rounded-full bg-white/8 px-2 py-0.5 text-[11px] text-muted-foreground">{s}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card
          n={2}
          agent
          title="The crew builds it"
          text="Script, voice-over, a ~50-shot plan, sets, characters, animation and film lighting. Every shot is checked for clipping, frozen poses and bad framing."
          delay={0.08}
        >
          <ul className="space-y-2 text-sm">
            {["Script · 11/12", "Voice-over · 2:08", "Shot plan · 50 shots", "Sets & cast"].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="grid size-5 place-items-center rounded-full bg-mint/15 text-mint">
                  <Check className="size-3" strokeWidth={4} />
                </span>
                <span className="text-foreground/90">{t}</span>
              </li>
            ))}
            <li className="pt-1">
              <div className="flex items-center gap-2.5">
                <Loader2 className="size-5 animate-spin text-sun" />
                <span>Shots</span>
                <span className="ml-auto text-xs text-muted-foreground tabular-nums">34 / 50</span>
              </div>
              <div className="mt-2 ml-7.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-crab to-sun" />
              </div>
            </li>
            <li className="flex items-center gap-2.5 text-dim">
              <span className="size-5 rounded-full border border-white/15" /> Film look, captions, sound
            </li>
          </ul>
        </Card>

        <Card
          n={3}
          title="Approve and post"
          text="Approve the voice and the look, say in plain words what to fix, and get a 1080×1920 MP4 with word-by-word captions and sound effects."
          delay={0.16}
        >
          <div className="flex h-full items-center gap-5">
            <div className="relative aspect-[9/16] h-full shrink-0 overflow-hidden rounded-2xl border-4 border-[#2a2421] bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/sneeze-rosie.jpg" alt="" className="size-full object-cover" />
              <span className="absolute inset-x-0 bottom-[30%] text-center text-[15px] font-black text-white [-webkit-text-stroke:1px_black] [paint-order:stroke]">
                sneeze
              </span>
            </div>
            <ul className="w-full space-y-2 text-sm">
              {["TikTok", "YouTube Shorts", "Instagram Reels"].map((p) => (
                <li key={p} className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5">
                  {p}
                  <Check className="size-4 text-mint" strokeWidth={3} />
                </li>
              ))}
              <li className="text-center text-xs text-muted-foreground">MP4 · 1080×1920 · ~2 min</li>
            </ul>
          </div>
        </Card>
      </div>

      <Reveal className="mt-8 flex flex-wrap justify-center gap-2.5">
        {["Runs on your own PC", "No gaming GPU required", "Optional cloud GPU render kit", "Vertical 9:16"].map((t) => (
          <span key={t} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm">
            <Check className="size-4 text-mint" strokeWidth={3} /> {t}
          </span>
        ))}
      </Reveal>
    </Section>
  )
}

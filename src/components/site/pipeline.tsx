import { facts } from "@/config/site"
import { cn } from "@/lib/utils"
import { Check, Cloud, Cpu } from "lucide-react"
import type { ReactNode } from "react"
import { BeforeAfter } from "./before-after"
import { CaptionDemo } from "./caption-demo"
import { Reveal } from "./reveal"
import { Section, SectionHeading } from "./section"

function Tile({ n, title, text, className, art, delay = 0 }: { n: string; title: string; text: string; className?: string; art: ReactNode; delay?: number }) {
  return (
    <Reveal delay={delay} className={cn("group flex flex-col overflow-hidden rounded-3xl border border-white/8 bg-panel transition-colors hover:border-white/15", className)}>
      <div className="relative min-h-44 flex-1 p-5 pb-0">{art}</div>
      <div className="p-6 pt-5">
        <div className="flex items-baseline gap-2.5">
          <span className="text-xs font-semibold text-crab tabular-nums">{n}</span>
          <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        </div>
        <p className="mt-1.5 text-pretty text-[15px] text-muted-foreground">{text}</p>
      </div>
    </Reveal>
  )
}

const shotBars = [3, 3, 4, 3, 4, 3, 3, 4, 3, 4, 9, 7, 10, 8, 6, 11, 9, 7, 12, 8, 10, 7, 9, 11, 8, 6, 10, 9, 12, 7, 8, 10, 9, 11, 7, 9, 8, 12, 10, 7, 9, 11, 8, 10, 9, 7, 12, 10, 8, 16]

export function Pipeline() {
  return (
    <Section id="pipeline">
      <SectionHeading
        pill="The pipeline"
        title="Every step of a short."
        sub="With its own rules and checks."
        lead="Ten stages, each with tools and rules, so the agents make the same quality every time instead of guessing."
      />

      <div className="mt-16 grid auto-rows-auto gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* 01 script */}
        <Tile
          n="01"
          title="A script that hooks"
          text="A hook-first story formula and a 12-point scorecard. A script has to score 10+ before any voice is made."
          className="lg:col-span-2"
          art={
            <div className="grid h-full gap-4 sm:grid-cols-[1fr_auto]">
              <div className="space-y-2 rounded-2xl border border-white/8 bg-panel-2 p-4 text-[15px] leading-relaxed">
                <p><mark className="rounded bg-crab/20 px-1 text-crab">In this world,</mark> every sneeze teleports you.</p>
                <p className="text-muted-foreground"><mark className="rounded bg-sun/15 px-1 text-sun">You see,</mark> one sneeze sends a mailman to the moon…</p>
                <p className="text-muted-foreground"><mark className="rounded bg-sky/15 px-1 text-sky">But there&apos;s one rule.</mark> Never sneeze at school.</p>
                <p className="text-dim">Then one morning…</p>
              </div>
              <div className="flex flex-col items-center justify-center rounded-2xl border border-white/8 bg-panel-2 px-6 py-4">
                <span className="text-5xl font-semibold tracking-tight text-mint">11<span className="text-2xl text-dim">/12</span></span>
                <div className="mt-3 grid grid-cols-6 gap-1">
                  {Array.from({ length: 12 }, (_, i) => (
                    <span key={i} className={cn("size-2.5 rounded-full", i < 11 ? "bg-mint" : "bg-white/15")} />
                  ))}
                </div>
                <span className="mt-2 text-xs text-muted-foreground">story score</span>
              </div>
            </div>
          }
        />

        {/* 07 film look (tall) */}
        <Tile
          n="07"
          title="A real film look"
          text="Movie lighting from a few real sources, cloth and skin materials instead of plastic, and a gentle film grade. Drag to compare."
          className="md:row-span-2"
          delay={0.05}
          art={
            <div className="h-[360px] md:h-full md:min-h-[420px]">
              <BeforeAfter before="/stills/look_before_1.jpg" after="/stills/look_after_1.jpg" alt="Grandma holding a dog bowl on her porch" />
            </div>
          }
        />

        {/* 02 voice */}
        <Tile
          n="02"
          title="Voice, timed to the word"
          text="An ElevenLabs narrator at the right speed and pitch, with every word timed so cuts and captions land on it."
          art={
            <div className="flex h-full flex-col justify-center gap-3">
              <div className="flex h-14 items-center gap-[3px]">
                {Array.from({ length: 44 }, (_, i) => {
                  const h = 8 + Math.round(Math.abs(Math.sin(i * 1.7) * 30 + Math.cos(i * 0.6) * 14))
                  return <span key={i} className={cn("w-1 rounded-full", i > 14 && i < 22 ? "bg-crab" : "bg-sky/70")} style={{ height: h }} />
                })}
              </div>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {["every", "sneeze", "teleports", "you"].map((w, i) => (
                  <span key={w} className={cn("rounded-md border px-2 py-1 font-mono", i === 1 ? "border-crab/50 bg-crab/15 text-crab" : "border-white/10 bg-white/[0.03] text-muted-foreground")}>
                    {w} <span className="text-dim">{(4.12 + i * 0.31).toFixed(2)}s</span>
                  </span>
                ))}
              </div>
            </div>
          }
        />

        {/* 03 shot plan */}
        <Tile
          n="03"
          title="A shot plan that moves"
          text="About 50 shots for ~2 minutes: fast single pictures in the first 10 seconds, then 2–3 angles a line, cut on the words."
          delay={0.05}
          art={
            <div className="flex h-full flex-col justify-center">
              <div className="flex h-16 items-end gap-[2px] overflow-hidden rounded-xl border border-white/8 bg-panel-2 p-2">
                {shotBars.map((w, i) => (
                  <span key={i} className={cn("h-full rounded-[3px]", i < 10 ? "bg-sun" : i % 7 === 0 ? "bg-crab/80" : "bg-white/20")} style={{ flex: w }} />
                ))}
              </div>
              <div className="mt-2 flex justify-between font-mono text-[10px] text-dim">
                <span>0:00</span>
                <span className="text-sun">hook · S01–S10</span>
                <span>2:05</span>
              </div>
            </div>
          }
        />

        {/* 04 characters */}
        <Tile
          n="04"
          title="Characters with life"
          text="Blocky R6 characters with cloth materials, layered Roblox-style hair and 2D faces that talk, blink and react."
          art={
            <div className="flex h-full items-end justify-center gap-1">
              {["Fam_Sister", "MC", "Fam_Grandpa"].map((id, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={id}
                  src={`/renders/crew_${id}.webp`}
                  alt=""
                  loading="lazy"
                  className={cn("w-[34%] object-contain drop-shadow-[0_14px_20px_rgb(0_0_0/0.6)] transition-transform duration-500 group-hover:-translate-y-1", i === 1 && "z-10 w-[40%]")}
                />
              ))}
            </div>
          }
        />

        {/* 05 sets */}
        <Tile
          n="05"
          title="A library that grows"
          text="Furnished rooms, streets, schools and gyms built to scale. Every new prop and set is saved for your next short."
          delay={0.05}
          art={
            <div className="flex h-full items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/renders/prop_camera.webp" alt="" loading="lazy" className="w-1/2 object-contain drop-shadow-[0_14px_20px_rgb(0_0_0/0.6)]" />
              <dl className="grid flex-1 gap-2 text-sm">
                {[
                  [facts.props, "props"],
                  [facts.sets, "sets"],
                  [facts.setups, "staged setups"],
                ].map(([n, l]) => (
                  <div key={l} className="flex items-baseline gap-2">
                    <dt className="text-2xl font-semibold tracking-tight text-sun">{n}</dt>
                    <dd className="text-muted-foreground">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
          }
        />

        {/* 06 animation */}
        <Tile
          n="06"
          title="Animation, never a pose"
          text="Every shot is a verb the body performs: wind-up, hit, overshoot, settle. A motion check flags anyone who just stands there."
          delay={0.1}
          art={
            <svg viewBox="0 0 320 130" className="h-full w-full" aria-hidden>
              <defs>
                <linearGradient id="curve" x1="0" x2="1">
                  <stop offset="0" stopColor="#7cc0ff" />
                  <stop offset="0.5" stopColor="#ff4b3e" />
                  <stop offset="1" stopColor="#ffd23f" />
                </linearGradient>
              </defs>
              {[30, 65, 100].map((y) => (
                <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="rgb(255 255 255 / 0.06)" />
              ))}
              <path d="M5 80 C 40 80, 50 98, 70 98 S 95 20, 120 22 S 150 50, 165 46 S 190 34, 205 38 S 260 40, 315 40" fill="none" stroke="url(#curve)" strokeWidth="4" strokeLinecap="round" />
              {[
                [70, 98, "wind-up"],
                [120, 22, "hit"],
                [165, 46, "overshoot"],
                [240, 40, "settle"],
              ].map(([x, y, l]) => (
                <g key={l as string}>
                  <circle cx={x} cy={y} r="5.5" fill="#0d0c0b" stroke="#f5f1ec" strokeWidth="2" />
                  <text x={x as number} y={(y as number) > 60 ? (y as number) + 22 : (y as number) - 12} textAnchor="middle" fill="#a39a92" fontSize="11" fontFamily="inherit">
                    {l}
                  </text>
                </g>
              ))}
            </svg>
          }
        />

        {/* 08 checks */}
        <Tile
          n="08"
          title="Automatic quality checks"
          text="Every shot is checked before you see it, and anything that fails gets fixed first."
          art={
            <ul className="space-y-1.5 text-sm">
              {["Hands inside props", "Feet sunk in the floor", "Hair through a hat", "Subject cropped", "Frozen body"].map((t) => (
                <li key={t} className="flex items-center justify-between rounded-xl border border-white/8 bg-panel-2 px-3 py-2">
                  <span className="text-muted-foreground">{t}</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-mint/12 px-2 py-0.5 text-[11px] font-semibold text-mint">
                    <Check className="size-3" strokeWidth={4} /> fixed
                  </span>
                </li>
              ))}
            </ul>
          }
        />

        {/* 09 captions & sound */}
        <Tile
          n="09"
          title="Captions and sound"
          text="One-word-at-a-time captions and a cartoon sound pass with foley, reactions and room tone, with the voice on top."
          delay={0.05}
          art={
            <div className="grid h-full grid-rows-[1fr_auto] gap-2">
              <div className="min-h-32">
                <CaptionDemo />
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {["whoosh", "pop", "crowd gasp", "door slam", "room tone"].map((s) => (
                  <span key={s} className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-muted-foreground">♪ {s}</span>
                ))}
              </div>
            </div>
          }
        />

        {/* 10 render */}
        <Tile
          n="10"
          title="Render anywhere"
          text="Quick low-res previews of every shot, then the full-resolution render overnight on your PC or on a rented cloud GPU."
          delay={0.1}
          art={
            <div className="flex h-full flex-col justify-center gap-2.5 text-sm">
              {[
                { icon: <Cpu className="size-4 text-sky" />, label: "Your PC", note: "overnight", w: "w-[38%]" },
                { icon: <Cloud className="size-4 text-sun" />, label: "Cloud GPU kit", note: "much faster", w: "w-[86%]" },
              ].map((r) => (
                <div key={r.label} className="rounded-xl border border-white/8 bg-panel-2 p-3">
                  <div className="flex items-center gap-2">
                    {r.icon}
                    <span className="font-medium">{r.label}</span>
                    <span className="ml-auto text-xs text-muted-foreground">{r.note}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className={cn("h-full rounded-full bg-gradient-to-r from-crab to-sun", r.w)} />
                  </div>
                </div>
              ))}
              <span className="text-center text-xs text-dim">1080 × 1920 · film grade · captions · sound</span>
            </div>
          }
        />
      </div>
    </Section>
  )
}

import { cn } from "@/lib/utils"
import type { ReactNode } from "react"
import { Words } from "./motion-bits"
import { Reveal } from "./reveal"

export function Pill({ children, className, dot = "bg-crab" }: { children: ReactNode; className?: string; dot?: string }) {
  return (
    <span
      className={cn(
        "label-mono inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-muted-foreground backdrop-blur",
        className,
      )}
    >
      <span className={cn("size-1.5 animate-pulse rounded-full shadow-[0_0_10px_currentColor]", dot)} />
      {children}
    </span>
  )
}

/** Two-tone section heading: `title` in white, `sub` muted underneath. */
export function SectionHeading({
  pill,
  title,
  sub,
  lead,
  align = "center",
  className,
}: {
  pill?: string
  title: string
  sub?: string
  lead?: ReactNode
  align?: "center" | "left"
  className?: string
}) {
  const center = align === "center"
  return (
    <div className={cn(center ? "mx-auto text-center" : "", "max-w-3xl", className)}>
      {pill && (
        <Reveal>
          <Pill className="scene-pill mb-5">{pill}</Pill>
        </Reveal>
      )}
      <h2 className="h-section text-[40px] sm:text-5xl lg:text-[64px]">
        <Words text={title} className="block" wordClassName="text-metal" />
        {sub && <Words text={sub} className="block text-dim" delay={0.12} />}
      </h2>
      {lead && (
        <Reveal delay={0.15}>
          <p className={cn("mt-5 text-pretty text-lg text-muted-foreground sm:text-xl", center && "mx-auto max-w-2xl")}>{lead}</p>
        </Reveal>
      )}
    </div>
  )
}

export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn("relative py-24 sm:py-32", className)}>
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">{children}</div>
    </section>
  )
}

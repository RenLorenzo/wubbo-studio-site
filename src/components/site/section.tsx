import { cn } from "@/lib/utils"
import type { ReactNode } from "react"
import { Reveal } from "./reveal"

export function Pill({ children, className, dot = "bg-crab" }: { children: ReactNode; className?: string; dot?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[13px] font-medium text-muted-foreground backdrop-blur",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full shadow-[0_0_10px_currentColor]", dot)} />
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
  title: ReactNode
  sub?: ReactNode
  lead?: ReactNode
  align?: "center" | "left"
  className?: string
}) {
  const center = align === "center"
  return (
    <Reveal className={cn(center ? "mx-auto text-center" : "", "max-w-3xl", className)}>
      {pill && <Pill className="mb-5">{pill}</Pill>}
      <h2 className="h-section text-[40px] sm:text-5xl lg:text-[64px]">
        <span className="block">{title}</span>
        {sub && <span className="block text-dim">{sub}</span>}
      </h2>
      {lead && (
        <p className={cn("mt-5 text-pretty text-lg text-muted-foreground sm:text-xl", center && "mx-auto max-w-2xl")}>{lead}</p>
      )}
    </Reveal>
  )
}

export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn("relative py-24 sm:py-32", className)}>
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">{children}</div>
    </section>
  )
}

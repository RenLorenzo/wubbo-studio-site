import { buyHref, buyIsExternal, site } from "@/config/site"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"
import type { ReactNode } from "react"

const ext = buyIsExternal ? { target: "_blank", rel: "noopener" } : {}

export function BuyButton({
  children = "Get the pipeline",
  size = "lg",
  className,
  showPrice = true,
}: {
  children?: ReactNode
  size?: "sm" | "md" | "lg"
  className?: string
  showPrice?: boolean
}) {
  return (
    <a
      href={buyHref}
      {...ext}
      className={cn(
        "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-crab font-semibold text-white whitespace-nowrap",
        "shadow-[0_1px_0_rgb(255_255_255/0.35)_inset,0_10px_30px_-8px_rgb(255_75_62/0.7)] transition-all duration-200",
        "hover:-translate-y-0.5 hover:shadow-[0_1px_0_rgb(255_255_255/0.35)_inset,0_16px_40px_-8px_rgb(255_75_62/0.85)] active:translate-y-0",
        "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sun",
        size === "sm" && "h-9 px-4 text-sm",
        size === "md" && "h-11 px-5 text-[15px]",
        size === "lg" && "h-14 pl-6 pr-2 text-[17px]",
        className,
      )}
    >
      {/* shine sweep */}
      <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
      <span>{children}</span>
      {showPrice && size === "lg" ? (
        <span className="flex h-10 items-center gap-2 rounded-full bg-black/25 px-4 text-base">
          {site.compareAt && <s className="text-white/55 font-medium">{site.compareAt}</s>}
          <b className="font-bold">{site.price}</b>
        </span>
      ) : (
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      )}
    </a>
  )
}

export function LoginLink({ className }: { className?: string }) {
  return (
    <a
      href={site.loginUrl}
      target="_blank"
      rel="noopener"
      className={cn("rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground", className)}
    >
      Log in
    </a>
  )
}

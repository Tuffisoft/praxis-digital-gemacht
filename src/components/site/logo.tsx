import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"

/**
 * The binary heart, shown as the SVG file itself so both colours stay:
 * teal digits with a few red ones.
 */
export function LogoMark({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/logo.svg"
      alt=""
      width={940}
      height={795}
      unoptimized
      priority={priority}
      className={cn("block aspect-[940/795] w-auto", className)}
    />
  )
}

export function Logo({ className, withName = false }: { className?: string; withName?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Praxis digital gemacht – zur Startseite"
      className={cn(
        "flex shrink-0 items-center gap-3 rounded-md leading-tight whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
    >
      <LogoMark className={withName ? "h-12" : "h-16 sm:h-18"} priority={!withName} />
      {withName && (
        <span className="flex flex-col">
          <span className="font-heading text-lg font-semibold tracking-tight">
            Praxis <span className="text-primary">digital</span> gemacht
          </span>
          <span className="text-xs text-muted-foreground">ein Angebot von Studio Fi</span>
        </span>
      )}
    </Link>
  )
}

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ClockIcon, Flower2Icon, MapPinIcon } from "lucide-react"

import { ReadAloud } from "@/components/site/read-aloud"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { includes, practice } from "../_data"
import { useDemo } from "./demo-context"
import { PhoneLink } from "./phone-link"

const links = [
  { href: "", label: "Start" },
  { href: "/ergotherapie", label: "Ergotherapie bei uns" },
  { href: "/erste-stunde", label: "Ihre erste Stunde" },
]

export function DemoHeader() {
  const pathname = usePathname()
  const { pkg } = useDemo()
  const nav = includes(pkg, "komplett") ? [...links, { href: "/team", label: "Team und Stellen" }] : links

  return (
    <header className="border-b bg-background">
      {/* Opening hours and phone right at the top: the first thing people look for. */}
      <div className="bg-accent text-accent-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-4 py-3 text-base sm:px-6">
          <span className="inline-flex items-center gap-2">
            <ClockIcon className="size-5" aria-hidden />
            Mo bis Do 8 bis 18 Uhr, Fr 8 bis 14 Uhr
          </span>
          <PhoneLink />
          <span className="hidden items-center gap-2 md:inline-flex">
            <MapPinIcon className="size-5" aria-hidden />
            {practice.street}, {practice.city}
          </span>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <Link href={practice.base} className="flex items-center gap-3">
          <span
            aria-hidden
            className="flex size-12 items-center justify-center rounded-[40%_60%_55%_45%] bg-primary text-primary-foreground"
          >
            <Flower2Icon className="size-7" />
          </span>
          <span>
            <span className="block font-serif text-2xl leading-tight font-semibold">{practice.short}</span>
            <span className="block text-sm text-muted-foreground">Lena Mustermann und Team · Musterstadt</span>
          </span>
        </Link>
        <ReadAloud targetId="praxis-inhalt" className="h-12 px-5 text-base" />
      </div>

      <nav aria-label="Praxis" className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
        <ul className="flex flex-wrap items-center gap-2">
          {nav.map((item) => {
            const href = `${practice.base}${item.href}`
            const active = pathname === href
            return (
              <li key={item.href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex h-11 items-center rounded-lg px-4 text-base font-medium transition-colors hover:bg-muted",
                    active && "bg-muted"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
          <li className="sm:ml-auto">
            <Link href={`${practice.base}/termin`} className={cn(buttonVariants(), "h-11 px-5 text-base")}>
              Termin anfragen
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

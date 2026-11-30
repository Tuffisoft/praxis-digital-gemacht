"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

import { packageLabel, packageOrder, practice, type DemoPackage } from "../_data"
import { useDemo } from "./demo-context"

/** Always visible: makes clear this is an invented example, and lets visitors switch package and view. */
export function DemoBar() {
  const { pkg, setPkg } = useDemo()
  const pathname = usePathname()
  const officeView = pathname.startsWith(`${practice.base}/praxisbuero`)

  const viewLink = (active: boolean) =>
    cn(
      "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
      active ? "bg-white text-neutral-900" : "text-white/85 hover:bg-white/10 hover:text-white"
    )

  return (
    <div data-no-read className="z-50 bg-neutral-900 text-white sm:sticky sm:top-0">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-2.5 sm:px-6">
        <p className="text-sm">
          <span className="font-semibold">Beispielpraxis</span>
          <span className="text-white/70"> · erfunden, zum Ausprobieren</span>
        </p>

        <div className="flex items-center gap-2">
          <span className="text-sm text-white/70" id="paket-label">
            Paket:
          </span>
          <ToggleGroup
            aria-labelledby="paket-label"
            value={[pkg]}
            onValueChange={(value) => {
              const next = value[0] as DemoPackage | undefined
              if (next) setPkg(next)
            }}
            spacing={0}
            className="rounded-lg bg-white/10 p-0.5"
          >
            {packageOrder.map((id) => (
              <ToggleGroupItem
                key={id}
                value={id}
                size="sm"
                className="h-8 px-3 text-sm text-white/85 hover:bg-white/10 hover:text-white data-[pressed]:bg-white data-[pressed]:text-neutral-900"
              >
                {packageLabel[id]}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <nav aria-label="Ansicht" className="flex items-center gap-1 rounded-lg bg-white/10 p-0.5">
          <Link href={practice.base} className={viewLink(!officeView)} aria-current={!officeView ? "page" : undefined}>
            Patientensicht
          </Link>
          <Link
            href={`${practice.base}/praxisbuero`}
            className={viewLink(officeView)}
            aria-current={officeView ? "page" : undefined}
          >
            Praxissicht
          </Link>
        </nav>

        <Link href="/pakete" className="ml-auto inline-flex items-center gap-1.5 text-sm text-white/85 underline-offset-4 hover:text-white hover:underline">
          <ArrowLeftIcon className="size-4" aria-hidden />
          Praxis digital gemacht
        </Link>
      </div>
    </div>
  )
}

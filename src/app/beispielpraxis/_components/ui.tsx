"use client"

import Link from "next/link"
import { InfoIcon, LockIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { packageLabel, type DemoPackage } from "../_data"
import { useDemo } from "./demo-context"

export function Wrap({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto max-w-6xl px-4 sm:px-6", className)} {...props} />
}

/** The practice's own note, switched on in the practice view. */
export function PracticeNotice() {
  const { notice } = useDemo()
  if (!notice.visible || !notice.text.trim()) return null
  return (
    <div role="status" className="border-b bg-primary text-primary-foreground">
      <Wrap className="flex items-center gap-3 py-3 text-lg font-medium">
        <InfoIcon className="size-5 shrink-0" aria-hidden />
        {notice.text}
      </Wrap>
    </div>
  )
}

/** Shown where a feature belongs to a bigger package. */
export function Locked({ pkg, title, text, className }: { pkg: DemoPackage; title: string; text: string; className?: string }) {
  const { setPkg } = useDemo()
  return (
    <div data-no-read className={cn("rounded-xl border border-dashed bg-muted/30 p-6", className)}>
      <p className="flex items-center gap-2 font-semibold">
        <LockIcon className="size-4 text-muted-foreground" aria-hidden />
        {title}
      </p>
      <p className="mt-2 text-muted-foreground">{text}</p>
      <Button variant="outline" className="mt-4" onClick={() => setPkg(pkg)}>
        Paket {packageLabel[pkg]} ansehen
      </Button>
    </div>
  )
}

/** Note for interactions that would do something real on a real site. */
export function DemoNote({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p data-no-read className={cn("rounded-lg bg-neutral-900 px-4 py-3 text-sm text-white [&_a]:text-[var(--demo-sun)]", className)}>
      <span className="font-semibold">Beispielseite: </span>
      {children}
    </p>
  )
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-medium text-primary underline underline-offset-4">
      {children}
    </Link>
  )
}

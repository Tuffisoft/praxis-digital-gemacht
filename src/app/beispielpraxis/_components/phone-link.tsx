"use client"

import { useState } from "react"
import { PhoneIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { practice } from "../_data"

/** On a real site this is a tel: link. Here it explains what would happen instead of dialling. */
export function PhoneLink({ className, withIcon = true }: { className?: string; withIcon?: boolean }) {
  const [tapped, setTapped] = useState(false)
  return (
    <span className="inline-flex flex-col">
      <button
        type="button"
        onClick={() => setTapped(true)}
        className={cn("inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4", className)}
      >
        {withIcon && <PhoneIcon className="size-5" aria-hidden />}
        {practice.phone}
      </button>
      {tapped && (
        <span role="status" className="mt-1 text-sm text-muted-foreground">
          Auf der echten Website wählt Ihr Telefon jetzt die Praxis.
        </span>
      )}
    </span>
  )
}

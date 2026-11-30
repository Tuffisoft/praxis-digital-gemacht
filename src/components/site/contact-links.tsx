import { cn } from "@/lib/utils"
import { site } from "@/lib/site"

/** Phone, WhatsApp and email as plain links. */
export function ContactLinks({ className }: { className?: string }) {
  const link = "font-medium text-primary underline underline-offset-4"
  return (
    <ul className={cn("space-y-1", className)}>
      <li>
        Telefon:{" "}
        <a href={site.phoneHref} className={link}>
          {site.phone}
        </a>
      </li>
      <li>
        <a href={site.whatsappHref} className={link} target="_blank" rel="noopener noreferrer">
          Per WhatsApp schreiben
        </a>
      </li>
      <li>
        E-Mail:{" "}
        <a href={`mailto:${site.email}`} className={link}>
          {site.email}
        </a>
      </li>
    </ul>
  )
}

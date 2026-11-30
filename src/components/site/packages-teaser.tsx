import { formatEuro, packages, terms } from "@/content/packages"
import { cn } from "@/lib/utils"

import { SecondaryLink, SectionTitle } from "./blocks"

/** Short version of /pakete: one card per package with price, plus a link to the full comparison. */
export function PackagesTeaser({ id = "pakete-kurz", title = "Was das für Ihre Praxis kostet" }: { id?: string; title?: string }) {
  return (
    <>
      <SectionTitle id={id}>{title}</SectionTitle>
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {packages.map((pkg) => (
          <li
            key={pkg.id}
            className={cn("flex flex-col rounded-xl border p-6", pkg.highlight ? "border-primary bg-primary/5" : "bg-card")}
          >
            <p className="font-heading text-2xl font-semibold">{pkg.name}</p>
            <p className="mt-2 flex-1 text-muted-foreground">{pkg.forWhom}</p>
            {pkg.price !== null ? (
              <p className="mt-6">
                <span className="font-heading text-3xl font-semibold">{formatEuro(pkg.price)}</span>
                <span className="text-muted-foreground"> im Monat</span>
              </p>
            ) : (
              <p className="mt-6 text-lg font-semibold">Preis im Gespräch</p>
            )}
            {pkg.setup !== null && (
              <p className="mt-1 text-sm text-muted-foreground">dazu einmalig {formatEuro(pkg.setup)} für die Einrichtung</p>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">
        {terms.commitment} {terms.priceNote}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <SecondaryLink href="/pakete">Alle Pakete vergleichen</SecondaryLink>
        <SecondaryLink href="/beispielpraxis">Beispielpraxis ansehen</SecondaryLink>
      </div>
    </>
  )
}

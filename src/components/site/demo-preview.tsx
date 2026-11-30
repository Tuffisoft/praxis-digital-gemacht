import Image from "next/image"

import { PrimaryLink, SectionTitle } from "./blocks"

/** Screenshot of the demo practice on a laptop and a phone, with a link to try it. */
export function DemoPreview({ id = "beispiel" }: { id?: string }) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <SectionTitle id={id}>So könnte Ihre Website aussehen</SectionTitle>
        <p className="mt-5 text-lg">
          Probieren Sie unsere Beispielpraxis aus, eine erfundene Ergotherapie-Praxis. Fragen Sie als Patientin einen
          Termin an. Wechseln Sie dann in die Praxissicht und antworten Sie auf Ihre eigene Anfrage.
        </p>
        <p className="mt-4 text-lg text-muted-foreground">
          Ein kurzer Rundgang führt Sie durch. Es dauert zwei Minuten, und nichts wird gespeichert oder gesendet.
        </p>
        <div className="mt-8">
          <PrimaryLink href="/beispielpraxis">Beispielpraxis ansehen</PrimaryLink>
        </div>
      </div>
      <div className="relative pb-10 sm:pr-16" aria-hidden>
        <div className="overflow-hidden rounded-xl border bg-white shadow-lg">
          <Image src="/beispielpraxis-desktop.webp" alt="" width={1920} height={1200} sizes="(min-width: 1024px) 640px, 100vw" className="h-auto w-full" />
        </div>
        <div className="absolute right-0 bottom-0 w-[28%] overflow-hidden rounded-2xl border-4 border-neutral-900 bg-white shadow-xl">
          <Image src="/beispielpraxis-mobil.webp" alt="" width={780} height={1560} sizes="200px" className="h-auto w-full" />
        </div>
      </div>
    </div>
  )
}

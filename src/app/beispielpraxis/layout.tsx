import type { Metadata } from "next"
import Link from "next/link"

import { DemoBar } from "./_components/demo-bar"
import { DemoProvider } from "./_components/demo-context"
import { DemoHeader } from "./_components/demo-header"
import { PhoneLink } from "./_components/phone-link"
import { Tour } from "./_components/tour"
import { PracticeNotice } from "./_components/ui"
import { practice } from "./_data"

export const metadata: Metadata = {
  title: { default: "Beispielpraxis", template: "%s | Beispielpraxis" },
  description: "Eine erfundene Ergotherapie-Praxis: So kann Ihre Praxis-Website mit Praxis digital gemacht aussehen.",
  robots: { index: false, follow: false },
}

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <div data-demo-root className="demo-theme flex min-h-svh flex-col">
        <DemoBar />
        <DemoHeader />
        <PracticeNotice />
        <div id="praxis-inhalt" className="flex-1">
          {children}
        </div>
        <footer className="border-t bg-muted/40">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
            <div>
              <p className="font-serif text-xl font-semibold">{practice.name}</p>
              <p className="mt-2 text-muted-foreground">
                {practice.street}
                <br />
                {practice.city}
              </p>
            </div>
            <div>
              <p className="font-semibold">Öffnungszeiten</p>
              <ul className="mt-2 space-y-1 text-muted-foreground">
                {practice.hours.map((h) => (
                  <li key={h.days}>
                    {h.days}: {h.time}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold">Kontakt</p>
              <div className="mt-2">
                <PhoneLink />
              </div>
            </div>
          </div>
          <div className="border-t">
            <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-muted-foreground sm:px-6">
              Diese Praxis ist erfunden. Fotos: Unsplash und Pexels. Die Website ist ein Beispiel von{" "}
              <Link href="/" className="underline underline-offset-4">
                Praxis digital gemacht
              </Link>
              .
            </p>
          </div>
        </footer>
        <Tour />
      </div>
    </DemoProvider>
  )
}

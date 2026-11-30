import type { Metadata } from "next"

import { PhoneLink } from "../_components/phone-link"
import { Wrap } from "../_components/ui"
import { BookingArea } from "./booking-area"

export const metadata: Metadata = { title: "Termin anfragen" }

export default function DemoTermin() {
  return (
    <section className="py-14 sm:py-20">
      <Wrap className="grid gap-12 lg:grid-cols-[1fr_20rem]">
        <div>
          <h1 className="text-4xl font-semibold sm:text-5xl">Termin anfragen</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">
            Sagen Sie uns kurz, wer zu uns kommt und wann Sie Zeit haben. Wir melden uns innerhalb von zwei Werktagen.
          </p>
          <div className="mt-10">
            <BookingArea />
          </div>
        </div>
        <aside className="h-fit rounded-2xl border bg-card p-6">
          <h2 className="text-xl font-semibold">Lieber anrufen?</h2>
          <p className="mt-2 text-muted-foreground">Das ist kein Problem.</p>
          <div className="mt-3 text-lg">
            <PhoneLink />
          </div>
        </aside>
      </Wrap>
    </section>
  )
}

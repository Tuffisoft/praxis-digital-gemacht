import Image from "next/image"

import { site } from "@/lib/site"

import { Eyebrow, SectionTitle } from "./blocks"
import { ContactLinks } from "./contact-links"

/** Studio Fi's mascot, as the face behind the brand. */
export function MeetFi() {
  return (
    <div className="grid items-center gap-10 md:grid-cols-[18rem_1fr] lg:gap-16">
      <div className="mx-auto w-full max-w-72 overflow-hidden rounded-2xl border bg-white">
        <Image
          src="/team/fi.webp"
          alt="Zeichnung von Fi, dem Maskottchen von Studio Fi, im grauen Anzug mit Fliege"
          width={898}
          height={1200}
          sizes="18rem"
          className="mx-auto h-80 w-auto object-contain"
        />
      </div>
      <div>
        <Eyebrow>Wer wir sind</Eyebrow>
        <SectionTitle id="wer-wir-sind">Das ist Fi.</SectionTitle>
        <div className="mt-6 max-w-2xl space-y-4 text-lg">
          <p>
            Fi steht für {site.parent} aus {site.city}. Wir bauen Websites für Heilmittelpraxen und kümmern uns um das
            Digitale, damit Sie in Ruhe behandeln können.
          </p>
          <p>
            Bei uns haben Sie einen Ansprechpartner. Wir schreiben die Texte für Ihre Website, erklären alles ohne
            Fachbegriffe und antworten {site.replyTime}.
          </p>
        </div>
        <ContactLinks className="mt-6 text-lg" />
      </div>
    </div>
  )
}

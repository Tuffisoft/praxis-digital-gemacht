import type { Metadata } from "next"
import Image from "next/image"

import { TextLink, Wrap } from "../_components/ui"
import { photos, practice } from "../_data"

export const metadata: Metadata = { title: "Ergotherapie bei uns" }

const offers = [
  {
    photo: photos.kinder,
    title: "Für Kinder",
    text: "Wir spielen, bauen, malen und bewegen uns. Dabei üben Kinder Konzentration, Geschicklichkeit und das Schreiben. Eltern bekommen Tipps für zu Hause.",
  },
  {
    photo: photos.aeltere,
    title: "Nach einem Schlaganfall",
    text: "Wir üben Dinge aus Ihrem Alltag: anziehen, essen, schreiben, einkaufen. Schritt für Schritt und in Ihrem Tempo.",
  },
  {
    photo: photos.erwachsene,
    title: "Für die Hand",
    text: "Nach einer Verletzung oder Operation an der Hand üben wir Greifen, Halten und Bewegen.",
  },
  {
    photo: null,
    title: "Hausbesuche",
    text: "Wenn Sie nicht in die Praxis kommen können, kommen wir zu Ihnen. Dafür muss „Hausbesuch“ auf Ihrer Verordnung stehen.",
  },
]

const words = [
  {
    word: "Verordnung",
    meaning: "Ein Rezept für die Therapie. Ihre Ärztin oder Ihr Arzt schreibt darauf, wie oft Sie kommen.",
  },
  {
    word: "Heilmittel",
    meaning: "So heißen Therapien, die eine Ärztin oder ein Arzt verordnet. Zum Beispiel Ergotherapie, Physiotherapie oder Logopädie.",
  },
  {
    word: "Zuzahlung",
    meaning:
      "Ein Betrag, den Erwachsene mit gesetzlicher Krankenversicherung selbst bezahlen: 10 Euro pro Verordnung und 10 Prozent der Kosten. Kinder und Jugendliche unter 18 Jahren zahlen nichts.",
  },
  {
    word: "Hausbesuch",
    meaning: "Die Therapie findet bei Ihnen zu Hause statt. Das muss auf der Verordnung stehen.",
  },
]

export default function DemoErgotherapie() {
  return (
    <>
      <section className="py-14 sm:py-20">
        <Wrap>
          <h1 className="text-4xl font-semibold sm:text-5xl">Ergotherapie bei uns</h1>
          <p className="mt-6 max-w-xs sm:max-w-6xl text-xl leading-relaxed text-muted-foreground">
            Ergotherapie hilft Menschen, die im Alltag etwas nicht mehr oder noch nicht gut können. Wir üben genau
            das, was für Sie wichtig ist.
          </p>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {offers.map((o) => (
              <li key={o.title} className="overflow-hidden rounded-3xl border bg-card">
                {o.photo && (
                  <div className="aspect-[16/9] overflow-hidden">
                    <Image
                      src={o.photo.src}
                      alt={o.photo.alt}
                      width={o.photo.width}
                      height={o.photo.height}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h2 className="text-2xl font-semibold">{o.title}</h2>
                  <p className="mt-3 text-lg leading-relaxed">{o.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section className="bg-muted/40 py-14 sm:py-20">
        <Wrap>
          <h2 className="text-3xl font-semibold">Wörter, die Sie vielleicht hören</h2>
          <p className="mt-3 text-lg text-muted-foreground">Kurz erklärt, in einfachen Worten.</p>
          <dl className="mt-8 grid gap-5 md:grid-cols-2">
            {words.map((w) => (
              <div key={w.word} className="rounded-xl border bg-card p-6">
                <dt className="text-xl font-semibold">{w.word}</dt>
                <dd className="mt-2 text-lg leading-relaxed">{w.meaning}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-lg">
            Noch Fragen? Rufen Sie uns an oder <TextLink href={`${practice.base}/termin`}>fragen Sie einen Termin an</TextLink>.
          </p>
        </Wrap>
      </section>
    </>
  )
}

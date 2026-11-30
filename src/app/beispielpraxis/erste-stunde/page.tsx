import type { Metadata } from "next"
import Image from "next/image"
import { CheckIcon } from "lucide-react"

import { TextLink, Wrap } from "../_components/ui"
import { photos, practice } from "../_data"

export const metadata: Metadata = { title: "Ihre erste Stunde" }

const bring = [
  "Ihre Verordnung",
  "Ihre Versichertenkarte",
  "Bequeme Kleidung",
  "Berichte von Ärztinnen oder Ärzten, wenn Sie welche haben",
  "Ihre Brille oder Ihr Hörgerät, wenn Sie eins brauchen",
]

const steps = [
  { title: "Ankommen", text: "Am Empfang begrüßt Sie Sabine. Sie schaut sich Ihre Verordnung an." },
  { title: "Kennenlernen", text: "Wir sprechen darüber, was Ihnen schwerfällt und was Sie wieder können möchten." },
  { title: "Ausprobieren", text: "Wir machen erste kleine Übungen. Sie müssen nichts vorbereiten." },
  { title: "Termine planen", text: "Zum Schluss legen wir die nächsten Termine fest." },
]

export default function DemoErsteStunde() {
  return (
    <>
      <section className="py-14 sm:py-20">
        <Wrap className="grid gap-12 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-semibold sm:text-5xl">Ihre erste Stunde</h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
              Sie müssen nichts wissen und nichts können. Wir erklären Ihnen alles vor Ort. Die erste Stunde dauert
              etwa 45 Minuten.
            </p>
            <div className="mt-8 overflow-hidden rounded-[2rem]">
              <Image
                src={photos.knete.src}
                alt={photos.knete.alt}
                width={photos.knete.width}
                height={photos.knete.height}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full"
              />
            </div>
          </div>
          <div className="rounded-2xl border bg-card p-6 sm:p-8">
            <h2 className="text-2xl font-semibold">Das bringen Sie mit</h2>
            <ul className="mt-5 space-y-3">
              {bring.map((item) => (
                <li key={item} className="flex gap-3 text-lg">
                  <CheckIcon className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Wrap>
      </section>

      <section className="bg-muted/40 py-14 sm:py-20">
        <Wrap>
          <h2 className="text-3xl font-semibold">So läuft die erste Stunde ab</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border bg-card p-6">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground" aria-hidden>
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-lg text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      <section className="py-14 sm:py-20">
        <Wrap className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Wenn Ihr Kind zu uns kommt</h2>
            <p className="mt-3 text-lg leading-relaxed">
              In der ersten Stunde sind Eltern dabei. Erzählen Sie uns, was Ihnen im Alltag auffällt. Danach entscheiden
              wir gemeinsam, ob Sie im Raum bleiben.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Was kostet das?</h2>
            <p className="mt-3 text-lg leading-relaxed">
              Wenn Sie gesetzlich versichert sind, bezahlt die Krankenkasse die Therapie. Erwachsene zahlen einen kleinen Teil selbst, die{" "}
              <TextLink href={`${practice.base}/ergotherapie`}>Zuzahlung</TextLink>. Für Kinder unter 18 Jahren ist
              die Therapie kostenlos.
            </p>
          </div>
        </Wrap>
      </section>
    </>
  )
}

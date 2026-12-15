import type { Metadata } from "next"
import Link from "next/link"

import { PageHeader, Prose, Section } from "@/components/site/blocks"
import { campaign } from "@/content/campaign"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Teilnahmebedingungen der Verlosung",
  description: `Teilnahmebedingungen der Verlosung „${campaign.name}“ von ${site.parent}.`,
  alternates: { canonical: "/umfrage/teilnahmebedingungen" },
  robots: { index: false, follow: true },
}

export default function TeilnahmebedingungenPage() {
  return (
    <>
      <PageHeader eyebrow="Verlosung" title="Teilnahmebedingungen" lead={`„${campaign.name}“: was gilt, kurz und verständlich.`} />
      <Section>
        <Prose>
          <h2>1. Wer veranstaltet die Verlosung?</h2>
          <p>
            Die Verlosung veranstaltet {site.parent} aus {site.city}. Die vollständigen Angaben finden Sie im{" "}
            <Link href="/impressum">Impressum</Link>.
          </p>

          <h2>2. Wer kann mitmachen?</h2>
          <p>
            Mitmachen können Inhaberinnen und Inhaber oder Leitungen einer Praxis für Ergotherapie, Logopädie,
            Physiotherapie oder Podologie mit Sitz in Deutschland. Sie müssen mindestens 18 Jahre alt sein. Jede Praxis
            kann einmal teilnehmen. Nicht teilnehmen können {site.parent} und Personen, die für {site.parent} arbeiten.
          </p>

          <h2>3. Wie nehme ich teil?</h2>
          <p>
            Sie haben drei Wege, die gleich zählen: Sie tragen auf der Seite <Link href="/verlosung">Verlosung</Link>{" "}
            oder ganz oben auf der Seite <Link href="/umfrage">Umfrage</Link> den Namen Ihrer Praxis und Ihre
            E-Mail-Adresse ein. Oder Sie beantworten die Umfrage und kreuzen im letzten Schritt an, dass Sie an der
            Verlosung teilnehmen möchten; dort genügt die E-Mail-Adresse. Oder Sie füllen das Formular in einer unserer
            Anzeigen auf Facebook oder Instagram aus (E-Mail-Adresse, Name und Art Ihrer Praxis). Nimmt eine Praxis auf
            mehreren Wegen teil, zählt sie einmal. Die Umfrage ist freiwillig. Gewinnen Sie, fragen wir fehlende Angaben
            ab, um zu prüfen, ob Sie teilnehmen durften (siehe Punkt 2). Die Teilnahme ist kostenlos und hängt nicht von
            einem Kauf oder Vertrag ab. Ob und was Sie in der Umfrage antworten, hat keinen Einfluss auf Ihre
            Gewinnchance.
          </p>

          <h2>4. Bis wann kann ich mitmachen?</h2>
          <p>Teilnahmeschluss ist der {campaign.endsLabel}, 23:59 Uhr.</p>

          <h2>5. Was kann ich gewinnen?</h2>
          <p>
            Wir verlosen einmal das {campaign.prize.title} im Wert von {campaign.prize.value}. {campaign.prize.detail}{" "}
            Was im Paket enthalten ist, steht auf der Seite <Link href="/pakete">Pakete</Link>. Der Gewinn kann nicht
            gegen Geld getauscht oder an andere weitergegeben werden.
          </p>

          <h2>6. Wie wird der Gewinner ermittelt?</h2>
          <p>
            Wir losen am {campaign.drawLabel} unter allen gültigen Teilnahmen per Zufall aus und benachrichtigen die
            Gewinnerin oder den Gewinner per E-Mail. Meldet sich niemand innerhalb von {campaign.replyDays} Tagen, losen
            wir neu aus.
          </p>

          <h2>7. Wird mein Name veröffentlicht?</h2>
          <p>
            Nur, wenn Sie es ausdrücklich erlauben. Wir würden uns freuen, Ihre neue Website als Beispiel zeigen zu
            dürfen, aber das ist keine Bedingung für den Gewinn.
          </p>

          <h2>8. Was passiert mit meinen Daten?</h2>
          <p>
            Wir nutzen Ihre Angaben nur für diese Verlosung. Nach der Auslosung löschen wir die Angaben aller, die nicht
            gewonnen haben, außer Sie haben uns ausdrücklich E-Mails mit Tipps und Angeboten erlaubt. Die Teilnahme
            an der Verlosung hängt davon nicht ab. Mehr dazu in unserer <Link href="/datenschutz">Datenschutzerklärung</Link>.
          </p>

          <h2>9. Sonstiges</h2>
          <p>
            Die Verlosung steht in keiner Verbindung zu Facebook, Instagram oder Meta und wird von diesen weder
            gesponsert noch unterstützt oder organisiert. Ansprechpartner für die Verlosung ist allein {site.parent}.
            Mit Ihrer Teilnahme stellen Sie Meta, Facebook und Instagram von jeder Haftung im Zusammenhang mit der
            Verlosung frei. Wir können die Verlosung aus wichtigem Grund vorzeitig beenden, zum Beispiel,
            wenn sie technisch nicht mehr ordnungsgemäß laufen kann.
          </p>
        </Prose>
      </Section>
    </>
  )
}

import type { Metadata } from "next"
import Link from "next/link"

import { PageHeader, Prose, Section } from "@/components/site/blocks"

export const metadata: Metadata = {
  title: "Datenschutz",
  alternates: { canonical: "/datenschutz" },
  robots: { index: false },
}

export default function DatenschutzPage() {
  return (
    <>
      <PageHeader title="Datenschutzerklärung" lead="Wir erheben so wenige Daten wie möglich. Hier steht, welche und warum." />
      <Section>
        <Prose>
          <h2>Verantwortlich</h2>
          <p>
            Micheál Fiachra Mac Cóil, Studio Fi, Grabbestr. 3, 32791 Lage
            <br />
            E-Mail: <a href="mailto:fi@studio-fi.com">fi@studio-fi.com</a>, Telefon:{" "}
            <a href="tel:+4915751053590">+49 157 51053590</a>
          </p>

          <h2>Hosting</h2>
          <p>
            Diese Website wird bei Vercel Inc. gehostet und über ein Rechenzentrum in Frankfurt am Main ausgeliefert.
            Beim Aufruf verarbeitet der Server technisch notwendige Daten wie Ihre IP-Adresse, Datum und Uhrzeit und
            die aufgerufene Seite. Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren und stabilen
            Betrieb (Art. 6 Abs. 1 lit. f DSGVO). Anbieter ist die Vercel Inc., 440 N Barranca Ave #4133, Covina, CA
            91723, USA. Mit Vercel besteht ein Vertrag zur Auftragsverarbeitung. Eine Übermittlung von Daten in die USA
            ist möglich. Vercel ist nach dem EU-US Data Privacy Framework zertifiziert, für das die EU-Kommission ein
            angemessenes Datenschutzniveau festgestellt hat (Art. 45 DSGVO).
          </p>

          <h2>Schriften</h2>
          <p>
            Die Schriften dieser Website liegen auf unserem eigenen Server. Beim Aufruf werden keine Daten an Google
            oder andere Schriftanbieter übertragen.
          </p>

          <h2>Keine Cookies, keine Werbung</h2>
          <p>
            Wir setzen keine Cookies und keine Werbedienste ein. Die Einstellung „hell oder dunkel“ speichert Ihr
            Browser nur lokal auf Ihrem Gerät.
          </p>

          <h2>Besucherstatistik</h2>
          <p>
            Um zu sehen, welche Seiten gelesen werden, nutzen wir Vercel Web Analytics von Vercel Inc. (Anschrift siehe
            „Hosting“). Dabei wird nichts auf Ihrem Gerät gespeichert. Erfasst werden die aufgerufene Seite, die Seite,
            von der Sie kommen, Land und Region, Betriebssystem, Browser, Gerätetyp und die Uhrzeit. Damit ein Besuch
            nicht doppelt gezählt wird, bildet Vercel aus Ihrer Anfrage einen Prüfwert (Hash), der nach 24 Stunden
            verworfen wird. Auf den Seiten zur Umfrage und zur Verlosung zählen wir außerdem, welche Felder und
            Schaltflächen benutzt werden und wie weit gescrollt wird. Was Sie eintippen, wird dabei nicht erfasst.
            Wir sehen nur zusammengefasste Zahlen und können niemanden einzeln erkennen.
            Rechtsgrundlage ist unser berechtigtes Interesse, unsere Website zu verbessern (Art. 6 Abs. 1 lit. f
            DSGVO). Sie können dem jederzeit widersprechen, zum Beispiel per E-Mail an uns.
          </p>
          <p>
            Wenn Sie einen QR-Code auf einem unserer Flyer scannen, zählen wir diesen Aufruf, um zu sehen, wie gut der
            Flyer ankommt. Dabei werden nur der Zeitpunkt und, falls vorhanden, das Kürzel der Druckauflage an unsere
            Kundenverwaltung bei Studio Fi übermittelt. Es werden keine Cookies gesetzt und weder Ihre IP-Adresse noch
            Angaben zu Ihrem Gerät oder Browser weitergegeben. Rechtsgrundlage ist unser berechtigtes Interesse, unsere
            Werbung auszuwerten (Art. 6 Abs. 1 lit. f DSGVO).
          </p>
          <p>
            Ebenso zählen wir Aufrufe der Startseite und der Umfrage, die ohne vorherigen Link erfolgen, etwa über die
            QR-Codes unserer ersten Flyer oder durch Eingabe der Adresse. Auch hier werden nur der Zeitpunkt und ein
            Kürzel für die aufgerufene Seite übermittelt, keine Cookies gesetzt und keine Angaben zu Ihrer Person, Ihrem
            Gerät oder Browser weitergegeben.
          </p>
          <p>
            Kommen Sie über einen Link aus einer unserer Anzeigen oder Beiträge auf die Website, etwa auf Instagram oder
            Facebook, zählen wir den Aufruf auf dieselbe Weise. Übermittelt werden nur der Zeitpunkt, der Kanal (zum
            Beispiel „instagram“) und der Name der Anzeige aus dem Link. Kennungen der Werbenetzwerke, Cookies und
            Angaben zu Ihrem Gerät oder Browser werden nicht weitergegeben.
          </p>

          <h2>Vorlesefunktion</h2>
          <p>
            Die Vorlesefunktion nutzt die Sprachausgabe Ihres Browsers. Wir übertragen dafür keine Daten. Je nach
            Browser und Gerät kann die Sprachausgabe einen Dienst des Browserherstellers nutzen.
          </p>

          <h2>Kontaktformular</h2>
          <p>
            Wenn Sie uns über das Formular schreiben, verarbeiten wir Ihre Angaben, um Ihre Anfrage zu beantworten
            (Art. 6 Abs. 1 lit. b DSGVO). Für den Versand der E-Mails nutzen wir den Dienst Resend der Plus Five Five, Inc., San Francisco, USA. Mit
            Resend besteht ein Vertrag zur Auftragsverarbeitung. Eine Übermittlung von Daten in die USA ist möglich.
            Resend ist nach dem EU-US Data Privacy Framework zertifiziert (Art. 45 DSGVO). Wir löschen Ihre Anfrage,
            sobald sie erledigt ist, es sei denn, gesetzliche Aufbewahrungspflichten gelten, zum Beispiel weil daraus
            ein Auftrag wird. Ihre Anfrage speichern wir außerdem in unserer Kundenverwaltung bei Studio Fi, damit wir
            sie beantworten und nachverfolgen können. Auch dort gilt: Wird aus Ihrer Anfrage kein Auftrag, löschen wir
            sie spätestens 3 Monate nach Ihrer Anfrage.
          </p>

          <h2>Umfrage</h2>
          <p>
            Ihre Antworten auf unsere Umfrage schicken wir per E-Mail an uns, ebenfalls über Resend. Wir verwenden sie,
            um den Alltag von Heilmittelpraxen besser zu verstehen. Name und Praxis fragen wir nicht ab. Eine
            E-Mail-Adresse ist freiwillig; wir nutzen sie nur, um Ihnen die Ergebnisse zu schicken, wenn Sie dem
            zustimmen (Art. 6 Abs. 1 lit. a DSGVO). Wir löschen die Antworten spätestens am 30. Juni 2027.
          </p>

          <h2>Verlosung</h2>
          <p>
            Sie können freiwillig an unserer Verlosung teilnehmen: auf der Seite Verlosung oder oben auf der
            Umfrage-Seite mit dem Namen Ihrer Praxis und Ihrer E-Mail-Adresse, oder am Ende der Umfrage, wo die E-Mail-Adresse genügt und Name und Praxis
            freiwillig sind. Gewinnen Sie, fragen wir fehlende Angaben ab. Diese Angaben schicken wir getrennt von Ihren
            Umfrage-Antworten per E-Mail an uns, ebenfalls über Resend. Wir nutzen sie nur, um die Verlosung durchzuführen
            und den Gewinner zu benachrichtigen (Art. 6 Abs. 1 lit. b DSGVO). Nach der Auslosung löschen wir die Angaben
            aller Teilnehmenden, die nicht gewonnen haben. Mehr dazu in den{" "}
            <Link href="/umfrage/teilnahmebedingungen">Teilnahmebedingungen</Link>.
          </p>
          <p>
            Sie können auch über ein Formular in einer unserer Anzeigen auf Facebook oder Instagram teilnehmen
            („Sofortformular“). Dann geben Sie Ihre E-Mail-Adresse, den Namen und die Art Ihrer Praxis direkt in Facebook
            oder Instagram ein. Das Formular wird von Meta Platforms Ireland Ltd., Merrion Road, Dublin 4, Irland,
            bereitgestellt; Meta erfährt dabei, dass Sie das Formular abgeschickt haben, und es gelten zusätzlich die
            Datenschutzhinweise von Meta. Wir rufen die Angaben aus unserem Werbekonto ab und nutzen sie wie oben nur für
            die Verlosung (Art. 6 Abs. 1 lit. b DSGVO). Nach der Auslosung löschen wir sie bei uns, außer bei der
            Gewinnerpraxis.
          </p>

          <h2>E-Mails mit Tipps und Angeboten</h2>
          <p>
            In der Umfrage und bei der Verlosung können Sie freiwillig ankreuzen, dass wir Ihnen gelegentlich E-Mails mit
            Tipps und Angeboten für Ihre Praxis schicken dürfen (Art. 6 Abs. 1 lit. a DSGVO). Dafür speichern wir Ihre
            E-Mail-Adresse, bis Sie sich abmelden. Ein Satz an uns genügt, und jede dieser E-Mails enthält einen Hinweis,
            wie Sie sich abmelden.
          </p>

          <h2>Website-Check und Pilotpraxen</h2>
          <p>
            Wenn Sie einen kostenlosen Website-Check anfragen oder sich als Pilotpraxis melden, verarbeiten wir Ihre
            Angaben, um Ihre Anfrage zu bearbeiten (Art. 6 Abs. 1 lit. b DSGVO). Nötig sind beim Website-Check nur die
            Adresse Ihrer Website (oder, ohne Website, Praxis und Ort) und eine E-Mail-Adresse, bei den Pilotpraxen
            Praxis und Ort sowie eine E-Mail-Adresse oder Telefonnummer. Alles andere ist freiwillig. Anrufen dürfen wir
            Sie nur, wenn Sie das gesondert ankreuzen (Art. 6 Abs. 1 lit. a DSGVO). Die E-Mails verschicken wir ebenfalls
            über Resend (siehe oben) und speichern die Anfrage in unserer Kundenverwaltung bei Studio Fi. Wir geben Ihre Angaben nicht weiter und schicken Ihnen keinen Newsletter. Wird aus
            Ihrer Anfrage kein Auftrag, löschen wir Ihre Angaben spätestens 3 Monate nach Ihrer Anfrage.
          </p>

          <h2>Blog und Ratgeber</h2>
          <p>
            Beiträge, Bilder und Ratgeber liegen als Dateien auf unserem eigenen Server und werden über unsere eigene
            Domain ausgeliefert. Beim Lesen oder Herunterladen werden keine Daten an andere Anbieter übertragen.
          </p>

          <h2>Ihre Rechte</h2>
          <p>
            Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
            Datenübertragbarkeit und Widerspruch. Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde
            beschweren. Für uns zuständig ist die Landesbeauftragte für Datenschutz und Informationsfreiheit
            Nordrhein-Westfalen, Kavalleriestraße 2–4, 40213 Düsseldorf, poststelle@ldi.nrw.de.
          </p>

          <p className="text-base text-muted-foreground">
            Stand: Dezember 2026
          </p>
        </Prose>
      </Section>
    </>
  )
}

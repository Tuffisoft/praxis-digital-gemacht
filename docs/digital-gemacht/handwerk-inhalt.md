# Handwerk digital gemacht – content outline

Status: draft for review (8 Dec 2026). Nothing here is built yet.
Domain: handwerk-digital-gemacht.de · CRM brand key (proposal): `HANDWERK_DIGITAL_GEMACHT`

Conventions carried over from Praxis:

- German site copy uses "Sie". Drafted copy below is in German; notes are in English.
- Characters are invented, shown as invented, never as customers, never quoted as testimonials.
- "Fixes" only list what we actually deliver. Anything marked **[to build]** must not go live in copy until it exists.

---

## 1. Positioning

**Hero:** „Ihr Betrieb, digital gemacht."

**Core message (carries the whole site): everything in one place.** Website, enquiries, customers, jobs, reminders, reviews and e-invoice receipt sit behind one login, run by one contact person. Every section of the homepage should come back to this point.

**Subline (draft):** Website, Anfragen, Kunden und Aufträge: alles an einem Ort, mit einem Login. Wir richten es ein und kümmern uns darum. Sie arbeiten weiter.

**Highlights (4 ticks, like Praxis):**

- Alles an einem Ort statt fünf Programme
- Anfragen mit Fotos, direkt bei Ihnen, ohne Gebühr pro Kontakt
- Fertig eingerichtet, nicht selbst gebaut
- Auch auf dem Handy, auch auf der Baustelle

### 1.1 Section „Alles an einem Ort" (new, right after „Wir kennen Ihren Alltag")

A simple picture: on the left the pile of today (WhatsApp, an Excel sheet, a paper job sheet, the portal, a homepage builder, a review service, the e-mail inbox), on the right one screen with the business's name on it.

> **Heute:** fünf Programme, fünf Logins, fünf Rechnungen. Und keins weiß vom anderen.
> **Mit uns:** ein Ort für alles, was Ihr Betrieb digital braucht. Die Anfrage von der Website landet beim Kunden, der Kunde beim Auftrag, der Auftrag bei der Erinnerung im nächsten Jahr. Sie sehen alles auf einen Blick, im Büro und auf dem Handy.

Below it, a row of the parts with a tick or **[to build]** label (website, enquiries, customers, job status, reminders, review requests, e-invoice receipt). Only parts that exist get a tick; the rest say „kommt im Frühjahr 2027" (see open question in §4).

### 1.2 Section „Selbst gebaut ist nicht gespart" (new)

The angle: a craftsman knows better than anyone that DIY looks cheap and isn't. Turn their own experience into the argument.

> **Würden Sie Ihrem Kunden raten, sein Bad selbst zu fliesen?**
> Wahrscheinlich nicht. Sie wissen, wie das aussieht, wenn es fertig ist, und was es am Ende kostet, wenn Sie es danach richten müssen.
>
> Mit einer Website ist es genauso. „Website für 1 €" heißt: Sie bekommen einen Baukasten, kein fertiges Ergebnis. Texte schreiben, Fotos aussuchen, Impressum und Datenschutz, Google-Eintrag, Anfrageformular, Updates: Das machen Sie selbst, abends nach Feierabend. Und nach zwölf Monaten gilt der normale Preis.
>
> Sie schneiden sich die Haare ja auch nicht selbst, um 20 € zu sparen. Wir bauen Ihre Website so, wie Sie ein Bad fliesen: einmal richtig, und danach kümmern wir uns darum.

The figures behind it (Stand Dezember 2026, net, plus VAT):

| | Year 1 | From year 2 | Two years | What you get |
|---|---|---|---|---|
| IONOS MyWebsite Now Plus | €1/month | €18/month | €228 | a builder, domain; you build and maintain it |
| STRATO SmartWebsite Plus | €1/month | €12/month | €156 | a builder with 5 sub-pages, domain; you build and maintain it |
| Our Schaufenster | €50/month + €1,290 setup | €50/month | €2,490 | finished website, enquiry form with photos, Google profile, care |

Be honest on the page: in money, the builder is cheaper. The argument is **time and result**, not price. Example to make it concrete: 30 evening hours to build it yourself plus 1 hour a month to keep it current is about 54 hours over two years. At a Handwerk hourly rate of about €60, that's around €3,200 of the owner's time, before the site has brought in a single enquiry. Label the hourly rate and hours as an example („Rechnen Sie mit Ihrem eigenen Stundensatz"). Even better: a small calculator on the page where they enter their own hourly rate and hours.

Notes:
- Both providers also sell a done-for-you service themselves (STRATO „Homepage Design & Pflege", €30 to €70 a month). That supports our point: building it yourself is not what most businesses want. Mention it neutrally in the guide article, not on the homepage.
- **Wording:** internally we call it the 1-euro trap; on the page we don't use „Falle", „Abzocke" or anything like that. Naming IONOS and STRATO with prices is comparative advertising (§ 6 UWG): factual, dated, sourced, like with like. The bathroom and haircut comparisons are fine because they make no claim about the competitor.
- Put the section after „Alles an einem Ort" and before the packages, so the price makes sense by the time they see it.

**„Wir kennen Ihren Alltag" (draft):** Tagsüber sind Sie auf der Baustelle. Abends schreiben Sie Angebote, suchen Fotos in WhatsApp und rufen zurück, wer angerufen hat. Dazu kommt ein Portal, das pro Kontakt kassiert, eine Website, die keiner pflegt, und eine Excel-Liste, die nur einer versteht. Wir räumen das auf. Aus einer Hand, mit einem Ansprechpartner.

---

## 2. Characters (5)

Three reuse existing portraits from `Tuffisoft/fi` (`public/pricing/characters/`); all three are men, so the two new ones are women. Names are short and plain, like Anna, Kalli, Hektor, Thea.

### 2.1 Jonas – Elektriker *(reuse `electrician.webp`)*

- **Tagline:** Elektromeister mit zwei Gesellen und einem Azubi.
- **Story:** Jonas hat sich vor sechs Jahren selbstständig gemacht. Er macht Hausinstallation, Zählerschränke, Wallboxen und E-Checks für Vermieter. Anfragen kommen per Telefon, WhatsApp, E-Mail und über ein Portal.
- **Passion:** Wenn nach der Arbeit alles sauber verlegt ist und einfach funktioniert.
- **Pains:**
  - Kunden schicken Fotos vom Zählerschrank per WhatsApp, und am Abend sucht er sie zwischen privaten Nachrichten.
  - Das Portal berechnet jeden Kontakt, auch wenn kein Auftrag daraus wird.
  - Wer welche Anfrage hat und was schon angeboten ist, steht nur in seinem Kopf.
  - E-Checks laufen ab, und niemand erinnert die Vermieter.
- **Fixes:**
  - Ein Anfrageformular, in das Kunden Fotos und Maße gleich mit hochladen.
  - Alle Anfragen an einem Ort, mit Status von „neu" bis „erledigt". **[to build if not in CRM yet]**
  - Erinnerungen an wiederkehrende Prüfungen. **[to build]**
- **Chat:** „Die Fotos vom Zählerschrank habe ich irgendwo in WhatsApp." → „Dann schickt der Kunde sie gleich mit der Anfrage. Sie finden sie beim Auftrag."

### 2.2 Mira – Sanitär und Heizung *(new portrait)*

- **Tagline:** Hat den Betrieb ihres Vaters übernommen.
- **Story:** Mira ist Installateur- und Heizungsbauermeisterin und führt den Familienbetrieb in zweiter Generation mit fünf Leuten. Ihr Vater hat alles auf Papier gemacht, und vieles ist noch so.
- **Passion:** Dass bei ihren Kunden im Winter niemand friert.
- **Pains:**
  - Im Herbst klingelt das Telefon ununterbrochen, weil alle gleichzeitig die Heizungswartung wollen.
  - Auftragszettel liegen im Transporter, und manches kommt nie im Büro an.
  - Die Website ist zehn Jahre alt und auf dem Handy kaum lesbar.
  - Sie sucht einen Azubi, aber Bewerber finden auf der Website nichts dazu.
- **Fixes:**
  - Wartungskunden bekommen rechtzeitig eine Erinnerung und fragen online einen Termin an. **[to build]**
  - Ein Auftragszettel auf dem Handy, mit Fotos und Notizen. **[to build, Komplett package]**
  - Eine Website, die auf dem Handy gut funktioniert, mit einer Seite für Ausbildung und Stellen.
- **Chat:** „Im Oktober wollen alle gleichzeitig ihre Heizung gewartet haben." → „Dann erinnern wir Ihre Kunden schon im Sommer. Wer früh anfragt, bekommt früh einen Termin."

### 2.3 Otto – Maler *(reuse `painter.webp`)*

- **Tagline:** Malerbetrieb mit drei Leuten.
- **Story:** Otto streicht Wohnungen, Treppenhäuser und Fassaden. Viele Aufträge kommen von Hausverwaltungen und Privatkunden aus der Nachbarschaft.
- **Passion:** Ein Raum, der nach dem Streichen wie neu wirkt.
- **Pains:**
  - Er schreibt Angebote abends am Küchentisch, oft für Anfragen ohne Maße oder Fotos.
  - Seine Auftragsliste ist eine Excel-Datei, die nur er versteht.
  - Zufriedene Kunden sagen es ihm, aber nicht Google.
- **Fixes:**
  - Eine Anfrage, bei der Kunden Räume, Flächen und Fotos gleich angeben.
  - Eine Auftragsliste statt Excel, die auch sein Team lesen kann. **[to build if not in CRM yet]**
  - Nach jedem Auftrag eine freundliche Bitte um eine Google-Bewertung, mit direktem Link. **[to build: automatic sending]**
- **Chat:** „Für die Hälfte der Anfragen muss ich erst mal zurückrufen und nach den Maßen fragen." → „Dann fragt das Formular danach. Sie rufen nur noch an, wenn es wirklich nötig ist."

### 2.4 Lene – Tischlerin *(new portrait)*

- **Tagline:** Baut Einzelstücke und Einbaumöbel.
- **Story:** Lene ist Tischlermeisterin mit eigener Werkstatt. Sie baut Einbauschränke, Küchen, Treppen und ab und zu ein Möbelstück, auf das sie besonders stolz ist.
- **Passion:** Ein Möbel, das genau in die Nische passt und Jahrzehnte hält.
- **Pains:**
  - Ihre schönsten Arbeiten sind nur auf Instagram zu sehen, nicht auf ihrer Website.
  - Anfragen sind ungenau: „Was kostet ein Schrank?"
  - Zwischen Werkstatt, Aufmaß und Montage bleibt keine Zeit für die Website.
- **Fixes:**
  - Eine Referenzseite, die sie selbst mit neuen Fotos füllt.
  - Eine Anfrage, die nach Raum, Maßen, Material und Budget fragt.
  - Kleine Änderungen macht sie selbst, den Rest erledigen wir.
- **Chat:** „Meine besten Arbeiten sieht man nur auf Instagram." → „Dann zeigen Sie sie auf Ihrer Website. Neue Fotos laden Sie selbst hoch."

### 2.5 Bruno – Garten und Landschaft *(reuse `gardener.webp`)*

- **Tagline:** Gartenpflege, Hecken, im Winter Räumdienst.
- **Story:** Bruno betreut mit seinem Team private Gärten und Wohnanlagen. Viele Kunden haben einen Pflegevertrag, im Winter kommt der Räumdienst dazu.
- **Passion:** Ein Garten, der im Frühjahr aufblüht.
- **Pains:**
  - Im Frühjahr kommen alle Anfragen gleichzeitig, im Winter fast keine.
  - Welcher Kunde wann dran ist, steht auf einem Wandkalender in der Halle.
  - Neue Kunden finden ihn nur über Empfehlungen.
- **Fixes:**
  - Eine Website, die bei „Gartenpflege + Ort" gefunden wird, mit Google-Unternehmensprofil.
  - Wiederkehrende Aufträge mit Erinnerung, statt Wandkalender. **[to build]**
  - Eine Anfrage, bei der Kunden Fotos vom Garten und die Größe angeben.
- **Chat:** „Im März wollen alle gleichzeitig ihren Garten gemacht haben." → „Dann nehmen Sie Anfragen schon im Winter an und planen in Ruhe."

**Not as characters, but as sub-industry pages:** Dachdecker, Gebäudereinigung. The Fi repo has no portraits for them. They can get characters later.

### 2.6 Customers' view (replaces „patients" on Praxis)

Short profiles, written out later in the same structure as `patients.ts` (about, story, hurdles, helps):

- **Frau Schulte, 71**, owns her house. Wants a firm nearby that calls back, and reads on a tablet with big text.
- **Kemal und Sara, Mitte 30**, renovating a bought house. Search in the evening on the phone, want to send photos and get a rough idea of cost without three phone calls.
- **Herr Wiegand, Hausverwaltung**, manages 40 flats. Needs a firm that confirms in writing, sends the e-invoice correctly and reminds him of inspections.

### 2.7 Image prompts for the two new portraits

Same style as the Fi mascot and the existing pricing characters: grey pencil/ink illustration, full figure, standing, white background, one orange accent.

**Mira (Sanitär und Heizung):**
> Full-body illustration of a woman in her mid-thirties, a plumbing and heating master craftswoman, standing relaxed and smiling with confidence. Dark work trousers with knee pads, a short-sleeved work shirt, hair tied back in a practical ponytail, safety boots. She holds a large pipe wrench over one shoulder; in her other hand, a small orange pipe fitting is the only colour in the image. Grey pencil and ink drawing with fine cross-hatching, clean outlines, light grey shading, plain white background, no text, no logos. Same style, line weight and proportions as the reference images.

**Lene (Tischlerin):**
> Full-body illustration of a woman around forty, a master carpenter, standing with a friendly, calm expression. Canvas work apron over a rolled-sleeve shirt, sturdy trousers, work boots, a pencil behind her ear, short hair. She holds a wooden folding ruler half unfolded; the folding ruler is orange, the only colour in the image. Grey pencil and ink drawing with fine cross-hatching, clean outlines, light grey shading, plain white background, no text, no logos. Same style, line weight and proportions as the reference images.

Tip: generate with the existing `electrician.webp` and `painter.webp` as style references, at 928 × 1152 like the others, and export a `-freigestellt` and `-avatar` version like the Praxis team images.

---

## 3. „Das brauchen Sie nicht mehr"

Prices checked on the web on 8 Dec 2026. All prices are net, plus VAT. **For a Kleinunternehmer client the VAT is a real cost** because they cannot claim it back, so their actual bill is 19 % higher. That's worth saying on the page.

### 3.1 What we replace

| What they use today | What it costs (Stand 12/2026) | What replaces it |
|---|---|---|
| **MyHammer** (portal) | Contact fee per „bestätigtem Kontakt", reported at roughly €8 to €100 depending on the trade. Optional plans reported at €59.90 to €149.90/month. MyHammer shows exact prices only after login. | Own website + Google profile: enquiries arrive directly, no fee per contact |
| **Check24 Profis / Blauarbeit** (portals) | Pay per contact or subscription. Published figures vary widely, so no number on the page. | same |
| **Homepage builder** (IONOS, STRATO, Jimdo, Wix) | IONOS Plus €1/month for 12 months, then €18; STRATO SmartWebsite Plus €1 for 12 months, then €12; Jimdo €11 to €45; Wix Light about €17. You build it yourself. | Finished website, hosting, updates and care included (see §1.2) |
| **ProvenExpert** (reviews) | Paid plans from about €25 to €30/month, Premium about €80 | Direct link to Google reviews + review request after each job |
| **WhatsApp photos, paper job sheets, Excel job list** | €0, but evenings of searching | Enquiries with photos, customers and jobs in one place |

### 3.2 What we partly replace (only say this if it's true for the client)

Handwerkersoftware is often bought just to keep track of enquiries and jobs. For that, our backend is enough. For full quotes with DATANORM/GAEB, scheduling boards and payroll it is not, and we should not claim otherwise.

| Tool | Entry price (Stand 12/2026) |
|---|---|
| plancraft Business | €47.92 (2-year prepay), €59.90 (yearly) or €74.90 (monthly) |
| Das Programm | €39.90 per office user/month, app users €14.90 |
| ToolTime Solo | €79/month standard (€89 promotional first-year price reported) |
| HERO | HERO Select from about €59 to €69/month; HERO OS from about €109 to €135/month |
| Craftboxx | €15.99/user/month yearly, €19.99 monthly |
| clockin (time tracking) | from about €3.19 to €7.99/user/month |

### 3.3 What stays

- **The invoicing/accounting program** (e.g. Lexware Office M, €12.90/month, includes quotes, e-invoices and reminders). We set up receiving e-invoices and explain it. We do not write GoBD invoices.
- **WhatsApp Business** itself (free) – customers keep writing that way; we just give them a better route for enquiries with photos.

### 3.4 Example calculation for the page (draft)

> **So sieht der Stapel oft aus:** Homepage-Baukasten 20 €, Bewertungsportal 30 €, Handwerkerportal 60 € Grundgebühr plus 15 € für jeden Kontakt. Bei zehn Kontakten im Monat sind das 260 €, plus Umsatzsteuer.
> **Bei uns:** 100 € im Monat im Paket Werkstatt, keine Gebühr pro Anfrage. Dazu einmalig die Einrichtung.

The figures in the example are rounded to typical values from the tables above and must be labelled as an example, not as a promise.

### 3.5 Legal note (not legal advice)

Naming competitors with prices is comparative advertising (§ 6 UWG). It is allowed if the comparison is objective, verifiable and current. So: date every price („Stand Dezember 2026"), link the sources in a footnote, compare only like with like, no disparaging wording. Recheck the prices every quarter. A quick check by a lawyer before launch is worth it.

---

## 4. Packages

**Proposal:** keep **Schaufenster** and **Komplett** as names across all brands and only rename the middle package per industry (Praxis → **Werkstatt** for Handwerk, later Salon, Küche, Laden …). That keeps the family recognisable and the template simpler. Prices: €1,290 setup + €50 / €100 / €150 a month, 12 months minimum, then monthly. § 19 UStG note as on Praxis.

### Schaufenster – 50 €/Monat
*Für Betriebe, die vor allem eine gute Website brauchen.*
- Website für Ihren Betrieb: Leistungen, Einzugsgebiet, Referenzen, gut lesbar auf dem Handy
- Anfrageformular mit Foto-Upload und den Fragen, die Ihr Gewerk braucht
- Google-Unternehmensprofil eingerichtet, mit Link für Bewertungen
- Öffnungszeiten, Urlaub und Referenzfotos selbst ändern
- E-Rechnungs-Empfang eingerichtet und erklärt
- Hosting, Updates und Sicherheit; eine kleine Änderung im Monat durch uns

### Werkstatt – 100 €/Monat *(highlight)*
*Für Betriebe mit vollem Telefon und vielen Anfragen.*
- Alles aus dem Schaufenster
- Alle Anfragen und Kunden an einem Ort, statt WhatsApp und Excel **[check CRM]**
- Auftragsstatus von der Anfrage bis „erledigt" **[check CRM]**
- Erinnerungen für Wartung, Prüfungen und Pflege **[to build]**
- Nach dem Auftrag eine Bitte um eine Google-Bewertung **[to build]**

### Komplett – 150 €/Monat
*Für Betriebe, die alles an einem Ort haben möchten.*
- Alles aus der Werkstatt
- Auftragszettel auf dem Handy: Fotos, Notizen, Unterschrift des Kunden **[to build]**
- Seite für Ausbildung und Stellen
- Einführung für Ihr Team, im Büro und auf der Baustelle

**Open question for you:** Werkstatt and Komplett depend on backend features that I can't see in this repo (the CRM lives in Studio Fi). Which of the **[to build]** items exist today? Until they do, the copy needs a „kommt im Frühjahr 2027" label or the item comes off the list.

---

## 5. SEO page structure

URLs in German, short, one page per search intent. The sub-industry slugs follow how people search („Website für Elektriker", „Homepage Malerbetrieb").

```
/                               Handwerk hub: hero, Alltag, 5 characters, „Das brauchen Sie nicht mehr", services, packages teaser, demo, steps, Meet Fi, FAQ
/elektro                        Website für Elektrobetriebe            (Jonas)
/sanitaer-heizung               Website für SHK-Betriebe               (Mira)
/tischlerei                     Website für Tischlereien               (Lene)
/maler                          Website für Malerbetriebe              (Otto)
/garten-landschaftsbau          Website für Garten- und Landschaftsbau (Bruno)
/dachdecker                     Website für Dachdecker                 (no character yet)
/gebaeudereinigung              Website für Reinigungsfirmen           (no character yet)
/das-brauchen-sie-nicht-mehr    full comparison with dated prices and sources
/handwerkerportale              „Handwerkerportale: Was Kontakte kosten" (captures „MyHammer Alternative" searches without the brand in the URL)
/homepage-baukasten             „Website für 1 €? Was der Baukasten wirklich kostet" with the time calculator (captures „IONOS / STRATO Baukasten Erfahrungen", „Homepage selbst erstellen Handwerker")
/pakete                         Schaufenster / Werkstatt / Komplett
/beispielbetrieb                demo (invented business, e.g. „Elektro Brinkmann, Lage")
/kundensicht                    like the patients' view: what the business's customers see and need
/website-check                  free check (Handwerk criteria: mobile, enquiry with photos, Google profile, Impressum duties, reviews)
/pilotbetriebe                  5 pilot businesses in Lippe
/umfrage                        survey + prize draw (needs its own Teilnahmebedingungen)
/e-rechnung                     receiving now, sending from 2027/2028
/ratgeber, /ratgeber/[slug]     guides
/blog, /blog/[slug]
/faq, /kontakt, /q/[code], legal pages
```

Each sub-industry page: H1 „Website für [Gewerk]", lead, character, 3 needs („Was Ihre Kunden online brauchen"), what the enquiry form asks for that trade, matching „Das brauchen Sie nicht mehr" rows, packages teaser, 3 FAQ, CTA. Structured data: `ProfessionalService` + `FAQPage`. Each page needs at least ~600 words of trade-specific text so they aren't near-duplicates.

**Next step for SEO:** check search volumes for the slugs and guide titles with the OpenSEO keyword tool before we fix the list (it's connected here; I didn't run it yet because it may cost credits).

---

## 6. Guide topics (Ratgeber)

Ordered by likely demand and how close they are to a sale.

1. Was kostet eine Website für Handwerker? (prices, what's included, what to avoid)
1a. Website für 1 €: Was IONOS, STRATO & Co. nach dem ersten Jahr kosten, und was Sie selbst machen müssen (with the time calculator; mentions neutrally that both also sell done-for-you services)
1b. Alles an einem Ort: Warum fünf Programme mehr kosten als eins (Excel, WhatsApp, portal, builder, review service; time spent switching, data that gets lost between them)
2. Handwerkerportale: Was MyHammer, Check24 & Co. wirklich kosten – und wie Anfragen direkt zu Ihnen kommen
3. Google-Unternehmensprofil für Handwerksbetriebe: Schritt für Schritt
4. Mehr Google-Bewertungen bekommen, ohne Bewertungs-Abo
5. Pflichtangaben auf der Handwerker-Website: Impressum, Handwerkskammer, Berufshaftpflicht (DL-InfoV)
6. E-Rechnung im Handwerk: empfangen seit 2025, schreiben ab 2027 oder 2028 (and what Kleinunternehmer need to do)
7. Gute Anfragen bekommen: Welche Fragen und Fotos ins Anfrageformular gehören (one section per trade)
8. Wartungsverträge und Erinnerungen: Kunden binden, Herbst entzerren
9. Azubis und Fachkräfte über die eigene Website finden
10. Baustellenfotos auf der Website: Was Sie mit Kundenzustimmung zeigen dürfen
11. Brauche ich Handwerkersoftware? Ab wann sich plancraft, HERO & Co. lohnen
12. Barrierefreiheit (BFSG): Gilt sie für Handwerker-Websites?

Legal and date-sensitive topics (5, 6, 10, 12) must be checked against current sources before publishing.

**Launch blog posts (5, like Praxis):** „Das Telefon klingelt immer auf der Leiter", „Würden Sie Ihr Bad selbst fliesen? Warum die 1-Euro-Website teuer wird", „Was kostet eine Handwerker-Website?", „Was Handwerkerportale pro Kontakt kosten", „E-Rechnung empfangen als Handwerksbetrieb".

---

## 7. Sources for the prices (checked 8 Dec 2026)

- MyHammer: junghirsch.com/ratgeber/myhammer-check24-profis-kosten; websitefuerhandwerker.de/ratgeber/myhammer-kosten; webdesign-wilsdruff.de (figures based on MyHammer AGB, Feb 2026)
- plancraft: europeanpurpose.com/de/kategorie/europaeische-handwerkersoftware; fastlancer.org
- Das Programm: trusted.de/das-programm-kosten
- ToolTime: ki-syndikat.de/tools/tooltime; softwareadvice.com; trusted.de/tooltime-kosten
- HERO: trusted.de/hero-kosten; fuer-gruender.de (HERO test); ki-syndikat.de/tools/hero-software
- Craftboxx, clockin: fastlancer.org; omr.com
- Lexware Office: lexware.de/preise
- ProvenExpert: omr.com (Trustpilot vs ProvenExpert); ecom-tools.de/provenexpert
- Jimdo/Wix: experte.de/homepage-baukasten/jimdo-kosten; de.wix.com blog
- IONOS: sevdesk.de/integrationen/ionos (quoting ionos.de: €1 for 12 months, then €18); fuer-gruender.de IONOS test
- STRATO: strato.de/homepage-baukasten/homepage-baukasten-eigene-domain (SmartWebsite Plus €1 for 12 months, then €12, 5 sub-pages); strato.de/homepage-baukasten/homepage-erstellen-lassen (Design & Pflege €30 to €70)

Sources disagree for MyHammer, HERO and ProvenExpert, so the page shows ranges. Before launch, check the providers' own price pages once more; MyHammer shows exact prices only in a logged-in account.

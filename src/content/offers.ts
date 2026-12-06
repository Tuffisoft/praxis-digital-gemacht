/**
 * The two door-card offers that are tested against each other (winter 2026/27):
 * a free website check, and the search for five pilot practices in Lippe.
 * All wording that promises something lives here, so it can be checked in one place.
 * Each offer has its own QR code (/q/CHECK-… and /q/PILOT-…), counted in Studio Fi.
 */

export const websiteCheck = {
  path: "/website-check",
  /** "In der Regel" and "Werktage": promise only what can be kept. */
  turnaround: "in der Regel innerhalb von 48 Stunden an Werktagen",
  items: [
    {
      title: "Lesbarkeit",
      text: "Können auch ältere Patienten und Menschen mit wenig Deutsch Ihre Seite gut lesen?",
    },
    {
      title: "Auf dem Handy",
      text: "Die meisten suchen unterwegs. Funktioniert Ihre Seite auf dem Smartphone?",
    },
    {
      title: "Terminanfrage",
      text: "Kann man Sie ohne Telefonschleife erreichen, zum Beispiel mit einer Anfrage über die Website?",
    },
    {
      title: "Öffnungszeiten und Kontakt",
      text: "Finden Patienten Adresse, Telefon und Zeiten auf den ersten Blick?",
    },
    {
      title: "Barrierefreiheit: die Grundlagen",
      text: "Kontraste, Schriftgröße, Bildbeschreibungen, Bedienung ohne Maus.",
    },
  ],
} as const

export const pilotPractices = {
  path: "/pilotpraxen",
  count: 5,
  region: "Lippe",
  /** What a pilot practice does. Keep it small: therapists have little time. */
  asks: [
    "Ein Gespräch von etwa 30 Minuten, bei Ihnen in der Praxis oder am Telefon",
    "Unsere Beispielpraxis ausprobieren und sagen, was fehlt",
    "Später kurz sagen, ob eine neue Funktion Ihnen wirklich hilft",
  ],
  /**
   * What a pilot practice gets. Only non-monetary promises here; any special price for pilot
   * practices must be decided by Studio Fi first and added here explicitly.
   */
  gets: [
    "Sie bestimmen mit, was wir für Heilmittelpraxen bauen",
    "Sie sehen neue Funktionen als Erste",
    "Ein fester Ansprechpartner bei Studio Fi in Lage",
  ],
} as const

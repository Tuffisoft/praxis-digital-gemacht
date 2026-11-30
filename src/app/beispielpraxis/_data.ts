/** Everything about the invented demo practice in one place. Nothing here is real. */

export type DemoPackage = "schaufenster" | "praxis" | "komplett"

export const packageOrder: DemoPackage[] = ["schaufenster", "praxis", "komplett"]

export const packageLabel: Record<DemoPackage, string> = {
  schaufenster: "Schaufenster",
  praxis: "Praxis",
  komplett: "Komplett",
}

export function includes(current: DemoPackage, needed: DemoPackage) {
  return packageOrder.indexOf(current) >= packageOrder.indexOf(needed)
}

export const practice = {
  name: "Ergotherapie Anna Lenz",
  short: "Ergotherapie Lenz",
  street: "Lindenstraße 12",
  city: "12345 Musterstadt",
  phone: "01234 56789",
  email: "praxis@ergotherapie-lenz.example",
  hours: [
    { days: "Montag bis Donnerstag", time: "8 bis 18 Uhr" },
    { days: "Freitag", time: "8 bis 14 Uhr" },
  ],
  base: "/beispielpraxis",
}

export const team = [
  { name: "Anna Lenz", role: "Ergotherapeutin, Inhaberin", focus: "Kinder und Jugendliche" },
  { name: "Jana Brück", role: "Ergotherapeutin", focus: "Neurologie, zum Beispiel nach einem Schlaganfall" },
  { name: "Miriam Hoff", role: "Ergotherapeutin", focus: "Hausbesuche und ältere Menschen" },
  { name: "Sabine Kraft", role: "Empfang", focus: "Termine, Verordnungen und Fragen" },
]

export const jobs = [
  {
    title: "Ergotherapeutin oder Ergotherapeut (m/w/d)",
    detail: "Teilzeit, 20 bis 30 Stunden. Gerne auch Berufsanfängerinnen und Berufsanfänger.",
  },
]

/** Invented data for the practice view. */
export const requests = [
  { id: 1, name: "Gisela M.", who: "für sich selbst", rx: true, times: "vormittags", received: "heute, 07:42", status: "neu" },
  { id: 2, name: "Elif Y.", who: "für ihre Tochter (4)", rx: true, times: "nachmittags", received: "gestern, 21:15", status: "neu" },
  { id: 3, name: "Thomas K.", who: "für sich selbst", rx: false, times: "ab 16 Uhr", received: "gestern, 19:03", status: "beantwortet" },
  { id: 4, name: "Werner S.", who: "für sich selbst", rx: true, times: "egal", received: "Montag, 10:30", status: "beantwortet" },
]

export const waitlist = [
  { name: "Familie Peters", detail: "Kind, 6 Jahre, nachmittags", since: "seit 3 Wochen" },
  { name: "Herr Albers", detail: "Hausbesuch, vormittags", since: "seit 2 Wochen" },
  { name: "Frau Celik", detail: "nach Handverletzung, ab 15 Uhr", since: "seit 5 Tagen" },
]

export const invoices = [
  { from: "Therapiebedarf Nord GmbH", subject: "Rechnung 2026-1184, Therapiematerial", amount: "184,20 €", date: "28.11.2026", format: "XRechnung" },
  { from: "Stadtwerke Musterstadt", subject: "Abschlag Strom Dezember", amount: "96,00 €", date: "25.11.2026", format: "ZUGFeRD" },
  { from: "Praxissoftware AG", subject: "Lizenz November", amount: "59,00 €", date: "20.11.2026", format: "XRechnung" },
]

export const reminders = [
  { name: "Gisela M.", when: "morgen, 9:00 Uhr", channel: "SMS" },
  { name: "Mia Y. (mit Mama Elif)", when: "morgen, 15:30 Uhr", channel: "E-Mail" },
]

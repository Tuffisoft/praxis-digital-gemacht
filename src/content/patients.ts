import type { Profession } from "./professions"

export type Patient = {
  profession: Profession["slug"]
  name: string
  /** Short line under the name: age and situation. */
  about: string
  story: string
  /** What is hard for them on a practice website. */
  hurdle: string
  /** Website features that help. Only things every package includes. */
  helps: string[]
  /** Optional illustration, same line-art style as the practice characters. */
  image?: string
  alt?: string
}

/**
 * Invented people who visit Heilmittelpraxen. They show who a practice website is for.
 * No health promises: they describe the person, and the website features that help them.
 */
export const patients: Patient[] = [
  {
    profession: "physiotherapie",
    name: "Thomas",
    about: "34 Jahre, Lagerist",
    story:
      "Thomas hat eine Lese-Rechtschreib-Schwäche. Nach einer Knieverletzung beim Fußball sucht er eine Physiotherapie-Praxis in seiner Nähe.",
    hurdle: "Lange Texte kosten ihn viel Kraft. Bei vielen Websites gibt er nach dem ersten Absatz auf.",
    helps: [
      "Er lässt sich jede Seite vorlesen.",
      "Kurze Sätze und bekannte Wörter.",
      "Die Telefonnummer findet er sofort, wenn er lieber anruft.",
    ],
  },
  {
    profession: "ergotherapie",
    name: "Gisela",
    about: "78 Jahre, Rentnerin",
    story:
      "Gisela hatte einen Schlaganfall. Ihre rechte Hand zittert, und sie sieht nicht mehr gut. Ihre Tochter hat ihr ein Tablet geschenkt.",
    hurdle: "Kleine Schrift kann sie kaum lesen, kleine Knöpfe trifft sie oft nicht.",
    helps: [
      "Große Schrift und klare Kontraste.",
      "Große Knöpfe, die sie auch mit zittriger Hand trifft.",
      "Die Schrift wird größer, wenn sie auf dem Tablet heranzoomt.",
    ],
  },
  {
    profession: "logopaedie",
    name: "Elif",
    about: "31 Jahre, Mutter von Mia (4)",
    story:
      "Die Kinderärztin hat für Mia Logopädie verordnet. Elif spricht gut Deutsch, aber es ist ihre zweite Sprache.",
    hurdle: "Fachwörter und lange Sätze versteht sie oft erst beim zweiten Lesen. Sie will nichts falsch machen.",
    helps: [
      "Einfache Sprache, Fachwörter werden erklärt.",
      "Klar beschrieben, was sie zur ersten Stunde mitbringen soll.",
      "Sie kann sich die Seite vorlesen lassen.",
    ],
  },
  {
    profession: "podologie",
    name: "Werner",
    about: "72 Jahre, Rentner",
    story:
      "Werner hat Diabetes und kommt regelmäßig zur Fußpflege in die Praxis. Sein Smartphone nutzt er zum Telefonieren und für WhatsApp.",
    hurdle: "Wenn er etwas suchen muss, gibt er schnell auf und ruft lieber an.",
    helps: [
      "Öffnungszeiten und Telefonnummer stehen gleich oben.",
      "Ein Tipp auf die Nummer, und das Telefon wählt.",
      "Gut zu bedienen auf dem Smartphone.",
    ],
  },
]

export function getPatient(slug: Profession["slug"]) {
  const patient = patients.find((p) => p.profession === slug)
  if (!patient) throw new Error(`No patient for ${slug}`)
  return patient
}

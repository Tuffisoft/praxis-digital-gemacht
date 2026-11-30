import type { Profession } from "./professions"

export type Patient = {
  profession: Profession["slug"]
  name: string
  gender: "f" | "m"
  /** Short line under the name: age and situation. */
  about: string
  /** One or two sentences for the homepage card. */
  summary: string
  /** Full profile for the profession page. */
  story: string[]
  /** What is hard for them on a practice website. */
  hurdles: string[]
  /** How a good practice website helps. Only things every package includes. */
  helps: string[]
  /** Illustration in the same line-art style as the practice characters. Without one, the initial is shown. */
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
    image: "/patients/thomas.webp",
    alt: "Zeichnung von Thomas im Kapuzenpullover, mit Kniebandage und Smartphone in der Hand",
    gender: "m",
    about: "34 Jahre, arbeitet im Lager",
    summary: "Thomas hat eine Lese-Rechtschreib-Schwäche. Lange Texte kosten ihn viel Kraft.",
    story: [
      "Thomas arbeitet im Lager eines Getränkehändlers. Seit der Schulzeit hat er eine Lese-Rechtschreib-Schwäche, kurz LRS. Im Alltag kommt er gut zurecht. Lange Texte meidet er, wo er kann.",
      "Beim Fußball hat er sich am Knie verletzt. Sein Hausarzt hat ihm Physiotherapie verordnet. Jetzt sucht er abends auf dem Smartphone eine Praxis in seiner Nähe.",
    ],
    hurdles: [
      "Lange Textblöcke ohne Absätze.",
      "Fachwörter wie „Manuelle Therapie“ ohne Erklärung.",
      "Formulare, in denen er viel schreiben muss.",
      "Seiten, auf denen er nicht gleich sieht, wo was steht.",
    ],
    helps: [
      "Mit dem Knopf „Vorlesen“ hört er sich jede Seite an.",
      "Kurze Sätze und bekannte Wörter. Fachwörter werden erklärt.",
      "Klare Überschriften zeigen ihm, wo er was findet.",
      "Die Telefonnummer steht gut sichtbar da, wenn er lieber anruft.",
    ],
  },
  {
    profession: "ergotherapie",
    name: "Gisela",
    image: "/patients/gisela.webp",
    alt: "Zeichnung von Gisela mit kurzen grauen Haaren, Brille und Strickjacke, sie hält ein Tablet",
    gender: "f",
    about: "78 Jahre, Rentnerin",
    summary: "Gisela hatte einen Schlaganfall. Ihre Hand zittert, und sie sieht nicht mehr gut.",
    story: [
      "Gisela hatte vor einem halben Jahr einen Schlaganfall. Seitdem zittert ihre rechte Hand, und ihre Augen sind schwächer geworden. In der Ergotherapie übt sie, im Alltag wieder mehr selbst zu machen.",
      "Ihre Tochter hat ihr ein Tablet geschenkt, damit sie Termine und Öffnungszeiten selbst nachsehen kann. Gisela möchte niemanden um Hilfe bitten müssen.",
    ],
    hurdles: [
      "Kleine, blasse Schrift auf hellem Hintergrund.",
      "Kleine Knöpfe und Links, die dicht beieinander liegen.",
      "Dinge, die sich bewegen oder plötzlich aufspringen.",
      "Seiten, die beim Vergrößern verrutschen.",
    ],
    helps: [
      "Große Schrift und klare Kontraste.",
      "Große Knöpfe mit genug Abstand, die sie auch mit zittriger Hand trifft.",
      "Ruhige Seiten ohne blinkende Elemente.",
      "Wenn sie heranzoomt, passt sich die Seite an.",
    ],
  },
  {
    profession: "logopaedie",
    name: "Elif",
    image: "/patients/elif.webp",
    alt: "Zeichnung von Elif, die ihre kleine Tochter Mia an der Hand hält",
    gender: "f",
    about: "31 Jahre, Mutter von Mia (4)",
    summary: "Deutsch ist Elifs zweite Sprache. Für ihre Tochter Mia sucht sie eine Logopädie-Praxis.",
    story: [
      "Elif ist vor acht Jahren nach Deutschland gekommen. Sie spricht gut Deutsch, aber es ist ihre zweite Sprache. Ihre Tochter Mia ist vier und spricht noch wenig. Die Kinderärztin hat Logopädie verordnet.",
      "Elif möchte alles richtig machen. Sie liest jede Seite genau und will wissen, was sie mitbringen soll und wie die erste Stunde abläuft.",
    ],
    hurdles: [
      "Fachwörter wie „Verordnung“, „Heilmittel“ oder „Zuzahlung“.",
      "Lange, verschachtelte Sätze.",
      "Es steht nirgends, was sie zur ersten Stunde mitbringen soll.",
    ],
    helps: [
      "Einfache Sprache mit kurzen Sätzen.",
      "Fachwörter werden kurz erklärt.",
      "Eine klare Seite zur ersten Stunde: was sie mitbringt und wie es abläuft.",
      "Sie lässt sich die Seite vorlesen und hört, wie die Wörter ausgesprochen werden.",
    ],
  },
  {
    profession: "podologie",
    name: "Werner",
    image: "/patients/werner.webp",
    alt: "Zeichnung von Werner mit Schiebermütze und Strickjacke, er telefoniert mit dem Smartphone",
    gender: "m",
    about: "72 Jahre, Rentner",
    summary: "Werner nutzt sein Smartphone nur zum Telefonieren. Wenn er etwas suchen muss, gibt er auf.",
    story: [
      "Werner hat seit vielen Jahren Diabetes. Alle paar Wochen kommt er in die Podologie-Praxis, weil seine Füße besondere Pflege brauchen.",
      "Sein Smartphone nutzt er zum Telefonieren und für WhatsApp mit den Enkeln. Mehr traut er sich nicht zu. Wenn er nicht gleich findet, was er sucht, legt er das Handy weg.",
    ],
    hurdles: [
      "Öffnungszeiten, die weit unten auf der Seite stehen.",
      "Menüs, die er erst aufklappen muss.",
      "Eine Telefonnummer, die er abschreiben muss.",
    ],
    helps: [
      "Öffnungszeiten und Telefonnummer gleich auf der Startseite.",
      "Ein Tipp auf die Nummer, und das Telefon wählt.",
      "Große Schrift, gut zu lesen auf dem Smartphone.",
    ],
  },
]

export function getPatient(slug: Profession["slug"]) {
  const patient = patients.find((p) => p.profession === slug)
  if (!patient) throw new Error(`No patient for ${slug}`)
  return patient
}

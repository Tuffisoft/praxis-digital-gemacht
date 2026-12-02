// Shared by the survey form and server action, so options and question labels stay consistent.

export const surveyQuestionTitles = {
  zeit: "Was kostet Sie im Praxisalltag am meisten Zeit oder Nerven?",
  sorgen: "Was bereitet Ihnen gerade die größten Sorgen?",
  wunsch: "Welche Aufgabe würden Sie gern abgeben?",
} as const

export const zeitOptions = [
  "Das Telefon klingelt ständig",
  "Termine vergeben und verschieben",
  "Patienten sagen ab oder kommen nicht",
  "Die Warteliste im Blick behalten",
  "Rezepte prüfen und abrechnen",
  "Papierkram und Vorschriften",
  "Gutes Personal finden",
  "Etwas anderes",
] as const

export const sorgenOptions = [
  "Zu wenig Personal",
  "Zu wenig Zeit für die Patienten",
  "Immer mehr Vorschriften",
  "Steigende Kosten",
  "Neue Pflichten, bei denen ich nicht durchblicke",
  "Etwas anderes",
  "Nichts Besonderes, es läuft gut",
] as const

/** The choice that opens a free text field below the options. */
export const otherOption = "Etwas anderes"

export const fachrichtungOptions = ["Ergotherapie", "Logopädie", "Physiotherapie", "Podologie", "Andere"] as const

export const groesseOptions = ["Nur ich", "2 bis 5", "Mehr als 5"] as const

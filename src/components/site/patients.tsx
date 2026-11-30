import Image from "next/image"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { patients, type Patient } from "@/content/patients"

import { SectionTitle } from "./blocks"

function Avatar({ patient }: { patient: Patient }) {
  if (patient.image) {
    return (
      <div className="size-20 shrink-0 overflow-hidden rounded-full border bg-white">
        <Image src={patient.image} alt={patient.alt ?? ""} width={160} height={160} className="size-full object-cover object-top" />
      </div>
    )
  }
  return (
    <span
      aria-hidden
      className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-2xl font-semibold text-primary"
    >
      {patient.name[0]}
    </span>
  )
}

export function PatientCard({ patient, className }: { patient: Patient; className?: string }) {
  return (
    <article className={cn("flex h-full flex-col rounded-2xl border bg-card p-6", className)}>
      <div className="flex items-center gap-4">
        <Avatar patient={patient} />
        <div>
          <h3 className="font-heading text-2xl font-semibold">Das ist {patient.name}.</h3>
          <p className="text-muted-foreground">{patient.about}</p>
        </div>
      </div>
      <p className="mt-5">{patient.story}</p>
      <p className="mt-3 text-muted-foreground">{patient.hurdle}</p>
      <p className="mt-5 font-medium">So hilft die Website der Praxis:</p>
      <ul className="mt-2 space-y-2">
        {patient.helps.map((item) => (
          <li key={item} className="flex gap-3">
            <CheckIcon className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </article>
  )
}

export const patientsNote = "Thomas, Gisela, Elif und Werner sind erfundene Figuren. Menschen wie sie kommen jeden Tag in Heilmittelpraxen."

/** All patients in a grid, with title and lead. */
export function PatientsOverview({ id = "patienten", title = "Für alle, die zu Ihnen kommen" }: { id?: string; title?: string }) {
  return (
    <>
      <SectionTitle id={id}>{title}</SectionTitle>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        Ihre Website ist für Ihre Patientinnen und Patienten. Deshalb denken wir an alle, auch an die, denen Lesen,
        Sehen oder die deutsche Sprache schwerfällt.
      </p>
      <ul className="mt-10 grid gap-5 md:grid-cols-2">
        {patients.map((patient) => (
          <li key={patient.name}>
            <PatientCard patient={patient} />
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">{patientsNote}</p>
    </>
  )
}

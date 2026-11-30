import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { patients, type Patient } from "@/content/patients"

import { SectionTitle } from "./blocks"

/** German genitive: "Thomas’", "Giselas". */
function genitive(name: string) {
  return /[sxzß]$/.test(name) ? `${name}’` : `${name}s`
}

/** Drawing on white, or the initial until a drawing exists. */
function Portrait({ patient, size }: { patient: Patient; size: "small" | "large" }) {
  if (patient.image) {
    return size === "large" ? (
      <div className="overflow-hidden rounded-2xl border bg-white">
        <Image
          src={patient.image}
          alt={patient.alt ?? ""}
          width={898}
          height={1200}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="h-auto w-full"
        />
      </div>
    ) : (
      <div className="-mx-6 -mt-6 mb-2 rounded-t-2xl border-b bg-white">
        <Image
          src={patient.image}
          alt=""
          width={898}
          height={1200}
          sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw"
          className="mx-auto h-60 w-auto object-contain sm:h-64"
        />
      </div>
    )
  }
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading font-semibold text-primary",
        size === "large" ? "mx-auto size-40 text-6xl" : "size-16 text-2xl"
      )}
    >
      {patient.name[0]}
    </span>
  )
}

/** Full profile for a profession page. */
export function PatientStory({ patient }: { patient: Patient }) {
  const pronoun = patient.gender === "m" ? "ihm" : "ihr"
  return (
    <div id="patient" className="grid scroll-mt-24 gap-10 lg:grid-cols-[1fr_minmax(0,22rem)] lg:gap-14">
      <div className="mx-auto w-full max-w-xs lg:order-last lg:max-w-none">
        <Portrait patient={patient} size="large" />
        <p className="mt-3 text-center text-sm text-muted-foreground">
          {patient.name} ist eine erfundene Figur. Menschen wie {patient.gender === "m" ? "ihn" : "sie"} gibt es in jeder
          Praxis.
        </p>
      </div>

      <div>
        <p className="text-sm font-medium tracking-wide text-primary uppercase">Wer zu Ihnen kommt</p>
        <h2 id="patient-titel" className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Das ist {patient.name}.
        </h2>
        <p className="mt-2 text-lg text-muted-foreground">{patient.about}</p>
        <div className="mt-5 space-y-4 text-lg leading-relaxed">
          {patient.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border bg-card p-6">
            <h3 className="text-xl font-semibold">Was {patient.name} online schwerfällt</h3>
            <ul className="mt-4 space-y-3">
              {patient.hurdles.map((item) => (
                <li key={item} className="flex gap-3">
                  <MinusIcon className="mt-1.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-6">
            <h3 className="text-xl font-semibold">Wie eine gute Website {pronoun} hilft</h3>
            <ul className="mt-4 space-y-3">
              {patient.helps.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckIcon className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Short card that links to the full profile. */
export function PatientCard({ patient }: { patient: Patient }) {
  return (
    <Link
      href={`/${patient.profession}#patient`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card p-6 outline-none transition-colors hover:border-primary focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div className="flex flex-col gap-4">
        <Portrait patient={patient} size="small" />
        <div>
          <p className="font-heading text-2xl font-semibold">Das ist {patient.name}.</p>
          <p className="text-muted-foreground">{patient.about}</p>
        </div>
      </div>
      <p className="mt-5 flex-1">{patient.summary}</p>
      <span className="mt-5 inline-flex items-center gap-2 font-medium text-primary">
        {genitive(patient.name)} Profil ansehen
        <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  )
}

/** All patients as cards, with title and lead. */
export function PatientsOverview({ id = "patienten", title = "Für alle, die zu Ihnen kommen" }: { id?: string; title?: string }) {
  return (
    <>
      <SectionTitle id={id}>{title}</SectionTitle>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        Ihre Website ist für Ihre Patientinnen und Patienten. Deshalb denken wir an alle, auch an die, denen Lesen,
        Sehen oder die deutsche Sprache schwerfällt.
      </p>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {patients.map((patient) => (
          <li key={patient.name}>
            <PatientCard patient={patient} />
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">
        Thomas, Gisela, Elif und Werner sind erfundene Figuren. Menschen wie sie kommen jeden Tag in Heilmittelpraxen.
      </p>
    </>
  )
}

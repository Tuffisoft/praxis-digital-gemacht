"use client"

import { useState } from "react"
import Image from "next/image"
import { BriefcaseIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { OnlyIn } from "../_components/only-in"
import { DemoNote, Locked, Wrap } from "../_components/ui"
import { jobs, photos, practice, team } from "../_data"

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
}

function Jobs() {
  const [clicked, setClicked] = useState(false)
  return (
    <ul className="mt-8 space-y-5">
      {jobs.map((job) => (
        <li key={job.title} className="rounded-2xl border bg-card p-6 sm:p-8">
          <p className="flex items-center gap-3 text-2xl font-semibold">
            <BriefcaseIcon className="size-6 text-primary" aria-hidden />
            {job.title}
          </p>
          <p className="mt-3 text-lg">{job.detail}</p>
          <p className="mt-3 text-lg text-muted-foreground">
            Bei uns arbeiten Sie in einem kleinen Team, mit festen Zeiten und genug Zeit für jede Behandlung.
          </p>
          <Button className="mt-6 h-12 px-6 text-base" onClick={() => setClicked(true)}>
            Jetzt bewerben
          </Button>
          {clicked && <DemoNote className="mt-4">Auf einer echten Website öffnet sich hier ein kurzes Bewerbungsformular.</DemoNote>}
        </li>
      ))}
    </ul>
  )
}

export function TeamContent() {
  return (
    <OnlyIn
      pkg="komplett"
      fallback={
        <Wrap className="py-14 sm:py-20">
          <h1 className="text-4xl font-semibold">Team und Stellen</h1>
          <Locked
            pkg="komplett"
            className="mt-8 max-w-2xl"
            title="Diese Seite gehört zum Paket Komplett"
            text="Mit Komplett stellt sich Ihr Team vor, und Sie zeigen offene Stellen. So finden auch Bewerberinnen und Bewerber zu Ihnen."
          />
        </Wrap>
      }
    >
      <section className="py-14 sm:py-20">
        <Wrap>
          <h1 className="text-4xl font-semibold sm:text-5xl">Unser Team</h1>
          <p className="mt-6 max-w-2xl text-xl text-muted-foreground">
            Vier Menschen, die sich Zeit für Sie nehmen. Hier sehen Sie, wer Sie in der Praxis begrüßt.
          </p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((person) => (
              <li key={person.name} className="rounded-xl border bg-card p-6">
                {person.name === practice.owner ? (
                  <span className="block size-16 overflow-hidden rounded-full">
                    <Image
                      src={photos.portrait.src}
                      alt=""
                      width={photos.portrait.width}
                      height={photos.portrait.height}
                      sizes="4rem"
                      className="h-full w-full object-cover"
                    />
                  </span>
                ) : (
                  <span
                    aria-hidden
                    className="flex size-16 items-center justify-center rounded-full bg-accent font-serif text-xl font-semibold text-accent-foreground"
                  >
                    {initials(person.name)}
                  </span>
                )}
                <h2 className="mt-4 text-xl font-semibold">{person.name}</h2>
                <p className="text-muted-foreground">{person.role}</p>
                <p className="mt-3">{person.focus}</p>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>
      <section className="bg-muted/40 py-14 sm:py-20">
        <Wrap>
          <h2 className="text-3xl font-semibold">Offene Stellen</h2>
          <Jobs />
        </Wrap>
      </section>
    </OnlyIn>
  )
}

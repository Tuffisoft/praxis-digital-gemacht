import type { Metadata } from "next"

import { TeamContent } from "./team-content"

export const metadata: Metadata = { title: "Team und Stellen" }

export default function DemoTeam() {
  return <TeamContent />
}

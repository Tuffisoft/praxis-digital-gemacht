import type { Metadata } from "next"

import { Office } from "./office"

export const metadata: Metadata = { title: "Praxisbüro" }

export default function DemoPraxisbuero() {
  return <Office />
}

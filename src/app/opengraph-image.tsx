import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const alt = "Logo von Praxis digital gemacht: ein Herz aus Nullen und Einsen"
// Square, so messengers such as WhatsApp show the whole logo without cropping.
export const size = { width: 1200, height: 1200 }
export const contentType = "image/png"

export default async function OpengraphImage() {
  const svg = await readFile(join(process.cwd(), "public/logo.svg"))
  const logo = `data:image/svg+xml;base64,${svg.toString("base64")}`

  // The logo's viewBox is 940 × 795.
  const width = 860
  const height = Math.round((width * 795) / 940)

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fcfaf6",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={width} height={height} alt="" />
      </div>
    ),
    size
  )
}

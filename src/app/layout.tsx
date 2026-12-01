import type { Metadata, Viewport } from "next"
import { Lora, Plus_Jakarta_Sans } from "next/font/google"

import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import { Providers } from "@/components/site/providers"
import { SiteChrome } from "@/components/site/site-chrome"
import { site } from "@/lib/site"
import "./globals.css"
import { Analytics } from "@vercel/analytics/next"

// next/font downloads the fonts at build time and serves them from our own domain:
// no requests to Google from the visitor's browser.
const fontSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" })
const fontSerif = Lora({ subsets: ["latin"], variable: "--font-lora", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – Websites für Heilmittelpraxen`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: site.name,
    url: site.url,
  },
  // The share image is square, which fits the small card layout.
  twitter: { card: "summary" },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfbf9" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1f1e" },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body className={`${fontSans.variable} ${fontSerif.variable} flex min-h-svh flex-col antialiased`}>
        <a href="#inhalt" className="skip-link">
          Zum Inhalt springen
        </a>
        <Providers>
          <SiteChrome>
            <Header />
          </SiteChrome>
          <main id="inhalt" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteChrome>
            <Footer />
          </SiteChrome>
          <Analytics />
        </Providers>
      </body>
    </html>
  )
}

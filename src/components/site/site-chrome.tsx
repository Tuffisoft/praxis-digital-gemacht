"use client"

import { usePathname } from "next/navigation"

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isDemoPage = pathname === "/beispielpraxis" || pathname.startsWith("/beispielpraxis/")

  return isDemoPage ? null : children
}

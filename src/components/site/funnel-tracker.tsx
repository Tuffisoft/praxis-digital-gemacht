"use client"

import { useEffect } from "react"
import { track } from "@vercel/analytics"

import { visitSource } from "@/lib/visit-source"

/** Set once a form was sent successfully during this visit (kept across page changes, in memory only). */
let sentThisVisit = false

/** Call when a form was sent successfully: from then on nobody counts as "left without sending". */
export function markSent() {
  sentThisVisit = true
}

/**
 * Counts what people do on a page, as Vercel Analytics events, so we can see where they stop:
 * which fields they tap and fill in, which buttons and links they click, how far they scroll,
 * and whether they leave without sending anything.
 *
 * Never sends what anyone types: only which field it was. No cookies, nothing stored on the device.
 * Every event carries `seite` and `quelle` (where the visit came from, see visit-source.ts),
 * so pages and visitor groups can be told apart in Vercel (Analytics → Events).
 */
export function FunnelTracker({ page }: { page: string }) {
  useEffect(() => {
    const startedAt = Date.now()
    const quelle = visitSource()
    const once = new Set<string>()
    let touchedForm = false
    let last = "nichts"

    const send = (name: string, props: Record<string, string | number> = {}, key?: string) => {
      if (key) {
        if (once.has(key)) return
        once.add(key)
      }
      const detail = props.ziel ?? props.feld ?? (props.prozent ? `${props.prozent} %` : "")
      last = detail ? `${name}: ${detail}` : name
      track(name, { seite: page, quelle, ...props })
    }

    /** "Schnellteilnahme · email": which form, which field. Never the value. */
    const fieldName = (el: Element) => {
      const form = el.closest("form")
      const which = form?.querySelector("#draw-email")
        ? "Schnellteilnahme"
        : form?.querySelector('[name="zeit"]')
          ? "Umfrage"
          : "Formular"
      const name = el.getAttribute("name") || el.id || el.getAttribute("type") || el.tagName.toLowerCase()
      return `${which} · ${name.replace(/^(draw|survey)-/, "")}`
    }

    const isField = (t: EventTarget | null): t is HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement =>
      t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement

    const onFocus = (e: FocusEvent) => {
      if (!isField(e.target) || e.target.type === "hidden" || e.target.tabIndex === -1) return
      touchedForm = true
      const feld = fieldName(e.target)
      send("Feld angetippt", { feld }, `focus:${feld}`)
    }

    const onBlur = (e: FocusEvent) => {
      const t = e.target
      if (!isField(t) || t.type === "checkbox" || t.type === "radio" || t.tabIndex === -1) return
      if (!t.value.trim()) return
      const feld = fieldName(t)
      send("Feld ausgefüllt", { feld }, `filled:${feld}`)
    }

    const onChange = (e: Event) => {
      const t = e.target
      if (!(t instanceof HTMLInputElement) || (t.type !== "checkbox" && t.type !== "radio")) return
      // The checkbox component keeps a hidden input next to its visible box. Box click and input
      // change get the same name, so a tick is counted once.
      const feld = fieldName(t)
      if (t.checked) send("Häkchen gesetzt", { feld }, `checked:${feld}`)
    }

    // The checkbox component draws a <span role="checkbox">; name it after its hidden input.
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("a, button, [role='checkbox'], [role='radio']")
      if (!el) return
      const role = el.getAttribute("role")
      if (role === "checkbox" || role === "radio") {
        const input = el.parentElement?.querySelector<HTMLInputElement>("input[type='checkbox'], input[type='radio']")
        const feld = fieldName(input ?? el)
        if (el.getAttribute("aria-checked") !== "true") send("Häkchen gesetzt", { feld }, `checked:${feld}`)
        return
      }
      const text = (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 50)
      const ziel = el.dataset.track || text || el.getAttribute("aria-label") || "ohne Text"
      send("Klick", { ziel })
    }

    const onSubmit = () => {
      touchedForm = true
    }

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max <= 0) return
      const share = (window.scrollY / max) * 100
      for (const mark of [25, 50, 75, 100]) {
        if (share >= mark - 2) send("Gescrollt", { prozent: mark }, `scroll:${mark}`)
      }
    }

    // Leaving without sending anything: what was the last thing they did, and after how long?
    // Only when the page is really closed or left (pagehide). Not when it merely goes into the
    // background: on a phone that also happens while filling in the form (switching to the mail
    // app, a password manager, the screen locking), and the visitor comes back and sends.
    const onLeave = () => {
      if (sentThisVisit || once.has("left")) return
      once.add("left")
      const seconds = Math.round((Date.now() - startedAt) / 1000)
      const dauer =
        seconds < 10 ? "unter 10 s" : seconds < 30 ? "10–30 s" : seconds < 120 ? "30 s – 2 min" : "über 2 min"
      track("Verlassen ohne Absenden", { seite: page, quelle, zuletzt: last, dauer })
    }
    // Mobile browsers often close a tab in the background without a pagehide. So someone who
    // never touched the form also counts as gone when the page goes into the background.
    const onHidden = () => {
      if (document.visibilityState === "hidden" && !touchedForm) onLeave()
    }

    document.addEventListener("focusin", onFocus)
    document.addEventListener("focusout", onBlur)
    document.addEventListener("change", onChange)
    document.addEventListener("click", onClick, { capture: true })
    document.addEventListener("submit", onSubmit, { capture: true })
    document.addEventListener("visibilitychange", onHidden)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("pagehide", onLeave)
    return () => {
      document.removeEventListener("focusin", onFocus)
      document.removeEventListener("focusout", onBlur)
      document.removeEventListener("change", onChange)
      document.removeEventListener("click", onClick, { capture: true })
      document.removeEventListener("submit", onSubmit, { capture: true })
      document.removeEventListener("visibilitychange", onHidden)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("pagehide", onLeave)
    }
  }, [page])

  return null
}

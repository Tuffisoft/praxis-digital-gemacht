"use client"

import { useEffect, useRef } from "react"

import { Field, FieldLabel } from "@/components/ui/field"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { HEARD_FROM } from "@/lib/crm-enquiry"

/**
 * "Wie sind Sie auf uns aufmerksam geworden?" plus the ad or flyer link the form page was opened
 * with (utm_source, utm_medium, utm_content), read from the address bar only. Nothing is stored
 * in the browser.
 */
export function HeardFromField({ id, defaultValue }: { id: string; defaultValue?: string }) {
  const source = useRef<HTMLInputElement>(null)
  const medium = useRef<HTMLInputElement>(null)
  const content = useRef<HTMLInputElement>(null)

  // Written straight into the hidden inputs, so no re-render is needed. Setting defaultValue too
  // keeps the values when React resets the form after a submit with errors.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const fill = (input: HTMLInputElement | null, key: string) => {
      if (!input) return
      input.defaultValue = params.get(key) ?? ""
      input.value = input.defaultValue
    }
    fill(source.current, "utm_source")
    fill(medium.current, "utm_medium")
    fill(content.current, "utm_content")
  }, [])

  return (
    <Field>
      <input ref={source} type="hidden" name="utmSource" defaultValue="" />
      <input ref={medium} type="hidden" name="utmMedium" defaultValue="" />
      <input ref={content} type="hidden" name="utmContent" defaultValue="" />
      <FieldLabel htmlFor={id} className="text-base">
        Wie sind Sie auf uns aufmerksam geworden? <span className="font-normal text-muted-foreground">(freiwillig)</span>
      </FieldLabel>
      <NativeSelect id={id} name="heardFrom" defaultValue={defaultValue ?? ""} className="w-full [&_select]:h-12 [&_select]:text-base">
        <NativeSelectOption value="">Bitte wählen</NativeSelectOption>
        {HEARD_FROM.map((option) => (
          <NativeSelectOption key={option.value} value={option.value}>
            {option.label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </Field>
  )
}

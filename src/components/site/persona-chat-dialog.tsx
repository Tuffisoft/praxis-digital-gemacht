"use client"

import Image from "next/image"
import { ArrowRightIcon, MessageCircleIcon } from "lucide-react"

import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Message, MessageAvatar, MessageContent, MessageGroup, MessageHeader } from "@/components/ui/message"
import type { Persona } from "@/content/personas"
import { site } from "@/lib/site"

const avatar = (image: string) => image.replace(/\.webp$/, "-avatar.webp")
const whatsappHref = `${site.whatsappHref}?text=${encodeURIComponent("Hallo Fi, ich habe eine Frage zu einer Website für meine Praxis.")}`

export function PersonaChatDialog({ persona }: { persona: Persona }) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" className="h-12 px-6 text-base" />}>
        <MessageCircleIcon aria-hidden />
        Beispiel-Chat ansehen
      </DialogTrigger>
      <DialogContent className="gap-5 sm:max-w-md">
        <DialogHeader className="pr-8">
          <DialogTitle className="text-xl">Ein Beispiel aus dem Praxisalltag</DialogTitle>
          <DialogDescription>
            Ein erfundenes Beispiel aus dem Alltag einer {persona.role}.
          </DialogDescription>
        </DialogHeader>
        <MessageGroup className="gap-4">
          <Message>
            <MessageAvatar className="size-9">
              <Image src={avatar(persona.image)} alt="" width={96} height={96} className="size-9" />
            </MessageAvatar>
            <MessageContent className="gap-1">
              <MessageHeader className="px-1">
                {persona.name}, {persona.role}
              </MessageHeader>
              <Bubble variant="muted" className="max-w-[95%]">
                <BubbleContent className="text-base leading-snug">{persona.chatProblem}</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageAvatar className="size-9">
              <Image src="/team/fi-avatar.webp" alt="" width={96} height={96} className="size-9" />
            </MessageAvatar>
            <MessageContent className="gap-1.5">
              <MessageHeader className="px-1">Fi, {site.parent}</MessageHeader>
              <Bubble className="max-w-[95%]">
                <BubbleContent className="text-base leading-snug">{persona.chatAnswer}</BubbleContent>
              </Bubble>
              <Bubble variant="tinted" className="max-w-full">
                <BubbleContent
                  render={<a href={whatsappHref} target="_blank" rel="noopener noreferrer" />}
                  className="inline-flex items-center gap-1.5 text-base font-medium"
                >
                  Schreiben Sie mir auf WhatsApp
                  <ArrowRightIcon className="size-4" aria-hidden />
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageGroup>
      </DialogContent>
    </Dialog>
  )
}

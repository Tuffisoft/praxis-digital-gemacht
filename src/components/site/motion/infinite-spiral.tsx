"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { useAnimationFrame, useInView, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

export type SpiralItem = { src: string; alt: string }

type Props = {
  items: SpiralItem[]
  /** "auto" turns by itself; "scroll" turns as the page scrolls. */
  animationMode?: "auto" | "scroll"
  /** Cards per second along the spiral (auto mode) */
  speed?: number
  radius?: number
  cardWidth?: number
  cardHeight?: number
  verticalSpacing?: number
  perspective?: number
  cardRadius?: number
  /** Scale of the card facing the viewer */
  centerScale?: number
  /** Blur in px for cards at the back */
  edgeBlur?: number
  cardsPerTurn?: number
  pauseOnHover?: boolean
  direction?: "up" | "down"
  /** Extra turn of the whole spiral, in degrees */
  rotation?: number
  /** Tilt of each card, in degrees */
  cardTilt?: number
  /** Share of the height that fades out at the top and bottom (0 to 0.5) */
  edgeFade?: number
  imageFit?: "cover" | "contain"
  /** How grey the cards at the back are (0 to 1); the front card is always in colour. */
  grayscale?: number
  className?: string
}

/**
 * Cards on an endless spiral. Decorative only: the content it shows must also be on the page as text.
 * Same props as the Motion+ InfiniteSpiral example, built on the free motion package.
 * Stands still for people who prefer reduced motion, and while it is off screen.
 */
export function InfiniteSpiral({
  items,
  animationMode = "auto",
  speed = 0.55,
  radius = 170,
  cardWidth = 100,
  cardHeight = 100,
  verticalSpacing = 60,
  perspective = 1000,
  cardRadius = 10,
  centerScale = 1.2,
  edgeBlur = 6,
  cardsPerTurn = 7,
  pauseOnHover = true,
  direction = "up",
  rotation = 0,
  cardTilt = 0,
  edgeFade = 0.3,
  imageFit = "cover",
  grayscale = 1,
  className,
}: Props) {
  const container = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const offset = useRef(0)
  const [height, setHeight] = useState(600)
  const [hovered, setHovered] = useState(false)
  const reduce = useReducedMotion()
  const inView = useInView(container, { margin: "100px" })

  useEffect(() => {
    const el = container.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => setHeight(entry.contentRect.height))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Enough cards to fill the height plus one spare at each end; images repeat.
  const count = items.length ? Math.max(items.length, Math.ceil(height / verticalSpacing) + 2) : 0
  const loop = count * verticalSpacing

  const place = () => {
    const sign = direction === "up" ? -1 : 1
    for (let k = 0; k < count; k++) {
      const card = cards.current[k]
      if (!card) continue
      const p = (((k * verticalSpacing + sign * offset.current) % loop) + loop) % loop
      const y = p - loop / 2
      const angle = (p / verticalSpacing / cardsPerTurn) * Math.PI * 2 + (rotation * Math.PI) / 180
      const front = (Math.cos(angle) + 1) / 2 // 1 = facing the viewer, 0 = at the back
      const x = Math.sin(angle) * radius
      const z = Math.cos(angle) * radius
      const scale = 1 + (centerScale - 1) * front
      card.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateZ(${cardTilt}deg) scale(${scale})`
      card.style.filter = `blur(${(edgeBlur * (1 - front)).toFixed(2)}px) grayscale(${(grayscale * (1 - front)).toFixed(2)})`
      card.style.zIndex = String(Math.round(front * 100))
      card.style.opacity = String(0.35 + 0.65 * front)
    }
  }

  useEffect(place)

  useAnimationFrame((_, delta) => {
    if (reduce || !inView) return
    if (animationMode === "scroll") {
      offset.current = window.scrollY * 0.6
    } else {
      if (pauseOnHover && hovered) return
      offset.current += (speed * verticalSpacing * Math.min(delta, 64)) / 1000
    }
    place()
  })

  const fade = Math.min(Math.max(edgeFade, 0), 0.5) * 100
  const mask = `linear-gradient(to bottom, transparent 0%, black ${fade}%, black ${100 - fade}%, transparent 100%)`

  return (
    <div
      ref={container}
      aria-hidden
      className={cn("relative h-full w-full overflow-hidden", className)}
      style={{ perspective, maskImage: mask, WebkitMaskImage: mask }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <div className="absolute top-1/2 left-1/2" style={{ transformStyle: "preserve-3d" }}>
        {Array.from({ length: count }, (_, k) => {
          const item = items[k % items.length]
          return (
            <div
              key={k}
              ref={(el) => {
                cards.current[k] = el
              }}
              className="absolute overflow-hidden bg-muted shadow-md will-change-transform"
              style={{
                width: cardWidth,
                height: cardHeight,
                marginLeft: -cardWidth / 2,
                marginTop: -cardHeight / 2,
                borderRadius: cardRadius,
              }}
            >
              <Image
                src={item.src}
                alt=""
                fill
                sizes={`${Math.ceil(cardWidth * centerScale)}px`}
                className={imageFit === "cover" ? "object-cover" : "object-contain"}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

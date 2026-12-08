"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, GiftIcon } from "lucide-react"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import { cn } from "@/lib/utils"

import Counter from "./counter"

/**
 * A golden prize ticket that tilts towards the mouse and catches the light, after the
 * ReflectiveCard idea (metal, glare, bevel, tilt, intro), built with motion and CSS:
 * no camera, no video, no WebGL. The whole card is one link.
 * Touch keeps scrolling the page; only a mouse tilts it. Still for reduced motion.
 */
export function GoldenCard({
  href,
  label,
  title,
  value,
  amount,
  footer,
  tiltStrength = 12,
  radius = 24,
  className,
}: {
  href: string
  /** Small line at the top, e.g. "Goldenes Los" */
  label: string
  title: string
  value: string
  /** The value as a number: then its digits roll into place when the card comes into view. */
  amount?: number
  footer: string
  tiltStrength?: number
  radius?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  const px = useMotionValue(0.5) // pointer position across the card, 0 to 1
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 160, damping: 20 })
  const sy = useSpring(py, { stiffness: 160, damping: 20 })
  const rotateX = useTransform(sy, [0, 1], [tiltStrength, -tiltStrength])
  const rotateY = useTransform(sx, [0, 1], [-tiltStrength, tiltStrength])
  const gx = useTransform(sx, (v) => `${v * 100}%`)
  const gy = useTransform(sy, (v) => `${v * 100}%`)
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.55), rgba(255,255,255,0) 45%)`
  const sheenX = useTransform(sx, [0, 1], ["-30%", "30%"])

  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduce || e.pointerType !== "mouse") return
    const b = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - b.left) / b.width)
    py.set((e.clientY - b.top) / b.height)
  }
  const reset = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <div className={cn("[perspective:1000px]", className)}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24, rotateX: 18, rotateZ: -4 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, rotateZ: 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 16, delay: 0.15 }}
      >
        <motion.div style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}>
          <Link
            href={href}
            onPointerMove={move}
            onPointerLeave={reset}
            className="group relative block aspect-[1.6/1] overflow-hidden p-[3px] shadow-[0_25px_60px_-15px_rgba(120,80,0,0.55)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary"
            style={{
              borderRadius: radius,
              // Bevel: a brighter gold rim around the plate
              background: "linear-gradient(135deg, #fff3c4, #b8860b 30%, #fde68a 55%, #8a6110 80%, #fff3c4)",
            }}
          >
            <div
              className="relative flex h-full flex-col justify-between overflow-hidden p-5 text-[#3b2a05] sm:p-6"
              style={{
                borderRadius: radius - 3,
                background:
                  "linear-gradient(135deg, #f7e08b 0%, #d4a72c 28%, #fbe7a1 50%, #c89211 72%, #f3d36b 100%)",
              }}
            >
              {/* Brushed-metal lines */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(255,255,255,0.5) 0 1px, rgba(0,0,0,0.15) 1px 2px, transparent 2px 4px)",
                }}
              />
              {/* A band of light that slides with the pointer */}
              {!reduce && (
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute -inset-y-10 -left-1/4 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/60 to-transparent mix-blend-soft-light"
                  style={{ x: sheenX }}
                />
              )}
              {/* Glare that follows the pointer */}
              {!reduce && (
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: glare }}
                />
              )}

              <div className="relative flex items-start justify-between gap-3">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase">
                  <GiftIcon className="size-4" aria-hidden />
                  {label}
                </p>
                <Image
                  src="/team/fi-avatar.webp"
                  alt=""
                  width={48}
                  height={48}
                  className="size-10 rounded-full border-2 border-[#fff3c4] shadow-sm sm:size-12"
                />
              </div>

              <div className="relative">
                <p className="font-heading text-lg font-semibold leading-tight sm:text-xl">{title}</p>
                <p
                  className="mt-1 font-heading text-4xl font-bold tracking-tight sm:text-5xl"
                  style={{ textShadow: "0 1px 0 rgba(255,255,255,0.6), 0 -1px 0 rgba(0,0,0,0.15)" }}
                >
                  {amount === undefined ? (
                    value
                  ) : (
                    <Counter
                      value={amount}
                      locale="de-DE"
                      format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }}
                      fontSize="inherit"
                      duration={0.9}
                    />
                  )}
                </p>
              </div>

              <div className="relative flex items-center justify-between gap-3 border-t border-[#3b2a05]/20 pt-3 text-sm font-medium">
                <span>{footer}</span>
                <span className="inline-flex items-center gap-1 font-semibold whitespace-nowrap">
                  Teilnehmen
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}

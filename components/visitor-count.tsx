"use client"

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion"
import { useEffect, useRef, useState } from "react"

const POLL_INTERVAL_MS = 30_000
const CACHE_KEY = "visitor-count"
const INITIAL_COUNT_DURATION = 1.2
const UPDATE_COUNT_DURATION = 0.6

function readCachedCount() {
  try {
    const value = sessionStorage.getItem(CACHE_KEY)
    if (!value) return null

    const count = Number(value)
    return Number.isFinite(count) ? count : null
  } catch {
    return null
  }
}

function writeCachedCount(count: number) {
  try {
    sessionStorage.setItem(CACHE_KEY, String(count))
  } catch {}
}

function EyeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-3.5 shrink-0"
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function AnimatedVisitorCount({ value }: { value: number }) {
  const prefersReducedMotion = useReducedMotion()
  const animated = useMotionValue(0)
  const display = useTransform(animated, (latest) =>
    Math.round(latest).toLocaleString("en-US")
  )
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (prefersReducedMotion) {
      animated.set(value)
      hasAnimated.current = true
      return
    }

    const controls = animate(animated, value, {
      duration: hasAnimated.current
        ? UPDATE_COUNT_DURATION
        : INITIAL_COUNT_DURATION,
      ease: [0.22, 1, 0.36, 1],
    })

    hasAnimated.current = true

    return () => controls.stop()
  }, [animated, prefersReducedMotion, value])

  return (
    <span className="relative inline-block">
      <span aria-hidden="true" className="invisible">
        {value.toLocaleString("en-US")}
      </span>
      <motion.span className="absolute inset-0 text-left">
        {display}
      </motion.span>
    </span>
  )
}

export function VisitorCount() {
  const [count, setCount] = useState<number | null>(null)
  const [unavailable, setUnavailable] = useState(false)
  const requestInFlight = useRef(false)

  useEffect(() => {
    let cancelled = false
    const controller = new AbortController()

    function applyCount(value: unknown) {
      if (typeof value !== "number" || !Number.isFinite(value)) return

      setCount(value)
      setUnavailable(false)
      writeCachedCount(value)
    }

    async function readCount() {
      if (requestInFlight.current) return
      requestInFlight.current = true

      try {
        const response = await fetch("/api/visitors", {
          cache: "no-store",
          signal: controller.signal,
        })
        if (response.status === 503) {
          if (!cancelled) setUnavailable(true)
          return
        }
        if (!response.ok) return

        const data = await response.json()
        if (!cancelled) applyCount(data.visitors)
      } catch {
      } finally {
        requestInFlight.current = false
      }
    }

    async function recordVisit() {
      try {
        const response = await fetch("/api/visitors", {
          method: "POST",
          cache: "no-store",
          signal: controller.signal,
        })
        if (response.status === 503) {
          if (!cancelled) setUnavailable(true)
          return
        }
        if (!response.ok || response.status === 204) return

        const data = await response.json()
        if (!cancelled) applyCount(data.visitors)
      } catch {}
    }

    const cached = readCachedCount()
    if (cached !== null) setCount(cached)

    recordVisit()

    const timer = window.setInterval(() => {
      if (!document.hidden) readCount()
    }, POLL_INTERVAL_MS)

    function onVisibilityChange() {
      if (!document.hidden) readCount()
    }

    document.addEventListener("visibilitychange", onVisibilityChange)

    return () => {
      cancelled = true
      controller.abort()
      window.clearInterval(timer)
      document.removeEventListener("visibilitychange", onVisibilityChange)
    }
  }, [])

  const unavailableState = count === null && unavailable
  const loading = count === null && !unavailable

  return (
    <span
      aria-label={
        unavailableState
          ? "Unique visitors unavailable"
          : loading
            ? "Loading unique visitors"
            : `${count} unique visitors`
      }
      title={
        unavailableState ? "Unique visitors unavailable" : "Unique visitors"
      }
      aria-live="polite"
      className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums"
    >
      {loading ? (
        <>
          <span
            aria-hidden="true"
            className="size-3.5 shrink-0 animate-pulse rounded-full bg-muted"
          />
          <span
            aria-hidden="true"
            className="inline-block h-3 w-8 animate-pulse rounded-sm bg-muted"
          />
        </>
      ) : (
        <>
          <span className="text-muted-foreground">
            <EyeIcon />
          </span>
          {unavailableState ? (
            <span className="text-muted-foreground">-</span>
          ) : (
            <span className="text-foreground">
              <AnimatedVisitorCount value={count as number} />
            </span>
          )}
        </>
      )}
    </span>
  )
}
  
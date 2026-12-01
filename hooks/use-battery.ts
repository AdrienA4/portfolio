"use client"

import { useEffect, useState } from "react"
import { fetchBattery, peekBattery, type Battery } from "@/lib/battery"

const POLL_INTERVAL_MS = 15_000

export function useBattery(id: string, enabled: boolean) {
  const [battery, setBattery] = useState<Battery | null>(() => peekBattery(id))
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!enabled) return

    const controller = new AbortController()
    let timer: ReturnType<typeof setTimeout> | undefined

    const load = async () => {
      if (!document.hidden) {
        try {
          const next = await fetchBattery(id, controller.signal)
          setBattery(next)
          setFailed(false)
        } catch (error: unknown) {
          if (error instanceof Error && error.name === "AbortError") return
          setFailed(true)
        }
      }

      if (!controller.signal.aborted) {
        timer = setTimeout(load, POLL_INTERVAL_MS)
      }
    }

    load()

    return () => {
      controller.abort()
      clearTimeout(timer)
    }
  }, [enabled, id])

  return { battery, failed }
}

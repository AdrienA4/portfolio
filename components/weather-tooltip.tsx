"use client"

import { useEffect, useRef, useState } from "react"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useWeather } from "@/hooks/use-weather"
import { getCondition } from "@/lib/weather"

type Unit = "C" | "F"

const HIDE_DELAY_MS = 100

function formatTemperature(celsius: number, unit: Unit) {
  const value = unit === "C" ? celsius : (celsius * 9) / 5 + 32
  return `${Math.round(value)}°${unit}`
}

export function WeatherTooltip({ children }: { children: React.ReactNode }) {
  const { weather, failed } = useWeather()
  const [unit, setUnit] = useState<Unit>("C")
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const condition = weather ? getCondition(weather.code, weather.isDay) : null

  const show = () => {
    clearTimeout(hideTimer.current)
    setOpen(true)
  }

  const hide = () => {
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setOpen(false), HIDE_DELAY_MS)
  }

  useEffect(() => () => clearTimeout(hideTimer.current), [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Element
      if (triggerRef.current?.contains(target)) return
      if (target.closest('[data-slot="tooltip-content"]')) return
      setOpen(false)
    }

    document.addEventListener("keydown", onKeyDown)
    document.addEventListener("pointerdown", onPointerDown)

    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.removeEventListener("pointerdown", onPointerDown)
    }
  }, [open])

  return (
    <Tooltip open={open} onOpenChange={() => {}}>
      <TooltipTrigger asChild>
        <button
          ref={triggerRef}
          type="button"
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") show()
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== "touch") hide()
          }}
          onFocus={show}
          onBlur={hide}
          onClick={() => {
            setUnit((current) => (current === "C" ? "F" : "C"))
            show()
          }}
          aria-label="Toggle temperature unit"
          className="underline decoration-foreground/30 decoration-dotted underline-offset-4 outline-none"
        >
          {children}
        </button>
      </TooltipTrigger>

      <TooltipContent
        variant="discord"
        sideOffset={8}
        onPointerEnter={show}
        onPointerLeave={hide}
        className="flex items-center gap-2 px-3 py-1.5 text-[13px]"
      >
        {weather && condition ? (
          <>
            <condition.Icon
              className="size-4 shrink-0"
              aria-label={condition.label}
            />
            <span>{formatTemperature(weather.temperature, unit)}</span>
          </>
        ) : (
          <span className="text-discord-muted">
            {failed ? "Unavailable" : "..."}
          </span>
        )}
      </TooltipContent>
    </Tooltip>
  )
}

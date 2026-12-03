"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { BarsSpinner } from "./ui/spinner"
import { BatteryIcon } from "@/components/battery-icon"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useBattery } from "@/hooks/use-battery"
import { formatAge, STALE_AFTER_MS } from "@/lib/battery"
import type { BatteryConfig } from "@/lib/profile"

const HIDE_DELAY_MS = 100

function BatteryTooltipContent({
  config,
  open,
}: {
  config: BatteryConfig
  open: boolean
}) {
  const { battery, failed } = useBattery(config.id, open)
  const [now, setNow] = useState<number | null>(null)
  const isWindows = config.style === "windows"

  useEffect(() => {
    if (!battery) return

    const update = () => setNow(Date.now())
    const timer = window.setTimeout(update, 0)
    const interval = window.setInterval(update, 60_000)

    return () => {
      window.clearTimeout(timer)
      window.clearInterval(interval)
    }
  }, [battery])

  const stale =
    battery !== null && now !== null && now - battery.updatedAt > STALE_AFTER_MS
  const showAge = battery !== null && (stale || !isWindows)

  return (
    <>
      {battery ? (
        <>
          <BatteryIcon
            style={config.style}
            level={battery.level}
            charging={battery.charging && !stale}
          />
          {isWindows && <span>{Math.round(battery.level)}%</span>}
          {battery.charging && !stale && (
            <span className="text-discord-muted">Charging</span>
          )}
          {showAge && (
            <span className="text-discord-muted first-letter:uppercase">
              {formatAge(battery.updatedAt)}
            </span>
          )}
        </>
      ) : failed ? (
        <span className="text-discord-muted">Unavailable</span>
      ) : (
        <span className="text-discord-muted">
          <BarsSpinner size={18} />
        </span>
      )}
    </>
  )
}

export function BatteryTooltip({
  battery: config,
  children,
}: {
  battery: BatteryConfig
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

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
          onClick={show}
          className="cursor-default outline-none"
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent
        variant="discord"
        sideOffset={8}
        onPointerEnter={show}
        onPointerLeave={hide}
        className="flex items-center gap-2 px-4 py-1.5 text-[13px]"
      >
        <BatteryTooltipContent config={config} open={open} />
      </TooltipContent>
    </Tooltip>
  )
}

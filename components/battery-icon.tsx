import {
  Battery0Regular,
  Battery1Regular,
  Battery2Regular,
  Battery3Regular,
  Battery4Regular,
  Battery5Regular,
  Battery6Regular,
  Battery7Regular,
  Battery8Regular,
  Battery9Regular,
  Battery10Regular,
  BatteryChargeRegular,
} from "@fluentui/react-icons"
import { useId } from "react"
import type { BatteryStyle } from "@/lib/profile"
import { cn } from "@/lib/utils"

const windowsIcons = [
  Battery0Regular,
  Battery1Regular,
  Battery2Regular,
  Battery3Regular,
  Battery4Regular,
  Battery5Regular,
  Battery6Regular,
  Battery7Regular,
  Battery8Regular,
  Battery9Regular,
  Battery10Regular,
]

const BODY_WIDTH = 27
const BODY_HEIGHT = 14
const BODY_RADIUS = 4.8

const IOS_FONT_STACK =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'

function getTone(level: number, charging: boolean) {
  if (charging) return "text-green-500"
  if (level <= 20) return "text-red-500"
  return "text-discord-text"
}

function IosBattery({
  level,
  charging,
  className,
}: {
  level: number
  charging: boolean
  className?: string
}) {
  const uid = useId().replace(/:/g, "")
  const clipId = `battery-body-${uid}`
  const clamped = Math.min(100, Math.max(0, Math.round(level)))
  const fillWidth = (BODY_WIDTH * clamped) / 100
  const label = String(clamped)
  const fontSize = label.length >= 3 ? 9.6 : 12

  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1", className)}>
      <svg aria-hidden viewBox="0 0 32 16" className="h-4 w-8">
        <defs>
          <clipPath id={clipId}>
            <rect width={BODY_WIDTH} height={BODY_HEIGHT} rx={BODY_RADIUS} />
          </clipPath>
        </defs>
        <g transform="translate(1 1)">
          <g clipPath={`url(#${clipId})`}>
            <rect
              width={BODY_WIDTH}
              height={BODY_HEIGHT}
              fill="currentColor"
              className={charging ? "text-discord-muted" : undefined}
              fillOpacity={charging ? undefined : "0.4"}
            />
            <rect
              width={fillWidth}
              height={BODY_HEIGHT}
              fill="currentColor"
            />
          </g>
          <text
            x={BODY_WIDTH / 2}
            y={BODY_HEIGHT / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={fontSize}
            fontWeight={700}
            className="fill-white dark:fill-black"
            style={{ fontFamily: IOS_FONT_STACK }}
          >
            {label}
          </text>
          {charging && (
            <path
              d="M24 1 L20.5 7 H22.7 L21.5 12.5 L25.5 5.7 H23.3 Z"
              fill="white"
            />
          )}
          <path
            d="M28.4 4.6 V9.4 C29.5 9.1 30 8.3 30 7 C30 5.7 29.5 4.9 28.4 4.6 Z"
            fill="currentColor"
            className={charging ? "text-discord-muted" : undefined}
            fillOpacity="0.5"
          />
        </g>
      </svg>
    </span>
  )
}

export function BatteryIcon({
  style,
  level,
  charging,
  className,
}: {
  style: BatteryStyle
  level: number
  charging: boolean
  className?: string
}) {
  const tone = getTone(level, charging)

  if (style === "windows") {
    const levelIndex = Math.round(Math.min(100, Math.max(0, level)) / 10)
    const Icon = windowsIcons[levelIndex]

    if (charging) {
      return (
        <span className={cn("relative size-5 shrink-0", className)}>
          <Icon
            aria-hidden
            className="absolute inset-0 size-full text-[#a1d89f]"
          />
          <BatteryChargeRegular
            aria-hidden
            className="absolute inset-0 size-full text-foreground"
          />
          <svg
            aria-hidden
            viewBox="0 0 20 20"
            className="absolute inset-0 size-full text-foreground"
          >
            <path
              d="M9.37 2.18c.16-.3.63-.2.63.15V5h1.64c.2 0 .32.2.23.37L9.62 9.82c-.15.3-.62.2-.62-.15V7H7.35a.26.26 0 0 1-.22-.37z"
              fill="currentColor"
            />
          </svg>
        </span>
      )
    }

    return (
      <Icon aria-hidden className={cn("size-5 shrink-0", tone, className)} />
    )
  }

  return (
    <IosBattery
      level={level}
      charging={charging}
      className={cn(tone, className)}
    />
  )
}

"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  getActivityApplicationIcon,
  getActivityImage,
  type Activity,
} from "@/lib/lanyard"

const labels: Record<number, string> = {
  0: "Playing",
  1: "Streaming",
  2: "Listening to",
  3: "Watching",
  5: "Competing in",
}

function useNow(active: boolean) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!active) return

    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [active])

  return now
}

function formatElapsed(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const seconds = String(total % 60).padStart(2, "0")

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${seconds}`
  }
  return `${minutes}:${seconds}`
}

function ControllerIcon() {
  return (
    <svg
      aria-hidden="true"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="12"
      fill="none"
      viewBox="0 0 24 24"
      className="shrink-0"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20.97 4.06c0 .18.08.35.24.43.55.28.9.82 1.04 1.42.3 1.24.75 3.7.75 7.09v4.91a3.09 3.09 0 0 1-5.85 1.38l-1.76-3.51a1.09 1.09 0 0 0-1.23-.55c-.57.13-1.36.27-2.16.27s-1.6-.14-2.16-.27c-.49-.11-1 .1-1.23.55l-1.76 3.51A3.09 3.09 0 0 1 1 17.91V13c0-3.38.46-5.85.75-7.1.15-.6.49-1.13 1.04-1.4a.47.47 0 0 0 .24-.44c0-.7.48-1.32 1.2-1.47l2.93-.62c.5-.1 1 .06 1.36.4.35.34.78.71 1.28.68a42.4 42.4 0 0 1 4.4 0c.5.03.93-.34 1.28-.69.35-.33.86-.5 1.36-.39l2.94.62c.7.15 1.19.78 1.19 1.47ZM20 7.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM15.5 12a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM5 7a1 1 0 0 1 2 0v1h1a1 1 0 0 1 0 2H7v1a1 1 0 1 1-2 0v-1H4a1 1 0 1 1 0-2h1V7Z"
      />
    </svg>
  )
}

function DotsIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-4 shrink-0 text-discord-muted"
      fill="currentColor"
    >
      <circle cx="5" cy="12" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
    </svg>
  )
}

function ActivityImage({
  src,
  fallback,
  alt,
  className,
  width,
  height,
}: {
  src: string
  fallback: string | null
  alt: string
  className: string
  width: number
  height: number
}) {
  const [failed, setFailed] = useState(false)
  const image = failed ? fallback : src
  if (!image) return null

  return (
    <Image
      src={image}
      alt={alt}
      width={width}
      height={height}
      unoptimized
      draggable={false}
      onError={() => setFailed(true)}
      className={className}
    />
  )
}

export function ActivityCard({ activity }: { activity: Activity }) {
  const start = activity.timestamps?.start
  const now = useNow(Boolean(start))
  const large = getActivityImage(activity, activity.assets?.large_image)
  const small = activity.assets?.small_image
    ? getActivityImage(activity, activity.assets.small_image)
    : null
  const applicationIcon = getActivityApplicationIcon(activity)

  return (
    <div className="flex w-full max-w-full min-w-0 flex-col gap-2 overflow-hidden rounded-lg border border-discord-floating-border bg-discord-floating p-3 font-[family-name:var(--font-geist)] text-discord-text">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium">
          {labels[activity.type] ?? "Playing"}
        </span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Activity options"
              className="rounded-md transition-colors outline-none hover:text-discord-text focus-visible:ring-2 focus-visible:ring-ring"
            >
              <DotsIcon />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="right"
            align="start"
            className="w-40 min-w-0 rounded-lg border border-discord-floating-border bg-discord-floating p-1.5 text-discord-text shadow-xl"
          >
            <DropdownMenuItem className="rounded-md px-2.5 py-1.5 text-[13px]">
              Report Issue
            </DropdownMenuItem>
            <DropdownMenuItem className="rounded-md px-2.5 py-1.5 text-[13px]">
              Manage Privacy
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="flex items-center gap-3">
        {large && (
          <div className="relative size-[60px] shrink-0">
            <ActivityImage
              key={`large-${large}`}
              src={large}
              fallback={applicationIcon}
              alt={activity.assets?.large_text ?? ""}
              width={60}
              height={60}
              className="size-[60px] rounded-lg object-cover select-none"
            />
            {small && (
              <ActivityImage
                key={`small-${small}`}
                src={small}
                fallback={null}
                alt={activity.assets?.small_text ?? ""}
                width={20}
                height={20}
                className="absolute -right-1 -bottom-1 size-6.5 rounded-full border-2 border-discord-floating object-cover select-none"
              />
            )}
          </div>
        )}

        <div className="flex min-w-0 flex-col gap-0.5 text-xs">
          <span className="truncate text-sm font-semibold">
            {activity.name}
          </span>
          {activity.details && (
            <span className="truncate">{activity.details}</span>
          )}
          {activity.state && <span className="truncate">{activity.state}</span>}
          {start && (
            <span className="font- flex items-center gap-1 font-sans text-xs tracking-widest text-discord-positive tabular-nums">
              {activity.type === 0 && <ControllerIcon />}
              {formatElapsed(now - start)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

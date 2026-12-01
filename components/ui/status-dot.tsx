import { useId, type ReactNode } from "react"
import { statusColors, type PresenceStatus } from "@/lib/lanyard"

const cutouts: Record<Exclude<PresenceStatus, "mobile">, ReactNode> = {
  online: null,
  idle: <circle cx="0.25" cy="0.25" r="0.375" fill="black" />,
  dnd: (
    <rect
      x="0.125"
      y="0.375"
      width="0.75"
      height="0.25"
      rx="0.125"
      ry="0.125"
      fill="black"
    />
  ),
  offline: <circle cx="0.5" cy="0.5" r="0.25" fill="black" />,
  streaming: (
    <polygon points="0.35,0.25 0.78301275,0.5 0.35,0.75" fill="black" />
  ),
}

function MobileMask() {
  return (
    <>
      <rect width="10" height="15" rx="1.875" ry="1.875" fill="white" />
      <rect x="1.25" y="2.5" width="7.5" height="7.5" fill="black" />
      <ellipse cx="5" cy="12.5" rx="1.25" ry="1.25" fill="black" />
    </>
  )
}

export function StatusDot({ status }: { status: PresenceStatus }) {
  const id = useId()
  const isMobile = status === "mobile"
  const color = statusColors[isMobile ? "online" : status]

  return (
    <span
      role="img"
      aria-label={status}
      className={`absolute -right-0.5 -bottom-0.5 z-10 flex items-center justify-center rounded-full bg-background ${
        isMobile ? "size-5" : "size-4"
      }`}
    >
      {isMobile ? (
        <svg
          viewBox="0 0 10 15"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-[21px] w-3.5"
        >
          <defs>
            <mask
              id={id}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="10"
              height="15"
            >
              <MobileMask />
            </mask>
          </defs>
          <rect width="10" height="15" fill={color} mask={`url(#${id})`} />
        </svg>
      ) : (
        <svg viewBox="0 0 1 1" aria-hidden="true" className="size-3">
          <defs>
            <mask id={id}>
              <circle cx="0.5" cy="0.5" r="0.5" fill="white" />
              {cutouts[status]}
            </mask>
          </defs>
          <rect width="1" height="1" fill={color} mask={`url(#${id})`} />
        </svg>
      )}
    </span>
  )
}

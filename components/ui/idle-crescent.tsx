import { useId } from "react"

export function IdleCrescent({ className = "size-4" }: { className?: string }) {
  const id = useId()

  return (
    <svg viewBox="0 0 1 1" aria-hidden="true" className={className}>
      <defs>
        <mask id={id}>
          <circle cx="0.5" cy="0.5" r="0.5" fill="white" />
          <circle cx="0.25" cy="0.25" r="0.375" fill="black" />
        </mask>
      </defs>
      <rect width="1" height="1" fill="#f0b232" mask={`url(#${id})`} />
    </svg>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

export function CopyButton({
  value,
  className,
}: {
  value: string
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const hideTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  )
  const resetTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  )

  useEffect(
    () => () => {
      clearTimeout(hideTimeout.current)
      clearTimeout(resetTimeout.current)
    },
    []
  )

  const copy = async () => {
    await navigator.clipboard.writeText(value)
    clearTimeout(hideTimeout.current)
    clearTimeout(resetTimeout.current)
    setCopied(true)
    setOpen(true)
    hideTimeout.current = setTimeout(() => {
      setOpen(false)
      resetTimeout.current = setTimeout(() => setCopied(false), 250)
    }, 1500)
  }

  return (
    <TooltipProvider>
      <Tooltip
        open={open}
        onOpenChange={(next) => {
          if (!copied) setOpen(next)
        }}
      >
        <TooltipTrigger asChild>
          <button
            type="button"
            onClick={copy}
            onPointerDown={(event) => event.preventDefault()}
            aria-label="Copy username"
            className={cn(
              "flex size-5 shrink-0 items-center justify-center rounded text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none data-[state=delayed-open]:text-foreground data-[state=instant-open]:text-foreground data-[state=open]:text-foreground",
              className
            )}
          >
            <svg
              aria-hidden="true"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                d="M3 16a1 1 0 0 1-1-1v-5a8 8 0 0 1 8-8h5a1 1 0 0 1 1 1v.5a.5.5 0 0 1-.5.5H10a6 6 0 0 0-6 6v5.5a.5.5 0 0 1-.5.5H3Z"
              />
              <path
                fill="currentColor"
                d="M6 18a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-4h-3a5 5 0 0 1-5-5V6h-4a4 4 0 0 0-4 4v8Z"
              />
              <path
                fill="currentColor"
                d="M21.73 12a3 3 0 0 0-.6-.88l-4.25-4.24a3 3 0 0 0-.88-.61V9a3 3 0 0 0 3 3h2.73Z"
              />
            </svg>
          </button>
        </TooltipTrigger>

        <TooltipContent
          variant={copied ? "success" : "discord"}
          sideOffset={8}
          className="px-3 py-1.5 text-sm font-semibold"
        >
          {copied ? "Copied!" : "Copy Username"}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

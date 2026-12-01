"use client"

import type { IconType } from "react-icons"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

export function TechLink({
  name,
  href,
  icon: Icon,
  color,
  iconClassName,
}: {
  name: string
  href: string
  icon: IconType
  color?: string
  iconClassName?: string
}) {
  const host = new URL(href).host.replace(/^www\./, "")

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="whitespace-nowrap text-foreground/90 hover:underline hover:underline-offset-4"
        >
          <Icon
            aria-hidden
            color={color}
            className={cn(
              "mr-1 inline-block size-3.5 align-[-0.15em]",
              iconClassName
            )}
          />
          {name}
        </a>
      </TooltipTrigger>

      <TooltipContent
        variant="discord"
        sideOffset={8}
        className="flex items-center gap-2 px-3 py-1.5 text-[13px]"
      >
        <Icon
          aria-hidden
          color={color}
          className={cn("size-4 shrink-0", iconClassName)}
        />
        <span>{host}</span>
      </TooltipContent>
    </Tooltip>
  )
}

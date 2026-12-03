"use client"

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { badges } from "@/lib/badges"
import type { DiscordUser } from "@/lib/lanyard"

export function Badges({ user }: { user: DiscordUser }) {
  return (
    <TooltipProvider>
      <div className="flex items-center gap-1">
        {Object.entries(badges).map(([name, { src, tooltip }]) => {
          const description =
            typeof tooltip?.description === "function"
              ? tooltip.description(user)
              : tooltip?.description

          return (
            <Tooltip key={name}>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  className="flex h-6.5 w-7.5 items-center justify-center rounded-[8px] border border-discord-badge-border/50 bg-discord-badge transition-colors hover:bg-discord-badge-hover focus-visible:outline-none"
                >
                  <img
                    src={src}
                    alt={name}
                    draggable={false}
                    className="size-5 select-none"
                  />
                </button>
              </TooltipTrigger>

              {tooltip ? (
                <TooltipContent
                  variant="discord"
                  side="top"
                  align="center"
                  avoidCollisions={false}
                  sideOffset={-2}
                  className="flex w-52 flex-col items-center gap-0.5 px-4 py-3"
                >
                  {tooltip.image && (
                    <img
                      src={tooltip.image}
                      alt={tooltip.title ?? name}
                      draggable={false}
                      className="-my-3 size-28 object-contain"
                    />
                  )}
                  {tooltip.label && (
                    <span className="mt-2 text-sm font-medium text-discord-muted">
                      {tooltip.label}
                    </span>
                  )}
                  {tooltip.title && (
                    <span className="text-base font-extrabold tracking-wide">
                      {tooltip.title}
                    </span>
                  )}
                  {description && (
                    <span className="text-sm font-medium text-discord-muted">
                      {description}
                    </span>
                  )}
                </TooltipContent>
              ) : (
                <TooltipContent
                  variant="discord"
                  sideOffset={8}
                  className="px-3 py-1.5 text-sm font-medium"
                >
                  {name}
                </TooltipContent>
              )}
            </Tooltip>
          )
        })}
      </div>
    </TooltipProvider>
  )
}

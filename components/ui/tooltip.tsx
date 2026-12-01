"use client"

import * as React from "react"
import Image from "next/image"
import { Tooltip as TooltipPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

type TooltipIcon =
  | React.ComponentType<React.SVGProps<SVGSVGElement>>
  | string
  | { light: string; dark: string }

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

function Tooltip({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipPrimitive.Root
      data-slot="tooltip"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

function TooltipTrigger({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipIconImage({
  src,
  className,
}: {
  src: string
  className?: string
}) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden
      width={14}
      height={14}
      unoptimized
      className={cn("size-3.5 shrink-0 object-contain", className)}
    />
  )
}

function renderIcon(icon: TooltipIcon | undefined, className?: string) {
  if (!icon) return null

  if (typeof icon === "string") {
    return <TooltipIconImage src={icon} className={className} />
  }

  if (typeof icon === "object") {
    return (
      <>
        <TooltipIconImage
          src={icon.light}
          className={cn(className, "block dark:hidden")}
        />
        <TooltipIconImage
          src={icon.dark}
          className={cn(className, "hidden dark:block")}
        />
      </>
    )
  }

  const Icon = icon
  return <Icon className={cn("size-3.5 shrink-0", className)} aria-hidden />
}

function DiscordArrow({ variant }: { variant: "discord" | "success" }) {
  const isSuccess = variant === "success"

  return (
    <TooltipPrimitive.Arrow asChild width={16} height={8}>
      <svg viewBox="0 0 16 8" className="-mt-px overflow-visible">
        <rect
          x="0"
          y="-1"
          width="16"
          height="2"
          className={
            isSuccess ? "fill-discord-success" : "fill-discord-floating"
          }
        />
        <path
          d="M0 0C4 0 5.5 1.5 6.5 3.5L7.2 5.6Q8 7.4 8.8 5.6L9.5 3.5C10.5 1.5 12 0 16 0Z"
          className={
            isSuccess ? "fill-discord-success" : "fill-discord-floating"
          }
        />
        <path
          d="M0 0C4 0 5.5 1.5 6.5 3.5L7.2 5.6Q8 7.4 8.8 5.6L9.5 3.5C10.5 1.5 12 0 16 0"
          fill="none"
          strokeWidth="1"
          className={
            isSuccess
              ? "stroke-discord-success"
              : "stroke-discord-floating-border"
          }
        />
      </svg>
    </TooltipPrimitive.Arrow>
  )
}

function TooltipContent({
  className,
  side = "top",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  variant = "default",
  image,
  imageAlt,
  icon,
  iconClassName,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content> & {
  variant?: "default" | "discord" | "success"
  image?: string
  imageAlt?: string
  icon?: TooltipIcon
  iconClassName?: string
}) {
  const isCustom = variant !== "default"
  const hasImage = Boolean(image)

  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        className={cn(
          "z-50 w-fit max-w-xs origin-(--radix-tooltip-content-transform-origin) data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-[state=instant-open]:animate-in data-[state=instant-open]:fade-in-0 data-[state=instant-open]:zoom-in-95",
          variant === "discord" &&
            "rounded-lg border border-discord-floating-border bg-discord-floating font-[family-name:var(--font-geist)] text-discord-text shadow-xl select-none",
          variant === "success" &&
            "rounded-lg bg-discord-success px-3 py-1.5 font-[family-name:var(--font-geist)] text-sm font-semibold text-discord-success-foreground shadow-xl select-none",
          variant === "default" &&
            "rounded-md bg-foreground text-xs text-background",
          variant === "default" &&
            (hasImage
              ? "flex flex-col items-stretch p-1.5"
              : "inline-flex items-center gap-1.5 px-3 py-1.5"),
          className
        )}
        {...props}
      >
        {isCustom ? (
          children
        ) : image ? (
          <>
            <Image
              src={image}
              alt={imageAlt ?? ""}
              width={224}
              height={128}
              unoptimized
              className="block h-32 w-56 rounded-[4px] object-cover"
            />
            {(icon || children) && (
              <span className="inline-flex items-center gap-1.5 px-1.5 pt-2 pb-0.5">
                {renderIcon(icon, iconClassName)}
                {children}
              </span>
            )}
          </>
        ) : (
          <>
            {renderIcon(icon, iconClassName)}
            {children}
          </>
        )}
        {isCustom ? (
          <DiscordArrow variant={variant} />
        ) : (
          <TooltipPrimitive.Arrow className="fill-foreground" />
        )}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }

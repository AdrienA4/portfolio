import Image from "next/image"
import type { ThemedSrc } from "@/lib/profile"
import { cn } from "@/lib/utils"

export function ThemedImage({
  src,
  size,
  className,
  lightClassName,
  darkClassName,
}: {
  src: ThemedSrc
  size: number
  className?: string
  lightClassName?: string
  darkClassName?: string
}) {
  const base = cn("shrink-0 select-none", className)
  const common = {
    alt: "",
    "aria-hidden": true,
    width: size,
    height: size,
    unoptimized: true,
    draggable: false,
    style: { width: size, height: size },
  } as const

  if (typeof src === "string") {
    return <Image src={src} className={base} {...common} />
  }

  return (
    <>
      <Image
        src={src.light}
        className={cn(base, "dark:hidden", lightClassName)}
        {...common}
      />
      <Image
        src={src.dark}
        className={cn(base, "hidden dark:block", darkClassName)}
        {...common}
      />
    </>
  )
}

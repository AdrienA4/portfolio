import { Avatar } from "@/components/ui/avatar"
import { ThemedImage } from "@/components/themed-image"
import type { ImageConfig } from "@/lib/profile"
import { cn } from "@/lib/utils"

export function ProfileLogo({
  logo,
  fallback,
}: {
  logo: ImageConfig
  fallback: string
}) {
  const size = logo.size ?? 20
  const fit = logo.fit ?? "contain"

  if (logo.container === false) {
    return (
      <ThemedImage
        src={logo.src}
        size={size}
        className={cn(
          fit === "cover" ? "object-cover" : "object-contain",
          logo.className,
          logo.imageClassName
        )}
        lightClassName={logo.lightClassName}
        darkClassName={logo.darkClassName}
      />
    )
  }

  const sources =
    typeof logo.src === "string"
      ? [{ src: logo.src, className: "" }]
      : [
          {
            src: logo.src.light,
            className: cn("dark:hidden", logo.lightClassName),
          },
          {
            src: logo.src.dark,
            className: cn("hidden dark:block", logo.darkClassName),
          },
        ]

  return (
    <Avatar
      size="logo"
      className={logo.className}
      style={{ width: size, height: size }}
    >
      {sources.map((source) => (
        <Avatar.Image
          key={source.src}
          src={source.src}
          alt=""
          fit={fit}
          draggable={false}
          className={cn(source.className, logo.imageClassName)}
        />
      ))}
      <Avatar.Fallback>{fallback.charAt(0)}</Avatar.Fallback>
    </Avatar>
  )
}

import { getAccountAge, type DiscordUser } from "@/lib/lanyard"

export type BadgeTooltip = {
  image?: string
  label?: string
  title?: string
  description?: string | ((user: DiscordUser) => string)
}

export type Badge = {
  src: string
  tooltip?: BadgeTooltip
}

export const badges: Record<string, Badge> = {
  "Account Age": {
    src: "https://cdn.discordapp.com/badge-icons/813d80b654901205a69da56b5e5ff2e4.png",
    tooltip: {
      image:
        "https://cdn.discordapp.com/assets/content/364b2ccf120bbf05d55c7dfdd68f80870f70d3466af8c9d8ed6215848b052e46.svg",
      label: "Account Age",
      title: "REDWOOD",
      description: (user) => getAccountAge(user.id),
    },
  },
}

export const LANYARD_SOCKET_URL = "wss://api.lanyard.rest/socket"
export type ActivityAssets = {
  large_image?: string
  large_text?: string
  small_image?: string
  small_text?: string
}

export type Activity = {
  id: string
  name: string
  type: number
  application_id?: string
  details?: string
  state?: string
  timestamps?: { start?: number; end?: number }
  assets?: ActivityAssets
}

export type LanyardData = {
  discord_user: DiscordUser
  discord_status: DiscordStatus
  active_on_discord_mobile: boolean
  active_on_discord_desktop: boolean
  active_on_discord_web: boolean
  activities: Activity[]
}

export type AvatarDecoration = {
  asset: string
  sku_id: string
  expires_at: number | null
}

export type DiscordUser = {
  id: string
  username: string
  global_name: string | null
  avatar: string | null
  avatar_decoration_data: AvatarDecoration | null
  primary_guild?: {
    identity_guild_id: string | null
    tag: string | null
    badge: string | null
  } | null
}

export type DiscordStatus = "online" | "idle" | "dnd" | "offline"

export type PresenceStatus = DiscordStatus | "streaming" | "mobile"

export const statusColors = {
  online: "#45a366",
  idle: "#f0b232",
  dnd: "#da3e44",
  offline: "#80848e",
  streaming: "#593695",
}

export function getStatus(data: LanyardData): PresenceStatus {
  if (data.activities.some((activity) => activity.type === 1)) {
    return "streaming"
  }

  if (
    data.discord_status === "online" &&
    data.active_on_discord_mobile &&
    !data.active_on_discord_desktop &&
    !data.active_on_discord_web
  ) {
    return "mobile"
  }

  return data.discord_status
}

export function getAvatar(user: DiscordUser) {
  if (!user.avatar) {
    const index = Number((BigInt(user.id) >> BigInt(22)) % BigInt(6))
    return `https://cdn.discordapp.com/embed/avatars/${index}.png`
  }
  const ext = user.avatar.startsWith("a_") ? "gif" : "png"
  return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=256`
}

export function getDecoration(user: DiscordUser) {
  if (!user.avatar_decoration_data) return null
  return `https://cdn.discordapp.com/avatar-decoration-presets/${user.avatar_decoration_data.asset}.png?size=128&passthrough=true`
}

export function getAccountAge(id: string) {
  const created = new Date(
    Number((BigInt(id) >> BigInt(22)) + BigInt(1420070400000))
  )
  const now = new Date()

  let months =
    (now.getFullYear() - created.getFullYear()) * 12 +
    now.getMonth() -
    created.getMonth()
  if (now.getDate() < created.getDate()) months--

  const years = Math.floor(months / 12)
  const rest = months % 12

  const parts = [
    years > 0 && `${years} year${years > 1 ? "s" : ""}`,
    rest > 0 && `${rest} month${rest > 1 ? "s" : ""}`,
  ].filter(Boolean)

  return parts.length ? parts.join(", ") : "Less than a month"
}

export function getActivity(data: LanyardData) {
  return data.activities.find((activity) => activity.type !== 4) ?? null
}

export function getActivityImage(activity: Activity, image?: string) {
  if (!image) return getActivityApplicationIcon(activity)

  if (/^https?:\/\//i.test(image)) return image

  if (image.startsWith("mp:external/")) {
    return `https://media.discordapp.net/external/${image.slice(12)}`
  }
  if (image.startsWith("mp:")) {
    return `https://media.discordapp.net/${image.slice(3)}`
  }
  if (image.startsWith("spotify:")) {
    return `https://i.scdn.co/image/${image.slice(8)}`
  }
  if (!activity.application_id) return null

  return `https://cdn.discordapp.com/app-assets/${activity.application_id}/${image}.png`
}

export function getActivityApplicationIcon(activity: Activity) {
  if (!activity.application_id) return null

  return `/api/discord/application/${activity.application_id}/icon`
}

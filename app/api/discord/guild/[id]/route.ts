import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

const GUILD_ID = "1067755689772060673"
const DISCORD_API_URL = "https://discord.com/api/v10"
const CACHE_SECONDS = 3600
const MAX_GAMES = 6

type DiscordGuild = {
  id?: unknown
  name?: unknown
  icon?: unknown
  banner?: unknown
  description?: unknown
  approximate_member_count?: unknown
  approximate_presence_count?: unknown
  vanity_url_code?: unknown
  features?: unknown
  premium_tier?: unknown
  premium_subscription_count?: unknown
}

type DiscordProfile = {
  game_application_ids?: unknown
  game_activity?: unknown
  traits?: unknown
}

type DetectableApp = {
  id?: unknown
  name?: unknown
  icon?: unknown
}

type GameActivity = {
  activity_level?: unknown
  activity_score?: unknown
}

type Trait = {
  label?: unknown
  emoji_name?: unknown
  position?: unknown
}

let detectableCache: {
  expires: number
  apps: Map<string, { name: string; icon: string }>
} | null = null

function getAssetUrl(type: "icons" | "banners", guildId: string, hash: string) {
  const extension = hash.startsWith("a_") ? "gif" : "webp"
  const size = type === "icons" ? 128 : 480
  return `https://cdn.discordapp.com/${type}/${guildId}/${hash}.${extension}?size=${size}`
}

async function fetchDiscord<T>(path: string, token: string) {
  const response = await fetch(`${DISCORD_API_URL}${path}`, {
    headers: { Authorization: token },
    next: { revalidate: CACHE_SECONDS },
  }).catch(() => null)
  return response?.ok ? ((await response.json()) as T) : null
}

async function getDetectableApps() {
  if (detectableCache && detectableCache.expires > Date.now()) {
    return detectableCache.apps
  }

  const response = await fetch(`${DISCORD_API_URL}/applications/detectable`, {
    cache: "no-store",
  }).catch(() => null)
  if (!response?.ok) return detectableCache?.apps ?? new Map()

  const list = (await response.json()) as DetectableApp[]
  const apps = new Map<string, { name: string; icon: string }>()
  for (const app of list) {
    if (
      typeof app.id === "string" &&
      typeof app.name === "string" &&
      typeof app.icon === "string"
    ) {
      apps.set(app.id, { name: app.name, icon: app.icon })
    }
  }

  detectableCache = { expires: Date.now() + CACHE_SECONDS * 1000, apps }
  return apps
}

function getTags(profile: DiscordProfile | null) {
  if (!profile || !Array.isArray(profile.traits)) return []
  return (profile.traits as Trait[])
    .filter((trait) => typeof trait.label === "string")
    .sort(
      (a, b) =>
        (typeof a.position === "number" ? a.position : 0) -
        (typeof b.position === "number" ? b.position : 0)
    )
    .map((trait) => ({
      label: trait.label as string,
      emoji: typeof trait.emoji_name === "string" ? trait.emoji_name : null,
    }))
}

async function getGames(profile: DiscordProfile | null) {
  if (!profile || !Array.isArray(profile.game_application_ids)) {
    return { games: [], extraGames: 0 }
  }

  const applicationIds = profile.game_application_ids.filter(
    (appId): appId is string => typeof appId === "string"
  )
  const activity =
    profile.game_activity && typeof profile.game_activity === "object"
      ? (profile.game_activity as Record<string, GameActivity>)
      : {}
  const apps = await getDetectableApps()

  const resolved = applicationIds.flatMap((appId) => {
    const app = apps.get(appId)
    if (!app) return []
    const entry = activity[appId]
    return [
      {
        id: appId,
        name: app.name,
        icon: `https://cdn.discordapp.com/app-icons/${appId}/${app.icon}.webp?size=64`,
        activityLevel:
          typeof entry?.activity_level === "number" ? entry.activity_level : 0,
        activityScore:
          typeof entry?.activity_score === "number" ? entry.activity_score : 0,
      },
    ]
  })

  const games = resolved
    .sort((a, b) => b.activityScore - a.activityScore)
    .slice(0, MAX_GAMES)
    .map(({ activityScore: _activityScore, ...game }) => game)

  return {
    games,
    extraGames: Math.max(applicationIds.length - games.length, 0),
  }
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  if (id !== GUILD_ID) {
    return NextResponse.json({ error: "Guild not found" }, { status: 404 })
  }

  const token = process.env.DISCORD_USER_TOKEN
  if (!token) {
    return NextResponse.json(
      { error: "Discord guild lookup is not configured" },
      { status: 503 }
    )
  }

  const [response, profile] = await Promise.all([
    fetch(`${DISCORD_API_URL}/guilds/${id}?with_counts=true`, {
      headers: { Authorization: token },
      next: { revalidate: CACHE_SECONDS },
    }),
    fetchDiscord<DiscordProfile>(`/guilds/${id}/profile`, token),
  ])

  if (!response.ok) {
    return NextResponse.json(
      { error: "Unable to load Discord guild details" },
      { status: 502 }
    )
  }

  const guild = (await response.json()) as DiscordGuild
  if (guild.id !== id || typeof guild.name !== "string") {
    return NextResponse.json(
      { error: "Discord returned invalid guild details" },
      { status: 502 }
    )
  }

  const { games, extraGames } = await getGames(profile)

  return NextResponse.json(
    {
      id,
      name: guild.name,
      icon:
        typeof guild.icon === "string"
          ? getAssetUrl("icons", id, guild.icon)
          : null,
      banner:
        typeof guild.banner === "string"
          ? getAssetUrl("banners", id, guild.banner)
          : null,
      description:
        typeof guild.description === "string" ? guild.description : null,
      memberCount:
        typeof guild.approximate_member_count === "number"
          ? guild.approximate_member_count
          : null,
      presenceCount:
        typeof guild.approximate_presence_count === "number"
          ? guild.approximate_presence_count
          : null,
      invite:
        typeof guild.vanity_url_code === "string"
          ? `https://discord.gg/${guild.vanity_url_code}`
          : `https://discord.com/channels/${id}`,
      discoverable:
        Array.isArray(guild.features) &&
        guild.features.includes("DISCOVERABLE"),
      premiumTier:
        typeof guild.premium_tier === "number" ? guild.premium_tier : 0,
      boostCount:
        typeof guild.premium_subscription_count === "number"
          ? guild.premium_subscription_count
          : 0,
      tags: getTags(profile),
      games,
      extraGames,
    },
    {
      headers: { "Cache-Control": `public, max-age=${CACHE_SECONDS}` },
    }
  )
}

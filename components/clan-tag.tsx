"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { Flame, Gem } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const GUILD_ID = "1067755689772060673"
const MAX_VISIBLE_TAGS = 4
const FALLBACK_GUILD_BANNER =
  "https://cdn.discordapp.com/banners/1067755689772060673/cdd59469026a9dc1d7c270ee233129db.webp?size=480"
const FALLBACK_GUILD_ICON =
  "https://cdn.discordapp.com/icons/1067755689772060673/a_e222d1a4a2aafe88c61ce0e81176b5f2.webp?size=128&animated=true"
const CLAN_TAG_CLASS =
  "inline-flex h-4.5 items-center gap-0.5 overflow-hidden rounded-sm bg-discord-badge px-1 text-[0.72rem] leading-4 font-semibold text-discord-text"
const DISCORD_EMOJI_ASSETS: Record<string, string> = {
  flag_jo: "ab7d42384001c11a",
  earth_asia: "25e48a1e493a8668",
  video_game: "ead2e50d2e62546a",
  speech_balloon: "e121c79c0d9d21e5",
  gift: "949f113339307625",
}

type GuildTag = {
  label: string
  emoji: string | null
}

type GuildGame = {
  id: string
  name: string
  icon: string
  activityLevel: number
}

type GuildDetails = {
  id: string
  name: string
  icon: string | null
  banner: string | null
  description: string | null
  memberCount: number | null
  presenceCount: number | null
  invite: string
  discoverable?: boolean
  premiumTier?: number
  boostCount?: number
  tags?: GuildTag[]
  games?: GuildGame[]
  extraGames?: number
}

function formatCount(count: number) {
  return new Intl.NumberFormat().format(count)
}

function formatCreatedAt(id: string) {
  const discordEpoch = BigInt(1420070400000)
  const timestamp = Number((BigInt(id) >> BigInt(22)) + discordEpoch)
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    year: "numeric",
  }).format(timestamp)
}

function getEmojiSrc(emoji: string) {
  const asset = DISCORD_EMOJI_ASSETS[emoji]
  return asset ? `/emoji/${asset}.svg` : null
}

function EmojiImage({ emoji }: { emoji: string }) {
  const [failed, setFailed] = useState(false)
  const src = getEmojiSrc(emoji)
  if (!src || failed) return null
  return (
    <Image
      src={src}
      alt=""
      aria-hidden
      width={16}
      height={16}
      unoptimized
      draggable={false}
      onError={() => setFailed(true)}
      className="size-4"
    />
  )
}

function GlobeBadge() {
  return (
    <svg
      aria-hidden
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      width={18}
      height={18}
      fill="none"
      viewBox="0 0 24 24"
      className="shrink-0"
    >
      <path
        className="fill-discord-text"
        d="M24 12c0 1.2-1.95 2.1-2.25 3.15-.3 1.05.6 3 0 3.9-.6.9-2.85.45-3.75 1.2-.9.75-1.2 2.7-2.25 3.15-1.05.45-2.55-1.2-3.75-1.2-1.2 0-2.7 1.5-3.75 1.2C7.2 23.1 6.9 20.85 6 20.25c-.9-.6-3-.3-3.75-1.2-.75-.9.3-2.7 0-3.9C1.95 13.95 0 13.2 0 12s1.95-2.1 2.25-3.15c.3-1.05-.6-3 0-3.9.6-.9 2.85-.45 3.75-1.2C6.9 3 7.2 1.05 8.25.6 9.3.15 10.8 1.8 12 1.8c1.2 0 2.7-1.5 3.75-1.2C16.8.9 17.1 3 18 3.75c.9.75 3 .3 3.75 1.2.75.9-.3 2.7 0 3.9.3 1.2 2.25 1.95 2.25 3.15Z"
      />
      <path
        className="fill-discord-floating"
        d="M17.69 12A5.69 5.69 0 1 0 12 17.69V19a7 7 0 1 1 0-14 7 7 0 0 1 0 14v-1.31A5.69 5.69 0 0 0 17.69 12Z"
      />
      <path
        className="fill-discord-floating"
        d="M13.87 12c0-1.79-.33-3.35-.81-4.4C12.52 6.41 12.05 6.3 12 6.3c-.05 0-.52.1-1.05 1.28a11.03 11.03 0 0 0-.82 4.41c0 1.79.33 3.35.82 4.4.53 1.18 1 1.29 1.05 1.29V19c-1.76 0-3.18-3.13-3.18-7S10.24 5 12 5c1.76 0 3.18 3.13 3.18 7s-1.42 7-3.18 7v-1.31c.05 0 .52-.1 1.06-1.28.48-1.06.8-2.62.8-4.41Z"
      />
      <path
        className="fill-discord-floating"
        d="M17.73 11.32v1.32H6.27v-1.32h11.46Z"
      />
    </svg>
  )
}

function BoostTierIcon() {
  return (
    <svg
      aria-hidden
      role="img"
      width={18}
      height={18}
      viewBox="0 0 17 22"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className="-mx-1 mt-0.5 shrink-0"
    >
      <g filter="url(#boost-gem-shadow)">
        <path
          opacity="0.55"
          d="M8.49999 3.7998L4.85999 7.4398V12.5598L8.49999 16.1998L12.14 12.5598V7.4398L8.49999 3.7998ZM10.32 11.7998L8.49999 13.6265L6.67999 11.8065V8.19314L8.49999 6.37314L10.32 8.19314V11.7998Z"
          fill="white"
        />
        <path
          opacity="0.8"
          d="M6.67999 8.19354V11.8069L8.49999 13.6269L10.32 11.8069V8.19354L8.49999 6.37354L6.67999 8.19354Z"
          fill="white"
        />
        <path
          d="M8.5 3.7998V6.37314L10.32 8.19314L12.14 7.4398L8.5 3.7998Z"
          fill="white"
        />
      </g>
      <defs>
        <filter
          id="boost-gem-shadow"
          x={-3.5}
          y={-1}
          width={24}
          height={24}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity={0} result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy={1} />
          <feGaussianBlur stdDeviation={2} />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.14 0"
          />
          <feBlend mode="normal" in2="BackgroundImageFix" result="dropShadow" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="dropShadow"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  )
}

function DiscoverableBadge({ tier, boosts }: { tier: number; boosts: number }) {
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-flex cursor-default">
            <GlobeBadge />
          </span>
        </TooltipTrigger>
        <TooltipContent
          variant="discord"
          side="bottom"
          sideOffset={8}
          className="w-max translate-x-3 rounded-md p-0"
        >
          <div className="px-3 py-2 text-center text-xs leading-4 whitespace-nowrap">
            <p className="font-semibold text-discord-text">
              Discoverable Server
            </p>
            <p className="font-medium text-discord-muted">
              Anyone can join this server.
            </p>
          </div>
          <div
            className="flex overflow-hidden rounded-b-[5px] text-xs leading-4 font-semibold whitespace-nowrap text-white"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgb(180, 115, 245), rgb(226, 146, 170))",
            }}
          >
            <span className="flex flex-1 items-center justify-center gap-1 border-r border-white/20 p-1">
              <BoostTierIcon />
              Level {tier}
            </span>
            <span className="flex flex-1 items-center justify-center p-1">
              {formatCount(boosts)} Boosts
            </span>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

function ClanBadge({ src }: { src: string }) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden
      width={14}
      height={14}
      unoptimized
      draggable={false}
      className="size-3.5 select-none"
    />
  )
}

function GameIcon({ game }: { game: GuildGame }) {
  return (
    <span className="relative inline-flex" title={game.name}>
      <Image
        src={game.icon}
        alt=""
        aria-hidden
        width={24}
        height={24}
        draggable={false}
        unoptimized
        className="size-6 rounded-md object-cover"
      />
      {game.activityLevel > 0 && (
        <Flame className="absolute -top-1 -right-1 size-3 fill-orange-500 text-orange-500" />
      )}
    </span>
  )
}

function TagChip({ tag }: { tag: GuildTag }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-discord-floating-border bg-discord-badge px-2.5 py-1 text-xs font-medium whitespace-nowrap">
      {tag.emoji && <EmojiImage emoji={tag.emoji} />}
      {tag.label}
    </span>
  )
}

function MoreTags({ tags }: { tags: GuildTag[] }) {
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-flex cursor-default items-center rounded-full border border-discord-floating-border bg-discord-badge px-2.5 py-1 text-xs font-medium whitespace-nowrap">
            + {tags.length} more
          </span>
        </TooltipTrigger>
        <TooltipContent
          variant="discord"
          side="top"
          sideOffset={8}
          className="flex w-max max-w-64 flex-wrap gap-1.5 p-2"
        >
          {tags.map((tag) => (
            <TagChip key={tag.label} tag={tag} />
          ))}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export function ClanTag({
  tag,
  guildId,
  badge,
}: {
  tag: string
  guildId: string | null
  badge: string | null
}) {
  const badgeSrc =
    guildId && badge
      ? `https://cdn.discordapp.com/clan-badges/${guildId}/${badge}.png?size=16`
      : null
  const [open, setOpen] = useState(false)
  const [guild, setGuild] = useState<GuildDetails | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!open || guild) return

    const controller = new AbortController()
    fetch(`/api/discord/guild/${GUILD_ID}`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load guild details")
        return (await response.json()) as GuildDetails
      })
      .then(setGuild)
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return
        setFailed(true)
      })

    return () => controller.abort()
  }, [guild, open])

  const banner = guild?.banner ?? FALLBACK_GUILD_BANNER
  const icon = guild?.icon ?? FALLBACK_GUILD_ICON
  const invite = guild?.invite ?? `https://discord.com/channels/${GUILD_ID}`
  const games = guild?.games ?? []
  const tags = guild?.tags ?? []
  const extraGames = guild?.extraGames ?? 0
  const visibleTags = tags.slice(0, MAX_VISIBLE_TAGS)
  const hiddenTags = tags.slice(MAX_VISIBLE_TAGS)

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen && !guild) setFailed(false)
    setOpen(nextOpen)
  }

  return (
    <DropdownMenu open={open} onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`${tag} server tag`}
          className={`${CLAN_TAG_CLASS} -ml-0.5 cursor-pointer transition-colors hover:bg-discord-badge-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`}
        >
          {badgeSrc && <ClanBadge src={badgeSrc} />}
          {tag}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="bottom"
        align="start"
        sideOffset={6}
        className="w-80 min-w-0 overflow-visible rounded-xl border border-discord-floating-border bg-discord-floating p-0 text-discord-text shadow-xl"
      >
        <div className="relative h-24 overflow-hidden rounded-t-xl bg-discord-badge">
          <Image
            src={banner}
            alt=""
            aria-hidden
            fill
            draggable={false}
            unoptimized
            className="object-cover"
          />
        </div>
        <div className="relative px-4 pb-4">
          <Image
            src={icon}
            alt=""
            aria-hidden
            width={64}
            height={64}
            draggable={false}
            unoptimized
            className="-mt-8 size-16 rounded-2xl border-4 border-discord-floating object-cover"
          />
          <div className="mt-2 flex items-center gap-1.5">
            <h2 className="text-base font-bold">{guild?.name ?? "Jordan"}</h2>
            {guild?.discoverable && (
              <DiscoverableBadge
                tier={guild.premiumTier ?? 0}
                boosts={guild.boostCount ?? 0}
              />
            )}
            <span className="inline-flex items-center gap-0.5 rounded-md bg-discord-badge px-1 py-0.5 text-xs font-semibold">
              {badgeSrc && <ClanBadge src={badgeSrc} />}
              {tag}
            </span>
          </div>
          {guild ? (
            <>
              {(guild.presenceCount !== null || guild.memberCount !== null) && (
                <div className="mt-1 flex items-center gap-3 text-xs text-discord-muted">
                  {guild.presenceCount !== null && (
                    <span className="flex items-center gap-1">
                      <span className="size-2 rounded-full bg-[oklab(0.625924_-0.115632_0.0602967)]" />
                      {formatCount(guild.presenceCount)} Online
                    </span>
                  )}
                  {guild.memberCount !== null && (
                    <span className="flex items-center gap-1">
                      <span className="size-2 rounded-full bg-discord-muted" />
                      {formatCount(guild.memberCount)} Members
                    </span>
                  )}
                </div>
              )}
              <p className="mt-1 text-xs text-discord-muted">
                Est. {formatCreatedAt(guild.id)}
              </p>
              {guild.description && (
                <p className="mt-3 text-sm text-discord-muted">
                  {guild.description}
                </p>
              )}
              {games.length > 0 && (
                <div className="mt-3 flex items-center gap-1.5">
                  {games.map((game) => (
                    <GameIcon key={game.id} game={game} />
                  ))}
                  {extraGames > 0 && (
                    <span className="flex size-6 items-center justify-center rounded-md bg-discord-badge text-[10px] font-semibold">
                      +{extraGames}
                    </span>
                  )}
                </div>
              )}
              {visibleTags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {visibleTags.map((item) => (
                    <TagChip key={item.label} tag={item} />
                  ))}
                  {hiddenTags.length > 0 && <MoreTags tags={hiddenTags} />}
                </div>
              )}
            </>
          ) : (
            <p className="mt-2 text-xs text-discord-muted">
              {failed
                ? "Server details unavailable"
                : "Loading server details…"}
            </p>
          )}
          <a
            href={invite}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex h-8 items-center justify-center rounded-lg bg-[#008142] text-[13px] font-normal text-discord-success-foreground transition-opacity hover:opacity-90"
          >
            {guild?.invite.startsWith("https://discord.com/channels/") ||
            !guild?.invite
              ? "Open in Discord"
              : "Join"}
          </a>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

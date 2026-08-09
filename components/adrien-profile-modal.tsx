"use client"

import React, { useState, useEffect, useCallback } from "react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from "next/image"
import { Copy, MoreHorizontal, Gamepad2, Gift, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { RiGithubFill, RiPlaystationFill } from "react-icons/ri"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { useToast } from "@/components/ui/sonner"
import Loader from "@/components/ui/spinner"
import LeavingDialog from "@/components/discord-dialog"
import GifPicker, { type GifItem } from "@/components/discord-gifs"

type DiscordStatus = "online" | "idle" | "dnd" | "offline"

type LanyardActivity = {
  application_id?: string
  assets?: {
    large_image?: string
    small_image?: string
  }
  details?: string
  name: string
  state?: string
  timestamps?: {
    start?: number
  }
  type: number
}

type LanyardPresence = {
  activities: LanyardActivity[]
  discord_status: DiscordStatus
}

function BadgeTooltip({
  children,
  content,
  className,
}: {
  children: React.ReactNode
  content: React.ReactNode
  className?: string
}) {
  return (
    <div className="group relative">
      {children}
      <div className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <div className={`${className || ""}`}>
          <div className="rounded-[5px] border border-gray-200 bg-white px-3 py-1.5 text-[14px] font-bold whitespace-nowrap text-gray-800 shadow-2xl dark:border-white/5 dark:bg-[#282a2f] dark:text-[#f2f3f5]">
            {content}
          </div>
          <div className="absolute top-[calc(100%-1px)] left-1/2 h-0 w-0 -translate-x-1/2 border-t-[5px] border-r-[5px] border-l-[5px] border-t-gray-200 border-r-transparent border-l-transparent dark:border-t-[#111214]" />
        </div>
      </div>
    </div>
  )
}

function CompactProfile({
  status,
  customStatus,
  activities,
  onClose,
  onGifPickerChange,
}: {
  status: string
  customStatus?: string
  activities: LanyardActivity[]
  onClose: () => void
  onGifPickerChange?: (open: boolean) => void
}) {
  const { toast } = useToast()
  const [showLeaving, setShowLeaving] = useState(false)
  const [gifPickerOpen, setGifPickerOpen] = useState(false)
  const [selectedGif, setSelectedGif] = useState<GifItem | null>(null)
  const primaryActivity = activities.find((a) => a.type === 0)
  const [now, setNow] = useState(() => Date.now())
  const [message, setMessage] = useState("")

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(interval)
  }, [])

  const start = primaryActivity?.timestamps?.start
  let elapsed = ""
  if (start) {
    const diff = now - start

    if (diff >= 0) {
      const totalSeconds = Math.floor(diff / 1000)
      const seconds = totalSeconds % 60
      const totalMinutes = Math.floor(totalSeconds / 60)
      const minutes = totalMinutes % 60
      const hours = Math.floor(totalMinutes / 60)

      const parts = []
      if (hours > 0) {
        parts.push(hours.toString())
        parts.push(minutes.toString().padStart(2, "0"))
      } else {
        parts.push(minutes.toString())
      }
      parts.push(seconds.toString().padStart(2, "0"))

      elapsed = parts.join(":")
    } else {
      elapsed = "0:00"
    }
  }

  return (
    <motion.div
      className="relative flex w-full overflow-hidden rounded-[16px] bg-white shadow-2xl dark:bg-[#1e1f22]"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className="flex w-85 shrink-0 flex-col">
        <div className="relative h-25 w-full">
          <Image
            src="/banner.gif"
            alt="Banner"
            fill
            draggable={false}
            className="object-cover"
            unoptimized
          />
          <div className="absolute top-2 right-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex h-7 w-7 items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-black/60">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="right"
                align="start"
                sideOffset={12}
                alignOffset={4}
                avoidCollisions={false}
                className="w-45 rounded-[8px] border-slate-200 bg-white p-1.5 text-slate-800 shadow-2xl dark:border-white/5 dark:bg-[#111214] dark:text-[#dbdee1]"
              >
                <DropdownMenuItem
                  className="rounded-[6px] px-3 py-2 text-[14px] data-highlighted:bg-secondary data-highlighted:text-secondary-foreground"
                  onSelect={() => {
                    navigator.clipboard.writeText("718185533460840450")
                    toast({
                      title: "Copied",
                      description: "User ID copied to clipboard",
                      variant: "success",
                    })
                  }}
                >
                  <Copy className="h-4 w-4" />
                  <span>Copy User ID</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="relative mb-3 px-4">
          <div className="relative -mt-12 inline-block -translate-x-3">
            <div className="rounded-full bg-white p-1.5 dark:bg-[#1e1f22]">
              <div className="relative h-28 w-28">
                <Image
                  src="https://cdn.discordapp.com/avatars/718185533460840450/92bfad2ced084705ceec88c1b0cfa9cb.webp?size=128"
                  alt="adrien"
                  fill
                  draggable={false}
                  className="rounded-full border-4 border-transparent object-cover"
                />
                <Image
                  src="/thing.webp"
                  alt="Decoration"
                  width={130}
                  height={130}
                  draggable={false}
                  className="pointer-events-none absolute -top-2.5 -left-2.5 z-10 max-w-none select-none"
                  unoptimized
                />
                <div className="absolute right-0.5 bottom-0.5 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-white dark:bg-[#1e1f22]">
                  <div
                    className="flex h-5 w-5 items-center justify-center rounded-full border-[3px] border-white dark:border-[#1e1f22]"
                    style={{
                      backgroundColor:
                        status === "online"
                          ? "#23a55a"
                          : status === "dnd"
                            ? "#f23f43"
                            : status === "idle"
                              ? "#faa81a"
                              : "#80848e",
                    }}
                  >
                    {status === "dnd" && (
                      <div className="h-1 w-3 rounded-full bg-white dark:bg-[#1e1f22]" />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {customStatus && (
              <div className="absolute top-1/2 left-28 z-30 flex -translate-y-1/2 flex-col items-start gap-0.75">
                <div className="h-3 w-3 rounded-full border border-slate-200 bg-white shadow-md dark:border-white/5 dark:bg-[#282a2f]" />
                <div className="ml-4 h-3.5 w-3.5 rounded-full border border-slate-200 bg-white shadow dark:border-white/5 dark:bg-[#282a2f]" />
                <div className="ml-3 max-w-60 rounded-[16px] border border-slate-200 bg-white px-4 py-2 text-slate-900 shadow-2xl dark:border-white/5 dark:bg-[#282a2f] dark:text-white">
                  <span className="text-[15px] font-medium whitespace-nowrap">
                    {customStatus}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4 bg-white px-4 pb-4 dark:bg-[#1e1f22]">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h2
                className="font-bold text-slate-900 dark:text-white"
                style={{
                  fontFamily:
                    "'gg sans', 'Noto Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif",
                  fontSize: "20px",
                  lineHeight: "24px",
                  fontWeight: "800",
                  margin: 0,
                }}
              >
                adrien
              </h2>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[15px] font-normal text-slate-700 dark:text-[#dbdee1]">
                3ke6
              </span>
              <div className="ml-1 flex items-center gap-[3.5px]">
                <BadgeTooltip
                  className="translate-x-4"
                  content="HypeSquad Bravery"
                >
                  <Image
                    src="/hypesquad.webp"
                    alt="HypeSquad"
                    width={20}
                    height={20}
                    unoptimized
                    className="cursor-pointer"
                  />
                </BadgeTooltip>

                <BadgeTooltip
                  content={
                    <div className="flex flex-col">
                      <span>Originally known as</span>
                      <span>Adrien_A4#4226</span>
                    </div>
                  }
                >
                  <Image
                    src="/oldusername.webp"
                    alt="Legacy Username"
                    width={20}
                    draggable={false}
                    height={20}
                    unoptimized
                    className="cursor-pointer"
                  />
                </BadgeTooltip>

                <BadgeTooltip content="Completed a Quest">
                  <Image
                    src="/quests.webp"
                    alt="Quest"
                    width={20}
                    draggable={false}
                    height={20}
                    unoptimized
                    className="cursor-pointer"
                  />
                </BadgeTooltip>

                <div className="group relative">
                  <Image
                    src="/meadow.webp"
                    alt="Meadow"
                    width={20}
                    draggable={false}
                    height={20}
                    unoptimized
                    className="cursor-pointer"
                  />
                  <div className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <div className="flex items-center gap-3 rounded-[8px] border border-slate-200 bg-white p-3 whitespace-nowrap text-slate-900 shadow-2xl dark:border-white/5 dark:bg-[#282a2f] dark:text-white">
                      <div className="relative h-10 w-10 shrink-0">
                        <Image
                          src="/meadow2.svg"
                          alt="Meadow Online"
                          fill
                          draggable={false}
                          unoptimized
                        />
                      </div>
                      <div className="flex flex-col pr-1">
                        <span className="text-[14px] leading-tight font-bold text-slate-900 dark:text-[#f2f3f5]">
                          Last Meadow Online
                        </span>
                        <span className="text-[13px] leading-tight font-medium text-slate-500 dark:text-[#949ba4]">
                          Level 60 Reached
                        </span>
                      </div>
                    </div>
                    <div className="absolute top-[calc(100%-1px)] left-1/2 h-0 w-0 -translate-x-1/2 border-t-[6px] border-r-[6px] border-l-[6px] border-t-slate-200 border-r-transparent border-l-transparent dark:border-t-[#282a2f]" />
                  </div>
                </div>

                <div className="group relative">
                  <Image
                    src="/orbs.webp"
                    alt="Orbs"
                    width={20}
                    draggable={false}
                    height={20}
                    unoptimized
                    className="cursor-pointer"
                  />
                  <div className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <div className="flex min-w-55 flex-col items-center gap-1 rounded-[16px] border border-slate-200 bg-white p-7 whitespace-nowrap text-slate-900 shadow-2xl dark:border-white/5 dark:bg-[#282a2f] dark:text-white">
                      <div className="relative mb-2 h-24 w-24">
                        <Image
                          src="/orbs.webp"
                          alt="Orbs"
                          fill
                          unoptimized
                          draggable={false}
                        />
                      </div>
                      <span className="text-[15px] font-bold tracking-wide text-slate-500 dark:text-[#949ba4]">
                        Orbs
                      </span>
                      <span className="text-[28px] leading-tight font-black tracking-tight text-slate-900 dark:text-white">
                        Apprentice
                      </span>
                    </div>
                    <div className="absolute top-[calc(100%-1px)] left-1/2 h-0 w-0 -translate-x-1/2 border-t-[6px] border-r-[6px] border-l-[6px] border-t-slate-200 border-r-transparent border-l-transparent dark:border-t-[#282a2f]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex flex-col gap-1 rounded-[1px] border-l-4 border-slate-400 pl-3 dark:border-[#4e5058]">
              <div className="flex items-center gap-1.5">
                <Image
                  src="https://flagcdn.com/w40/ps.png"
                  alt="PS"
                  width={24}
                  draggable={false}
                  height={24}
                  unoptimized
                />
                <span className="text-[14px] font-bold text-slate-400 dark:text-[#949ba4]">
                  /
                </span>
                <Image
                  src="https://flagcdn.com/w40/jo.png"
                  alt="JO"
                  width={24}
                  draggable={false}
                  height={24}
                  unoptimized
                />
              </div>
              <Link
                href="https://ad.is-a.dev/"
                target="_blank"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setShowLeaving(true)
                }}
                className="text-[15px] text-[#0068d9] hover:underline dark:text-[#00a8fc]"
              >
                https://ad.is-a.dev/
              </Link>
            </div>
          </div>

          {showLeaving && (
            <LeavingDialog onClose={() => setShowLeaving(false)} />
          )}

          <div className="flex items-center justify-between rounded-[8px] bg-slate-100 px-3 py-2.5 dark:bg-[#282a2f]">
            <span className="text-[12px] font-bold text-slate-900 dark:text-[#f2f3f5]">
              Game Collection
            </span>
            <div className="flex items-center gap-1.5">
              <div className="h-8 w-8 overflow-hidden rounded-lg">
                <Image
                  src="/roblox.png"
                  alt="Roblox"
                  width={32}
                  height={32}
                  draggable={false}
                  className="object-cover"
                />
              </div>
              <div className="h-8 w-8 overflow-hidden rounded-lg">
                <Image
                  src="/furry.png"
                  alt="Game"
                  width={32}
                  height={32}
                  draggable={false}
                  className="object-cover"
                />
              </div>
              <div className="h-8 w-8 overflow-hidden rounded-lg">
                <Image
                  src="/feet.png"
                  alt="Game"
                  width={32}
                  height={32}
                  draggable={false}
                  className="object-cover"
                />
              </div>
              <div className="h-8 w-8 overflow-hidden rounded-lg">
                <Image
                  src="/femboy.png"
                  alt="Game"
                  width={32}
                  height={32}
                  draggable={false}
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {primaryActivity && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-[12px] font-bold tracking-wider text-slate-900 uppercase dark:text-white">
                  Playing
                </h3>
                <MoreHorizontal
                  size={18}
                  className="cursor-pointer text-slate-500 hover:text-slate-900 dark:text-[#b5bac1] dark:hover:text-white"
                />
              </div>
              <div className="group relative flex gap-4 overflow-hidden rounded-[12px] bg-slate-100 p-4 dark:bg-[#303338]">
                <div className="relative h-16 w-16 shrink-0">
                  {primaryActivity.assets?.large_image && (
                    <Image
                      src={
                        primaryActivity.assets.large_image.includes(
                          "mp:external"
                        )
                          ? primaryActivity.assets.large_image.replace(
                              /.*?mp:external\/.*\/https\//,
                              "https://"
                            )
                          : `https://cdn.discordapp.com/app-assets/${primaryActivity.application_id}/${primaryActivity.assets.large_image}.png`
                      }
                      draggable={false}
                      alt="Activity"
                      fill
                      className="rounded-[10px] object-cover"
                    />
                  )}
                  {primaryActivity.assets?.small_image && (
                    <div className="absolute -right-1.5 -bottom-1.5 z-10 h-7 w-7 rounded-full bg-white p-0.5 dark:bg-[#111214]">
                      <Image
                        src={
                          primaryActivity.assets.small_image.includes(
                            "mp:external"
                          )
                            ? primaryActivity.assets.small_image.replace(
                                /.*?mp:external\/.*\/https\//,
                                "https://"
                              )
                            : `https://cdn.discordapp.com/app-assets/${primaryActivity.application_id}/${primaryActivity.assets.small_image}.png`
                        }
                        draggable={false}
                        alt="Small"
                        fill
                        className="rounded-full"
                      />
                    </div>
                  )}
                </div>
                <div className="flex min-w-0 flex-col justify-center">
                  <span className="truncate text-[15px] font-bold text-slate-900 dark:text-white">
                    {primaryActivity.name}
                  </span>
                  <span className="truncate text-[14px] leading-tight text-slate-700 dark:text-[#dbdee1]">
                    {primaryActivity.details}
                  </span>
                  <span className="truncate text-[14px] leading-tight text-slate-700 dark:text-[#dbdee1]">
                    {primaryActivity.state}
                  </span>
                  {elapsed && (
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <Gamepad2 size={16} className="text-[#23a55a]" />
                      <span className="text-[13px] font-bold text-[#23a55a]">
                        {elapsed}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="mt-1 flex gap-5 px-1">
            <RiGithubFill
              size={34}
              className="cursor-pointer text-slate-700 transition-colors hover:text-slate-900 dark:text-[#dbdee1] dark:hover:text-white"
            />
            <div className="relative h-8.5 w-8.5 cursor-pointer opacity-80 transition-opacity hover:opacity-100">
              <RiPlaystationFill
                size={34}
                className="cursor-pointer text-slate-700 transition-colors hover:text-slate-900 dark:text-[#dbdee1] dark:hover:text-white"
              />
            </div>
          </div>

          {selectedGif && (
            <div className="relative mb-2 inline-block w-32 overflow-hidden rounded-[8px]">
              <Image
                src={selectedGif.url}
                alt={selectedGif.title}
                width={128}
                height={96}
                unoptimized
                className="h-24 w-32 object-cover"
              />
              <button
                onClick={() => setSelectedGif(null)}
                className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
                aria-label="Remove GIF"
              >
                <X size={12} />
              </button>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault()
              setMessage("")
              setSelectedGif(null)
              onClose()
              window.open(
                "https://discord.com/users/718185533460840450",
                "_blank"
              )
            }}
            className="relative"
          >
            <Input
              placeholder="Message @adrien"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="h-10 w-full rounded-[8px] border border-slate-300 bg-white px-3.5 text-[14px] text-slate-800 placeholder:text-slate-400 focus-visible:ring-0 dark:border-none dark:bg-[#111214] dark:text-[#dbdee1] dark:placeholder:text-[#949ba4]"
            />
            <div className="absolute top-1/2 right-3 flex -translate-y-1/2 items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  const next = !gifPickerOpen
                  setGifPickerOpen(next)
                  onGifPickerChange?.(next)
                }}
                className={`cursor-pointer rounded-[3px] bg-slate-700/10 px-1 py-0.5 text-[11px] leading-tight font-bold transition-colors hover:text-slate-900 dark:bg-[#dbdee1]/10 dark:text-[#dbdee1] dark:hover:text-white ${
                  gifPickerOpen
                    ? "text-slate-900 dark:text-white"
                    : "text-slate-700 dark:text-[#dbdee1]"
                }`}
              >
                GIF
              </button>
              <div className="group/tooltip relative flex items-center">
                <Gift
                  size={20}
                  className="cursor-pointer text-slate-700 transition-colors hover:text-slate-900 dark:text-[#dbdee1] dark:hover:text-white"
                />
                <div className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 translate-y-1 opacity-0 transition-all duration-150 group-hover/tooltip:translate-y-0 group-hover/tooltip:opacity-100">
                  <div className="w-52 -translate-x-5 rounded-md bg-white p-3 text-center text-[13px] leading-snug text-slate-900 shadow-2xl ring-1 ring-black/10 dark:bg-[#1e1f22] dark:text-[#dbdee1] dark:ring-black/50">
                    <p className="mt-0.5 text-accent-foreground dark:text-[#949ba4]">
                      Upgrade your friends! Gift them awesome chat perks with
                      Nitro. (DM&apos;s open :)
                    </p>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-white dark:border-t-[#1e1f22]" />
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

      <AnimatePresence>
        {gifPickerOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 380, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
            className="shrink-0 overflow-hidden border-l border-slate-200 dark:border-[#2b2d31]"
          >
            <div className="h-full w-95">
              <GifPicker
                open={true}
                onClose={() => {
                  setGifPickerOpen(false)
                  onGifPickerChange?.(false)
                }}
                onSelect={(gif) => {
                  setSelectedGif(gif)
                  setGifPickerOpen(false)
                  onGifPickerChange?.(false)
                }}
                onEmoji={(emoji) => {
                  setMessage((m) => m + emoji)
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function DiscordProfileModal({
  children,
}: {
  children: React.ReactNode
}) {
  const [lanyard, setLanyard] = useState<LanyardPresence | null>(null)
  const [open, setOpen] = useState(false)
  const userId = "718185533460840450"

  useEffect(() => {
    let ws: WebSocket | null = null
    let heartbeatInterval: ReturnType<typeof setInterval>
    let reconnectTimer: ReturnType<typeof setTimeout>
    let intentionalClose = false

    const connect = () => {
      intentionalClose = false
      ws = new WebSocket("wss://api.lanyard.rest/socket")

      ws.onopen = () => {}

      ws.onmessage = (event) => {
        const data = JSON.parse(event.data)

        if (data.op === 1) {
          heartbeatInterval = setInterval(() => {
            ws?.send(JSON.stringify({ op: 3 }))
          }, data.d.heartbeat_interval)

          ws?.send(
            JSON.stringify({
              op: 2,
              d: {
                subscribe_to_id: userId,
              },
            })
          )
          return
        }

        if (
          data.op === 0 &&
          (data.t === "INIT_STATE" || data.t === "PRESENCE_UPDATE")
        ) {
          setLanyard(data.d)
        }
      }

      ws.onclose = () => {
        clearInterval(heartbeatInterval)
        if (!intentionalClose) {
          reconnectTimer = setTimeout(() => {
            connect()
          }, 3000)
        }
      }

      ws.onerror = () => {
        ws?.close()
      }
    }

    connect()

    return () => {
      intentionalClose = true
      clearInterval(heartbeatInterval)
      clearTimeout(reconnectTimer)
      ws?.close()
    }
  }, [userId])

  const status = lanyard?.discord_status || "offline"
  const customStatus = lanyard?.activities?.find(
    (activity) => activity.type === 4
  )?.state
  const activities = (lanyard?.activities || []).filter(
    (activity) => activity.type !== 4
  )

  const [gifExpanded, setGifExpanded] = useState(false)

  const handleGifPickerChange = useCallback((isOpen: boolean) => {
    setGifExpanded(isOpen)
  }, [])

  return (
    <DropdownMenu
      open={open}
      onOpenChange={(v) => {
        setOpen(v)
        if (!v) setGifExpanded(false)
      }}
    >
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent
        className="z-50 rounded-xl border-0 bg-transparent p-0 text-slate-900 shadow-2xl transition-[width] duration-200 ease-[cubic-bezier(0.25,1,0.5,1)] dark:text-white"
        style={{ width: gifExpanded ? 720 : 340 }}
        side="right"
        sideOffset={5}
        alignOffset={-280}
        align="start"
        avoidCollisions={false}
      >
        {lanyard ? (
          <CompactProfile
            status={status}
            customStatus={customStatus}
            activities={activities}
            onClose={() => setOpen(false)}
            onGifPickerChange={handleGifPickerChange}
          />
        ) : (
          <div className="flex h-112.5 w-85 items-center justify-center rounded-[16px] bg-white dark:bg-[#1e1f22]">
            <div className="flex flex-col items-center gap-4">
              <Loader size="sm" />
              <p className="font-medium text-slate-500 dark:text-[#949ba4]">
                Fetching profile data...
              </p>
            </div>
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

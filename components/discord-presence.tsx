"use client"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface LanyardActivityAssets {
  large_image?: string
  large_text?: string
  small_image?: string
  small_text?: string
}

interface LanyardActivity {
  application_id?: string
  name: string
  state?: string
  details?: string
  assets?: LanyardActivityAssets
  type: number
}

interface LanyardUser {
  id: string
  username: string
  discriminator: string
  avatar: string | null
}

interface LanyardData {
  data?: {
    discord_user: LanyardUser
    discord_status: "online" | "idle" | "dnd" | "offline"
    activities: LanyardActivity[]
    active_on_discord_mobile: boolean
  }
}

export default function DiscordPresence() {
  const userId = "718185533460840450"
  const [presence, setPresence] = useState<LanyardData | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number | undefined>(undefined)

  useEffect(() => {
    let ws: WebSocket | null = null
    let heartbeatInterval: ReturnType<typeof setInterval>
    let reconnectTimer: ReturnType<typeof setTimeout>
    let subscribed = false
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
          setPresence({ data: data.d })
          if (!subscribed) {
            subscribed = true
            setIsLoaded(true)
          }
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
  }, [])

  useLayoutEffect(() => {
    const el = contentRef.current
    if (!el) return

    const updateHeight = () => setHeight(el.getBoundingClientRect().height)
    updateHeight()

    const ro = new ResizeObserver(updateHeight)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { discord_user, discord_status, activities, active_on_discord_mobile } =
    presence?.data || {}
  const activity = activities?.find((a) => a.type === 0 || a.type === 2) ?? null

  const statusColors = {
    online: "bg-[#479a6d]",
    idle: "bg-[#2e263f]",
    dnd: "bg-[#ce3853]",
    offline: "bg-[#817796]",
  }

  const statusDisplay = {
    online: "Online",
    idle: "Idle",
    dnd: "Do Not Disturb",
    offline: "Offline",
  }

  const avatarSrc = discord_user?.avatar
    ? `https://cdn.discordapp.com/avatars/${discord_user.id}/${discord_user.avatar}.png?size=128`
    : `/pfp.webp`

  return (
    <motion.div
      animate={{ height }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group pointer-events-auto w-full overflow-hidden"
    >
      <div ref={contentRef} className="relative w-full">
        <AnimatePresence mode="popLayout" initial={false}>
          {!isLoaded || !presence?.data ? (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, position: "absolute", top: 0, left: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex w-full flex-col justify-start"
            >
              <div className="mb-2 flex items-center gap-4">
                <div className="h-9.5 w-9.5 shrink-0 rounded-full bg-foreground/10" />
                <div className="flex flex-1 flex-col gap-1.5">
                  <div className="h-3 w-20 rounded bg-foreground/10" />
                  <div className="h-2 w-12 rounded bg-foreground/10" />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-4 rounded-[18px] bg-foreground/3 p-5">
                <div className="h-10.5 w-10.5 shrink-0 rounded-lg bg-foreground/10" />
                <div className="flex flex-1 flex-col gap-1.5">
                  <div className="h-2.5 w-24 rounded bg-foreground/10" />
                  <div className="h-2 w-20 rounded bg-foreground/10" />
                  <div className="h-2 w-16 rounded bg-foreground/10" />
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, position: "absolute", top: 0, left: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex w-full flex-col justify-start"
            >
              <div className="mb-2 flex items-center gap-4">
                <div className="relative select-none">
                  <Image
                    src={avatarSrc}
                    alt="Discord Avatar"
                    width={38}
                    height={38}
                    draggable={false}
                    className="rounded-full shadow-sm"
                  />
                  {active_on_discord_mobile ? (
                    <div className="absolute -right-3 -bottom-3 z-12 h-8 w-8">
                      <Image
                        key={discord_status}
                        src={
                          discord_status === "dnd" ? "/dnd.png" : "/online.png"
                        }
                        alt="Mobile Status"
                        width={50}
                        height={50}
                        draggable={false}
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <span
                      className={cn(
                        "absolute right-0 bottom-0 flex h-3 w-3 items-center justify-center rounded-full border border-card",
                        discord_status === "idle" && "ring-1 ring-[#313338]",
                        statusColors[discord_status ?? "offline"]
                      )}
                    >
                      {discord_status === "dnd" && (
                        <div className="h-0.5 w-1.5 rounded-[1px] bg-black" />
                      )}
                      {discord_status === "idle" && (
                        <Image
                          src="/idle.png"
                          alt="Idle"
                          width={40}
                          height={40}
                          draggable={false}
                        />
                      )}
                      {discord_status === "offline" && (
                        <div className="h-1.5 w-1.5 rounded-full bg-card" />
                      )}
                    </span>
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <h2 className="truncate text-[13px] leading-tight font-semibold text-foreground/90">
                    @{discord_user?.username}
                  </h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[10px] font-medium text-foreground/50 capitalize transition-colors duration-500 select-none group-hover:text-foreground/80">
                    {statusDisplay[discord_status ?? "offline"]}
                  </p>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {activity && (
                  <motion.div
                    key="activity-drawer"
                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                    animate={{ height: "auto", opacity: 1, marginTop: 12 }}
                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                    transition={{
                      height: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: 0.3, ease: "easeOut" },
                      marginTop: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                    }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center gap-4 rounded-[18px] bg-foreground/3 p-5 transition-all duration-300 hover:bg-foreground/5">
                      {activity.assets?.large_image ? (
                        <Image
                          src={
                            activity.assets.large_image.startsWith(
                              "mp:external"
                            )
                              ? activity.assets.large_image.replace(
                                  "mp:external/",
                                  "https://media.discordapp.net/external/"
                                )
                              : `https://cdn.discordapp.com/app-assets/${activity.application_id}/${activity.assets.large_image}.png`
                          }
                          alt={activity.assets.large_text || "Activity"}
                          width={42}
                          height={42}
                          draggable={false}
                          className="shrink-0 rounded-lg border border-border/10"
                        />
                      ) : (
                        <div className="flex h-10.5 w-10.5 shrink-0 items-center justify-center rounded-lg bg-foreground/10">
                          <span className="text-[11px] text-foreground/50">
                            ?
                          </span>
                        </div>
                      )}
                      <div className="flex min-w-0 flex-col justify-center gap-0.5">
                        <p className="truncate text-[11px] leading-tight font-bold text-foreground/80">
                          {activity.name}
                        </p>
                        {activity.details && (
                          <p className="truncate text-[10px] leading-tight text-foreground/50 transition-colors duration-500 group-hover:text-foreground/80">
                            {activity.details}
                          </p>
                        )}
                        {activity.state && (
                          <p className="truncate text-[10px] leading-tight text-foreground/40 transition-colors duration-500 group-hover:text-foreground/70">
                            {activity.state}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

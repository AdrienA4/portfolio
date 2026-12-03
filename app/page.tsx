"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ActivityCard } from "@/components/activity-card"
import { getActivity, getAvatar, getDecoration, getStatus } from "@/lib/lanyard"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { Badges } from "@/components/badges"
import { ProfileSkeleton } from "@/components/profile-skeleton"
import { Section } from "@/components/section"
import { CopyButton } from "@/components/ui/copy-button"
import { StatusDot } from "@/components/ui/status-dot"
import { ProfileLogo } from "@/components/profile-logo"
import { useLanyard } from "@/hooks/use-lanyard"
import { Bio } from "@/components/bio"
import { devices, projects, socials } from "@/lib/profile"
import { ThemedImage } from "@/components/themed-image"
import { BatteryTooltip } from "@/components/battery-tooltip"
import { ProjectShowcase } from "@/components/projects-hover"
import { ClanTag } from "@/components/clan-tag"
import { useEffect, useState } from "react"
const USER_ID = "705914720716062751"

export default function Page() {
  const data = useLanyard(USER_ID)
  const user = data?.discord_user ?? null
  const status = data ? getStatus(data) : null
  const decoration = user ? getDecoration(user) : null
  const activity = data ? getActivity(data) : null
  const [showActivity, setShowActivity] = useState(false)

  useEffect(() => {
    if (!user || !status || !activity) {
      setShowActivity(false)
      return
    }

    const timeout = setTimeout(() => {
      setShowActivity(true)
    }, 750)

    return () => clearTimeout(timeout)
  }, [user, status, activity])
  return (
    <motion.div
      className="flex min-h-svh items-center justify-center bg-background px-4 py-16 text-foreground"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <AnimatePresence mode="wait">
        {user && status ? (
          <motion.div
            key="profile"
            className="flex w-full max-w-lg flex-col gap-5"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4">
              <div className="relative size-14 shrink-0">
                <Image
                  src={getAvatar(user)}
                  alt={user.username}
                  width={56}
                  height={56}
                  unoptimized
                  draggable={false}
                  className="size-14 rounded-full object-cover select-none"
                />
                {decoration && (
                  <Image
                    src={decoration}
                    alt=""
                    width={68}
                    height={68}
                    unoptimized
                    draggable={false}
                    className="pointer-events-none absolute top-1/2 left-1/2 size-[121%] max-w-none -translate-x-1/2 -translate-y-1/2 select-none"
                  />
                )}
                <StatusDot status={status} />
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <h1 className="font-serif text-xl leading-none font-medium tracking-tight text-foreground select-none">
                    {user.global_name ?? user.username}
                  </h1>
                  {user.primary_guild?.tag && (
                    <ClanTag
                      tag={user.primary_guild.tag}
                      guildId={user.primary_guild.identity_guild_id}
                      badge={user.primary_guild.badge}
                    />
                  )}
                  <CopyButton value={user.username} />
                </div>

                <div className="flex items-center gap-1.5 select-none">
                  <span className="text-sm text-muted-foreground">
                    {user.username}
                  </span>
                  <Badges user={user} />
                </div>
              </div>
            </div>
            <Bio />
            <AnimatePresence initial={false}>
              {showActivity && activity && (
                <motion.div
                  key="activity"
                  className="mx-auto w-full max-w-[300px] min-w-0 items-center justify-center overflow-hidden"
                  initial={{ height: 0, opacity: 0, y: 12, marginTop: -20 }}
                  animate={{ height: "auto", opacity: 1, y: 0, marginTop: 0 }}
                  exit={{ height: 0, opacity: 0, y: 12, marginTop: -20 }}
                  transition={{
                    height: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.35 },
                    y: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                    marginTop: { duration: 0.4 },
                  }}
                >
                  <ActivityCard activity={activity} />
                </motion.div>
              )}
            </AnimatePresence>
            <Section title="my stuff">
              <ul className="flex flex-col gap-2">
                {devices.map((device) => (
                  <li
                    key={device.name}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="flex items-center gap-2 text-foreground/80">
                      {device.logo && (
                        <ProfileLogo
                          logo={device.logo}
                          fallback={device.name}
                        />
                      )}
                      {device.battery ? (
                        <BatteryTooltip battery={device.battery}>
                          {device.name}
                        </BatteryTooltip>
                      ) : (
                        device.name
                      )}
                    </span>

                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      {device.icon && (
                        <ThemedImage
                          src={device.icon.src}
                          size={device.icon.size ?? 14}
                          className={cn(
                            "object-contain",
                            device.icon.className
                          )}
                        />
                      )}
                      {device.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="projects">
              <ProjectShowcase projects={projects}>
                <ul className="flex flex-col gap-3">
                  {projects.map((project, index) => (
                    <li
                      key={project.name}
                      data-project-index={index}
                      className="relative"
                    >
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 text-sm"
                      >
                        {project.logo && (
                          <ProfileLogo
                            logo={project.logo}
                            fallback={project.name}
                          />
                        )}
                        <span className="flex flex-col gap-0.5">
                          <span className="font-medium text-foreground/90 group-hover:underline">
                            {project.name}
                          </span>
                          <span className="text-muted-foreground">
                            {project.description.map((part, index) =>
                              typeof part === "string" ? (
                                <span key={index}>{part}</span>
                              ) : (
                                <span key={index} className="whitespace-nowrap">
                                  {typeof part.icon === "string" ? (
                                    <Image
                                      src={part.icon}
                                      alt=""
                                      aria-hidden
                                      width={14}
                                      height={14}
                                      unoptimized
                                      className="mr-1 inline-block size-3.5 object-contain align-[-0.15em]"
                                    />
                                  ) : (
                                    <part.icon
                                      aria-hidden
                                      className="mr-1 inline-block size-3.5 align-[-0.15em] text-foreground"
                                    />
                                  )}
                                  {part.name}
                                </span>
                              )
                            )}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </ProjectShowcase>
            </Section>

            <footer className="flex items-center justify-between border-t border-border pt-5">
              <span className="font-mono text-xs text-muted-foreground">
                @{user.username}
              </span>

              <div className="flex items-center gap-3">
                {socials.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </footer>
          </motion.div>
        ) : (
          <motion.div
            key="skeleton"
            className="flex w-full justify-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <ProfileSkeleton />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

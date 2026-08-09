"use client"

import { motion } from "framer-motion"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import Image from "next/image"
import { SiGithub, SiDiscord, SiRoblox, SiLeetcode } from "react-icons/si"

export default function ContactPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4 md:p-5 lg:p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="w-full max-w-2xl overflow-hidden rounded-[24px] border border-border bg-card p-4 shadow-2xl md:p-8"
      >
        <div className="mb-8 flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center">
            {/* free space too lazy */}
          </div>
        </div>
        <div className="flex items-center justify-center rounded-full select-none">
          <Image
            src="/pfp.webp"
            draggable={false}
            className="rounded-full border-2 border-border shadow-lg shadow-black/10"
            alt="Contact"
            width={200}
            height={200}
          />
        </div>
        <p className="translate-y-5 justify-center items-center flex text-xl leading-tight font-black tracking-tight text-slate-900 dark:text-white">
          Adrien
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <TooltipProvider delayDuration={200}>
            {[
              {
                icon: SiGithub,
                href: "https://github.com/AdrienA4",
                label: "GitHub",
              },
              {
                icon: SiDiscord,
                href: "https://discord.com/users/718185533460840450",
                label: "Discord",
              },
              {
                icon: SiRoblox,
                href: "https://www.roblox.com/users/479580010/profile",
                label: "Roblox",
              },
              {
                icon: SiLeetcode,
                href: "https://leetcode.com/u/GFWlSYQMfz/",
                label: "LeetCode",
              },
            ].map(({ icon: Icon, href, label }) => (
              <Tooltip key={label}>
                <TooltipTrigger asChild>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-card transition-all duration-300 hover:scale-110 hover:border-foreground/30 hover:bg-foreground/5"
                  >
                    <Icon className="text-xl text-foreground/60 transition-colors group-hover:text-foreground" />
                  </a>
                </TooltipTrigger>
                <TooltipContent side="top">{label}</TooltipContent>
              </Tooltip>
            ))}
          </TooltipProvider>
        </div>
      </motion.div>
    </div>
  )
}

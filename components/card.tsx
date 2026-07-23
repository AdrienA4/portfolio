"use client"
import { cn } from "@/lib/utils"

interface CardProps {
  children: React.ReactNode
  className?: string
}

export default function Card({ children, className }: CardProps) {
  return (
    <div className="relative inline-block">
      <div
        className={cn(
          "relative z-10 w-[320px] overflow-hidden rounded-[26px] border border-black/10 bg-white p-5 shadow-lg shadow-black/5 dark:border-white/[0.07] dark:bg-[#111113] dark:shadow-[0_1px_0_rgba(255,255,255,0.04)_inset,0_20px_40px_-20px_rgba(0,0,0,0.6)]",
          className
        )}
      >
        <div className="pointer-events-none absolute -top-16 -left-16 h-40 w-40 rounded-full bg-black/2 blur-3xl dark:bg-white/4" />
        <div className="relative">{children}</div>
      </div>
    </div>
  )
}

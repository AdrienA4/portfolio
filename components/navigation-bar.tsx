"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useOnClickOutside } from "usehooks-ts"
import { cn } from "@/lib/utils"
import { LucideIcon, Folder, Briefcase, Mail, User } from "lucide-react"
import { useRouter, usePathname } from "next/navigation"

interface Tab {
  title: string
  icon: LucideIcon
  type?: never
}

interface Separator {
  type: "separator"
  title?: never
  icon?: never
}

type TabItem = Tab | Separator

interface ExpandableTabsProps {
  tabs: TabItem[]
  className?: string
  activeColor?: string
  selected?: number | null
  onChange?: (index: number | null) => void
}

const buttonVariants = {
  initial: {
    gap: 0,
    paddingLeft: ".5rem",
    paddingRight: ".5rem",
  },
  animate: (isSelected: boolean) => ({
    gap: isSelected ? ".5rem" : 0,
    paddingLeft: isSelected ? "1rem" : ".5rem",
    paddingRight: isSelected ? "1rem" : ".5rem",
  }),
}

const spanVariants = {
  initial: { width: 0, opacity: 0 },
  animate: { width: "auto", opacity: 1 },
  exit: { width: 0, opacity: 0 },
}

const transition = {
  delay: 0.1,
  type: "spring" as const,
  bounce: 0,
  duration: 0.6,
}

export function ExpandableTabs({
  tabs,
  className,
  activeColor = "text-primary",
  selected: controlledSelected,
  onChange,
}: ExpandableTabsProps) {
  const [internalSelected, setInternalSelected] = React.useState<number | null>(
    controlledSelected ?? null
  )
  const outsideClickRef = React.useRef<HTMLDivElement>(null!)

  const selected =
    controlledSelected !== undefined ? controlledSelected : internalSelected

  useOnClickOutside(outsideClickRef, () => {
    if (controlledSelected === undefined) {
      setInternalSelected(null)
    }
    onChange?.(null)
  })

  const handleSelect = (index: number) => {
    if (controlledSelected === undefined) {
      setInternalSelected(index)
    }
    onChange?.(index)
  }

  const Separator = () => (
    <div className="mx-1 h-6 w-[1.2px] bg-border" aria-hidden="true" />
  )

  return (
    <div
      ref={outsideClickRef}
      className={cn(
        "flex flex-wrap items-center gap-2 rounded-2xl border bg-background p-1 shadow-sm",
        className
      )}
    >
      {tabs.map((tab, index) => {
        if (tab.type === "separator") {
          return <Separator key={`separator-${index}`} />
        }

        const Icon = tab.icon
        return (
          <motion.button
            key={`tab-${index}`}
            variants={buttonVariants}
            initial={false}
            animate="animate"
            custom={selected === index}
            onClick={() => handleSelect(index)}
            transition={transition}
            className={cn(
              "relative flex items-center rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-300",
              selected === index
                ? cn("bg-muted", activeColor)
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon size={20} />
            <AnimatePresence initial={false}>
              <motion.span
                variants={spanVariants}
                initial="initial"
                animate={selected === index ? "animate" : "exit"}
                transition={transition}
                className="overflow-hidden"
              >
                {tab.title}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        )
      })}
    </div>
  )
}

const NAV_ITEMS = [
  { icon: User, title: "About", href: "/" },
  { icon: Folder, title: "Projects", href: "/projects" },
  { icon: Briefcase, title: "Experience", href: "/experience" },
  { icon: Mail, title: "Contact", href: "/contact" },
]

export default function NavigationBar() {
  const router = useRouter()
  const pathname = usePathname()
  const selectedIndex = NAV_ITEMS.findIndex((item) => item.href === pathname)

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.3,
      }}
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
    >
      <ExpandableTabs
        tabs={NAV_ITEMS}
        selected={selectedIndex !== -1 ? selectedIndex : null}
        onChange={(index) => {
          if (index !== null) {
            router.push(NAV_ITEMS[index].href)
          }
        }}
      />
    </motion.nav>
  )
}

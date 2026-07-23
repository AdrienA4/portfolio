"use client"

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"
import { AnimatePresence, motion } from "framer-motion"

const techData: Record<string, { description: string; year: string }> = {
  React: {
    description: "A JavaScript library for building user interfaces",
    year: "2013",
  },
  "Next.js": {
    description: "The React Framework for the Web",
    year: "2016",
  },
  TypeScript: {
    description: "JavaScript with syntax for types",
    year: "2012",
  },
  JavaScript: {
    description: "The programming language of the Web",
    year: "1995",
  },
  "Tailwind CSS": {
    description: "A utility-first CSS framework",
    year: "2017",
  },
  "Framer Motion": {
    description: "A production-ready motion library for React",
    year: "2018",
  },
  "Node.js": {
    description: "JavaScript runtime built on Chrome's V8 engine",
    year: "2009",
  },
  Express: {
    description: "Fast, unopinionated web framework for Node.js",
    year: "2010",
  },
  Gin: {
    description: "A web framework written in Go",
    year: "2014",
  },
  MongoDB: {
    description: "A document-oriented NoSQL database",
    year: "2009",
  },
  SQLite: {
    description: "A lightweight, serverless SQL database engine",
    year: "2000",
  },
  Supabase: {
    description: "An open source Firebase alternative",
    year: "2019",
  },
  "Discord.js": {
    description: "A powerful library for Discord bots",
    year: "2015",
  },
  Electron: {
    description: "Build cross-platform desktop apps with web technologies",
    year: "2013",
  },
  Rust: {
    description: "A language empowering everyone to build reliable software",
    year: "2015",
  },
  "C++": {
    description: "A high-performance systems programming language",
    year: "1985",
  },
  Go: {
    description: "Simple, reliable, and efficient software",
    year: "2009",
  },
  Docker: {
    description: "Platform to build, ship, and run applications in containers",
    year: "2013",
  },
  Python: {
    description:
      "A high-level programming language known for its readability and versatility",
    year: "1991",
  },
}

type PreviewItem = {
  type: "tech"
  name?: string
  icon?: React.ReactNode
  color?: string
  description?: string
  year?: string
  url?: string
}

type Ctx = {
  onEnterTech: (
    techName: string,
    e: React.MouseEvent,
    icon?: React.ReactNode,
    color?: string
  ) => void
  onMove: (e: React.MouseEvent) => void
  onLeave: () => void
}

const HoverContext = createContext<Ctx | null>(null)

export function HoverPreviewProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [active, setActive] = useState<PreviewItem | null>(null)
  const [show, setShow] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const leaveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const animFrameRef = useRef<number | null>(null)
  const targetPos = useRef({ x: 0, y: 0 })
  const currentPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
      if (leaveTimeoutRef.current) clearTimeout(leaveTimeoutRef.current)
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t

  const startLerp = useCallback(() => {
    const animate = () => {
      const dx = targetPos.current.x - currentPos.current.x
      const dy = targetPos.current.y - currentPos.current.y
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
        currentPos.current = { ...targetPos.current }
        setPos({ ...targetPos.current })
        animFrameRef.current = null
        return
      }
      currentPos.current = {
        x: lerp(currentPos.current.x, targetPos.current.x, 0.25),
        y: lerp(currentPos.current.y, targetPos.current.y, 0.25),
      }
      setPos({ ...currentPos.current })
      animFrameRef.current = requestAnimationFrame(animate)
    }
    animFrameRef.current = requestAnimationFrame(animate)
  }, [])

  const updatePos = useCallback(
    (e: React.MouseEvent) => {
      const w = 320
      const h = 120

      let x = e.clientX - w / 2
      let y = e.clientY - h - 20

      if (x < 20) x = 20
      if (x + w > window.innerWidth) x = window.innerWidth - w - 20
      if (y < 20) y = e.clientY + 20

      targetPos.current = { x, y }
      if (!animFrameRef.current) {
        currentPos.current = { x, y }
        setPos({ x, y })
        startLerp()
      }
    },
    [startLerp]
  )

  const onEnterTech = useCallback(
    (
      techName: string,
      e: React.MouseEvent,
      icon?: React.ReactNode,
      color?: string
    ) => {
      if (leaveTimeoutRef.current) {
        clearTimeout(leaveTimeoutRef.current)
        leaveTimeoutRef.current = null
      }
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
      }

      updatePos(e)

      const techInfo = techData[techName]
      if (techInfo) {
        setActive({
          type: "tech",
          name: techName,
          icon,
          color,
          description: techInfo.description,
          year: techInfo.year,
        })
        hoverTimeoutRef.current = setTimeout(() => {
          setShow(true)
        }, 300)
      }
    },
    [updatePos]
  )

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (!show) return
      updatePos(e)
    },
    [show, updatePos]
  )

  const onLeave = useCallback(() => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
      hoverTimeoutRef.current = null
    }
    setShow(false)
    leaveTimeoutRef.current = setTimeout(() => {
      setActive(null)
    }, 250)
  }, [])

  return (
    <HoverContext.Provider value={{ onEnterTech, onMove, onLeave }}>
      {children}

      <AnimatePresence>
        {active && (
          <motion.div
            key="preview"
            style={{
              position: "fixed",
              left: pos.x,
              top: pos.y,
              transformOrigin: "center center",
              pointerEvents: "none",
              zIndex: 9999,
            }}
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{
              opacity: show ? 1 : 0,
              scale: show ? 1 : 0.95,
              y: show ? 0 : 8,
            }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{
              duration: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="overflow-hidden rounded-xl border border-border/50 bg-popover shadow-2xl"
          >
            {active.type === "tech" && (
              <div className="flex w-80 flex-col gap-3 p-5">
                <div className="flex items-center gap-4">
                  <div className={`text-4xl ${active.color}`}>
                    {active.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg font-semibold text-foreground">
                      {active.name}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      Since {active.year}
                    </span>
                  </div>
                </div>
                <span className="text-sm leading-relaxed text-muted-foreground">
                  {active.description}
                </span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </HoverContext.Provider>
  )
}

export function HoverTech({
  techName,
  children,
  icon,
  color,
  url,
}: {
  techName: string
  children: React.ReactNode
  icon?: React.ReactNode
  color?: string
  url?: string
}) {
  const ctx = useContext(HoverContext)
  if (!ctx) {
    return url ? (
      <a href={url} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ) : (
      <>{children}</>
    )
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={(e) =>
        ctx.onEnterTech(techName, e, icon, color)
      }
      onMouseMove={ctx.onMove}
      onMouseLeave={ctx.onLeave}
      className="inline-flex"
    >
      {children}
    </a>
  )
}

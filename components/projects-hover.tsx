"use client"

import Image from "next/image"
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react"
import type { Project } from "@/lib/profile"
import { cn } from "@/lib/utils"

function getPreviewImage(project: Project) {
  try {
    const url = new URL(project.href)
    if (url.hostname !== "github.com") return project.preview ?? null

    const [owner, repository] = url.pathname
      .split("/")
      .filter(Boolean)
      .slice(0, 2)

    if (!owner || !repository) return project.preview ?? null

    return `https://opengraph.githubassets.com/1/${owner}/${repository.replace(/\.git$/, "")}`
  } catch {
    return project.preview ?? null
  }
}

export function ProjectShowcase({
  projects,
  children,
}: {
  projects: Project[]
  children: ReactNode
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number | null>(null)
  const targetPositionRef = useRef({ x: 0, y: 0 })
  const smoothPositionRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (hoveredIndex === null) return

    const animate = () => {
      const target = targetPositionRef.current
      const current = smoothPositionRef.current
      current.x += (target.x - current.x) * 0.15
      current.y += (target.y - current.y) * 0.15

      const container = containerRef.current
      const preview = previewRef.current
      if (container && preview) {
        const rect = container.getBoundingClientRect()
        preview.style.left = `${rect.left}px`
        preview.style.top = `${rect.top}px`
        preview.style.transform = `translate3d(${current.x + 20}px, ${current.y - 100}px, 0)`
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)
    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [hoveredIndex])

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return

    targetPositionRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }
  }

  const handlePointerOver = (event: PointerEvent<HTMLDivElement>) => {
    if (!(event.target instanceof Element)) return

    const item = event.target.closest<HTMLElement>("[data-project-index]")
    if (!item || !containerRef.current?.contains(item)) return

    const index = Number(item.dataset.projectIndex)
    if (Number.isInteger(index)) setHoveredIndex(index)
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onPointerOver={handlePointerOver}
      onPointerLeave={() => setHoveredIndex(null)}
      className="relative w-full"
    >
      <div
        ref={previewRef}
        className="pointer-events-none fixed z-50 overflow-hidden rounded-xl shadow-2xl"
        style={{
          opacity: hoveredIndex === null ? 0 : 1,
          scale: hoveredIndex === null ? 0.8 : 1,
          transition:
            "opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), scale 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div className="relative aspect-[1200/630] w-[280px] overflow-hidden rounded-xl bg-secondary">
          {projects.map((project, index) => {
            const previewImage = getPreviewImage(project)

            return (
              <div
                key={project.name}
                className={cn(
                  "absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out",
                  hoveredIndex === index
                    ? "scale-100 opacity-100"
                    : "scale-105 opacity-0 blur-sm"
                )}
              >
                {previewImage && (
                  <Image
                    src={previewImage}
                    alt={`${project.name} preview`}
                    width={1200}
                    height={630}
                    unoptimized
                    draggable={false}
                    className="absolute inset-0 size-full object-cover"
                  />
                )}
              </div>
            )
          })}
          <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
        </div>
      </div>
      {children}
    </div>
  )
}

"use client"

import type React from "react"
import {
  useState,
  useRef,
  useEffect,
  useSyncExternalStore,
  createContext,
  useContext,
} from "react"
import { createPortal } from "react-dom"
import Image from "next/image"

export interface PreviewItem {
  image?: string
  title?: string
  subtitle?: string
  fallbackColor?: string
  width?: number
  height?: number
}

interface Position {
  x: number
  y: number
  placement: "above" | "below"
}

interface HoverContextValue {
  activePreview: PreviewItem | null
  isVisible: boolean
  handleHoverStart: (key: string, e: React.MouseEvent) => void
  handleHoverEnd: () => void
}

const HoverContext = createContext<HoverContextValue | null>(null)

function useHoverContext() {
  const ctx = useContext(HoverContext)
  if (!ctx) throw new Error("HoverLink must be used within HoverPreview")
  return ctx
}

export function HoverLink({
  previewKey,
  onClick,
  children,
}: {
  previewKey: string
  onClick?: () => void
  children: React.ReactNode
}) {
  const { handleHoverStart, handleHoverEnd } = useHoverContext()

  return (
    <span
      className="hover-link"
      onMouseEnter={(e) => handleHoverStart(previewKey, e)}
      onMouseLeave={handleHoverEnd}
      onClick={onClick}
    >
      {children}
    </span>
  )
}

function PreviewCard({
  data,
  position,
  isVisible,
  compact,
  cardRef,
}: {
  data: PreviewItem | null
  position: Position
  isVisible: boolean
  compact?: boolean
  cardRef: React.RefObject<HTMLDivElement | null>
}) {
  if (!data) return null

  return (
    <div
      ref={cardRef}
      className={`preview-card ${position.placement} ${isVisible ? "visible" : ""} ${compact ? "compact" : ""}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      <div className="preview-card-inner">
        {data.image ? (
          <Image
            src={data.image}
            alt={data.title ?? ""}
            width={data.width ?? 280}
            height={data.height ?? 160}
            className="preview-card-image"
          />
        ) : (
          <div
            className="preview-card-fallback"
            style={{ background: data.fallbackColor ?? "#333" }}
          >
            {data.title?.charAt(0) ?? "?"}
          </div>
        )}
        {data.title && <div className="preview-card-title">{data.title}</div>}
        {data.subtitle && (
          <div className="preview-card-subtitle">{data.subtitle}</div>
        )}
      </div>
    </div>
  )
}

const CARD_WIDTH_DEFAULT = 300
const GAP = 12

export function HoverPreview({
  items,
  children,
  compact,
}: {
  items: Record<string, PreviewItem>
  children: React.ReactNode
  compact?: boolean
}) {
  const CARD_WIDTH = compact ? 220 : CARD_WIDTH_DEFAULT
  const [activePreview, setActivePreview] = useState<PreviewItem | null>(null)
  const [position, setPosition] = useState<Position>({
    x: 0,
    y: 0,
    placement: "above",
  })
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  useEffect(() => {
    Object.entries(items).forEach(([, data]) => {
      if (!data.image) return
      const img = new window.Image()
      img.crossOrigin = "anonymous"
      img.src = data.image
    })
  }, [items])

  function handleHoverStart(key: string, e: React.MouseEvent) {
    const rect = e.currentTarget.getBoundingClientRect()
    const estimatedCardHeight = compact ? 180 : 220

    let x = rect.left + rect.width / 2
    const halfWidth = CARD_WIDTH / 2
    if (x - halfWidth < 16) x = 16 + halfWidth
    if (x + halfWidth > window.innerWidth - 16)
      x = window.innerWidth - 16 - halfWidth

    const placement: Position["placement"] =
      rect.top < estimatedCardHeight + GAP ? "below" : "above"
    const y = placement === "above" ? rect.top - GAP : rect.bottom + GAP

    setActivePreview(items[key])
    setPosition({ x, y, placement })
    setIsVisible(true)
  }

  function handleHoverEnd() {
    setIsVisible(false)
  }

  return (
    <HoverContext.Provider
      value={{
        activePreview,
        isVisible,
        handleHoverStart,
        handleHoverEnd,
      }}
    >
      <style>{styles}</style>
      {children}
      {isClient &&
        createPortal(
          <PreviewCard
            data={activePreview}
            position={position}
            isVisible={isVisible}
            compact={compact}
            cardRef={cardRef}
          />,
          document.body
        )}
    </HoverContext.Provider>
  )
}

const styles = `
  .hover-link {
    cursor: pointer;
    position: relative;
    display: inline;
    transition: color 0.3s ease;
  }

  .hover-link::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 1.5px;
    background: currentColor;
    opacity: 0.5;
    transition: width 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }

  .hover-link:hover::after {
    width: 100%;
  }

  .preview-card {
    position: fixed;
    pointer-events: none;
    z-index: 1000;
    opacity: 0;
    transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
    will-change: transform, opacity;
  }

  .preview-card.above {
    transform: translate(-50%, -100%) translateY(6px) scale(0.95);
    transform-origin: bottom center;
  }
  .preview-card.above.visible {
    transform: translate(-50%, -100%) translateY(-4px) scale(1);
  }

  .preview-card.below {
    transform: translate(-50%, 0) translateY(-6px) scale(0.95);
    transform-origin: top center;
  }
  .preview-card.below.visible {
    transform: translate(-50%, 0) translateY(4px) scale(1);
  }

  .preview-card.visible {
    opacity: 1;
  }

  .preview-card-inner {
    background: var(--card, #1a1a1a);
    border-radius: 16px;
    padding: 8px;
    box-shadow:
      0 25px 50px -12px rgba(0, 0, 0, 0.8),
      0 0 0 1px var(--border, rgba(255, 255, 255, 0.1));
    overflow: hidden;
    backdrop-filter: blur(10px);
  }

  .preview-card-image {
    width: 280px;
    height: auto;
    border-radius: 10px;
    display: block;
  }

  .preview-card-fallback {
    width: 280px;
    height: 160px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3rem;
    font-weight: 700;
    color: #fff;
    font-family: 'Syne', sans-serif;
    user-select: none;
  }

  .preview-card-title {
    padding: 12px 8px 8px;
    font-size: 0.85rem;
    color: var(--foreground, #fff);
    font-weight: 600;
    font-family: 'Syne', sans-serif;
  }

  .preview-card-subtitle {
    padding: 0 8px 8px;
    font-size: 0.75rem;
    color: var(--muted-foreground, #666);
  }

  .preview-card.compact .preview-card-inner {
    padding: 6px;
  }

  .preview-card.compact .preview-card-image {
    width: 200px;
  }

  .preview-card.compact .preview-card-fallback {
    width: 200px;
    height: 120px;
    font-size: 2rem;
  }
`

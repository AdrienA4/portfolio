import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence, type Variants } from "framer-motion"
import { Search, TrendingUp } from "lucide-react"
import Loader from "@/components/ui/spinner"

export type GifItem = { id: number | string; title: string; url: string }

const MAX_GIFS = 6

const shortcuts = [
  { id: "trending", label: "Trending GIFs", query: "" },
  { id: "hello", label: "hello", query: "hello" },
  { id: "lol", label: "lol", query: "lol" },
  { id: "love", label: "love", query: "love" },
  { id: "birthday", label: "happy birthday", query: "happy birthday" },
]

const emojis = [
  { id: "grinning", emoji: "😀", name: "grinning" },
  { id: "joy", emoji: "😂", name: "joy" },
  { id: "rofl", emoji: "🤣", name: "rofl" },
  { id: "wink", emoji: "😉", name: "wink" },
  { id: "blush", emoji: "😊", name: "blush" },
  { id: "sunglasses", emoji: "😎", name: "sunglasses" },
  { id: "heart_eyes", emoji: "😍", name: "heart_eyes" },
  { id: "kissing_heart", emoji: "😘", name: "kissing_heart" },
  { id: "thinking", emoji: "🤔", name: "thinking" },
  { id: "disappointed", emoji: "😞", name: "disappointed" },
  { id: "sob", emoji: "😭", name: "sob" },
  { id: "angry", emoji: "😠", name: "rage" },
  { id: "skull", emoji: "💀", name: "skull" },
  { id: "fire", emoji: "🔥", name: "fire" },
  { id: "100", emoji: "💯", name: "100" },
  { id: "partying", emoji: "🥳", name: "partying_face" },
  { id: "eyes", emoji: "👀", name: "eyes" },
  { id: "wave", emoji: "👋", name: "wave" },
  { id: "oncoming_fist", emoji: "👊", name: "oncoming_fist" },
  { id: "thumbsup", emoji: "👍", name: "thumbsup" },
  { id: "heart", emoji: "❤️", name: "heart" },
  { id: "pray", emoji: "🙏", name: "pray" },
  { id: "white_check_mark", emoji: "✅", name: "white_check_mark" },
  { id: "star", emoji: "⭐", name: "star" },
]

const tileVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.15 } },
}

function Tooltip({
  emoji,
  name,
  description,
}: {
  emoji: string
  name: string
  description: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      className="relative flex w-64 items-center gap-3 rounded-lg bg-slate-200 p-3 shadow-2xl ring-1 ring-black/10 dark:bg-[#35373c] dark:ring-black/50"
    >
      <span className="flex h-16 w-16 shrink-0 items-center justify-center text-5xl leading-none">
        {emoji}
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <span className="truncate text-[15px] font-bold text-slate-900 dark:text-white">
          :{name}:
        </span>
        <span className="text-[13px] leading-snug text-slate-600 dark:text-[#b5bac1]">
          {description}
        </span>
      </div>
      <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-slate-200 dark:border-t-[#35373c]" />
    </motion.div>
  )
}

type Tab = "GIFs" | "Stickers" | "Emoji"

export default function GifPicker({
  open,
  onClose,
  onSelect,
  onEmoji,
}: {
  open: boolean
  onClose: () => void
  onSelect: (gif: GifItem) => void
  onEmoji?: (emoji: string) => void
}) {
  const [tab, setTab] = useState<Tab>("GIFs")
  const [query, setQuery] = useState("")
  const [debouncedQuery, setDebouncedQuery] = useState("")
  const [gifs, setGifs] = useState<GifItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [page, setPage] = useState(1)
  const [nonce, setNonce] = useState(0)
  const [hoverEmoji, setHoverEmoji] = useState<(typeof emojis)[number] | null>(
    null
  )
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const gridRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setError(false)
      setLoading(true)
      setPage(1)
      setDebouncedQuery(query)
      setNonce((n) => n + 1)
    }, 350)
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [query])

  useEffect(() => {
    const controller = new AbortController()

    const params = new URLSearchParams({
      page: String(page),
      per_page: String(MAX_GIFS),
    })
    if (debouncedQuery) params.set("query", debouncedQuery)

    fetch(`/api/klipy?${params}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed")
        return res.json()
      })
      .then((data) => {
        setGifs(
          (data.gifs as GifItem[]).map((g) => ({
            id: g.id,
            title: g.title,
            url: g.url,
          }))
        )
        if (gridRef.current && page === 1) gridRef.current.scrollTop = 0
      })
      .catch((err) => {
        if (err.name === "AbortError") return
        setError(true)
        setGifs([])
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [debouncedQuery, page, nonce])

  if (!open) return null

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-lg bg-white shadow-2xl ring-1 ring-black/10 dark:bg-[#2b2d31] dark:ring-black/40">
      <div className="flex items-center gap-1 px-3 pt-3">
        {(["GIFs", "Stickers", "Emoji"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              tab === t
                ? "bg-[#f2f3f5] text-slate-900 dark:bg-[#404249] dark:text-white"
                : "text-slate-500 hover:bg-slate-200 hover:text-slate-900 dark:text-[#949ba4] dark:hover:bg-[#35373c] dark:hover:text-[#dbdee1]"
            }`}
          >
            {t}
          </button>
        ))}
        <button
          onClick={onClose}
          className="ml-auto flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:text-[#949ba4] dark:hover:bg-[#35373c] dark:hover:text-[#dbdee1]"
          aria-label="Close GIF picker"
        >
          ✕
        </button>
      </div>

      {tab === "GIFs" ? (
        <>
          <div className="px-3 pt-3">
            <div className="flex items-center gap-2 rounded-md border border-slate-300 bg-[#f2f3f5] px-3 py-2 focus-within:ring-1 focus-within:ring-[#5865f2] dark:border-[#1e1f22] dark:bg-[#1e1f22]">
              <Search
                size={16}
                className="shrink-0 text-slate-500 dark:text-[#949ba4]"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Klipy"
                className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-[#dbdee1] dark:placeholder:text-[#6d6f78]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 px-3 pt-3">
            {shortcuts.map((s) => (
              <button
                key={s.id}
                onClick={() => setQuery(s.query)}
                className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                  (s.query || "trending") === (debouncedQuery || "trending")
                    ? "bg-[#5865f2] text-white"
                    : "bg-slate-200 text-slate-600 hover:bg-slate-300 hover:text-slate-900 dark:bg-[#1e1f22] dark:text-[#949ba4] dark:hover:bg-[#35373c] dark:hover:text-[#dbdee1]"
                }`}
              >
                {s.id === "trending" && <TrendingUp size={12} />}
                {s.label}
              </button>
            ))}
          </div>

          <div
            ref={gridRef}
            data-lenis-prevent
            onScroll={() => {
              const el = gridRef.current
              if (!el || loading) return
              if (el.scrollTop + el.clientHeight >= el.scrollHeight - 24) {
                setPage((p) => p + 1)
                el.scrollTop = 0
              }
            }}
            className="grid min-h-0 flex-1 grid-cols-2 gap-2 overflow-y-auto p-3"
          >
            {loading && (
              <div className="col-span-2 flex items-center justify-center py-12">
                <Loader size="s" color="#949ba4" />
              </div>
            )}

            {!loading &&
              gifs.map((gif) => (
                <motion.button
                  key={gif.id}
                  variants={tileVariants}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelect(gif)}
                  className="group relative h-24 overflow-hidden rounded-md bg-slate-100 dark:bg-[#1e1f22]"
                  style={{
                    backgroundImage: `url(${gif.url})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
                  {gif.title && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-1 bg-linear-to-t from-black/80 to-transparent px-2 py-1.5 text-left text-[11px] font-medium text-white opacity-0 transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100">
                      {gif.title}
                    </div>
                  )}
                </motion.button>
              ))}

            {!loading && !error && gifs.length === 0 && (
              <div className="col-span-2 py-8 text-center text-sm text-slate-500 dark:text-[#6d6f78]">
                No GIFs found
              </div>
            )}
          </div>
        </>
      ) : tab === "Stickers" ? (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
          <div>
            <p className="text-[15px] font-semibold text-slate-900 dark:text-white">
              No stickers yet
            </p>
          </div>
        </div>
      ) : (
        <div
          data-lenis-prevent
          className="grid min-h-0 flex-1 grid-cols-4 gap-1 overflow-y-auto p-3"
        >
          {emojis.map((e) => (
            <div
              key={e.id}
              onMouseEnter={() => setHoverEmoji(e)}
              onMouseLeave={() => setHoverEmoji(null)}
              className="relative flex items-center justify-center"
            >
              <button
                onClick={() => onEmoji?.(e.emoji)}
                className="flex items-center justify-center rounded-md py-2 text-3xl transition-colors hover:bg-slate-200 dark:hover:bg-[#35373c]"
              >
                <span className="leading-none">{e.emoji}</span>
              </button>
              <div className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-2 -translate-x-1/2">
                <AnimatePresence>
                  {hoverEmoji?.id === e.id && (
                    <Tooltip
                      emoji={e.emoji}
                      name={e.name}
                      description="A default emoji. You can use this emoji everywhere on Discord."
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

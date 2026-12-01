"use client"

import { useState, useSyncExternalStore } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import { ExternalLink, X } from "lucide-react"
import { useTheme } from "next-themes"

export default function LeavingDialog({
  onClose,
  width = "w-110",
  height,
}: {
  onClose?: () => void
  width?: string
  height?: string
}) {
  const [open, setOpen] = useState(true)
  const [trusted, setTrusted] = useState(false)
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
  const { resolvedTheme } = useTheme()
  const dark = resolvedTheme === "dark"
  const url = "ad.is-a.dev"

  const close = () => {
    setOpen(false)
    window.setTimeout(() => onClose?.(), 250)
  }

  const visit = () => {
    window.open(`https://${url}`, "_blank", "noopener")
    close()
  }

  if (!mounted) return null

  return createPortal(
    <div
      className={`${dark ? "dark" : ""} pointer-events-none fixed inset-0 z-100 flex min-h-screen items-center justify-center transition-colors duration-300`}
    >
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              className="pointer-events-auto fixed inset-0 bg-black/60 dark:bg-black/70"
            />

            <motion.div
              key="dialog"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 10 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              role="dialog"
              aria-modal="true"
              className={`pointer-events-auto fixed z-10 max-w-[92vw] overflow-hidden rounded-lg bg-white shadow-2xl dark:bg-[#313338] ${width} ${height || ""}`}
            >
              <div className="flex items-start justify-between px-6 pt-5 pb-4">
                <h2 className="text-xl font-semibold text-[#060607] dark:text-[#f2f3f5]">
                  Leaving Discord
                </h2>
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={close}
                  aria-label="Close"
                  className="grid h-10 w-10 translate-x-3 -translate-y-3 place-items-center rounded-lg text-[#4e5058] transition-colors hover:bg-[#e3e5e8] dark:text-[#b5bac1] dark:hover:bg-[#1e1f22]"
                >
                  <X size={26} />
                </motion.button>
              </div>

              <div className="px-6 pb-5">
                <p className="text-[15px] leading-snug text-[#4e5058] dark:text-[#b5bac1]">
                  This link is taking you to the following website
                </p>

                <div className="mt-4 flex items-center gap-2 rounded-md border border-[#e3e5e8] bg-[#f2f3f5] px-4 py-3 dark:border-[#1e1f22] dark:bg-[#1e1f22]">
                  <ExternalLink
                    size={16}
                    className="shrink-0 text-[#4e5058] dark:text-[#949ba4]"
                  />
                  <span className="truncate text-sm text-[#4e5058] dark:text-[#b5bac1]">
                    https://
                    <span className="font-semibold text-[#060607] dark:text-[#f2f3f5]">
                      {url}
                    </span>
                    /
                  </span>
                </div>

                <label className="mt-4 flex cursor-pointer items-center gap-2.5 select-none">
                  <span className="relative flex h-4.5 w-4.5 items-center justify-center">
                    <input
                      type="checkbox"
                      checked={trusted}
                      onChange={(e) => setTrusted(e.target.checked)}
                      className="peer sr-only"
                    />

                    <span className="h-4.5 w-4.5 rounded-[4px] border-2 border-[#80848e] bg-transparent transition-colors peer-checked:border-[#5865f2] peer-checked:bg-[#5865f2] dark:border-[#80848e]" />
                    <motion.svg
                      viewBox="0 0 12 10"
                      className="pointer-events-none absolute inset-0 m-auto h-3 w-3"
                      initial={false}
                      animate={{
                        opacity: trusted ? 1 : 0,
                        scale: trusted ? 1 : 0.5,
                      }}
                      transition={{ duration: 0.15 }}
                    >
                      <path
                        d="M1 5L4.5 8.5L11 1"
                        fill="none"
                        stroke="white"
                        strokeWidth="2.5"
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                      />
                    </motion.svg>
                  </span>
                  <span className="text-sm text-[#4e5058] select-none dark:text-[#b5bac1]">
                    Trust{" "}
                    <span className="font-semibold text-[#060607] dark:text-[#f2f3f5]">
                      {url}
                    </span>{" "}
                    links from now on
                  </span>
                </label>
              </div>

              <div className="flex justify-end gap-2 bg-[#f2f3f5] px-6 py-4 dark:bg-[#2b2d31]">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={close}
                  className="flex-1 rounded-md bg-transparent px-8 py-2 text-sm font-medium text-[#313338] transition-colors hover:bg-[#e3e5e8] dark:text-[#dbdee1] dark:hover:bg-[#35373c]"
                >
                  Go Back
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={visit}
                  className="flex-1 rounded-md bg-[#5865f2] px-8 py-2 text-sm font-medium text-white transition-colors hover:bg-[#4752c4]"
                >
                  Visit Site
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>,
    document.body
  )
}

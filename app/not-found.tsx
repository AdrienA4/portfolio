"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"

function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [reverse, setReverse] = useState(false)

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2000)
      return () => clearTimeout(timeout)
    }

    const timeout = setTimeout(
      () => {
        if (subIndex === 0 && reverse) {
          setReverse(false)
          setIndex((prev) => (prev + 1) % words.length)
        } else {
          setSubIndex((prev) => prev + (reverse ? -1 : 1))
        }
      },
      subIndex === 0 && reverse ? 80 : reverse ? 40 : 80
    )

    return () => clearTimeout(timeout)
  }, [subIndex, index, reverse, words])

  return (
    <span className="inline-block min-h-[1.2em]">
      {words[index].substring(0, subIndex)}
      <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-foreground/40 align-middle" />
    </span>
  )
}

export default function NotFound() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4 md:p-5 lg:p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="w-full max-w-2xl overflow-hidden rounded-[24px] border border-border bg-card p-4 shadow-2xl md:p-8"
      >
        <Image
          src="/pfp.webp"
          alt="pfp"
          width={240}
          height={240}
          className="rounded-full justify-center border-2 border-border items-center mx-auto shadow-[0_10px_30px_-5px_rgba(0,0,0,0.4)]"
          draggable={false}
        />
        <div className="text-center mt-6">
          <h1 className="text-4xl font-bold text-foreground">where u goin son</h1>
          <p className="text-foreground/60 translate-y-1.5"><Typewriter words={["not t'day lil bro", "fancy going back to the homepage?", "why's bro still here "]} /></p>
          <Button
            variant="default"
            className="mt-10"
            size="lg"
            onClick={() => window.location.href = "/"}
          >
            <Home className="mr-1" /> Go back home
          </Button>
        </div>
      </motion.div>
    </div>
  )
}

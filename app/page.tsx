"use client"

import Card from "@/components/card"
import DiscordPresence from "@/components/discord-presence"
import { HoverPreview, HoverLink } from "@/components/hover-link"
import { motion, AnimatePresence, Variants } from "framer-motion"
import Image from "next/image"
import { SiTypescript, SiReact, SiGo } from "react-icons/si"

import { useState, useEffect } from "react"
const blurIn: Variants = {
  hidden: { opacity: 0, y: 50, filter: "blur(20px) saturate(0.3)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px) saturate(1)",
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
}

const introContainerVars: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
  exit: {
    opacity: 0,
    y: -30,
    scale: 1.04,
    filter: "blur(22px) saturate(0)",
    transition: { duration: 0.55, ease: [0.4, 0, 0.8, 0] },
  },
}

export default function Home() {
  const [phase, setPhase] = useState<"intro" | "main">("intro")

  useEffect(() => {
    const mainT = setTimeout(() => setPhase("main"), 760)
    return () => clearTimeout(mainT)
  }, [])

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-background p-5 lg:p-8">
      <div className="flex flex-1 flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <motion.div
              key="intro"
              variants={introContainerVars}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col items-center gap-4 md:flex-row md:gap-6"
            >
              <motion.div variants={blurIn}>
                <Image
                  src="/pfp.webp"
                  alt="Adrien"
                  width={200}
                  height={200}
                  draggable={false}
                  className="h-28 w-28 rounded-full border-2 border-border shadow-lg shadow-black/10 duration-300 select-none hover:scale-105 md:h-50 md:w-50"
                />
              </motion.div>

              <motion.div variants={blurIn}>
                <h1 className="flex items-center gap-3 font-sans text-2xl font-extrabold text-foreground md:text-4xl">
                  Hey, I&apos;m Adrien
                  <motion.span
                    initial={{ rotate: 0 }}
                    animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.5,
                      repeatDelay: 1,
                      ease: "easeInOut",
                    }}
                    className="inline-block origin-bottom-right select-none"
                  >
                    👋
                  </motion.span>
                </h1>
              </motion.div>
            </motion.div>
          )}

          {phase === "main" && (
            <motion.div
              key="main"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex w-full max-w-6xl flex-col gap-6 md:flex-row"
            >
              <div className="flex-1">
                <motion.div
                  initial={{ opacity: 0, y: 30, filter: "blur(16px) saturate(0.4)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px) saturate(1)" }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                >
                  <h1 className="flex items-center -translate-y-1 gap-3 font-sans text-lg font-extrabold text-foreground md:text-4xl">
                    Sup, I&apos;m Adrien
                    <motion.span
                      initial={{ rotate: 0 }}
                      animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        repeatDelay: 1,
                        ease: "easeInOut",
                      }}
                      className="inline-block -translate-y-1 origin-bottom-right select-none"
                    >
                      👋
                    </motion.span>
                  </h1>
                  <p className="text-foreground/60">
                    Full Stack Developer
                  </p>
                  <HoverPreview
                    items={{
                      typescript: {
                        fallbackColor: "#3178C6",
                        image: "/typescriptlang.org.png"
                      },
                      react: {
                        fallbackColor: "#61DAFB",
                        image: "/react.dev.png"
                      },
                      go: {
                        fallbackColor: "#00ADD8",
                        image: "/go.dev.png"
                      },
                    }}
                  >
                    <p className="max-w-md translate-y-1 leading-relaxed text-foreground/60">
                      Hey, I&apos;m Adrien a Full Stack Developer focused on
                      <br />
                      <SiTypescript aria-label="TypeScript" className="mr-1 inline-block h-[1.25em] w-[1.25em] -translate-y-0.5 text-[#3178C6]" />
                      <HoverLink onClick={() => window.open("https://www.typescriptlang.org/", "_blank")} previewKey="typescript">TypeScript</HoverLink>,{" "}
                      <SiReact aria-label="React" className="mr-1 mx-1 -translate-y-0.5 inline-block h-[1.25em] w-[1.25em] text-[#61DAFB]" />
                      <HoverLink onClick={() => window.open("https://react.dev/", "_blank")} previewKey="react">React</HoverLink>{" "}
                      and{" "}
                      <SiGo aria-label="Golang" className="mr-1 mx-0.5 -translate-x-0.5 -translate-y-0.5 inline-block h-[1.5em] w-[1.5em] text-[#00ADD8]" />
                      <HoverLink onClick={() => window.open("https://go.dev/", "_blank")} previewKey="go">Golang</HoverLink>, building modern backend
                      and frontend systems.
                    </p>
                  </HoverPreview>
                  </motion.div>
              </div>
              <div className="shrink-0 self-center">
                <Card className="w-full md:w-[320px]">
                  <DiscordPresence />
                </Card>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Briefcase } from "lucide-react"
import { useEffect } from "react"
import {
  RiReactjsFill,
  RiNextjsFill,
  RiTailwindCssFill,
  RiSupabaseFill,
  SiTypescript,
  SiNodedotjs,
  SiFramer,
  SiMongodb,
  SiSqlite,
  SiExpress,
  SiDocker,
  SiGo,
  SiRust,
  IoLogoJavascript,
} from "@/components/icons"
import { HoverPreviewProvider, HoverTech } from "@/components/hover-preview"

type TechStack = {
  name: string
  icon: React.ReactNode
  color: string
  url: string
}

const techStacks: TechStack[] = [
  {
    name: "React",
    icon: <RiReactjsFill className="h-6 w-6" />,
    color: "text-cyan-400",
    url: "https://react.dev",
  },
  {
    name: "Next.js",
    icon: <RiNextjsFill className="h-6 w-6" />,
    color: "text-slate-900 dark:text-white",
    url: "https://nextjs.org",
  },
  {
    name: "TypeScript",
    icon: <SiTypescript className="h-6 w-6" />,
    color: "text-blue-500",
    url: "https://www.typescriptlang.org",
  },
  {
    name: "JavaScript",
    icon: <IoLogoJavascript className="h-6 w-6" />,
    color: "text-yellow-400",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    name: "Tailwind CSS",
    icon: <RiTailwindCssFill className="h-6 w-6" />,
    color: "text-cyan-400",
    url: "https://tailwindcss.com",
  },
  {
    name: "Framer Motion",
    icon: <SiFramer className="h-6 w-6" />,
    color: "text-black dark:text-white",
    url: "https://www.framer.com/motion",
  },
  {
    name: "Node.js",
    icon: <SiNodedotjs className="h-6 w-6" />,
    color: "text-green-500",
    url: "https://nodejs.org",
  },
  {
    name: "Express",
    icon: <SiExpress className="h-6 w-6" />,
    color: "text-gray-600 dark:text-gray-400",
    url: "https://expressjs.com",
  },
  {
    name: "Gin",
    icon: (
      <Image
        src="/gin.png"
        width={24}
        draggable={false}
        height={24}
        alt="gin"
      />
    ),
    color: "",
    url: "https://gin-gonic.com",
  },
  {
    name: "MongoDB",
    icon: <SiMongodb className="h-6 w-6" />,
    color: "text-green-600",
    url: "https://www.mongodb.com",
  },
  {
    name: "SQLite",
    icon: <SiSqlite className="h-6 w-6" />,
    color: "text-[#46a4dd]",
    url: "https://www.sqlite.org",
  },
  {
    name: "Supabase",
    icon: <RiSupabaseFill className="h-6 w-6" />,
    color: "text-green-600",
    url: "https://supabase.com",
  },
  {
    name: "Discord.js",
    icon: (
      <Image
        src="/Discord.js.svg"
        draggable={false}
        width={24}
        height={24}
        alt="discord.js"
      />
    ),
    color: "",
    url: "https://discord.js.org",
  },
  {
    name: "Tauri",
    icon: (
      <Image
        src="/tauri.png"
        width={24}
        draggable={false}
        height={24}
        alt="tauri"
      />
    ),
    color: "text-blue-300",
    url: "https://tauri.app",
  },
]

const currentlyLearning: TechStack[] = [
  {
    name: "Rust",
    icon: <SiRust className="h-6 w-6" />,
    color: "text-orange-500",
    url: "https://www.rust-lang.org",
  },
  {
    name: "C++",
    icon: (
      <Image
        src="/cpp.png"
        width={24}
        draggable={false}
        height={24}
        alt="c++"
      />
    ),
    color: "",
    url: "https://isocpp.org",
  },
  {
    name: "Go",
    icon: <SiGo className="h-6 w-6" />,
    color: "text-blue-400",
    url: "https://go.dev",
  },
  {
    name: "Docker",
    icon: <SiDocker className="h-6 w-6" />,
    color: "text-blue-400",
    url: "https://www.docker.com",
  },
  {
    name: "Python",
    icon: (
      <Image
        src="/py.png"
        width={24}
        draggable={false}
        height={24}
        alt="python"
      />
    ),
    color: "",
    url: "https://www.python.org",
  },
]

export default function Experience() {
  useEffect(() => {
    document.documentElement.style.overflow = "hidden"
    document.body.style.overflow = "hidden"
    document.body.style.position = "fixed"
    document.body.style.width = "100%"

    return () => {
      document.documentElement.style.overflow = ""
      document.body.style.overflow = ""
      document.body.style.position = ""
      document.body.style.width = ""
    }
  }, [])

  return (
    <HoverPreviewProvider>
      <motion.main
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-20">
          <section className="mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6 -translate-x-2 text-2xl font-semibold text-primary"
            >
              tech stack
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap gap-2"
            >
              {techStacks.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.05 + index * 0.03 }}
                >
                  <HoverTech
                    techName={tech.name}
                    icon={tech.icon}
                    color={tech.color}
                    url={tech.url}
                  >
                    <div className="group relative flex items-center gap-2 rounded-full border border-border/50 bg-background/50 px-4 py-2 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-background">
                      <span
                        className={`transition-transform duration-300 group-hover:scale-110 ${tech.color}`}
                      >
                        {tech.icon}
                      </span>
                      <span className="text-sm font-medium text-foreground/80 transition-colors group-hover:text-foreground">
                        {tech.name}
                      </span>
                    </div>
                  </HoverTech>
                </motion.div>
              ))}
            </motion.div>
          </section>

          <section className="mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mb-6 -translate-x-2 text-2xl font-semibold text-primary"
            >
              currently learning
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap gap-2"
            >
              {currentlyLearning.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                >
                  <HoverTech
                    techName={tech.name}
                    icon={tech.icon}
                    color={tech.color}
                    url={tech.url}
                  >
                    <div className="group relative flex items-center gap-2 rounded-full border border-border/50 bg-background/50 px-4 py-2 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-background">
                      <span
                        className={`transition-transform duration-300 group-hover:scale-110 ${tech.color}`}
                      >
                        {tech.icon}
                      </span>
                      <span className="text-sm font-medium text-foreground/80 transition-colors group-hover:text-foreground">
                        {tech.name}
                      </span>
                    </div>
                  </HoverTech>
                </motion.div>
              ))}
            </motion.div>
          </section>

          <section>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-6 -translate-x-5 text-2xl font-semibold text-primary"
            >
              experience
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center md:p-12"
            >
              <Briefcase className="h-10 w-10 text-muted-foreground/60" />
              <h3 className="text-xl font-medium -tracking-normal text-primary">
                No prior experience
              </h3>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                No J*b for me 😔
              </p>
            </motion.div>
          </section>
        </div>
      </motion.main>
    </HoverPreviewProvider>
  )
}

"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { UploadCloud, Box } from "lucide-react"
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
  SiElectron,
  SiDiscord,
  SiRoblox,
  SiExpress,
  SiDocker,
  SiGo,
  SiRust,
  IoLogoJavascript,
} from "@/components/icons"

type Project = {
  title: string
  description: string
  tags: string[]
  status: "Live" | "WIP"
  image: string | React.ComponentType<{ className?: string }>
  href: string
  imageClassName?: string
}

const projects: Project[] = [
  {
    title: "TouchGrass",
    description: "The fun way to expose your discord servers to your friends!",
    tags: [
      "Discord.js",
      "Supabase",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
    ],
    status: "Live",
    image: "/touchgrass.png",
    href: "https://touchgrass.giize.com",
  },
  {
    title: "untap",
    description:
      "A native touchscreen manager app built with Tauri and Next.js for maximum performance and ease of use.",
    tags: ["Discord.js", "Node.js", "Supabase", "Next.js", "Tailwind CSS"],
    status: "Live",
    image: "/untap.png",
    href: "https://github.com/mnsartawi/untap",
  },
  {
    title: "quranbuddy",
    description:
      "A native app built with Tauri and Next.js for quran listeners and readers..",
    tags: [
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "Framer Motion",
      "Rust",
      "Node.js",
      "Tauri",
    ],
    status: "Live",
    image: "https://qb.sartawi.dev/favicon.ico",
    href: "https://qb.sartawi.dev",
  },
  {
    title: "Custom CDN",
    description:
      "Custom CDN to upload files and get a ready URL from the terminal.",
    tags: ["Go", "Gin"],
    status: "Live",
    image: UploadCloud,
    href: "https://cdn.sartawi.dev/index.html",
  },
  {
    title: "Tools Site",
    description: "A personal tools site with various utilities and generators.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Discord OAuth2",
      "Roblox API",
      "Framer Motion",
    ],
    status: "Live",
    image: "https://tools.ad.is-a.dev/favicon.ico",
    href: "https://tools.ad.is-a.dev",
  },
  {
    title: "kash",
    description:
      "A multipurpose Discord bot with fun, transfer and utility commands.",
    tags: [
      "Discord.js",
      "Node.js",
      "Express",
      "Next.js",
      "Tailwind CSS",
      "SQLite",
      "TypeScript",
      "Framer Motion",
    ],
    status: "WIP",
    image: "https://kash.rweb.site/kash.png",
    href: "https://kash.rweb.site",
  },
]

function TechIcon({ name }: { name: string }) {
  const cls = "h-4 w-4"
  switch (name.toLowerCase()) {
    case "react":
      return <RiReactjsFill className={`${cls} text-cyan-400`} />
    case "typescript":
      return <SiTypescript className={`${cls} text-blue-500`} />
    case "next.js":
    case "nextjs":
      return (
        <RiNextjsFill className={`${cls} text-slate-900 dark:text-white`} />
      )
    case "node.js":
    case "nodejs":
      return <SiNodedotjs className={`${cls} text-green-500`} />
    case "tailwind css":
    case "tailwindcss":
      return <RiTailwindCssFill className={`${cls} text-cyan-400`} />
    case "gin":
      return (
        <Image
          src="/gin.png"
          width={15}
          draggable={false}
          height={15}
          alt="gin"
        />
      )
    case "framer motion":
    case "framermotion":
      return <SiFramer className={`${cls} text-black dark:text-white`} />
    case "mongodb":
      return <SiMongodb className={`${cls} text-green-600`} />
    case "sqlite":
      return <SiSqlite className={`${cls} text-blue-600`} />
    case "discord.js":
    case "discordjs":
      return (
        <Image
          src="/Discord.js.svg"
          width={20}
          draggable={false}
          height={20}
          alt="discord.js"
        />
      )
    case "express":
      return <SiExpress />
    case "javascript":
      return <IoLogoJavascript className={`${cls} text-yellow-400`} />
    case "docker":
      return <SiDocker className={`${cls} text-blue-400`} />
    case "electron":
      return <SiElectron className={`${cls} text-blue-300`} />
    case "go":
    case "golang":
      return <SiGo className={`${cls} h-5 w-5 text-blue-400`} />
    case "rust":
      return <SiRust className={`${cls} text-orange-500`} />
    case "discord oauth2":
      return <SiDiscord className={`${cls} text-blue-500`} />
    case "discord":
      return <SiDiscord className={`${cls} text-blue-500`} />
    case "tauri":
      return (
        <Image
          src="/tauri.png"
          alt="Tauri"
          width={16}
          height={16}
          draggable={false}
          className="object-contain"
        />
      )
    case "roblox api":
      return <SiRoblox className={`${cls} text-blue-500`} />
    case "roblox":
      return <SiRoblox className={`${cls} text-blue-500`} />
    case "supabase":
      return <RiSupabaseFill className={`${cls} text-green-600`} />
    default:
      return <Box className={`${cls} text-muted-foreground`} />
  }
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08 * index }}
      className="relative overflow-hidden rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:scale-[1.02] md:p-6"
    >
      <div className="flex items-start gap-4">
        <div
          className={`relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border select-none ${project.title === "TouchGrass" ? "bg-black dark:bg-transparent" : "bg-muted"}`}
        >
          {typeof project.image === "string" ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              draggable={false}
              className={`object-cover transition-transform duration-300 ${project.imageClassName ?? ""}`}
            />
          ) : (
            <project.image className="h-6 w-6 text-foreground/80" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-2">
              <button
                onClick={() => window.open(project.href, "_blank")}
                className="pressable cursor-pointer text-start text-lg font-semibold text-foreground transition-colors duration-500 select-none hover:text-foreground md:text-xl"
              >
                {project.title}
              </button>
            </div>
            <span className="shrink-0 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium whitespace-nowrap text-muted-foreground select-none">
              {project.status === "Live" ? "Live" : "WIP"}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-card px-2.5 py-1 text-xs font-medium text-slate-700 select-none md:text-sm dark:border-gray-600 dark:text-slate-200"
              >
                <TechIcon name={tag} />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function ProjectsPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-20">
        <section>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6 -translate-x-2 text-2xl font-semibold text-primary"
          >
            projects
          </motion.h2>
          <div className="grid gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </section>
      </div>
    </motion.main>
  )
}

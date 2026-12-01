import type { IconType } from "react-icons"
import { FaDiscord, FaGithub, FaTiktok, FaInstagram } from "react-icons/fa6"
import { SiNextdotjs } from "react-icons/si"

export type DescriptionPart = string | TechIcon

export type Project = {
  name: string
  description: DescriptionPart[]
  href: string
  logo?: ImageConfig
  preview?: string
}

export type ThemedSrc = string | { light: string; dark: string }

export type ImageConfig = {
  src: ThemedSrc
  size?: number
  container?: boolean
  className?: string
  imageClassName?: string
  lightClassName?: string
  darkClassName?: string
  fit?: "cover" | "contain"
}

export type Device = {
  name: string
  detail: string
  logo?: ImageConfig
  icon?: ImageConfig
  battery?: BatteryConfig
}

export type BatteryStyle = "windows" | "ios"

export type BatteryConfig = {
  id: string
  style: BatteryStyle
}

export type TechIcon = {
  name: string
  icon: IconType | string
}

export type Social = {
  name: string
  href: string
  icon: IconType
}

export const devices: Device[] = [
  {
    name: "Lenovo ThinkPad T14 Gen 2",
    detail: "Windows 11",
    battery: { id: "thinkpad", style: "windows" },
    logo: {
      src: "/t14sgen2.png",
      size: 50,
      className: "bg-transparent select-none",
      imageClassName: "scale-[1.3]",
    },
    icon: {
      src: "/windows.png",
      size: 25,
    },
  },
  {
    name: "iPhone 15 Pro Max",
    detail: "IOS 27.2.1",
    battery: { id: "iphone", style: "ios" },
    logo: {
      src: "/15pm.png",
      size: 50,
      className: "bg-transparent select-none",
    },
    icon: {
      src: "/ios27.png",
      size: 30,
    },
  },
]

export const projects: Project[] = [
  {
    name: "tahoe",
    description: [
      "A macOS 26 simulator built with ",
      { name: "Next.js", icon: SiNextdotjs },
      " 16",
    ],
    href: "https://tahoe.sartawi.dev",
    preview: "https://opengraph.githubassets.com/1/mnsartawi/tahoe",
    logo: {
      src: "/tahoe.png",
      size: 40,
      container: false,
      className: "rounded-full",
    },
  },
  {
    name: "syn",
    description: [
      "A start page built around you built with ",
      { name: "Next.js", icon: SiNextdotjs },
      " 16",
    ],
    href: "https://github.com/mnsartawi/syn",
    logo: {
      src: { light: "/syn-dark.png", dark: "/syn.png" },
      size: 40,
      darkClassName: "scale-155",
    },
  },
  {
    name: "WinSpotlight",
    description: [
      "Spotlight-style search for Windows, built with ",
      { name: "Tauri", icon: "/tauri.png" },
      " and ",
      { name: "Next.js", icon: SiNextdotjs },
    ],
    href: "https://github.com/mnsartawi/WinSpotlight",
    logo: {
      src: "/icon.png",
      size: 40,
    },
  },
]

export const socials: Social[] = [
  { name: "GitHub", href: "https://github.com/AdrienA4", icon: FaGithub },
  {
    name: "Discord",
    href: "https://discord.com/users/705914720716062751",
    icon: FaDiscord,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/v7xmhd",
    icon: FaInstagram,
  },
  { name: "TikTok", href: "https://www.tiktok.com/@m.s7v", icon: FaTiktok },
]

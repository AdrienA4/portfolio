import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Inter } from "next/font/google"
import Script from "next/script"
import { Analytics } from "@vercel/analytics/next"
import { SmoothScroll } from "@/components/smooth-scroll"
import { ThemeProvider } from "@/components/theme-provider"
import { ToggleTheme } from "@/components/ui/toggle-theme"
import { TooltipProvider } from "@/components/ui/tooltip"
import { VisitorCount } from "@/components/visitor-count"
import { cn } from "@/lib/utils"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
})

export const metadata: Metadata = {
  title: "t",
  description: "Portfolio",
  metadataBase: new URL("https://tt.is-a.dev"),
  openGraph: {
    siteName: "t",
    title: "t",
    description: "wassup",
    type: "website",
    url: "/",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#101212" },
  ],
}

// https://docs.discord.com/developers/link-previews/component-embeds
const discordEmbed = {
  component: {
    type: 17,
    accent_color: 0x5865f2,
    components: [
      {
        type: 9,
        components: [
          {
            type: 10,
            content: "# [t](https://tt.is-a.dev)\nwassup",
          },
        ],
        accessory: {
          type: 2,
          style: 5,
          url: "https://tt.is-a.dev",
          label: "Open",
        },
      },
      {
        type: 12,
        items: [
          {
            media: { url: "https://tt.is-a.dev/pfp.png" },
            description: "t's profile picture",
          },
        ],
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "font-sans antialiased",
        inter.variable,
        fontMono.variable,
        geist.variable
      )}
    >
      <head>
        <script
          id="discord:component-embed"
          type="application/json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(discordEmbed) }}
        />
      </head>
      <body className="min-h-svh" suppressHydrationWarning>
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="6725a08d-3fc5-432d-8fa9-2ed923ba5c63"
          strategy="afterInteractive"
        />
        <TooltipProvider>
          <SmoothScroll>
            <ThemeProvider>
              <div className="fixed top-4 right-4 z-50">
                <ToggleTheme />
              </div>
              <main className="min-h-svh transition-all duration-500">
                {children}
              </main>
              <span className="fixed right-4 bottom-4 z-50">
                <VisitorCount />
              </span>
            </ThemeProvider>
          </SmoothScroll>
          <Analytics />
        </TooltipProvider>
      </body>
    </html>
  )
}

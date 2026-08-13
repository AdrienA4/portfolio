import { Geist_Mono, Inter } from "next/font/google"
import { Metadata } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ToastProvider } from "@/components/ui/sonner"
import { cn } from "@/lib/utils"
import { MainContextMenu } from "@/components/main-context-menu"
import { Analytics } from "@vercel/analytics/next"
import NavigationBar from "@/components/navigation-bar"
import { SmoothScroll } from "@/components/smooth-scroll"
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
import { ToggleTheme } from "@/components/ui/toggle-theme"

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "adrien",
  description: "Portfolio",
  metadataBase: new URL("https://ad.is-a.dev"),
  openGraph: {
    title: "adrien",
    description:
      "dive into my world of fantasies yk what fuck this description",
    images: [
      {
        url: "/pfp.webp",
        width: 640,
        height: 480,
        alt: "Yazeed",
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
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body suppressHydrationWarning>
        <script defer src="https://cloud.umami.is/script.js" data-website-id="6725a08d-3fc5-432d-8fa9-2ed923ba5c63" />
        <ThemeProvider>
          <ToastProvider>
            <div className="fixed top-4 right-4 z-60">
              <ToggleTheme />
            </div>
            <MainContextMenu>
              <NavigationBar />
              <SmoothScroll>
                <main className="transition-all duration-500">{children}</main>
              </SmoothScroll>
            </MainContextMenu>
          </ToastProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

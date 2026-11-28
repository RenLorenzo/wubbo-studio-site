import type { Metadata, Viewport } from "next"
import { Inter, Instrument_Sans, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { site } from "@/config/site"

// Same pairing as algrow.online: Instrument Sans headlines, Inter body, JetBrains Mono labels.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const display = Instrument_Sans({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" })
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" })

const title = `${site.brand} · The AI pipeline for 3D Roblox-style story shorts`
const description =
  "One idea in, a finished 3D story short out. An AI film crew in Claude Code writes, voices, builds, animates, lights and captions the whole video in Blender, on your own PC."

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title,
  description,
  icons: { icon: "/media/favicon.png" },
  openGraph: {
    title,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
}

export const viewport: Viewport = {
  themeColor: "#0d0c0b",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${display.variable} ${mono.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  )
}

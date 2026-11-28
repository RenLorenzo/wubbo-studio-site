import type { Metadata, Viewport } from "next"
import { Inter, Instrument_Sans, JetBrains_Mono } from "next/font/google"
import Script from "next/script"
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

// Whop pixel (docs.whop.com/developer/ads/pixel): counts page views so the site shows up under
// Whop dashboard → Websites, and links visits to Whop purchases. Whop records checkouts and sales itself.
const whopPixel = `!function(w,d,s,u,n,a,b){if(w[n])return;a=w[n]={q:[],t:+new Date,s:[],o:u,track:function(){a.q.push([+new Date].concat([].slice.call(arguments)))},setScope:function(){a.s=[].slice.call(arguments).filter(function(x){return typeof x==="string"});a.q.push([+new Date,"setScope"].concat(a.s))},scope:function(){var c=[].slice.call(arguments);return{track:function(){a.q.push([+new Date].concat([].slice.call(arguments)).concat([{__scope:c}]))}}}};b=d.createElement(s);b.async=1;b.src=u+"/s.js";d.getElementsByTagName(s)[0].parentNode.insertBefore(b,d.getElementsByTagName(s)[0])}(window,document,"script","https://t.whop.tw","whop");
whop.setScope(${JSON.stringify(site.whopAccountId)});
whop.track("page");
if (location.pathname === "/") whop.track("view_content", { product_id: ${JSON.stringify(site.whopProductId)}, variant_id: ${JSON.stringify(site.whopPlanId)}, value: 19, currency: "USD" });`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${display.variable} ${mono.variable}`}>
      <body className="min-h-dvh">
        {children}
        {site.whopAccountId && (
          <Script id="whop-pixel" strategy="afterInteractive">
            {whopPixel}
          </Script>
        )}
      </body>
    </html>
  )
}

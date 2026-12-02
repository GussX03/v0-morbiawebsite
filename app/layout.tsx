import type { ReactNode } from "react"
import type { Metadata } from "next"
import { Figtree, Source_Serif_4 } from "next/font/google"
import { AnalyticsConsentManager } from "@/components/analytics-consent"
import { siteUrl } from "@/lib/seo-content"
import "./globals.css"

const morbiaFont = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-morbia", display: "swap" })
const morbiaDisplayFont = Source_Serif_4({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-morbia-display", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Morbia",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  verification: {
    google: "SNflDTQhYZt8u6L-S1319VL9nO-BOHKCn8AMwLlWNEk",
    other: { "msvalidate.01": "0E9801602168108BBF45B7A2D3C76E23" },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "256x256" },
      { url: "/favicon.png", type: "image/png", sizes: "256x256" },
    ],
    apple: { url: "/favicon.png", sizes: "256x256" },
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-MX" data-scroll-behavior="smooth">
      <body className={`${morbiaFont.variable} ${morbiaDisplayFont.variable}`}>
        <AnalyticsConsentManager />
        {children}
      </body>
    </html>
  )
}

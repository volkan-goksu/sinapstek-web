import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

// <CHANGE> Updated metadata for Sinapstek
export const metadata: Metadata = {
  title: "Sinapstek | Yenilikçi Elektronik Çözümler",
  description: "IoT, görüntü işleme ve elektronik tasarım alanlarında uçtan uca mühendislik hizmetleri.",
  generator: "v0.app",
  icons: {
    icon: "/images/sinapstek-20logo.png",
    apple: "/images/sinapstek-20logo.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // <CHANGE> Added dark class for dark mode only
    <html lang="tr" className="dark">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

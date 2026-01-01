/**
 * =============================================================================
 * LAYOUT BİLEŞENİ
 * =============================================================================
 * 
 * Uygulamanın kök layout bileşeni.
 * Tüm sayfalar için ortak HTML yapısı, meta bilgileri ve global stilleri içerir.
 * 
 * =============================================================================
 */

import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

// Geist font ailesi - Modern ve okunabilir tipografi
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

// Sinapstek site meta bilgileri - SEO ve sosyal medya paylaşımları için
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
    // Sadece koyu tema kullanılıyor - dark class ile aktif edilir
    <html lang="tr" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {/* Vercel Analytics - Ziyaretçi istatistikleri */}
        <Analytics />
      </body>
    </html>
  )
}


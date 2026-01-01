"use client"

/**
 * =============================================================================
 * ANA SAYFA BİLEŞENİ
 * =============================================================================
 * 
 * Web sitesinin ana giriş noktası. Sırasıyla şu bölümleri içerir:
 * - SplashScreen: Sayfa yüklenirken gösterilen animasyonlu logo ekranı
 * - Navbar: Site navigasyonu ve logo
 * - HeroSection: Ana tanıtım bölümü ve çağrı butonları
 * - SolutionsSection: Şirket çözümlerinin listelendiği bölüm
 * - AboutSection: Şirket hakkında bilgi
 * - Footer: İletişim bilgileri ve site bağlantıları
 * 
 * Splash screen bitiminde sayfa içeriği animasyonlu şekilde görünür.
 * 
 * =============================================================================
 */

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import SolutionsSection from "@/components/solutions-section"
import AboutSection from "@/components/about-section"
import Footer from "@/components/footer"
import SplashScreen from "@/components/splash-screen"

// Splash screen süresi (splash-screen.tsx ile senkronize olmalı)
const SPLASH_DURATION = 2000

export default function Home() {
  // Splash screen tamamlandı mı?
  const [splashComplete, setSplashComplete] = useState(false)

  // Splash süresi bittiğinde animasyonları tetikle
  useEffect(() => {
    const timer = setTimeout(() => {
      setSplashComplete(true)
    }, SPLASH_DURATION + 500) // Splash fade-out için 500ms ekstra

    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Sayfa yüklenirken gösterilen animasyonlu logo ekranı */}
      <SplashScreen />

      {/* Splash tamamlandıktan sonra animasyonlu görünen içerik */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: splashComplete ? 1 : 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Site navigasyonu */}
        <Navbar />

        {/* Ana tanıtım bölümü */}
        <HeroSection />

        {/* Çözümler listesi */}
        <SolutionsSection />

        {/* Şirket hakkında bilgi */}
        <AboutSection />

        {/* İletişim ve site bağlantıları */}
        <Footer />
      </motion.div>
    </main>
  )
}

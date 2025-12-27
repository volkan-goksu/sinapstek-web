"use client"

/**
 * =============================================================================
 * HERO BÖLÜMÜ BİLEŞENİ
 * =============================================================================
 * 
 * Ana sayfa tanıtım bölümü.
 * 
 * İçerik:
 * - Arka plan görseli (hero-background-wider.png) + %30-40 koyu overlay
 * - Ana başlık: "Teknolojide Sinaptik Bağlar Kurun"
 * - Alt metin: İşletme odaklı mühendislik partneri mesajı
 * - "Hizmetlerimiz" ve "İletişime Geç" butonları (smooth scroll ile)
 * 
 * =============================================================================
 */

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  /**
   * Smooth scroll ile belirtilen section'a kaydırma fonksiyonu
   * @param sectionId - Hedef bölümün ID'si (# işareti olmadan)
   */
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* Arka Plan Görseli */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/images/hero-background.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Koyu Overlay - Metin okunabilirliği için %35 karartma */}
      <div className="absolute inset-0 z-0 bg-black/35" />

      {/* Hero İçerik Bölümü - Sol tarafa hizalı */}
      <div className="relative z-10 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Ana Başlık - Yeni metin */}
            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Teknolojide{" "}
              <span className="bg-gradient-to-r from-[#4B4A94] via-[#5B8DEF] to-[#22B8CF] bg-clip-text text-transparent">
                Sinaptik Bağlar
              </span>{" "}
              Kurun
            </motion.h1>

            {/* Alt Metin - Yeni içerik */}
            <motion.p
              className="text-lg md:text-xl text-white/90 mb-10 max-w-xl text-pretty leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              İşletmenize özel elektronik tasarım ve akıllı güvenlik sistemlerinde yenilikçi mühendislik partneriniz.
            </motion.p>

            {/* Aksiyon Butonları */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              {/* Hizmetlerimiz Butonu - Solutions section'a smooth scroll */}
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#22B8CF] to-[#5B8DEF] text-white hover:opacity-90 transition-opacity px-8"
                onClick={() => scrollToSection("solutions-section")}
              >
                Hizmetlerimiz
              </Button>

              {/* İletişime Geç Butonu - Footer'a smooth scroll */}
              <Button
                size="lg"
                variant="outline"
                className="border-white/50 text-white hover:bg-white/10 px-8 bg-transparent"
                onClick={() => scrollToSection("footer")}
              >
                İletişime Geç
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Alt Kısım Gradient Overlay - Hero ve Solutions arası geçiş */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  )
}

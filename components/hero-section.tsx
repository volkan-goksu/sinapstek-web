"use client"

/**
 * =============================================================================
 * HERO BÖLÜMÜ BİLEŞENİ
 * =============================================================================
 * 
 * Ana sayfa tanıtım bölümü.
 * 
 * Yapı:
 * - 3 katmanlı overlay sistemi ile yumuşak kenar geçişleri
 * - Ana başlık: "Teknolojide Sinaptik Bağlar Kurun"
 * - Alt metin: İşletme odaklı mühendislik partneri mesajı
 * - Aksiyon butonları (smooth scroll ile)
 * 
 * Katmanlar:
 * 1. Arka plan görseli (hero-background.png) - mask ile kenar fade
 * 2. Kenar kaynaştırma overlay - görselin site arka planıyla birleşmesi
 * 3. Sol karartma overlay - yazı okunabilirliği için
 * 
 * =============================================================================
 */

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  /**
   * Smooth scroll fonksiyonu
   * Belirtilen section ID'sine yumuşak kaydırma yapar
   */
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 bg-[#020617]">

      {/* 1. KATMAN: Arka Plan Görseli */}
      {/* Mask ile kenarlar yumuşak geçişle saydam hale geliyor */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/images/hero-background.png')",
          backgroundSize: "100%",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 40%, black 60%, transparent 100%)",
          maskImage: "linear-gradient(to right, transparent 0%, black 40%, black 60%, transparent 100%)",
        }}
      />

      {/* 2. KATMAN: Kenar Kaynaştırma Overlay */}
      {/* Görselin bittiği yerleri site arka plan rengiyle boyar */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: "linear-gradient(to right, #020617 0%, transparent 35%, transparent 65%, #020617 100%)"
        }}
      />

      {/* 3. KATMAN: Sol Karartma Overlay */}
      {/* Yazıların daha iyi okunması için sol tarafı karartır */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: "linear-gradient(to right, rgba(2, 6, 23, 0.9) 0%, rgba(2, 6, 23, 0.4) 50%, transparent 100%)"
        }}
      />

      {/* Hero İçerik Bölümü */}
      <div className="relative z-10 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Ana Başlık */}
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

            {/* Alt Metin */}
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
              {/* Hizmetlerimiz Butonu */}
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#22B8CF] to-[#5B8DEF] text-white hover:opacity-90 transition-opacity px-8"
                onClick={() => scrollToSection("solutions-section")}
              >
                Hizmetlerimiz
              </Button>

              {/* İletişime Geç Butonu */}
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

      {/* Alt Kısım Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  )
}
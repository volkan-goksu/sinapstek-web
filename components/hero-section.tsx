"use client"

/**
 * =============================================================================
 * HERO BÖLÜMÜ BİLEŞENİ
 * =============================================================================
 * 
 * Ana sayfa tanıtım bölümü. Şunları içerir:
 * - Arka plan görseli (hero-background-wider.png)
 * - Ana başlık ve alt başlık
 * - "Çözümlerimiz" ve "İletişime Geç" butonları
 * - Alt kısımda gradient overlay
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
          backgroundImage: "url('/images/hero-background-wider.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Arka plan üzerinde koyu overlay - okunabilirlik için */}
      <div className="absolute inset-0 z-0 bg-background/60" />

      {/* Hero İçerik Bölümü - Sol tarafa hizalı */}
      <div className="relative z-10 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Ana Başlık */}
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6 text-balance"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <span className="bg-gradient-to-r from-[#4B4A94] via-[#5B8DEF] to-[#22B8CF] bg-clip-text text-transparent">
                Sinapstek
              </span>
            </motion.h1>

            {/* Alt Başlık */}
            <motion.p
              className="text-xl md:text-2xl text-muted-foreground mb-4 text-pretty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Yenilikçi Elektronik Çözümler
            </motion.p>

            {/* Açıklama Metni */}
            <motion.p
              className="text-lg text-muted-foreground/80 mb-10 max-w-xl text-pretty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              IoT, görüntü işleme ve elektronik tasarım alanlarında uçtan uca mühendislik hizmetleri sunuyoruz.
            </motion.p>

            {/* Aksiyon Butonları */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              {/* Çözümlerimiz Butonu - Solutions section'a smooth scroll */}
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#22B8CF] to-[#5B8DEF] text-white hover:opacity-90 transition-opacity px-8"
                onClick={() => scrollToSection("solutions-section")}
              >
                Çözümlerimiz
              </Button>

              {/* İletişime Geç Butonu - Footer'a smooth scroll */}
              <Button
                size="lg"
                variant="outline"
                className="border-[#22B8CF]/50 text-[#22B8CF] hover:bg-[#22B8CF]/10 px-8 bg-transparent"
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

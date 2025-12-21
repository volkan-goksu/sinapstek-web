"use client"

import { motion } from "framer-motion"
import HeroBackground from "./hero-background"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* New Hero Background with logo reveal animation */}
      <HeroBackground />

      {/* Hero Content - positioned left for balance with right-side logo */}
      <div className="relative z-10 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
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

            <motion.p
              className="text-xl md:text-2xl text-muted-foreground mb-4 text-pretty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Yenilikçi Elektronik Çözümler
            </motion.p>

            <motion.p
              className="text-lg text-muted-foreground/80 mb-10 max-w-xl text-pretty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              IoT, görüntü işleme ve elektronik tasarım alanlarında uçtan uca mühendislik hizmetleri sunuyoruz.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#22B8CF] to-[#5B8DEF] text-white hover:opacity-90 transition-opacity px-8"
              >
                Çözümlerimiz
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#22B8CF]/50 text-[#22B8CF] hover:bg-[#22B8CF]/10 px-8 bg-transparent"
              >
                İletişime Geç
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Gradient Overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  )
}

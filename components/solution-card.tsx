"use client"

/**
 * =============================================================================
 * ÇÖZÜM KARTI BİLEŞENİ
 * =============================================================================
 * 
 * Tek bir çözüm/hizmet kartını temsil eder.
 * 
 * Özellikler:
 * - Görsel alan (placeholder + devre deseni)
 * - Başlık ve açıklama
 * - Hover efektleri: hızlı yukarı hareket + scale derinlik
 * - Gradient border ve glow efekti
 * 
 * =============================================================================
 */

import { motion } from "framer-motion"
import { ImageIcon, ArrowRight } from "lucide-react"

interface SolutionCardProps {
  title: string
  description: string
  index: number
}

export default function SolutionCard({ title, description, index }: SolutionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      // Hover efektleri: hızlı geçiş (0.15s) ve hafif scale (derinlik efekti)
      whileHover={{
        y: -8,
        scale: 1.02,
        transition: { duration: 0.15 },
      }}
      className="group relative bg-[#0D1425] rounded-xl overflow-hidden border border-[#1E293B] hover:border-[#22B8CF]/50 transition-all duration-150 hover:shadow-lg hover:shadow-[#22B8CF]/10 w-full max-w-sm"
    >
      {/* Hover'da gradient arka plan efekti */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#22B8CF]/0 to-[#5B8DEF]/0 group-hover:from-[#22B8CF]/5 group-hover:to-[#5B8DEF]/5 transition-all duration-150" />

      {/* Kartın Üst Kısmı - Görsel Alanı */}
      <div className="relative h-44 bg-gradient-to-br from-[#0F172A] to-[#1E293B] flex items-center justify-center border-b border-[#1E293B] overflow-hidden">
        {/* Placeholder İçerik */}
        <div className="relative z-10 text-center">
          <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-[#1E293B] border border-[#2D3B50] flex items-center justify-center">
            <ImageIcon className="w-8 h-8 text-[#22B8CF]/40" />
          </div>
          <span className="text-xs text-muted-foreground/50 font-medium">Görsel Alanı</span>
        </div>

        {/* Devre deseni overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(to right, #22B8CF 1px, transparent 1px),
              linear-gradient(to bottom, #22B8CF 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Köşe aksanları */}
        <div className="absolute top-3 left-3 w-8 h-8 border-l-2 border-t-2 border-[#22B8CF]/20 rounded-tl-lg" />
        <div className="absolute bottom-3 right-3 w-8 h-8 border-r-2 border-b-2 border-[#22B8CF]/20 rounded-br-lg" />
      </div>

      {/* Kartın Alt Kısmı - İçerik */}
      <div className="relative p-6">
        {/* Kart Başlığı */}
        <h3 className="text-lg font-semibold text-[#22B8CF] mb-3 group-hover:text-[#5BC0DE] transition-colors duration-150">
          {title}
        </h3>

        {/* Kart Açıklaması */}
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 text-pretty">{description}</p>

        {/* Daha Fazla Butonu */}
        <button className="inline-flex items-center text-sm text-[#22B8CF] hover:text-foreground transition-colors group/btn">
          <span>Daha Fazla</span>
          <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform duration-150" />
        </button>
      </div>

      {/* Alt kenarda hover'da görünen gradient çizgi */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#22B8CF]/0 to-transparent group-hover:via-[#22B8CF] transition-all duration-300" />
    </motion.div>
  )
}

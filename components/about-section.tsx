"use client"

/**
 * =============================================================================
 * HAKKIMIZDA BÖLÜMÜ BİLEŞENİ
 * =============================================================================
 * 
 * Sinapstek hakkında kısa bilgi veren bölüm.
 * Şirketin vizyonu, misyonu ve değerleri hakkında genel bilgi sunar.
 * 
 * =============================================================================
 */

import { motion } from "framer-motion"
import Image from "next/image"

export default function AboutSection() {
    return (
        <section className="relative z-10 pt-20 pb-32 px-4 md:px-8 bg-[#070B14]" id="about-section">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Sol Taraf - İçerik */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
                            <span className="bg-gradient-to-r from-[#4B4A94] to-[#22B8CF] bg-clip-text text-transparent">
                                Hakkımızda
                            </span>
                        </h2>

                        <p className="text-muted-foreground text-lg leading-relaxed mb-6 text-pretty">
                            Sinapstek, elektronik tasarım ve yazılım geliştirme alanlarında uzmanlaşmış bir mühendislik şirketidir.
                            Müşterilerimize özel çözümler sunarak projelerini hayata geçirmelerine yardımcı oluyoruz.
                        </p>

                        <p className="text-muted-foreground leading-relaxed mb-8 text-pretty">
                            ATM güvenlik sistemleri danışmanlığı ve akıllı kilit ürünleri konularında sektörde öncü çözümler
                            geliştiriyoruz. Yenilikçi yaklaşımımız ve deneyimli ekibimizle müşterilerimizin güvenlik ve
                            teknoloji ihtiyaçlarını karşılıyoruz.
                        </p>

                        {/* Öne Çıkan Özellikler */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-lg bg-[#0D1425] border border-[#1E293B]">
                                <div className="text-2xl font-bold text-[#22B8CF] mb-1">10+</div>
                                <div className="text-sm text-muted-foreground">Yıllık Deneyim</div>
                            </div>
                            <div className="p-4 rounded-lg bg-[#0D1425] border border-[#1E293B]">
                                <div className="text-2xl font-bold text-[#22B8CF] mb-1">20+</div>
                                <div className="text-sm text-muted-foreground">Tamamlanan Proje</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Sağ Taraf - Logo */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex items-center justify-center"
                    >
                        <div className="relative w-64 h-64 md:w-80 md:h-80">
                            <Image
                                src="/images/sinapstek-20logo.png"
                                alt="Sinapstek Logo"
                                fill
                                className="object-contain"
                                style={{ filter: "drop-shadow(0 0 30px rgba(0, 210, 255, 0.3))" }}
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

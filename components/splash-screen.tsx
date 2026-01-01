"use client"

/**
 * =============================================================================
 * SPLASH SCREEN BİLEŞENİ
 * =============================================================================
 * 
 * Web sitesi açılışında gösterilen profesyonel yükleme ekranı.
 * 
 * Özellikler:
 * - 2.5 saniye görünür kalır, ardından fade-out ile kaybolur
 * - Merkezdeki Sinapstek logosu sabit durur
 * - Logonun etrafında mavi-turkuaz-mor gradyan renkli dönen halka animasyonu
 * - Sitenin koyu temasıyla uyumlu arka plan (#0a0f1c)
 * 
 * =============================================================================
 */

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

// Splash screen'in görünür kalma süresi (milisaniye)
const SPLASH_DURATION = 2000

export default function SplashScreen() {
    // Splash screen'in görünürlük durumu
    const [isVisible, setIsVisible] = useState(true)

    // Belirtilen süre sonunda splash screen'i gizle
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false)
        }, SPLASH_DURATION)

        return () => clearTimeout(timer)
    }, [])

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0f1c]"
                >
                    {/* Logo ve Dönen Halka Container */}
                    <div className="relative w-[200px] h-[200px] md:w-[280px] md:h-[280px]">

                        {/* Dönen Gradient Halka Animasyonu */}
                        <motion.div
                            className="absolute inset-0"
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                        >
                            {/* Gradient Halka - SVG ile */}
                            <svg
                                viewBox="0 0 200 200"
                                className="w-full h-full"
                            >
                                <defs>
                                    {/* Dönen renkli gradient tanımı - Mavi, Turkuaz, Mor tonları */}
                                    <linearGradient id="spinnerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#4B4A94" />
                                        <stop offset="25%" stopColor="#5B8DEF" />
                                        <stop offset="50%" stopColor="#22B8CF" />
                                        <stop offset="75%" stopColor="#00d2ff" />
                                        <stop offset="100%" stopColor="#4B4A94" />
                                    </linearGradient>
                                </defs>

                                {/* Halka çizimi - İnce ve estetik */}
                                <circle
                                    cx="100"
                                    cy="100"
                                    r="90"
                                    fill="none"
                                    stroke="url(#spinnerGradient)"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    strokeDasharray="400 100"
                                    style={{
                                        filter: "drop-shadow(0 0 10px rgba(34, 184, 207, 0.5))",
                                    }}
                                />
                            </svg>
                        </motion.div>

                        {/* Sabit Logo - Dönen halkanın merkezinde */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div
                                className="relative w-[120px] h-[120px] md:w-[160px] md:h-[160px]"
                                style={{ filter: "drop-shadow(0 0 20px rgba(0, 210, 255, 0.3))" }}
                            >
                                <Image
                                    src="/images/sinapstek-20logo.png"
                                    alt="Sinapstek Logo"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

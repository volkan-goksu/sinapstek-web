"use client"

/**
 * =============================================================================
 * NAVİGASYON ÇUBUĞU BİLEŞENİ
 * =============================================================================
 * 
 * Sayfanın üst kısmında sabit konumlu navigasyon çubuğu.
 * - Sinapstek logosu (animasyonlu enerji efekti ile)
 * - Ana navigasyon linkleri (smooth scroll ile)
 * - Mobil menü butonu (açılır/kapanır menü)
 * 
 * Logo animasyonu splash screen'deki efektle benzer bir enerji akışı gösterir.
 * 
 * =============================================================================
 */

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"

// Navigasyon bağlantıları - site haritası
// href değerleri sayfadaki section ID'leriyle eşleşmeli
const navLinks = [
  { name: "Ana Sayfa", href: "#" },
  { name: "Hizmetlerimiz", href: "#solutions-section" },
  { name: "Hakkımızda", href: "#about-section" },
  { name: "İletişim", href: "#footer" },
]

export default function Navbar() {
  // Mobil menü açık/kapalı durumu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  /**
   * Smooth scroll fonksiyonu
   * Anchor linklere tıklandığında yumuşak geçiş sağlar
   */
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Ana sayfa için özel durum
    if (href === "#") {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }

    // Diğer linkler için smooth scroll
    e.preventDefault()
    const targetId = href.replace("#", "")
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-4 md:mx-8 mt-4">
        {/* Navigasyon Container - Glassmorphism efekti */}
        <nav className="max-w-7xl mx-auto px-6 py-4 rounded-2xl bg-[#0D1425]/70 backdrop-blur-xl border border-[#1E293B]/50 shadow-lg shadow-black/20">
          <div className="flex items-center justify-between">
            {/* Logo ve Marka Adı */}
            <Link href="/" className="flex items-center gap-3 group">
              {/* Animasyonlu SVG Logo */}
              <div className="relative w-10 h-10">
                <svg
                  viewBox="0 0 1379 1755"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                  style={{ filter: "drop-shadow(0 0 8px rgba(0, 210, 255, 0.3))" }}
                >
                  <defs>
                    {/* Navbar için enerji gradient tanımı */}
                    <linearGradient id="navEnergyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00d2ff" stopOpacity="0" />
                      <stop offset="30%" stopColor="#00d2ff" stopOpacity="0.3" />
                      <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
                      <stop offset="70%" stopColor="#00d2ff" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#00d2ff" stopOpacity="0" />
                    </linearGradient>

                    {/* Logo maskesi */}
                    <mask id="navLogoMask">
                      <g fill="white">
                        <path d="M669.554,475.671c-84.925,9.712 -146.858,85.408 -143.296,174.946c3.492,88.725 72.196,153.633 168.562,159.404c30.113,1.683 60.892,0.046 90.058,6.125c108.004,22.583 189.175,86.896 231.875,185.404c44.788,103.325 30.587,202.833 -48.067,294.404c-61.104,71.15 -130.071,110.904 -222.188,126.6c-92.571,15.796 -149.404,105.542 -134.225,189.421c14.483,80.363 97.317,146.096 179.629,142.725c86.35,-3.442 153.417,-76.492 157.192,-171.271c8.338,-208.462 81.05,-295.425 286.333,-342.333c92.808,-21.254 150.587,-96.392 142.583,-185.496c-7.833,-87.179 -80.767,-153.129 -177.138,-150.254c-85.875,2.608 -157.925,-22.442 -223.779,-85.021c-68.946,-46.237 -102.592,-116.862 -116.275,-204.292c-14.079,-89.908 -81.246,-141.821 -166.279,-141.817c-8.171,0 -16.521,0.483 -24.987,1.454Z" />
                        <path d="M586.841,0.117c-86.375,3.592 -153.392,76.529 -157.146,171.337c-8.404,208.437 -81.125,295.425 -286.354,342.304c-92.808,21.221 -150.587,96.433 -142.608,185.546c7.813,87.179 80.812,153.129 177.137,150.254c85.846,-2.612 157.95,22.421 223.804,84.996c68.917,46.263 102.592,116.892 116.275,204.308c15.429,98.6 94.562,151.442 191.217,140.329c84.925,-9.737 146.929,-85.379 143.346,-174.908c-3.492,-88.771 -72.246,-153.629 -168.567,-159.421c-30.062,-1.804 -60.887,-0.025 -90.004,-6.058c-108.054,-22.629 -189.25,-86.942 -231.975,-185.404c-44.787,-103.433 -30.583,-202.854 48.067,-294.546c61.129,-71.042 130.092,-110.833 222.217,-126.533c92.546,-15.729 149.396,-105.525 134.267,-189.438c-14.154,-78.392 -93.383,-142.887 -173.717,-142.883c-1.983,-0 -3.975,0.037 -5.958,0.117Z" />
                      </g>
                    </mask>
                  </defs>

                  {/* Temel logo şekli */}
                  <g style={{ fill: "#0f172a", stroke: "#1e293b", strokeWidth: "2px" }}>
                    <path d="M669.554,475.671c-84.925,9.712 -146.858,85.408 -143.296,174.946c3.492,88.725 72.196,153.633 168.562,159.404c30.113,1.683 60.892,0.046 90.058,6.125c108.004,22.583 189.175,86.896 231.875,185.404c44.788,103.325 30.587,202.833 -48.067,294.404c-61.104,71.15 -130.071,110.904 -222.188,126.6c-92.571,15.796 -149.404,105.542 -134.225,189.421c14.483,80.363 97.317,146.096 179.629,142.725c86.35,-3.442 153.417,-76.492 157.192,-171.271c8.338,-208.462 81.05,-295.425 286.333,-342.333c92.808,-21.254 150.587,-96.392 142.583,-185.496c-7.833,-87.179 -80.767,-153.129 -177.138,-150.254c-85.875,2.608 -157.925,-22.442 -223.779,-85.021c-68.946,-46.237 -102.592,-116.862 -116.275,-204.292c-14.079,-89.908 -81.246,-141.821 -166.279,-141.817c-8.171,0 -16.521,0.483 -24.987,1.454Z" />
                    <path d="M586.841,0.117c-86.375,3.592 -153.392,76.529 -157.146,171.337c-8.404,208.437 -81.125,295.425 -286.354,342.304c-92.808,21.221 -150.587,96.433 -142.608,185.546c7.813,87.179 80.812,153.129 177.137,150.254c85.846,-2.612 157.95,22.421 223.804,84.996c68.917,46.263 102.592,116.892 116.275,204.308c15.429,98.6 94.562,151.442 191.217,140.329c84.925,-9.737 146.929,-85.379 143.346,-174.908c-3.492,-88.771 -72.246,-153.629 -168.567,-159.421c-30.062,-1.804 -60.887,-0.025 -90.004,-6.058c-108.054,-22.629 -189.25,-86.942 -231.975,-185.404c-44.787,-103.433 -30.583,-202.854 48.067,-294.546c61.129,-71.042 130.092,-110.833 222.217,-126.533c92.546,-15.729 149.396,-105.525 134.267,-189.438c-14.154,-78.392 -93.383,-142.887 -173.717,-142.883c-1.983,-0 -3.975,0.037 -5.958,0.117Z" />
                  </g>

                  {/* Animasyonlu enerji çizgisi */}
                  <g mask="url(#navLogoMask)">
                    <motion.rect
                      x="0"
                      y="0"
                      width="1379"
                      height="1755"
                      style={{
                        fill: "url(#navEnergyGradient)",
                        mixBlendMode: "overlay",
                      }}
                      animate={{
                        x: ["-1500px", "1500px"],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  </g>
                </svg>
              </div>

              {/* Marka Adı - Gradient metin */}
              <span className="text-xl font-bold bg-gradient-to-r from-[#4B4A94] to-[#22B8CF] bg-clip-text text-transparent">
                Sinapstek
              </span>
            </Link>

            {/* Masaüstü Navigasyon Linkleri */}
            <ul className="hidden md:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.4 }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-muted-foreground hover:text-[#22B8CF] transition-colors text-sm font-medium relative group cursor-pointer"
                  >
                    {link.name}
                    {/* Hover altı çizgi efekti */}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#22B8CF] to-[#5B8DEF] group-hover:w-full transition-all duration-300" />
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* Mobil Menü Butonu - Hamburger/X toggle */}
            <button
              className="md:hidden p-2 text-muted-foreground hover:text-[#22B8CF] transition-colors z-50"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  // X ikonu - menü açıkken
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  // Hamburger ikonu - menü kapalıyken
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobil Menü Dropdown - Animasyonlu açılır menü */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="md:hidden overflow-hidden"
              >
                <ul className="py-4 space-y-2 border-t border-[#1E293B]/50 mt-4">
                  {navLinks.map((link, index) => (
                    <motion.li
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * index, duration: 0.3 }}
                    >
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault()
                          // Önce menüyü kapat, sonra scroll yap
                          setIsMobileMenuOpen(false)
                          // Menü kapanma animasyonu için kısa gecikme
                          setTimeout(() => {
                            if (link.href === "#") {
                              window.scrollTo({ top: 0, behavior: "smooth" })
                            } else {
                              const targetId = link.href.replace("#", "")
                              const element = document.getElementById(targetId)
                              if (element) {
                                element.scrollIntoView({ behavior: "smooth" })
                              }
                            }
                          }, 300)
                        }}
                        className="block py-3 px-4 text-muted-foreground hover:text-[#22B8CF] hover:bg-[#1E293B]/30 rounded-lg transition-all text-base font-medium"
                      >
                        {link.name}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </motion.header>
  )
}


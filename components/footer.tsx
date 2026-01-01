"use client"

/**
 * =============================================================================
 * FOOTER BİLEŞENİ
 * =============================================================================
 * 
 * Sayfanın alt kısmında yer alan footer bölümü.
 * 
 * İçerik:
 * - Logo ve şirket açıklaması
 * - Hızlı bağlantılar (güncel site haritası: Ana Sayfa, Hizmetlerimiz, Hakkımızda, İletişim)
 * - İletişim bilgileri (e-posta, telefon, adres - tıklanabilir)
 * - Telif hakkı bildirimi
 * 
 * =============================================================================
 */

import { motion } from "framer-motion"
import { Mail, Phone, MapPin } from "lucide-react"
import Image from "next/image"

// Hızlı bağlantılar - güncel site haritası (4 link, ortalı hizalama)
const quickLinks = [
  { name: "Ana Sayfa", href: "#" },
  { name: "Hizmetlerimiz", href: "#solutions-section" },
  { name: "Hakkımızda", href: "#about-section" },
  { name: "İletişim", href: "#footer" },
]

// Google Maps adresi - URL encode edilmiş
const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=Soğanlık+Yeni+Mah.+Pamukkale+Sokak+No:9C+Bumerang+9C:195+34880+Kartal+İstanbul"

export default function Footer() {
  /**
   * Smooth scroll fonksiyonu
   * Anchor linklere tıklandığında yumuşak geçiş sağlar
   */
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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
    <footer className="relative bg-[#0A0F1A]" id="footer">
      {/* Üst dalga SVG - Footer'a geçiş efekti - S şekli dalga formu */}
      <div className="absolute top-0 left-0 right-0 -translate-y-full overflow-hidden">
        <svg
          viewBox="0 0 1440 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-32 md:h-44"
          preserveAspectRatio="none"
        >
          {/* Ana S şekli dalga - belirgin kıvrımlar */}
          <path
            d="M0 180L60 165C120 150 240 120 360 95C480 70 600 50 720 60C840 70 960 110 1080 125C1200 140 1320 130 1380 125L1440 120V180H1380C1320 180 1200 180 1080 180C960 180 840 180 720 180C600 180 480 180 360 180C240 180 120 180 60 180H0Z"
            fill="#0A0F1A"
          />
          {/* İkinci katman S dalgası - derinlik efekti */}
          <path
            d="M0 180L80 170C160 160 320 140 480 115C640 90 800 60 960 70C1120 80 1280 130 1360 155L1440 180V180H1360C1280 180 1120 180 960 180C800 180 640 180 480 180C320 180 160 180 80 180H0Z"
            fill="#0A0F1A"
            fillOpacity="0.5"
          />
        </svg>
      </div>

      {/* Ana Footer İçeriği */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-3 gap-12"
        >
          {/* Logo ve Şirket Açıklaması */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <Image src="/images/sinapstek-20logo.png" alt="Sinapstek Logo" fill className="object-contain" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#4B4A94] to-[#22B8CF] bg-clip-text text-transparent">
                Sinapstek
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed text-pretty">
              Yenilikçi elektronik çözümler ve mühendislik hizmetleri ile projelerinizi hayata geçiriyoruz.
            </p>
          </div>

          {/* Hızlı Bağlantılar - Ortalanmış ve Dengeli */}
          <div className="flex flex-col items-center">
            <h4 className="text-foreground font-semibold mb-4">Hızlı Bağlantılar</h4>
            <ul className="space-y-2 text-center">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-muted-foreground hover:text-[#22B8CF] transition-colors text-sm cursor-pointer"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim Bilgileri */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">İletişim</h4>
            <ul className="space-y-3">
              {/* E-posta - Tıklanabilir mailto linki */}
              <li>
                <a
                  href="mailto:info@sinapstek.com"
                  className="flex items-center gap-3 text-muted-foreground text-sm hover:text-[#22B8CF] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#22B8CF] shrink-0" />
                  <span>info@sinapstek.com</span>
                </a>
              </li>

              {/* Telefon - Tıklanabilir tel linki */}
              <li>
                <a
                  href="tel:+905322062195"
                  className="flex items-center gap-3 text-muted-foreground text-sm hover:text-[#22B8CF] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#22B8CF] shrink-0" />
                  <span>+90 532 206 21 95</span>
                </a>
              </li>

              {/* Adres - Tıklanabilir Google Maps linki */}
              <li>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-muted-foreground text-sm hover:text-[#22B8CF] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#22B8CF] mt-0.5 shrink-0" />
                  <span>Soğanlık Yeni Mah. Pamukkale Sokak. No:9C Bumerang, 9C:195, 34880 Kartal/İstanbul</span>
                </a>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Telif Hakkı Bildirimi */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-12 pt-8 border-t border-[#1E293B] text-center"
        >
          <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} Sinapstek. Tüm hakları saklıdır.</p>
        </motion.div>
      </div>
    </footer>
  )
}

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
    <footer className="relative mt-16 bg-[#070B14]" id="footer">
      {/* Üst dalga SVG - Footer'a geçiş efekti */}
      <div className="absolute top-0 left-0 right-0 -translate-y-full overflow-hidden">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-24 md:h-32"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 85C1248 80 1344 70 1392 65L1440 60V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
            fill="#070B14"
          />
          <path
            d="M0 120L48 115C96 110 192 100 288 95C384 90 480 90 576 92C672 95 768 100 864 102C960 105 1056 105 1152 100C1248 95 1344 85 1392 80L1440 75V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
            fill="#070B14"
            fillOpacity="0.7"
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

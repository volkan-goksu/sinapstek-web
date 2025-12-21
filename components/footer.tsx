"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin } from "lucide-react"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="relative mt-16 bg-[#070B14]" id="contact">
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

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-3 gap-12"
        >
          {/* Logo & Description */}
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

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">Hızlı Bağlantılar</h4>
            <ul className="space-y-2">
              {["Ana Sayfa", "Hakkımızda", "Çözümlerimiz", "Projeler", "İletişim"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-muted-foreground hover:text-[#22B8CF] transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">İletişim</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <Mail className="w-4 h-4 text-[#22B8CF] shrink-0" />
                <span>info@sinapstek.com</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <Phone className="w-4 h-4 text-[#22B8CF] shrink-0" />
                <span>+90 (312) 000 00 00</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 text-[#22B8CF] mt-0.5 shrink-0" />
                <span>Ankara Teknoloji Geliştirme Bölgesi, Ankara, Türkiye</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Copyright */}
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

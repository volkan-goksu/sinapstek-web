"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

const navLinks = [
  { name: "Ana Sayfa", href: "#" },
  { name: "Hizmetlerimiz", href: "#solutions" },
  { name: "Hakkımızda", href: "#about" },
  { name: "İletişim", href: "#contact" },
]

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-4 md:mx-8 mt-4">
        <nav className="max-w-7xl mx-auto px-6 py-4 rounded-2xl bg-[#0D1425]/70 backdrop-blur-xl border border-[#1E293B]/50 shadow-lg shadow-black/20">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10">
                <Image src="/images/sinapstek-20logo.png" alt="Sinapstek Logo" fill className="object-contain" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#4B4A94] to-[#22B8CF] bg-clip-text text-transparent">
                Sinapstek
              </span>
            </Link>

            {/* Navigation Links */}
            <ul className="hidden md:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-[#22B8CF] transition-colors text-sm font-medium relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#22B8CF] to-[#5B8DEF] group-hover:w-full transition-all duration-300" />
                  </Link>
                </motion.li>
              ))}
            </ul>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 text-muted-foreground hover:text-[#22B8CF] transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>
      </div>
    </motion.header>
  )
}

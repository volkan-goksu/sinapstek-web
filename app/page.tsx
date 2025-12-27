/**
 * =============================================================================
 * ANA SAYFA BİLEŞENİ
 * =============================================================================
 * 
 * Web sitesinin ana giriş noktası. Sırasıyla şu bölümleri içerir:
 * - SplashScreen: Sayfa yüklenirken gösterilen animasyonlu logo ekranı
 * - Navbar: Site navigasyonu ve logo
 * - HeroSection: Ana tanıtım bölümü ve çağrı butonları
 * - SolutionsSection: Şirket çözümlerinin listelendiği bölüm
 * - AboutSection: Şirket hakkında bilgi
 * - Footer: İletişim bilgileri ve site bağlantıları
 * 
 * =============================================================================
 */

import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import SolutionsSection from "@/components/solutions-section"
import AboutSection from "@/components/about-section"
import Footer from "@/components/footer"
import SplashScreen from "@/components/splash-screen"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Sayfa yüklenirken gösterilen animasyonlu logo ekranı */}
      <SplashScreen />

      {/* Site navigasyonu */}
      <Navbar />

      {/* Ana tanıtım bölümü */}
      <HeroSection />

      {/* Çözümler listesi */}
      <SolutionsSection />

      {/* Şirket hakkında bilgi */}
      <AboutSection />

      {/* İletişim ve site bağlantıları */}
      <Footer />
    </main>
  )
}


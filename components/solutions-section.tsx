"use client"

/**
 * =============================================================================
 * YENİ HİZMETLERİMİZ BÖLÜMÜ BİLEŞENİ
 * =============================================================================
 * 
 * Sinapstek'in sunduğu 3 ana hizmet kategorisini listeler:
 * 1. Elektronik Tasarım ve Yazılım
 * 2. ATM Güvenlik Sistemleri Danışmanlığı
 * 3. Akıllı Kilit Ürünleri
 * 
 * Sol tarafta sticky sidebar ile kategori seçimi yapılır.
 * Sağ tarafta seçilen kategorinin kartları gösterilir.
 * 
 * =============================================================================
 */

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import SolutionCard from "./solution-card"

// Üç ana hizmet kategorisi ve güncellenmiş kart içerikleri
const solutionCategories = [
  {
    id: "elektronik-yazilim",
    name: "Elektronik Tasarım ve Yazılım",
    solutions: [
      {
        title: "Endüstriyel PCB Tasarımı",
        description:
          "Yüksek frekanslı ve çok katmanlı kart tasarımları ile endüstriyel standartlarda, uzun ömürlü donanım çözümleri geliştiriyoruz.",
      },
      {
        title: "Gömülü Sistem Geliştirme",
        description:
          "Mikrodenetleyici ve FPGA tabanlı mimarilerle, projenize özel yüksek performanslı gömülü yazılım ve donanım entegrasyonu sağlıyoruz.",
      },
      {
        title: "Uçtan Uca Yazılım Çözümleri",
        description:
          "Cihaz seviyesinden bulut platformuna kadar, donanımınızla tam uyumlu çalışan güvenilir ve ölçeklenebilir firmware ve uygulama yazılımları geliştiriyoruz.",
      },
    ],
  },
  {
    id: "atm-guvenlik",
    name: "ATM Güvenlik Sistemleri Danışmanlığı",
    solutions: [
      {
        title: "Kapsamlı Güvenlik Analizi",
        description:
          "ATM noktalarındaki fiziksel ve dijital zayıf noktaları tespit ederek, küresel standartlarda detaylı risk değerlendirme raporları sunuyoruz.",
      },
      {
        title: "Anti-Skimming Teknolojileri",
        description:
          "Kart kopyalama ve veri hırsızlığına karşı geliştirilen ileri seviye elektronik savunma sistemleri ile finansal varlıklarınızı koruyoruz.",
      },
      {
        title: "Fiziksel Zırh ve Donanım Güvenliği",
        description:
          "Fiziksel müdahalelere ve saldırılara karşı ATM kasalarının yapısal güvenliğini artırıcı mühendislik çözümleri ve denetim hizmetleri sağlıyoruz.",
      },
    ],
  },
  {
    id: "akilli-kilit",
    name: "Akıllı Kilit Ürünleri",
    solutions: [
      {
        title: "Bulut Tabanlı Erişim Yönetimi",
        description:
          "Mekan fark etmeksizin, tüm giriş noktalarını tek bir platform üzerinden anlık olarak izleyebilir ve yetkilendirmeleri yönetebilirsiniz.",
      },
      {
        title: "Biyometrik ve Mobil Kimlik",
        description:
          "Parmak izi, yüz tanıma ve mobil uygulama üzerinden güvenli erişim protokolleri ile geleneksel anahtarların risklerini ortadan kaldırıyoruz.",
      },
      {
        title: "Entegre Güvenlik Ekosistemi",
        description:
          "Mevcut alarm ve kamera sistemleriyle tam entegre çalışabilen, yüksek güvenlikli ve enerji verimli akıllı kilit donanımları sunuyoruz.",
      },
    ],
  },
]

export default function SolutionsSection() {
  // Aktif kategori durumu - varsayılan olarak ilk kategori seçili
  const [activeCategory, setActiveCategory] = useState(solutionCategories[0].id)

  // Seçili kategorinin çözümlerini al
  const activeSolutions = solutionCategories.find((cat) => cat.id === activeCategory)?.solutions || []

  return (
    <section className="relative z-10 py-20 pb-32 px-4 md:px-8 bg-background" id="solutions-section">
      <div className="max-w-7xl mx-auto">
        {/* Bölüm Başlığı - "Yeni Hizmetlerimiz" */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            <span className="bg-gradient-to-r from-[#4B4A94] to-[#22B8CF] bg-clip-text text-transparent">
              Yeni Hizmetlerimiz
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl text-pretty">
            Elektronik tasarım, ATM güvenliği ve akıllı kilit sistemleri alanlarında uzman mühendislik hizmetleri sunuyoruz.
          </p>
        </motion.div>

        {/* İçerik Alanı - Sidebar + Kartlar */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sol Sidebar - Kategori Navigasyonu */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/4 lg:sticky lg:top-24 lg:self-start"
          >
            <nav className="space-y-1">
              {solutionCategories.map((category, index) => (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 relative group ${activeCategory === category.id
                      ? "text-foreground bg-[#22B8CF]/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  {/* Aktif gösterge çubuğu */}
                  <span
                    className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 rounded-full transition-all duration-300 ${activeCategory === category.id
                        ? "h-8 bg-gradient-to-b from-[#22B8CF] to-[#5B8DEF]"
                        : "h-0 bg-transparent group-hover:h-4 group-hover:bg-[#22B8CF]/50"
                      }`}
                  />
                  <span className="font-medium">{category.name}</span>
                </motion.button>
              ))}
            </nav>
          </motion.div>

          {/* Sağ Taraf - Hizmet Kartları Grid */}
          <div className="lg:w-3/4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {activeSolutions.map((solution, index) => (
                  <SolutionCard
                    key={solution.title}
                    title={solution.title}
                    description={solution.description}
                    index={index}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

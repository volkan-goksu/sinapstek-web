"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import SolutionCard from "./solution-card"

const solutionCategories = [
  {
    id: "elektronik",
    name: "Elektronik Tasarım",
    solutions: [
      {
        title: "PCB Tasarımı",
        description:
          "Yüksek frekanslı ve çok katmanlı PCB tasarımları ile endüstriyel standartlarda elektronik kartlar geliştiriyoruz.",
      },
      {
        title: "Gömülü Sistemler",
        description:
          "Mikrodenetleyici ve FPGA tabanlı gömülü sistem çözümleri ile özel ihtiyaçlarınıza uygun donanım tasarlıyoruz.",
      },
      {
        title: "Prototip Üretimi",
        description: "Hızlı prototipleme ve test süreçleri ile ürün geliştirme döngüsünü kısaltıyoruz.",
      },
    ],
  },
  {
    id: "iot",
    name: "IoT Çözümleri",
    solutions: [
      {
        title: "Akıllı Sensörler",
        description: "Endüstriyel ve tüketici uygulamaları için özel sensör modülleri ve veri toplama sistemleri.",
      },
      {
        title: "Kablosuz İletişim",
        description: "LoRa, Zigbee, Bluetooth ve Wi-Fi protokolleri ile güvenilir kablosuz bağlantı çözümleri.",
      },
      {
        title: "Bulut Entegrasyonu",
        description: "IoT verilerinizi bulut platformlarına entegre ederek gerçek zamanlı izleme ve analiz.",
      },
    ],
  },
  {
    id: "goruntu",
    name: "Görüntü İşleme",
    solutions: [
      {
        title: "Makine Görüşü",
        description: "Endüstriyel kalite kontrol ve otomasyon için yüksek hızlı görüntü işleme sistemleri.",
      },
      {
        title: "Yapay Zeka",
        description: "Derin öğrenme algoritmaları ile nesne tanıma, sınıflandırma ve anomali tespiti.",
      },
      {
        title: "Kamera Sistemleri",
        description: "Özel optik tasarımlar ve kamera modülleri ile hassas görüntüleme çözümleri.",
      },
    ],
  },
  {
    id: "yazilim",
    name: "Yazılım Geliştirme",
    solutions: [
      {
        title: "Firmware Geliştirme",
        description: "Gömülü sistemler için optimize edilmiş, güvenilir ve verimli firmware çözümleri.",
      },
      {
        title: "Masaüstü Uygulamalar",
        description: "Cihaz kontrolü ve veri yönetimi için kullanıcı dostu masaüstü yazılımlar.",
      },
      {
        title: "API Entegrasyonu",
        description: "Üçüncü parti sistemlerle entegrasyon için güvenli ve ölçeklenebilir API çözümleri.",
      },
    ],
  },
  {
    id: "danismanlik",
    name: "Danışmanlık",
    solutions: [
      {
        title: "Teknik Analiz",
        description: "Mevcut sistemlerinizin analizi ve optimizasyon önerileri ile verimliliğinizi artırın.",
      },
      {
        title: "Ürün Yol Haritası",
        description: "Fikrinizi ürüne dönüştürmek için stratejik planlama ve teknik danışmanlık hizmetleri.",
      },
      {
        title: "Eğitim ve Destek",
        description: "Ekibinize özel eğitim programları ve sürekli teknik destek hizmetleri.",
      },
    ],
  },
]

export default function SolutionsSection() {
  const [activeCategory, setActiveCategory] = useState(solutionCategories[0].id)

  const activeSolutions = solutionCategories.find((cat) => cat.id === activeCategory)?.solutions || []

  return (
    <section className="relative z-10 py-20 pb-32 px-4 md:px-8 bg-background" id="solutions">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            <span className="bg-gradient-to-r from-[#4B4A94] to-[#22B8CF] bg-clip-text text-transparent">
              Çözümlerimiz
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl text-pretty">
            Elektronik tasarımdan yazılım geliştirmeye, IoT{"'"}tan görüntü işlemeye kadar geniş yelpazede mühendislik
            hizmetleri sunuyoruz.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sticky Sidebar */}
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
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 relative group ${
                    activeCategory === category.id
                      ? "text-foreground bg-[#22B8CF]/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  {/* Active indicator bar */}
                  <span
                    className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 rounded-full transition-all duration-300 ${
                      activeCategory === category.id
                        ? "h-8 bg-gradient-to-b from-[#22B8CF] to-[#5B8DEF]"
                        : "h-0 bg-transparent group-hover:h-4 group-hover:bg-[#22B8CF]/50"
                    }`}
                  />
                  <span className="font-medium">{category.name}</span>
                </motion.button>
              ))}
            </nav>
          </motion.div>

          {/* Solutions Grid */}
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

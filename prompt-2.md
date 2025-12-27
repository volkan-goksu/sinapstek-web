# Sinapstek İçerik, Görsel ve Fonksiyonel Optimizasyon Talimatları

Bu doküman, Sinapstek web sitesinin canlı versiyonundaki verilerle tam uyumlu hale getirilmesi, kullanıcı deneyiminin (UX) iyileştirilmesi ve modern bir yükleme animasyonu eklenmesi amacıyla hazırlanmıştır.

---

## 1. Gelişmiş Splash Screen (Yükleme Ekranı) Yapılandırması

Web sitesi ilk açıldığında kullanıcıyı karşılayacak, marka kimliğini yansıtan profesyonel bir yükleme ekranı oluştur:

- **Süre ve Geçiş:** Ekran 2.5 saniye boyunca görünür kalmalı, ardından yumuşak bir fade-out efektiyle ana sayfayı göstermelidir.
- **Arka Plan:** Sitenin ana koyu tema rengiyle (dark theme) uyumlu bir zemin kullan.
- **Yükleme Animasyonu (Renkli Halka):**
    - **Yapı:** Sayfanın tam ortasında yer alan Sinapstek logosunun etrafını saran ince, estetik bir halka (ring) oluştur.
    - **Hareket:** Halka, web sitesinin ve verilerin yüklendiğini hissettirecek şekilde, hızlı ve akıcı bir sonsuz döngü (infinite spin) ile dönmelidir.
    - **Renk Paleti:** Halka animasyonu; Sinapstek logosu ve web sitesiyle uyumlu mavi, turkuaz ve mor tonlarında canlı bir gradyan geçişine sahip olmalıdır.
    - **Logo:** Logo, dönen bu renkli halkanın tam merkezinde sabit ve net bir şekilde konumlanmalıdır.

---

## 2. Hero Section Metin ve Görsel Güncellemesi

Hero bölümünü sitenin yeni vizyonuyla uyumlu hale getir:

- **Ana Başlık (H1):** Teknolojide Sinaptik Bağlar Kurun.
- **Alt Metin:** İşletmenize özel elektronik tasarım ve akıllı güvenlik sistemlerinde yenilikçi mühendislik partneriniz.
- **Arka Plan İyileştirmesi (Overlay):** `public/images/hero-background-wider.png` görseli üzerine beyaz metinlerin okunabilirliğini maksimize etmek amacıyla %30-40 oranında siyah bir karartma katmanı (overlay) ekle.

---

## 3. Hizmetlerimiz (Yeni Hizmetlerimiz) Bölümü İçerik Revizyonu

`solutions-section.tsx` dosyasında "Çözümlerimiz" olan başlığı **"Yeni Hizmetlerimiz"** olarak değiştir. Sadece aşağıdaki 3 ana kategoriyi tut ve kart içeriklerini güncel metinlerle yenile:

### A. Elektronik Tasarım ve Yazılım
- **Kart 1:** [Endüstriyel PCB Tasarımı] - "Yüksek frekanslı ve çok katmanlı kart tasarımları ile endüstriyel standartlarda, uzun ömürlü donanım çözümleri geliştiriyoruz."
- **Kart 2:** [Gömülü Sistem Geliştirme] - "Mikrodenetleyici ve FPGA tabanlı mimarilerle, projenize özel yüksek performanslı gömülü yazılım ve donanım entegrasyonu sağlıyoruz."
- **Kart 3:** [Uçtan Uca Yazılım Çözümleri] - "Cihaz seviyesinden bulut platformuna kadar, donanımınızla tam uyumlu çalışan güvenilir ve ölçeklenebilir firmware ve uygulama yazılımları geliştiriyoruz."

### B. ATM Güvenlik Sistemleri Danışmanlığı
- **Kart 1:** [Kapsamlı Güvenlik Analizi] - "ATM noktalarındaki fiziksel ve dijital zayıf noktaları tespit ederek, küresel standartlarda detaylı risk değerlendirme raporları sunuyoruz."
- **Kart 2:** [Anti-Skimming Teknolojileri] - "Kart kopyalama ve veri hırsızlığına karşı geliştirilen ileri seviye elektronik savunma sistemleri ile finansal varlıklarınızı koruyoruz."
- **Kart 3:** [Fiziksel Zırh ve Donanım Güvenliği] - "Fiziksel müdahalelere ve saldırılara karşı ATM kasalarının yapısal güvenliğini artırıcı mühendislik çözümleri ve denetim hizmetleri sağlıyoruz."

### C. Akıllı Kilit Ürünleri
- **Kart 1:** [Bulut Tabanlı Erişim Yönetimi] - "Mekan fark etmeksizin, tüm giriş noktalarını tek bir platform üzerinden anlık olarak izleyebilir ve yetkilendirmeleri yönetebilirsiniz."
- **Kart 2:** [Biyometrik ve Mobil Kimlik] - "Parmak izi, yüz tanıma ve mobil uygulama üzerinden güvenli erişim protokolleri ile geleneksel anahtarların risklerini ortadan kaldırıyoruz."
- **Kart 3:** [Entegre Güvenlik Ekosistemi] - "Mevcut alarm ve kamera sistemleriyle tam entegre çalışabilen, yüksek güvenlikli ve enerji verimli akıllı kilit donanımları sunuyoruz."

---

## 4. Footer ve Hızlı Bağlantılar Güncellemesi

`footer.tsx` dosyasındaki "Hızlı Bağlantılar" bölümünü yeni site haritasına göre şu şekilde düzenle:

- **Hızlı Bağlantılar Listesi:**
    1. Ana Sayfa
    2. Hizmetlerimiz
    3. Hakkımızda
    4. İletişim
- **Düzenleme:** Bu linklerin hepsinin görünür olduğundan emin ol ve bölümü görsel olarak Footer alanında ortalı ve dengeli bir hale getir.

---

## 5. Teknik Uygulama Notları
- **Responsive Tasarım:** 3 ana hizmet grubunu ve altındaki kartları tüm ekran boyutlarında (mobil/tablet/desktop) dengeli ve ortalı olacak şekilde hizala.
- **Kod Kalitesi:** Yapılan tüm içerik, link ve animasyon değişikliklerini koda işlerken, bölümlerin neye karşılık geldiğini belirten kapsamlı **Türkçe yorum satırları** eklemeye devam et.
# Sinapstek Web Projesi Revizyon ve Optimizasyon Talimatları

Bu doküman, projenin UI/UX standartlarını yükseltmek, içerik doğruluğunu sağlamak ve kod yapısını optimize etmek amacıyla hazırlanmıştır.

---

## 1. Global Varlık (Asset) ve Metadata Yönetimi
- **Favicon Değişimi:** `public/images/sinapstek-20logo.png` yolundaki dosyayı kullanarak tarayıcı sekmesindeki varsayılan Vercel logosunu Sinapstek logosu ile değiştir.
- **Smooth Scroll:** Proje genelindeki tüm sayfa içi linklemelere (anchor links) akıcı kaydırma (smooth scroll) özelliği ekle.

## 2. Splash Screen (Yükleme Ekranı) Yapılandırması
- **Hero Revizyonu:** Hero section içerisinde bulunan mevcut animasyonlu Sinapstek logosunu kaldır.
- **Loading Overlay:** Web sitesi açılışında bir "Splash Screen" oluştur:
    - **Süre:** 2.5 saniye.
    - **Görsel:** Hero'dan kaldırılan animasyonlu logoyu kullan.
    - **Stil:** Logoyu sayfa ortasına yerleştir, arka plan rengini sitenin ana temasıyla eşitle.
    - **Davranış:** Süre sonunda yükleme ekranı yumuşak bir geçişle (fade-out) kapanmalı ve ana sayfa görünmeli.

## 3. Navigasyon ve Hero Bölümü Güncellemeleri
- **Navbar Logo Animasyonu:** Navigasyon çubuğundaki Sinapstek logosuna ve yanındaki metne, loading ekranındaki animasyon düzenini/efektini uygula.
- **Hero Arka Planı:** Animasyonun kaldırıldığı Hero section alanına `public/images/hero-background-wider.png` dosyasını arka plan görseli olarak ata.
- **Buton Linkleri (Smooth Scroll):**
    - "Çözümlerimiz" butonu tıklandığında `#solutions-section` ID'li bölüme akıcı geçiş yap.
    - "İletişime Geç" butonu tıklandığında `#footer` ID'li bölüme akıcı geçiş yap.

## 4. Bileşen (Component) Bazlı Düzenlemeler

### `solutions-section.tsx`
- **Kategori Filtreleme:** Aşağıdaki üç kategori dışındaki tüm kartları ve içerikleri dosyadan temizle:
    1. Elektronik Tasarım ve Yazılım
    2. ATM Güvenlik Sistemleri Danışmanlığı
    3. Akıllı Kilit Ürünleri
- **Hizalama:** Kalan bu üç kategoriyi UI bütünlüğünü bozmayacak şekilde dengeli ve ortalı bir düzende yerleştir.

### `solutions-card.tsx`
- **Hover Dinamikleri:** - Kartların üzerine gelindiğinde ve çekildiğinde oluşan yukarı/aşağı hareketin hızını (transition speed) artır.
    - Hover durumunda kartın hafifçe öne doğru (scale/Z-axis) gelmesini sağlayarak derinlik efekti oluştur.

### `footer.tsx`
- **İletişim Bilgileri ve Protokoller:**
    - **E-posta:** `info@sinapstek.com` adresine veya logosuna tıklandığında `mailto:info@sinapstek.com` bağlantısını tetikle.
    - **Telefon:** Numarayı `+90 532 206 21 95` olarak güncelle. Tıklandığında `tel:+905322062195` bağlantısını tetikle.
    - **Adres:** "Soğanlık Yeni Mah. Pamukkale Sokak. No:9C Bumerang, 9C:195, 34880 Kartal/İstanbul" bilgisini gir. Adrese tıklandığında harita uygulamasını (Google Maps linki) aç.
- **Hızlı Bağlantılar:** Menü linklerini güncel site haritasına göre revize et ve görsel olarak bölüme ortala.

## 5. Kod Temizliği ve Dokümantasyon
- **Dosya Optimizasyonu:** Proje klasöründe referansı bulunmayan, kullanılmayan tüm görsel ve kod dosyalarını sil.
- **Yorum Satırları:** Kodun her bölümüne, o bloğun web sayfasındaki hangi alana karşılık geldiğini açıklayan kapsamlı **Türkçe yorum satırları** ekle.
- **Okunabilirlik:** Değişken isimlendirmelerini standartlara uygun (camelCase/PascalCase) hale getir ve kod hiyerarşisini düzenle.
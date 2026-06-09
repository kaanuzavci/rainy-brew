# Rainy Brew — Görev Backlog'u

Sahne sırasına göre düzenlenmiştir. Her görev tamamlandığında [x] işaretle.

---

## Altyapı
- [x] Proje iskelet kurulumu (Next.js 16 + Three.js + GSAP + Framer Motion)
- [x] `lib/sceneConfig.ts` — sahne konfigürasyonu
- [x] `components/Scene.tsx` — Three.js canvas iskeleti
- [x] `components/ScrollManager.tsx` — GSAP ScrollTrigger iskeleti
- [x] `app/page.tsx` — ana container
- [x] `.claude/` proje yönetim sistemi

---

## Sahne 1 — Dışarısı (outside)
- [x] Rain particle sistemi (BufferGeometry, 8000 nokta)
- [x] Neon ışık efektleri (mavi, pembe, sıcak)
- [x] **Yağmur şiddeti ayarı** — LineSegments ile uzatılmış damla (DROP_LENGTH=0.4)
- [x] **Kaldırım yansımaları** — MeshStandardMaterial zemin plane (metalness 0.95), neon ışık reflect
- [ ] **Şemsiyeli figür silüeti** — basit geometri veya sprite

## Sahne 2 — Yaklaşma (approach)
- [x] Kamera ileri hareket animasyonu — z: 5 → 1, progress 0.14→0.28 boyunca lerp
- [ ] Kafe vitrin ışığı — sahne geçişinde sıcak ışık belirginleşir
- [ ] "Kapıya doğru" scroll kamera path'i (Y ekseninde hafif yükseliş)

## Sahne 3 — İçeri Giriş (entry)
- [ ] Kapı açılma animasyonu — Three.js mesh veya CSS 3D
- [ ] Buhar partikülleri — kahve kokusu efekti (küçük beyaz partiküller yükselir)
- [ ] Sıcak ışık patlaması — warmLight hızlı yükselir

## Sahne 4 — Barista (barista)
- [ ] El hareketi animasyonu — bezier path ile kamera turu
- [ ] Kahve makinesi detayı — basit geometri (silindir + tüp)
- [ ] Buhar efekti güçlendirilmesi

## Sahne 5 — Kahve Menüsü (coffee-menu)
- [ ] Framer Motion menü kartları — stagger animasyonla sahneye girer
- [ ] Gerçek ürün içerikleri — isim, fiyat, açıklama
- [ ] Kart hover efekti — hafif parıltı

## Sahne 6 — Tatlı Menüsü (dessert-menu)
- [ ] Framer Motion kartlar (coffee-menu ile tutarlı)
- [ ] Gerçek ürün içerikleri

## Sahne 7 — Kapanış (closing)
- [ ] Masa sahnesi — perspektif masa geometrisi (Three.js)
- [ ] Rezervasyon formu — işlevsel (isim, tarih, kişi sayısı)
- [ ] İletişim bilgileri — adres, telefon, harita placeholder
- [ ] Sosyal medya linkleri

---

## Genel İyileştirmeler
- [ ] Framer Motion `AnimatePresence` ile sahne geçiş efekti
- [ ] Mobile optimizasyon — dokunmatik scroll, azaltılmış particle sayısı
- [ ] Ses efekti — yağmur sesi (Web Audio API, kullanıcı izniyle)
- [ ] SEO — Open Graph görseli, metadata
- [ ] Performans — particle sayısı GPU'ya göre ölçekleme

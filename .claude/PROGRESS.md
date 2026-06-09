# Rainy Brew — Oturum Durumu

## Durum

**TAMAM:**
- Proje iskelet kurulumu
- `lib/sceneConfig.ts` — 7 sahne, scroll pozisyonları, renk paletleri
- `components/Scene.tsx` — Three.js canvas, rain particle sistemi (8000 nokta), neon ışıklar
- `components/ScrollManager.tsx` — GSAP ScrollTrigger, sahne pinning, overlay içerikleri (placeholder seviyesi)
- `app/page.tsx` — ana container
- `app/globals.css` — dark tema
- `app/layout.tsx` — metadata güncellendi
- `.claude/` proje yönetim sistemi (INDEX, BACKLOG, PROGRESS, features/)

**DEVAM EDEN:** —

**BOŞ:**
- Şemsiyeli figür silüeti
- Kafe vitrin ışığı (approach Y-eksen yükselişi)
- Buhar partikülleri
- Barista animasyonu
- Framer Motion menü kartları (gerçek içerikle)
- Rezervasyon formu
- Mobile optimizasyon

---

## Son Oturum

**Tarih:** 2026-06-09 (2. Oturum)

**Yapılan:**
- `components/Scene.tsx` yeniden yazıldı:
  - Rain `Points` → `LineSegments` (DROP_LENGTH=0.4, 6 float/damla)
  - Reflektif zemin plane: `y=-3`, metalness=0.95, roughness=0.05 — indoor geçişte fade out
  - Kamera approach animasyonu: `z: 5 → 1`, progress 0.14→0.28 boyunca lerp(0.08)
  - Kamera `lookAt(0,-1,0)` ile dramatik çapraz damla açısı
  - Rain sınırı `y < -3` (zemin seviyesi), başlangıç dağılımı `y: -2 to 14`
- playwright dev dependency olarak eklendi (screenshot doğrulama için)

**Sıradaki Oturumda:**
1. Şemsiyeli figür silüeti — `outside` sahnesi için basit geometri/sprite
2. Approach Y eksen yükselişi — kamera kapıya yaklaşırken hafif yukarı (z↓ + y↑)
3. Entry sahnesi — sıcak ışık patlaması geliştirme

---

## Notlar
- Scroll uzunluğu: **700vh** (100vh/sahne), `ScrollManager.tsx:30` içinde değiştirilebilir
- Rain intensity: scroll progress 0.28'den sonra azalır, 0.42'de sıfır — `Scene.tsx:82`
- Sahne renk geçişleri `sceneConfig.ts` içindeki `bgColor`/`fogColor` ile kontrol edilir
- GSAP pin sistemi şu an basit; gerçek sahne anlatısı için timeline'a geçilebilir

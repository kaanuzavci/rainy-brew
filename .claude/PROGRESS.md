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
- Yağmur şiddeti görsel iyileştirme (uzatılmış çizgiler)
- Kaldırım yansımaları
- Şemsiyeli figür silüeti
- Kamera hareket pathları (approach, entry)
- Buhar partikülleri
- Barista animasyonu
- Framer Motion menü kartları (gerçek içerikle)
- Rezervasyon formu
- Mobile optimizasyon

---

## Son Oturum

**Tarih:** 2026-06-09

**Yapılan:**
- Next.js 16 docs okundu (App Router, Client Components gereksinimleri doğrulandı)
- `lib/sceneConfig.ts` oluşturuldu — tüm sahneler, scroll aralıkları, renk paletleri
- `components/Scene.tsx` oluşturuldu — Three.js WebGLRenderer, BufferGeometry rain, neon point lights, animate loop, fog geçişi
- `components/ScrollManager.tsx` oluşturuldu — GSAP ScrollTrigger global tracker + per-scene pin, 7 sahne overlay (placeholder içerik), alt navigasyon noktaları
- `app/page.tsx` güncellendi — Scene + ScrollManager bağlandı
- `app/globals.css` güncellendi — dark tema, scrollbar stili
- `app/layout.tsx` güncellendi — Türkçe metadata, tek font

**Sıradaki Oturumda:**
1. `BACKLOG.md` → "Sahne 1 — Dışarısı" devam görevleri (yağmur çizgi, yansıma, figür)
2. `components/Scene.tsx` içinde rain particle'ları `LineSegments` ile uzatılmış damlaya çevir
3. Approach sahnesi için kamera forward animasyonu

---

## Notlar
- Scroll uzunluğu: **700vh** (100vh/sahne), `ScrollManager.tsx:30` içinde değiştirilebilir
- Rain intensity: scroll progress 0.28'den sonra azalır, 0.42'de sıfır — `Scene.tsx:82`
- Sahne renk geçişleri `sceneConfig.ts` içindeki `bgColor`/`fogColor` ile kontrol edilir
- GSAP pin sistemi şu an basit; gerçek sahne anlatısı için timeline'a geçilebilir

@AGENTS.md

# Rainy Brew — Sinematik Kafe Websitesi

## Stack
- **Next.js 16** (App Router, Turbopack) — `'use client'` zorunlu browser API'leri için
- **TypeScript 5** — strict mode
- **Tailwind CSS 4** — `@import "tailwindcss"` (v4 syntax, plugin yok)
- **Three.js** — WebGL canvas, rain particles
- **GSAP + ScrollTrigger** — sahne geçişleri, scroll pinning
- **Framer Motion** — menü kartı animasyonları (henüz placeholder)

## Dizin Yapısı
```
app/
  page.tsx          ← Ana scroll container ('use client')
  layout.tsx        ← Root layout, metadata
  globals.css       ← Tailwind v4 import + dark theme
components/
  Scene.tsx         ← Three.js canvas, rain particles ('use client')
  ScrollManager.tsx ← GSAP ScrollTrigger, sahne yönetimi ('use client')
lib/
  sceneConfig.ts    ← Sahne config, scroll pozisyonları, renkler
.claude/
  INDEX.md          ← Dosya dizini
  BACKLOG.md        ← Görev listesi
  PROGRESS.md       ← Oturum durumu
  features/         ← Sahne-bazlı detay dosyaları
```

## Kurallar
- Three.js, GSAP, Framer Motion içeren her component `'use client'` ile başlar
- Renk değerleri `lib/sceneConfig.ts` içinde merkezi olarak tutulur
- Yeni sahne overlay'leri `ScrollManager.tsx` içindeki `SceneOverlay` switch'ine eklenir
- Scroll uzunluğu şu an 700vh — sahne başına ~100vh

## Yeni Oturumda
1. `.claude/PROGRESS.md` oku — son oturumda ne yapıldı
2. `.claude/BACKLOG.md` oku — sıradaki görevi al
3. `.claude/INDEX.md` içinden ilgili satır aralıklarını çek
4. Sonra başla

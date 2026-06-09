# Rainy Brew — Dosya Dizini

## Kod Dosyaları

app/page.tsx [1-18] → Ana sayfa; Scene + ScrollManager bileşenlerini bağlar, scroll progress state'i taşır

app/layout.tsx [1-18] → Root layout; metadata, Geist font, globals.css import

app/globals.css [1-38] → Tailwind v4 import, dark tema renkleri, scrollbar stili

lib/sceneConfig.ts [1-75] → SceneConfig tipi ve SCENES dizisi (7 sahne, scroll pozisyonları, renkler)
  - SCENES [14-72]          → Her sahnenin id, scrollStart/End, bgColor, accentColor, fogColor
  - getSceneAtProgress [74] → progress → SceneConfig döndürür
  - getSceneProgress [79]   → belirli sahnedeki lokal progress (0-1)

components/Scene.tsx [1-140] → Three.js WebGL canvas, fixed background
  - Rain particles [37-54]   → BufferGeometry, 8000 nokta, velocity array
  - Neon lights [55-65]      → ambientLight, neonBlue, neonPink, warmLight
  - animate() [81-118]       → Rain update, fog lerp, warmLight yoğunluk geçişi
  - progressRef [120-122]    → scrollProgress değişimini re-mount olmadan senkronize eder

components/ScrollManager.tsx [1-220] → GSAP ScrollTrigger yönetimi + sahne overlay'leri
  - ScrollTrigger setup [28-50]  → Global progress tracker, sahne pinning
  - SceneOverlay [85-220]        → Switch; her sahne için JSX overlay döndürür
  - Scene indicator [72-85]      → Alt kısımdaki nokta/çizgi navigasyonu

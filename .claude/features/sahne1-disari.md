# Sahne 1 — Dışarısı (outside)

## Amaç
Yağmurlu gece sokağı. Soğuk, mavi-mor neon atmosfer. Islak kaldırım yansımaları, şemsiyeli siluetler. Kullanıcıyı masalın içine çeker.

## Bağlı Componentler
- `components/Scene.tsx` — rain particles, neon lights
- `components/ScrollManager.tsx` → `SceneOverlay` case `'outside'`
- `lib/sceneConfig.ts` → SCENES[0]

## Scroll Pozisyonu
- Start: 0 (sayfa başı)
- End: 0.14 (yaklaşık 98vh)
- Renk: `#0a0a0f` bg, `#1a1a2e` accent, `#0d0d1a` fog

## Yapılacaklar
- [x] Rain particle sistemi (8000 nokta, velocity bazlı düşüş)
- [x] Neon mavi/pembe point light
- [x] "Rainy Brew" başlık overlay
- [ ] Rain'i `LineSegments` ile uzat — gerçek yağmur damlası görünümü
      `Scene.tsx` içinde `PointsMaterial` → `LineBasicMaterial` + çift nokta per damla
- [ ] Kaldırım yansıma plane'i — `MeshStandardMaterial`, roughness: 0.1, metalness: 0.8
      Neon light renklerini mirror gibi yansıtsın
- [ ] Şemsiyeli figür silüeti — `PlaneGeometry` + siyah texture veya SVG sprite
      Sahne sol-altında, parallax scroll etkisiyle hafif hareket
- [ ] Arka planda bina siluetleri — `BoxGeometry` grid, neon pencere ışıkları

## Teknik Notlar
- Mevcut particle renderer: `Scene.tsx:40-56`
- Neon lights: `Scene.tsx:57-65`
- Rain intensity scroll-a bağlı: `Scene.tsx:82` — `1 - (progress - 0.28) / 0.14`

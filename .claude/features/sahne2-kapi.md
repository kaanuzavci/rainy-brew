# Sahne 2 — Yaklaşma (approach)

## Amaç
Sarı yağmurluklu müşteri kafenin kapısına yürüyor. Kamera yavaşça ilerler, sıcaklık hissedilmeye başlar. Soğuk mavi tonlar yerini turuncu-sarıya bırakmaya başlar.

## Bağlı Componentler
- `components/Scene.tsx` — camera forward lerp, warmLight artışı
- `components/ScrollManager.tsx` → `SceneOverlay` case `'approach'`
- `lib/sceneConfig.ts` → SCENES[1]

## Scroll Pozisyonu
- Start: 0.14
- End: 0.28
- Renk: `#0f0a05` bg → `#2a1500` accent (geçiş başlar)

## Yapılacaklar
- [ ] Kamera Z pozisyonu lerp — progress arttıkça kamera 5→2 arası yaklaşır
      `Scene.tsx` animate loop'unda camera.position.z = lerp(5, 2, approachProgress)
- [ ] Sarı yağmurluklu figür — `CapsuleGeometry` veya `PlaneGeometry` sprite
      Sahne merkezinde, scroll'la beraber kameraya doğru büyür
- [ ] Kafe vitrin ışığı — pencere arkasından gelen `RectAreaLight` (sarı, sıcak)
      Sahne derinliğinde, approach başında dim, sonunda parlak
- [ ] Rain azalır ama devam eder (intensity: 0.7'ye düşer, 0'a değil)
- [ ] Overlay metni yavaş fade-in: "Sıcaklık bekliyor..."

## Teknik Notlar
- Lokal progress hesabı: `getSceneProgress(SCENES[1], globalProgress)` — `lib/sceneConfig.ts:79`
- Mevcut warmLight: `Scene.tsx:63` — intensity şu an sadece entry'de açılıyor, approach'ta partial başlamalı

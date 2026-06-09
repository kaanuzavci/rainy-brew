# Sahne 3 — İçeri Giriş (entry)

## Amaç
Kapı açılıyor, sıcak amber ışık yüzü sarıyor. Yağmur dışarıda kalıyor. Buhar efekti, ahşap dokular. "Hoş Geldiniz" anı.

## Bağlı Componentler
- `components/Scene.tsx` — rain stops, warmLight max, steam particles
- `components/ScrollManager.tsx` → `SceneOverlay` case `'entry'`
- `lib/sceneConfig.ts` → SCENES[2]

## Scroll Pozisyonu
- Start: 0.28
- End: 0.42
- Renk: `#1c0a00` bg, `#3d1a00` accent — tam içerisi paleti

## Yapılacaklar
- [ ] Kapı açılma efekti — CSS perspective transform veya Three.js `PlaneGeometry` rotation
      Scroll başladığında kapı yavaşça açılır (Y ekseni rotasyonu)
- [ ] Yağmur tamamen durur — `Scene.tsx:82` intensity = 0 olduğu doğrulanacak
- [ ] Buhar partikülleri — yeni `Points` sistemi, upward velocity, fade-out opacity
      Küçük, beyaz, yükselirken büyür ve solar
- [ ] warmLight intensity ani yükseliş — entry başında 0→3 hızlı geçiş
- [ ] Zemin ahşap doku — `PlaneGeometry` + `TextureLoader` (veya procedural noise)
- [ ] "Hoş Geldiniz" text glow animasyonu — textShadow pulse

## Teknik Notlar
- warmLight: `Scene.tsx:111` — `indoorProgress * 3`, entry'de 0.28→0.42 arası 0→1
- Rain intensity: `Scene.tsx:82` — 0.28'den sonra 0'a iner, doğru davranıyor
- Steam sistemi: Scene.tsx'e yeni `steamsRef` eklenecek, ayrı Points objesi

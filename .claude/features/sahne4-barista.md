# Sahne 4 — Barista (barista)

## Amaç
Barista kahve hazırlıyor. El hareketleri, espresso makinesi, fincan. Atmosfer: amber, krem, sıcak. Kamera bardağa odaklanır.

## Bağlı Componentler
- `components/Scene.tsx` — barista geometry, camera path
- `components/ScrollManager.tsx` → `SceneOverlay` case `'barista'`
- `lib/sceneConfig.ts` → SCENES[3]

## Scroll Pozisyonu
- Start: 0.42
- End: 0.57
- Renk: `#1c0a00` bg, `#5c2800` accent

## Yapılacaklar
- [ ] Espresso makinesi geometrisi — `CylinderGeometry` (gövde) + küçük `TorusGeometry` (portafilter)
      Sahne merkezinde, metalik malzeme
- [ ] Fincan geometrisi — `CylinderGeometry` taper + `TorusGeometry` (kulp)
      Önde, kameranın odak noktası
- [ ] Buhar güçlü çıkıyor — entry'deki steam sistemi daha yoğun parametrelerle
- [ ] Kamera bezier path — barista sahnesi boyunca makineden fincana hafif arc
- [ ] "Her fincan bir hikaye" overlay Framer Motion ile fade-in/up
- [ ] El hareketi animasyonu — `CapsuleGeometry` arm, GSAP timeline ile portafilter'a gidip döner

## Teknik Notlar
- `getSceneProgress(SCENES[3], globalProgress)` ile lokal 0-1 progress
- Kamera arc: `camera.position.lerp(targetPos, 0.02)` animate loop içinde
- GSAP timeline scroll progress'e bağlanabilir: `gsap.timeline({paused:true}).progress(localP)`

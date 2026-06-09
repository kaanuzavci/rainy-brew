# Sahne 7 — Kapanış (closing)

## Amaç
Masa sahnesi. Fincan buharlanıyor, yağmur sesi dışarıdan geliyor. Rezervasyon formu ve iletişim. Son sahne olduğu için yavaş, dingin tempo.

## Bağlı Componentler
- `components/ScrollManager.tsx` → `SceneOverlay` case `'closing'`
- `components/ReservationForm.tsx` — (henüz yok)
- `components/Scene.tsx` — masa geometrisi
- `lib/sceneConfig.ts` → SCENES[6]

## Scroll Pozisyonu
- Start: 0.85
- End: 1.0

## Yapılacaklar
- [ ] Masa sahnesi — `PlaneGeometry` (masa yüzeyi), `CylinderGeometry` (fincan)
      Kamera üstten hafif açıyla bakar
- [ ] Pencere — arkada `PlaneGeometry`, dışarıda yağmur particle görünür
- [ ] `components/ReservationForm.tsx` oluştur
      - İsim input
      - Tarih seçici
      - Kişi sayısı
      - Submit butonu (şimdilik console.log)
      - Tasarım: amber border, dark bg, Tailwind
- [ ] İletişim bilgileri — adres, telefon, çalışma saatleri
- [ ] Sosyal medya ikonları — Instagram, Twitter placeholder
- [ ] Sayfa footer — copyright, "Made with ☕" 

## Teknik Notlar
- Bu sahne en uzun kalış süresi; scroll progress 0.85'ten sonra kullanıcı okuma yapar
- Rezervasyon formu `pointerEvents: 'all'` ile interaktif olmalı (diğer overlay'ler 'none')
- `ScrollManager.tsx:closing case` içinde pointerEvents değiştirilecek

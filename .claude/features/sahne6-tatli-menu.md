# Sahne 6 — Tatlı Menüsü (dessert-menu)

## Amaç
Tatlı menüsü, kahve menüsüyle tutarlı tasarımda. Görseller veya illüstrasyonlar eşliğinde ürünler belirir.

## Bağlı Componentler
- `components/ScrollManager.tsx` → `SceneOverlay` case `'dessert-menu'`
- `components/MenuCard.tsx` — kahve menüsüyle aynı component
- `lib/sceneConfig.ts` → SCENES[5]

## Scroll Pozisyonu
- Start: 0.71
- End: 0.85

## Ürün Listesi (placeholder)
| İsim | Açıklama | Fiyat |
|------|----------|-------|
| Tiramisu | Klasik İtalyan | ₺85 |
| Cheesecake | New York style | ₺80 |
| Brownie | Sıcak servis | ₺70 |
| Macaron | Günlük yapım | ₺45 |
| Croissant | Tereyağlı | ₺55 |
| Waffle | Mevsim meyve | ₺90 |

## Yapılacaklar
- [ ] `MenuCard.tsx` tatlı menüsüne bağla (aynı component, farklı veri)
- [ ] Kart renk varyasyonu — tatlı kartları biraz daha krem/bej ton
- [ ] Sahne geçişi akışkan görünsün — coffee-menu'den dessert-menu'ye smooth

## Teknik Notlar
- `components/MenuCard.tsx` kahve menüsü için yazılınca buraya direkt entegre edilir
- Renk farkı Tailwind className veya inline style ile yönetilebilir

# Sahne 5 — Kahve Menüsü (coffee-menu)

## Amaç
Kahve ürünleri sinematik şekilde sahneye giriyor. Kartlar stagger animasyonla belirir. Fiyat ve açıklamalar görünür.

## Bağlı Componentler
- `components/ScrollManager.tsx` → `SceneOverlay` case `'coffee-menu'`
- `components/MenuCard.tsx` — (henüz yok, oluşturulacak)
- `lib/sceneConfig.ts` → SCENES[4]

## Scroll Pozisyonu
- Start: 0.57
- End: 0.71

## Ürün Listesi (placeholder)
| İsim | Açıklama | Fiyat |
|------|----------|-------|
| Espresso | Tek shot, yoğun | ₺60 |
| Latte | Espresso + süt köpüğü | ₺75 |
| Cortado | Eşit espresso + süt | ₺70 |
| Filter Kahve | Günlük öğütme | ₺65 |
| Cold Brew | 18 saat demlenmiş | ₺80 |
| Türk Kahvesi | Geleneksel | ₺55 |

## Yapılacaklar
- [ ] `components/MenuCard.tsx` oluştur — Framer Motion `motion.div`
      Props: name, description, price, index (stagger delay için)
- [ ] `ScrollManager.tsx` coffee-menu overlay'ine gerçek veriyi bağla
- [ ] Framer Motion `staggerChildren` ile kartlar sırayla belirir
- [ ] Kart hover efekti: border rengi `#f5c97a`, hafif scale(1.02)
- [ ] `AnimatePresence` ile sahne geçişinde kartlar kaybolur
- [ ] Backdrop blur efekti kart arkaplanında

## Teknik Notlar
- Framer Motion'ın scroll-triggered animasyon için `useInView` veya `whileInView` kullanılabilir
- Ancak bu sahne GSAP pin içinde, bu yüzden `useInView` çalışmayabilir
- Alternatif: `ScrollManager.tsx` içindeki activeScene state'i props olarak alır, kartlar `animate` prop değişimine tepki verir

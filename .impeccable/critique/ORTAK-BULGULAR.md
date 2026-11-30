# Dashboard · Tek kaynak bulgu listesi

Kaynak: A v3 (24/40) ve A v5 (20/40) impeccable değerlendirmeleri. Bu dosyaya yalnızca **iki değerlendirmede de geçen** bulgular alındı. Bundan sonra yeni review yerine bu liste güncellenir.

Hedef ekran: Figma "Signal · Dashboard" → Dashboard / A v6.

## Ortak bulgular

| # | Bulgu | v3 | v5 | A v6'daki durum |
|---|---|---|---|---|
| 1 | Sayılardan kanıta (mesajlara) giden yol görünmüyor | P1 | P1 | Alt çizgi kaldırıldı. Satır hover'ında zemin + "Open 214 messages" tooltip'i, satırın tamamı talebi açıyor (States) |
| 2 | Başlıktaki karar ile tablodaki satır arasında yol yok / belirsiz | P1 | P1 | v5'te çözüldü (Needs decision + Decide), korunuyor |
| 3 | Review satırı: aksiyon yalnızca hover'da, focus durumu yok | P1 (Sam) | P1 | Hover'da Review korunuyor; focus'ta Review + 2px focus halkası (States). Hover'daki metin kesilmesi yalnızca v5'te geçtiği için kapsam dışı |
| 4 | Notify için önizleme / güvence yok | P2 | P2 | Notify önizleme açıyor, "Send to 22" ile onaylanıyor (States). Undo ve bekleme süresi yalnızca v5'te geçtiği için kapsam dışı |
| 5 | Hata kurtarma durumları yok (puan 1 → 0) | H9=1 | H9=0 | Kaynak senkron hatası + Retry (States) |
| 6 | Kullanıcının kontrolü zayıf (puan 2 → 1) | H3=2 | H3=1 | 3 ve 4 ile birlikte ele alındı |
| 7 | + ve chevron ikonları 2.39:1 kontrast | ✓ | ✓ | A v6'da 3:1 altında ikon kalmadı (ölçüldü, hepsi 4.83:1) |
| 8 | 24×24 altındaki tıklama hedefleri | ✓ | ✓ | Tablo başlık hücreleri 24px yapıldı, satır yüksekliği aynı. Review satırı ve chevron'lar satırın tamamı tıklanabilir sayıldı |
| 9 | Token'a bağlı olmayan spacing değerleri | 57 | 90 | 79 değer bağlandı; token karşılığı olmayan 5 adet 1px kaldı |

## Ortak sorular (karar kullanıcıda)

- Başlık cümlesi H1 mi olmalı? → **Karar verildi:** H1 greeting, cümle altında özet.
- "Requests" doğru isim mi (şikâyet, bug, talep)? → Açık.

## Tek değerlendirmede geçenler (şimdilik kapsam dışı)

v3: müşteri noktaları (v5'te ARR bar ile çözüldü), alt bant grid'i (v5'te çözüldü), AI önerisi olduğu belli değil (v5'te AI badge eklendi).
v5: pending verinin tutarı değiştirmesi, Slack zemininin taşması (kaldırıldı), aralık gösterimi sorusu.

## Kontrol · 2026-11-09 (A v6, tablo 2b sonrası)

Yöntem: yeni review yok; A v6 bu listeye göre kontrol edildi ve Figma'da ölçüldü.

| # | Durum | Not |
|---|---|---|
| 1 Kanıt yolu | Kısmen | Hover ipucu ve satır tıklaması States'te tanımlı. Linklerin açacağı kanıt görünümü çizilmedi |
| 2 Başlık → karar | Tamam | Needs decision kaldırıldı; Decide tüm Considering satırlarında hover'da çıkıyor, yalnızca Slack'te (risk + kararsız) sürekli görünüyor. Decide'ın açacağı ekran tanımsız |
| 3 Review focus | Tamam | Focus halkası States'te |
| 4 Notify güvencesi | Tamam | Önizleme + onay States'te |
| 5 Hata kurtarma | Kısmen | Yalnızca kaynak senkron hatası var. Yükleme ve boş veri durumları yok |
| 6 Kontrol | Kısmen | Hover Decide ve Notify önizlemesi eklendi; geri alma yok |
| 7 Kontrast | Tamam | İkonlar 4.83:1; segment göstergesinde kırmızı/iz 3.30:1 (grafik için 3:1 eşiğinin üstünde) |
| 8 Hedef boyutu | Tamam | 24×24 altında buton yok |
| 9 Spacing token | Tamam | Kalan 6 adet 32px padding de bağlandı; bağsız padding/gap kalmadı |

Açık kararlar: Decide ve kanıt linklerinin hedef ekranı · Review kartındaki chevron'lar kalsın mı · "Requests" adı.

## Boşluk ve tipografi · 2026-11-09 (A v8, rad-spacing + typeset)

### Boşluk hiyerarşisi (dıştan içe)
| Seviye | Nerede | Değer |
|---|---|---|
| Sayfa | Content padding | 20 / 32 / 32 / 32 |
| Bölümler arası | Banner, KPI, tablo, alt kartlar; kartlar arası | 24 |
| Kart içi | Kart padding | 20 |
| Kart başlığı → içerik | Tablo, KPI, alt kartlar | 16 (alt kartlar 20'den 16'ya indirildi) |
| Satırlar | Satır padding (ayırıcılı) | 12 + 12 · Feedback 16 + 16 |
| İç grup | Değer → açıklama, badge aralığı | 8 |
| En iç | Başlık → alt metin | 4 |

Uygulanan: alt kartlarda başlık → ilk satır 20 → 16 · sayfa başlığı → açıklama 2 → 4.
Bilerek bırakılan: Feedback satırları 16 + 16 (öğeleri daha büyük olduğu için dış boşlukları da büyük; kurala uygun).
**Karar verildi (2026-11-09):** Bölümler arası ve kartlar arası boşluk 24 (space/24). Güncel ekran: Dashboard / A v9 · Current (274:1755).

### Tipografi
Ölçek: 11 · 12 · 13 · 14 · 16 · 24 · 28. Başlık stilleri: H1 24 semibold, bölüm 16 semibold, satır başlığı 14 medium.
Uygulanan: banner metinleri library stillerine bağlandı (label/md, body/md).
Stilsiz kalanlar (bilerek): $6.8M ve $3.4M (elle harf aralığı), KPI açıklamaları (metin içinde mono rakam), başlık cümlesi (karışık ağırlık), logo harfi.
Gözlemler: 12/13/14 boyutları birbirine çok yakın ama hepsinin rolü ayrı (caption, etiket ve tablo rakamı, gövde) · KPI rakamları (28) H1'den (24) büyük; rakamlar odak olduğu için bilinçli · "Pinned" etiketi stilsiz (13 regular), karşılığı yok.

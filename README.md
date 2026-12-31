# Bayquşun Sirri

**Oyna:** https://husi-baqir.github.io/bayqusun-sirri/

Baykuşun Sırrı · The Owl’s Secret: tarayıcıda oynanan 2D dedektif oyunu. Çalıştırmak için: `npm install`, `npm run dev`.

```
npm install
npm run dev      # http://localhost:5188
npm test         # kural testleri
npm run build    # dist/
```

## Yapı

| Klasör | Görev |
|---|---|
| `src/investigation/` | Dava: diyalog, gizli nesne, fotoğraf birleştirme, laboratuvar, şüpheliler. Dava verisi `case1.ts` |
| `src/my-map/` | Bahçede yürüme, yol bulma, eşya yuvaları |
| `src/character-creator/` | Karakter oluşturma ve gardırop |
| `src/audio/` | Müzik, ortam sesi ve efektler; hepsi Web Audio ile kodda üretilir, ses dosyası yoktur. `score.ts` notalar, `engine.ts` çalgılar, `sound.ts` ayarlar |
| `src/assets/` | `id` ile görsel yükler; dosya yoksa etiketli kutu gösterir |
| `src/core/` | Ortak kayıt (`localStorage`), para, fiyatlar |

`investigation`, `my-map` ve `character-creator` birbirini içe aktarmaz. Altın yalnız davadan kazanılır; bahçe ve gardırop harcar.

**Davalar:** `case1.ts`–`case5.ts` elle yazıldı ve Baykuş Kulübü hikâyesini anlatır; sonrasını `endless.ts` üretir (yer, olay örgüsü, yöntem, ipuçları havuzdan gelir). Yeni yer eklemek için `PLACES`, yeni hikâye için `PLOTS`, yeni kişi için `CAST` listesine satır ekle. **Harita:** bölümler `src/core/catalog.ts` içindeki `AREAS` listesindedir.

## Görsel ekleme (Gemini)

1. `GEMINI_BATCH_PROMPTS.md` içindeki istemle görseli üret.
2. `assets/raw/<id>.png` olarak kaydet.
3. `npm run import-art` (Python, `pillow` ve `numpy` gerekir). Macenta zemini siler, boyutlandırır, yerine koyar, listeleri günceller.
4. Dedektifin başları, kıyafetleri ve aksesuarları tablo olarak `assets/raw/sheets/` içinde durur; `python scripts/build_avatar.py` onları kesip aynı tuvale hizalar. Tek tablo için: `build_avatar.py side_1 tones`. `side_*`, `back_*`, `hside_*`, `hback_*` yandan ve arkadan görünüş, `parts_*` yüz parçalarıdır; `tones` ten maskelerini yeniler.

İstem veya yeni görsel eklemek için `scripts/asset-defs.mjs` dosyasını düzenle, sonra `npm run assets`. `manifest.json` ve iki `.md` dosyası buradan üretilir.

## Diller ve görünüm

Oyun Türkçe, Azerbaycanca ve İngilizcedir. Metinlerin aslı Türkçedir ve sözlük anahtarı olarak kullanılır: arayüz `src/i18n/ui.ts`, hikâyeler `src/i18n/story.az.ts` ve `story.en.ts`. Yeni bir Türkçe metin eklenince `npm test` eksik çeviriyi gösterir.

`src/styles.css` yerleşimi, `src/theme.css` malzemeyi (kâğıt, deri, pirinç) ve telefon düzenini içerir. Arayüz görselleri `ui_*` kimlikleriyle manifesttedir.

# Sandık 2028

Türkiye 2028 seçimini konu alan, tarayıcıda çalışan Türkçe siyasi strateji oyunu. Bir partinin başına geçersin, seçime hazırlanırsın, sonra ülkeyi yönetir ya da muhalefette yoluna devam edersin.

## Nasıl oynanır

**Tarayıcıda oyna:** https://oraumeahmet-commits.github.io/sandik-2028/

Kendi bilgisayarında oynamak için depoyu indir, `oyun/index.html` dosyasını tarayıcıda aç. Kurulum gerekmez. Oyun ilerlemeni tarayıcıda saklar. Yazı tipleri Google Fonts'tan gelir; internet yoksa oyun sistem yazı tipiyle açılır.

## Neler var

- **Kampanya:** Otobüsle 81 ilde şehir şehir gezi, sesli mitingler, canlı yayın, vaatler, ittifaklar
- **Erken seçim sürprizi:** Seçim iki hafta öne alınır, adaylık dengeleri değişir
- **TV düellosu:** Seçtiğin rakip liderle beş başlıkta karşı karşıya canlı yayın
- **Lider görüşmeleri:** İttifak, Meclis desteği, saldırmazlık ve koalisyon pazarlığı; verdiğin sözler takip edilir
- **Ekonomi masası:** Faiz, kredi, kur ve vergi kolları, 19 kararname, bir yıl sonrasının tahmini
- **Etki zinciri:** Faiz, dolar, enflasyon, işsizlik, evlilik, doğum, genç göçü ve nüfus birbirini etkiler
- **Ülke yönetimi:** Kabine dosyaları, krizler, büyük projeler, dış geziler, yıllık hedefler ve karne; kaybedersen gölge kabine
- **Parti içi yarış:** İki parti içi rakip, 18 delege bloğu, imza toplama, seçim kurultayı
- **Koalisyon:** Azınlıkta kalınca ortak arama, ortak güveni, kurul toplantısı, bakanlık paylaşımı
- **Yerel seçim ve belediye:** Aday seçimi, projeler, hizmetler
- **Parlamenter sistem:** Anayasa değişikliği, referandum, başbakanlık, koalisyon
- **Rakip hamleleri, genel merkez yatırımları ve kurmay notu**

## Klasörler

| Yol | İçerik |
| --- | --- |
| `oyun/` | Oyunun kendisi: HTML, CSS ve JavaScript, bağımlılık yok |
| `test/` | Kendi kendine oynayan bot ve denetimler |

## Testler

Node.js yeterli. Komutları ana klasörde çalıştır:

```
node test/hepsi.js
node test/gezi.js
node test/bot.js YENI orta 1 10
bash test/kosu.sh
```

`bot.js` komutundaki değerler sırayla parti, oyuncu seviyesi (`bos`, `orta`, `usta`), tohum ve oynanacak yıl sayısıdır. `kosu.sh` dokuz kariyeri yan yana oynatır.

## Notlar

Bu bir kurgu ve simülasyondur. Oyundaki olaylar, sözler ve sonuçlar gerçek kişilerin görüşlerini ya da gerçek seçim tahminlerini yansıtmaz. Portreler oyun için çizildi, sesler tarayıcıda üretilir. İl sınırları Natural Earth verisidir (kamu malı). Evlilik, doğum ve nüfusun başlangıç değerleri TÜİK'in 2025 verisine, rezerv TCMB'nin Aralık 2026 verisine dayanır; genç göçü ve etki güçleri oyun varsayımıdır.

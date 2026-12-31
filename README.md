# Sandık 2028

Türkiye 2028 seçimini konu alan, tarayıcıda çalışan Türkçe siyasi strateji oyunu. Bir partinin başına geçersin, seçime hazırlanırsın, sonra ülkeyi yönetir ya da muhalefette yoluna devam edersin.

## Nasıl oynanır

**Tarayıcıda oyna:** https://oraumeahmet-commits.github.io/sandik-2028/

Kendi bilgisayarında oynamak için depoyu indir, `oyun/index.html` dosyasını tarayıcıda aç. Kurulum gerekmez. Oyun ilerlemeni tarayıcıda saklar. Yazı tipleri Google Fonts'tan gelir; internet yoksa oyun sistem yazı tipiyle açılır.

## Neler var

- **Kampanya:** Otobüsle 81 ilde şehir şehir gezi, sesli mitingler, canlı yayın, vaatler, ittifaklar
- **Erken seçim sürprizi:** Seçim iki hafta öne alınır, adaylık dengeleri değişir
- **Seçim sonrası:** Kabine, bütçe, yasalar, halkın memnuniyeti; kaybedersen gölge kabine
- **Parti içi yarış:** Hizipler, delegeler, kurultay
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
```

Son komuttaki değerler sırayla parti, oyuncu seviyesi (`bos`, `orta`, `usta`), tohum ve oynanacak yıl sayısıdır.

## Notlar

Bu bir kurgu ve simülasyondur. Oyundaki olaylar, sözler ve sonuçlar gerçek kişilerin görüşlerini ya da gerçek seçim tahminlerini yansıtmaz. Portreler oyun için çizildi, sesler tarayıcıda üretilir. İl sınırları Natural Earth verisidir (kamu malı).

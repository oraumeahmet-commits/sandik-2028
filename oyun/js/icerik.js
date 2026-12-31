// Oyunun sabit içeriği. Gerçek kişiler yalnızca ad ve görevle geçer; olay ve krizler kurgusal kadrolara yazılır.
// ide: [ekonomi: devletçi -10..10 piyasacı, kimlik: çoğulcu -10..10 milliyetçi, yaşam: laik -10..10 muhafazakâr, yönetim: parlamenter -10..10 başkanlık]
const PARTILER = {
  AKP: { ad: 'Adalet ve Kalkınma Partisi', kisa: 'AK Parti', renk: '#f39200', ide: [3, 4, 7, 9], mv: 280, lider: 'Recep Tayyip Erdoğan', kasa: 420, zorluk: 'Orta', not: 'İktidarda başlarsın. Aday olabilmen için Meclis’ten seçim kararı çıkarman gerekir.' },
  YENI: { ad: 'YENİ Parti', kisa: 'YENİ', renk: '#d6001c', ide: [-3, -1, -7, -9], mv: 89, lider: 'Özgür Özel', kasa: 170, zorluk: 'Orta', not: 'Ana muhalefet. Hazine yardımı yok, teşkilat yeni; ama seçmen değişim istiyor.' },
  CHP: { ad: 'Cumhuriyet Halk Partisi', kisa: 'CHP', renk: '#ee7b95', ide: [-4, 1, -7, -8], mv: 43, lider: 'Kemal Kılıçdaroğlu', kasa: 330, zorluk: 'Zor', not: 'Kasa dolu, seçmen dağılmış. Baraj ile yeniden doğuş arasında bir yol.' },
  DEM: { ad: 'Halkların Eşitlik ve Demokrasi Partisi', kisa: 'DEM', renk: '#7b3fa0', ide: [-6, -9, -6, -9], mv: 58, lider: 'Tuncer Bakırhan', kasa: 190, zorluk: 'Zor', not: 'Doğuda güçlü, Meclis’te kilit parti. Koalisyon hesabı senden geçer.' },
  MHP: { ad: 'Milliyetçi Hareket Partisi', kisa: 'MHP', renk: '#5e1414', ide: [0, 9, 5, 8], mv: 46, lider: 'Devlet Bahçeli', kasa: 200, zorluk: 'Zor', not: 'İttifak ortağısın. Desteğin pahalı, sabrın sınırlı.' },
  IYI: { ad: 'İYİ Parti', kisa: 'İYİ', renk: '#1e9bd7', ide: [2, 6, -1, -7], mv: 26, lider: 'Müsavat Dervişoğlu', kasa: 150, zorluk: 'Zor', not: 'Merkez sağda boşluk var. İki bloğun arasından yürüyeceksin.' },
  ZAFER: { ad: 'Zafer Partisi', kisa: 'Zafer', renk: '#5b6770', ide: [0, 10, -3, -5], mv: 0, lider: 'Ümit Özdağ', kasa: 60, zorluk: 'Çok zor', not: 'Meclis dışındasın. Barajı geçmek başlı başına bir zafer.' },
  YRP: { ad: 'Yeniden Refah Partisi', kisa: 'YRP', renk: '#00885a', ide: [-3, 4, 10, -1], mv: 3, lider: 'Fatih Erbakan', kasa: 70, zorluk: 'Çok zor', not: 'Muhafazakâr seçmenin alternatifi olma iddiası.' },
  ANAHTAR: { ad: 'Anahtar Parti', kisa: 'Anahtar', renk: '#c9a227', ide: [2, 6, 4, -6], mv: 0, lider: 'Yavuz Ağıralioğlu', kasa: 50, zorluk: 'Çok zor', not: 'Sıfırdan teşkilat kuracaksın.' },
  DIGER: { ad: 'Diğer partiler', kisa: 'Diğer', renk: '#8a9299', ide: [0, -1, 2, -6], mv: 55, lider: '', kasa: 40, oynanmaz: 1 },
};
const BAG_RENK = '#4b5b63', KAY_RENK = '#2b2f33';

// Cumhurbaşkanı adayları: kar = karizma (oyun içi varsayım), uy = parti seçmenine ek çekim
const ADAYLAR = {
  AKP: [
    { ad: 'Recep Tayyip Erdoğan', kar: 1.0, ide: [3, 4, 7, 9], kilit: 1 },
    { ad: 'Hakan Fidan', kar: 0.45, ide: [3, 5, 5, 8] },
    { ad: 'Cevdet Yılmaz', kar: 0.2, ide: [4, 2, 6, 8] },
    { ad: 'Numan Kurtulmuş', kar: 0.2, ide: [1, 2, 7, 7] }],
  YENI: [
    { ad: 'Özgür Özel', kar: 0.5, ide: [-3, -1, -7, -9] },
    { ad: 'Mansur Yavaş', kar: 0.8, ide: [0, 4, -2, -7], uy: { MHP: .5, IYI: .9, ZAFER: .8, CHP: .7, ANAHTAR: .5, DEM: -.9 }, uyari: 'Bağımsız. Parti içindeki reform kanadı mesafeli, sağ seçmene açık.' },
    { ad: 'Ekrem İmamoğlu', kar: 0.85, ide: [-1, -1, -5, -9], uy: { DEM: .6, CHP: .4 }, risk: .8, uyari: 'Diploma iptali kararı nedeniyle YSK başvuruyu büyük olasılıkla reddeder.' }],
  CHP: [{ ad: 'Kemal Kılıçdaroğlu', kar: 0.3, ide: [-4, -1, -5, -9] }, { ad: 'Mansur Yavaş', kar: 0.8, ide: [0, 4, -2, -7], uy: { MHP: .5, IYI: .9, ZAFER: .8, YENI: .6, DEM: -.9 }, uyari: 'Bağımsız aday. Ortak adaylık için YENİ Parti ile uzlaşma gerekir.' }],
  DEM: [{ ad: 'Tülay Hatimoğulları', kar: 0.3, ide: [-7, -9, -7, -9] }, { ad: 'Tuncer Bakırhan', kar: 0.35, ide: [-6, -9, -5, -9] }],
  MHP: [{ ad: 'Devlet Bahçeli', kar: 0.35, ide: [0, 9, 5, 8] }],
  IYI: [{ ad: 'Müsavat Dervişoğlu', kar: 0.3, ide: [2, 6, -1, -7] }],
  ZAFER: [{ ad: 'Ümit Özdağ', kar: 0.35, ide: [0, 10, -3, -5] }],
  YRP: [{ ad: 'Fatih Erbakan', kar: 0.35, ide: [-3, 4, 10, -1] }],
  ANAHTAR: [{ ad: 'Yavuz Ağıralioğlu', kar: 0.35, ide: [2, 6, 4, -6] }],
};

const GRUPLAR = {
  emekli: { ad: 'Emekliler', n: 16, w: { alim: 5, saglik: 3, konut: 1, umut: 1 }, ist: 'Maaş zammı, bayram ikramiyesi, hastane randevusu' },
  isci: { ad: 'Asgari ücretliler ve işçiler', n: 17, w: { alim: 5, is: 3, konut: 2 }, ist: 'Ara zam, sendika, servis, kira' },
  memur: { ad: 'Memurlar', n: 9, w: { alim: 4, adalet: 2, egitim: 2, umut: 1 }, ist: 'Toplu sözleşme, mülakatın kalkması' },
  genc: { ad: 'Gençler', n: 14, w: { is: 4, umut: 3, adalet: 2, konut: 2, egitim: 2 }, ist: 'İş, yurt, internet, liyakat' },
  esnaf: { ad: 'Esnaf ve KOBİ', n: 10, w: { alim: 3, umut: 3, is: 1, guvenlik: 1 }, ist: 'Kredi faizi, vergi, kira stopajı' },
  ciftci: { ad: 'Çiftçiler', n: 9, w: { alim: 4, umut: 2, saglik: 1, egitim: 1 }, ist: 'Mazot, gübre, taban fiyat, sulama' },
  kentli: { ad: 'Kentli orta sınıf', n: 12, w: { konut: 3, adalet: 3, egitim: 3, umut: 2, alim: 2 }, ist: 'Okul, vergi, hukuk güvenliği, trafik' },
  muhafazakar: { ad: 'Muhafazakârlar', n: 18, w: { umut: 2, guvenlik: 2, alim: 3, saglik: 1 }, ist: 'Aile, değerler, istikrar' },
  milliyetci: { ad: 'Milliyetçiler', n: 14, w: { guvenlik: 4, alim: 2, umut: 2 }, ist: 'Sınır güvenliği, göç, savunma' },
  kurt: { ad: 'Kürt seçmenler', n: 12, w: { adalet: 4, is: 3, umut: 2, egitim: 1 }, ist: 'Demokrasi, kayyum, istihdam' },
};
const GOSTERGE = { alim: 'Alım gücü', is: 'İstihdam', saglik: 'Sağlık', egitim: 'Eğitim', guvenlik: 'Güvenlik', adalet: 'Adalet', konut: 'Konut', umut: 'Gelecek umudu' };

const GUNDEM = {
  deprem: 'Deprem hazırlığı', kira: 'Kira ve barınma', ulasim: 'Ulaşım', sanayi: 'Sanayi ve OSB', cevre: 'Çevre ve hava', tarim: 'Tarım girdileri', sinir: 'Sınır ticareti', emekli: 'Emekli geçimi',
  turizm: 'Turizm', konut: 'Konut açığı', goc: 'Genç göçü', maden: 'Madenler', saglik: 'Hastane erişimi', hayvancilik: 'Hayvancılık', su: 'Su ve kuraklık', issizlik: 'İşsizlik', guvenlik: 'Asayiş',
  egitim: 'Okul ve yurt', memur: 'Memur hakları', esnaf: 'Esnaf borçları', findik: 'Fındık fiyatı', cay: 'Çay alımı', altyapi: 'Altyapı ve sel', enerji: 'Elektrik faturası', adalet: 'Hukuk ve temsil',
};
const GUNDEM_GRUP = { deprem: ['kentli', 'emekli'], kira: ['genc', 'isci'], ulasim: ['kentli', 'isci'], sanayi: ['isci', 'esnaf'], cevre: ['kentli', 'genc'], tarim: ['ciftci'], sinir: ['esnaf', 'kurt'], emekli: ['emekli'], turizm: ['esnaf', 'isci'], konut: ['kentli', 'genc'], goc: ['genc', 'muhafazakar'], maden: ['isci'], saglik: ['emekli'], hayvancilik: ['ciftci'], su: ['ciftci', 'kentli'], issizlik: ['genc', 'isci'], guvenlik: ['milliyetci', 'esnaf'], egitim: ['genc', 'memur'], memur: ['memur'], esnaf: ['esnaf'], findik: ['ciftci'], cay: ['ciftci'], altyapi: ['muhafazakar', 'esnaf'], enerji: ['isci', 'ciftci'], adalet: ['kurt', 'kentli'] };

const HIZIPLER = {
  teskilat: { ad: 'Teşkilatçılar', ne: 'İl ve ilçe başkanları. Kadro ve saha ister.' },
  reform: { ad: 'Yenilikçiler', ne: 'Tüzük değişikliği, açık önseçim, yeni yüzler.' },
  gelenek: { ad: 'Gelenekçiler', ne: 'Partinin kurucu çizgisinden taviz istemez.' },
  genclik: { ad: 'Gençlik ve kadın kolları', ne: 'Kota, görünürlük, dijital siyaset.' },
  belediye: { ad: 'Belediyeciler', ne: 'Başkanlar ve meclis üyeleri. Kaynak ve özerklik ister.' },
};

const HIZMET = ['Ulaşım', 'Su ve altyapı', 'Temizlik ve çevre', 'Sosyal yardım', 'Konut ve afet', 'Park, kültür, gençlik'];

// Vaatler: f = yaklaşık yıllık maliyet (% GSYH), g = ilgilenen gruplar, y = tutma koşulu olan yasa
const VAATLER = [
  { id: 'v_emekli', ad: 'En düşük emekli aylığı asgari ücrete eşitlenecek', f: 1.1, g: { emekli: 9, kentli: -1 }, y: 'y_emekli' },
  { id: 'v_mulakat', ad: 'Kamuda mülakat kaldırılacak', f: 0, g: { genc: 5, memur: 4 }, y: 'y_mulakat' },
  { id: 'v_vergi', ad: 'Asgari ücretlinin gelir vergisi dilimi düşecek', f: .6, g: { isci: 6, memur: 3 }, y: 'y_vergi' },
  { id: 'v_kyk', ad: 'KYK borçları silinecek, burslar artacak', f: .3, g: { genc: 7, kentli: 1 }, y: 'y_kyk' },
  { id: 'v_mazot', ad: 'Çiftçiye ÖTV’siz mazot', f: .3, g: { ciftci: 8 }, y: 'y_mazot' },
  { id: 'v_konut', ad: 'Beş yılda 1 milyon sosyal konut', f: .8, g: { isci: 4, genc: 4, kentli: 2 }, y: 'y_konut' },
  { id: 'v_esnaf', ad: 'Esnafa faizsiz can suyu kredisi', f: .3, g: { esnaf: 7 }, y: 'y_esnaf' },
  { id: 'v_parlamenter', ad: 'Güçlendirilmiş parlamenter sisteme dönüş', f: 0, g: { kentli: 5, kurt: 4, memur: 2, muhafazakar: -3 }, y: 'y_parlamenter', yon: -1 },
  { id: 'v_istikrar', ad: 'Başkanlık sistemi güçlenerek sürecek', f: 0, g: { muhafazakar: 5, milliyetci: 2, kentli: -4, kurt: -3 }, yon: 1 },
  { id: 'v_kayyum', ad: 'Kayyum uygulamasına son', f: 0, g: { kurt: 9, kentli: 2, milliyetci: -4 }, y: 'y_kayyum' },
  { id: 'v_sinir', ad: 'Sınır güvenliği ve düzenli geri dönüş programı', f: .2, g: { milliyetci: 7, isci: 2, kurt: -1 }, y: 'y_sinir' },
  { id: 'v_yargi', ad: 'HSK’nın yapısı değişecek, yargı bağımsızlığı', f: 0, g: { kentli: 5, kurt: 3, memur: 2 }, y: 'y_yargi' },
  { id: 'v_okul', ad: 'Okullarda ücretsiz bir öğün yemek', f: .4, g: { isci: 4, kentli: 3, kurt: 2 }, y: 'y_okul' },
  { id: 'v_aile', ad: 'Aile destek paketi ve doğum izni', f: .4, g: { muhafazakar: 6, isci: 2 }, y: 'y_aile' },
  { id: 'v_randevu', ad: 'Hastane randevusu en geç üç günde', f: .5, g: { emekli: 5, isci: 2, muhafazakar: 2 }, y: 'y_saglik' },
  { id: 'v_savunma', ad: 'Yerli savunma sanayisine iki kat bütçe', f: .4, g: { milliyetci: 5, muhafazakar: 2 }, y: 'y_savunma' },
  { id: 'v_faiz', ad: 'Enflasyon iki yılda tek haneye inecek', f: 0, g: { emekli: 3, isci: 3, esnaf: 3, kentli: 3 }, olc: 'enf' },
  { id: 'v_deprem', ad: 'Riskli yapıların üçte biri yenilenecek', f: .7, g: { kentli: 4, emekli: 2 }, y: 'y_deprem' },
  { id: 'v_gencis', ad: 'Her genç için ilk iş güvencesi', f: .5, g: { genc: 6 }, y: 'y_gencis' },
  { id: 'v_yerel', ad: 'Belediyelere daha fazla yetki ve gelir', f: .2, g: { kentli: 3, kurt: 3 }, y: 'y_yerel' },
];

// Yasalar. ide: [eksen, yön]; e: etkiler; gec: tam etki için ay
const YASALAR = [
  { id: 'y_emekli', ad: 'Emekli Aylıklarının Düzenlenmesi', ack: 'En düşük aylık asgari ücrete bağlanır.', ide: [0, -6], e: { g: { emekli: 9 }, butce: 1.0, enf: .8, alim: 3 }, gec: 1 },
  { id: 'y_mulakat', ad: 'Mülakatın Kaldırılması', ack: 'Kamuya girişte yalnızca yazılı sınav.', ide: [3, -4], e: { g: { genc: 5, memur: 4 }, adalet: 4, hizip: { teskilat: -6 } }, gec: 2 },
  { id: 'y_vergi', ad: 'Ücretlilere Vergi İndirimi', ack: 'Gelir vergisi dilimleri yeniden çizilir.', ide: [0, 3], e: { g: { isci: 6, memur: 4 }, butce: .6, buyume: .3, alim: 2 }, gec: 3 },
  { id: 'y_servet', ad: 'Servet ve Rant Vergisi', ack: 'Çoklu konut ve büyük servetten ek vergi.', ide: [0, -8], e: { g: { isci: 3, genc: 2, esnaf: -2, kentli: -3 }, butce: -.8, buyume: -.3 }, gec: 4 },
  { id: 'y_kyk', ad: 'Öğrenci Borçlarının Silinmesi', ack: 'KYK borçları silinir, burs artar.', ide: [0, -4], e: { g: { genc: 7 }, butce: .3, egitim: 1 }, gec: 1 },
  { id: 'y_mazot', ad: 'Tarımsal Girdi Desteği', ack: 'Mazot ve gübrede vergi iadesi.', ide: [0, -3], e: { g: { ciftci: 8 }, butce: .3, enf: -.3 }, gec: 4 },
  { id: 'y_konut', ad: 'Sosyal Konut Seferberliği', ack: 'Hazine arazisinde kira odaklı üretim.', ide: [0, -4], e: { g: { isci: 3, genc: 3 }, butce: .7, konut: 10, buyume: .4 }, gec: 14 },
  { id: 'y_kira', ad: 'Kira Artışına Tavan', ack: 'Yıllık kira artışına yasal sınır.', ide: [0, -7], e: { g: { genc: 4, isci: 3, kentli: -2, emekli: -1 }, konut: -3 }, gec: 2 },
  { id: 'y_esnaf', ad: 'Esnaf Can Suyu Paketi', ack: 'Faizsiz kredi ve prim ertelemesi.', ide: [0, -1], e: { g: { esnaf: 8 }, butce: .3, buyume: .2 }, gec: 2 },
  { id: 'y_yargi', ad: 'Yargı Reformu', ack: 'HSK üyelerinin seçimi ve tutukluluk sınırı.', ide: [3, -8], e: { g: { kentli: 4, kurt: 3 }, adalet: 12, buyume: .3 }, gec: 8 },
  { id: 'y_kayyum', ad: 'Kayyum Düzenlemesinin Kaldırılması', ack: 'Görevden alınan başkanın yerine meclis seçer.', ide: [1, -8], e: { g: { kurt: 9, milliyetci: -4 }, adalet: 5, kayyum: 1 }, gec: 1 },
  { id: 'y_sinir', ad: 'Sınır ve Göç Yönetimi', ack: 'Geri kabul merkezleri ve sınır sistemleri.', ide: [1, 6], e: { g: { milliyetci: 6, isci: 1 }, guvenlik: 5, butce: .2 }, gec: 4 },
  { id: 'y_okul', ad: 'Okulda Ücretsiz Yemek', ack: 'Devlet okullarında bir öğün.', ide: [0, -4], e: { g: { isci: 4, kentli: 2, kurt: 2 }, egitim: 5, butce: .4 }, gec: 3 },
  { id: 'y_aile', ad: 'Aile Destek Paketi', ack: 'Doğum izni, evlilik kredisi, çocuk yardımı.', ide: [2, 5], e: { g: { muhafazakar: 5, isci: 2 }, butce: .4 }, gec: 2 },
  { id: 'y_saglik', ad: 'Sağlıkta Randevu ve Personel Yasası', ack: 'Yeni kadrolar, aile hekimliği.', ide: [0, -4], e: { g: { emekli: 4 }, saglik: 10, butce: .5 }, gec: 9 },
  { id: 'y_sehir', ad: 'Şehir Hastaneleri Sözleşme Revizyonu', ack: 'Garantili ödemeler yeniden pazarlık edilir.', ide: [0, -5], e: { g: { kentli: 2 }, butce: -.4, buyume: -.1, saglik: -1 }, gec: 6 },
  { id: 'y_savunma', ad: 'Savunma Sanayisi Fonu', ack: 'Yerli üretime uzun vadeli fon.', ide: [1, 5], e: { g: { milliyetci: 4, muhafazakar: 1 }, guvenlik: 5, butce: .4, buyume: .2 }, gec: 10 },
  { id: 'y_deprem', ad: 'Kentsel Dönüşüm ve Yapı Denetimi', ack: 'Denetim bağımsızlaşır, dönüşüme kaynak.', ide: [0, -2], e: { g: { kentli: 3 }, konut: 6, butce: .5, deprem: 25 }, gec: 12 },
  { id: 'y_gencis', ad: 'Genç İstihdam Teşviki', ack: 'İlk işte prim devletten.', ide: [0, 1], e: { g: { genc: 5, esnaf: 2 }, iss: -.8, butce: .4 }, gec: 6 },
  { id: 'y_yerel', ad: 'Yerel Yönetimler Reformu', ack: 'Belediyelere vergi payı ve yetki.', ide: [3, -5], e: { g: { kentli: 3, kurt: 3 }, butce: .2, belediye: 8, hizip: { belediye: 8 } }, gec: 6 },
  { id: 'y_ihale', ad: 'Kamu İhale Kanunu', ack: 'İstisnalar kalkar, tüm ihaleler yayımlanır.', ide: [3, -4], e: { g: { kentli: 3, esnaf: 2 }, butce: -.4, adalet: 5, hizip: { teskilat: -5 } }, gec: 8 },
  { id: 'y_ozel', ad: 'Özelleştirme Paketi', ack: 'Liman, enerji dağıtımı ve arazi satışı.', ide: [0, 8], e: { g: { isci: -4, milliyetci: -2, esnaf: 1 }, butce: -1.0, buyume: .3 }, gec: 4 },
  { id: 'y_sendika', ad: 'Sendikal Haklar Yasası', ack: 'Yetki barajı düşer, grev yasağı daralır.', ide: [0, -7], e: { g: { isci: 6, memur: 2, esnaf: -2 }, alim: 2, buyume: -.1 }, gec: 5 },
  { id: 'y_nukleer', ad: 'Yenilenebilir Enerji Yasası', ack: 'Güneş ve rüzgâra alım garantisi.', ide: [0, 0], e: { g: { genc: 2, kentli: 2 }, butce: .2, enf: -.6, buyume: .3 }, gec: 18 },
  { id: 'y_mesem', ad: 'Mesleki Eğitim Reformu', ack: 'Denetimli staj, okul-sanayi ortaklığı.', ide: [0, 0], e: { g: { isci: 2, genc: 2 }, egitim: 7, iss: -.4, butce: .2 }, gec: 14 },
  { id: 'y_medya', ad: 'Basın ve İnternet Özgürlüğü Yasası', ack: 'Erişim engeli yalnız mahkeme kararıyla.', ide: [2, -5], e: { g: { genc: 4, kentli: 3, muhafazakar: -2 }, adalet: 4 }, gec: 1 },
  { id: 'y_guvenlik', ad: 'İç Güvenlik Paketi', ack: 'Kolluk yetkileri genişler.', ide: [3, 6], e: { g: { milliyetci: 3, muhafazakar: 2, kentli: -4, kurt: -5, genc: -2 }, guvenlik: 7, adalet: -6 }, gec: 1 },
  { id: 'y_ittifak', ad: 'Seçim Barajının Yüzde 3’e İnmesi', ack: 'Bir yıl içindeki seçimde uygulanmaz.', ide: [3, -6], e: { g: { kentli: 1, kurt: 1 }, baraj: 3 }, gec: 0 },
  { id: 'y_parlamenter', ad: 'Parlamenter Sistem Anayasa Paketi', ack: 'Başbakanlık geri gelir. 360 oyla referandum, 400 oyla doğrudan.', ide: [3, -10], e: {}, gec: 0, anayasa: 1 },
  { id: 'y_baskanlik', ad: 'Başkanlık Sistemine Dönüş Paketi', ack: 'Başbakanlık kalkar. 360 oyla referandum, 400 oyla doğrudan.', ide: [3, 10], e: {}, gec: 0, anayasa: 1 },
];

// Parlamenter sistem paketinin isteğe bağlı maddeleri: her partiye verdiği puan ideolojiden hesaplanır
const MADDELER = [
  { id: 'm_baraj', ad: 'Seçim barajı yüzde 3', p: { DEM: 2, ZAFER: 7, YRP: 7, ANAHTAR: 7, IYI: 4, DIGER: 9, CHP: 4, AKP: -4, MHP: 2, YENI: 1 } },
  { id: 'm_yapici', ad: 'Yapıcı güvensizlik oyu', p: { YENI: 3, CHP: 3, IYI: 3, AKP: 3, MHP: 2, DIGER: 2 } },
  { id: 'm_yedi', ad: 'Cumhurbaşkanı tek dönem, yedi yıl, partisiz', p: { YENI: 3, CHP: 4, IYI: 4, DIGER: 3, YRP: 2, ANAHTAR: 2, AKP: -4 } },
  { id: 'm_yargi', ad: 'HSK’nın yeniden yapılandırılması', p: { YENI: 5, CHP: 4, DEM: 5, IYI: 2, DIGER: 4, AKP: -7, MHP: -6 } },
  { id: 'm_kayyum', ad: 'Seçilmiş başkanı yalnız kesinleşmiş yargı kararı görevden alır', p: { DEM: 12, YENI: 4, CHP: 2, DIGER: 3, MHP: -9, ZAFER: -10, IYI: -6, ANAHTAR: -5, AKP: -4 } },
  { id: 'm_butce', ad: 'Bütçe hakkı ve kesin hesap komisyonu', p: { YENI: 2, CHP: 3, IYI: 3, DIGER: 2, YRP: 2, ANAHTAR: 2 } },
  { id: 'm_aile', ad: 'Ailenin korunmasına anayasal güvence', p: { AKP: 7, YRP: 10, MHP: 5, ANAHTAR: 4, YENI: -5, DEM: -7, CHP: -4 } },
  { id: 'm_dil', ad: 'İlk dört maddeye dokunulmayacağı beyanı', p: { MHP: 9, ZAFER: 9, IYI: 7, ANAHTAR: 6, AKP: 3, CHP: 5, YENI: 2, DEM: -5 } },
];

const BAKANLIK = {
  hazine: { ad: 'Hazine ve Maliye', deg: 5, etk: 'enf' }, icisleri: { ad: 'İçişleri', deg: 5, etk: 'guvenlik' }, disisleri: { ad: 'Dışişleri', deg: 4, etk: 'itibar' }, adalet: { ad: 'Adalet', deg: 4, etk: 'adalet' },
  savunma: { ad: 'Milli Savunma', deg: 3, etk: 'guvenlik' }, egitim: { ad: 'Milli Eğitim', deg: 4, etk: 'egitim' }, saglik: { ad: 'Sağlık', deg: 3, etk: 'saglik' }, calisma: { ad: 'Çalışma ve Sosyal Güvenlik', deg: 3, etk: 'is' },
  sehircilik: { ad: 'Çevre ve Şehircilik', deg: 4, etk: 'konut' }, ulastirma: { ad: 'Ulaştırma', deg: 4, etk: 'belediye' }, tarim: { ad: 'Tarım ve Orman', deg: 3, etk: 'ciftci' }, sanayi: { ad: 'Sanayi ve Teknoloji', deg: 3, etk: 'buyume' },
};
const BUTCE = {
  saglik: { ad: 'Sağlık', et: 'saglik' }, egitim: { ad: 'Eğitim', et: 'egitim' }, sosyal: { ad: 'Sosyal yardım ve maaşlar', et: 'alim' }, guvenlik: { ad: 'Savunma ve güvenlik', et: 'guvenlik' },
  konut: { ad: 'Konut ve afet', et: 'konut' }, altyapi: { ad: 'Ulaştırma ve altyapı', et: 'buyume' }, tarim: { ad: 'Tarım', et: 'ciftci' }, yargi: { ad: 'Yargı ve kurumlar', et: 'adalet' },
};
const FAIZ_POL = [{ ad: 'Çok gevşek', r: -8 }, { ad: 'Gevşek', r: -2 }, { ad: 'Dengeli', r: 3 }, { ad: 'Sıkı', r: 7 }, { ad: 'Çok sıkı', r: 11 }];

// Koalisyon protokolü maddeleri
const PROTOKOL = [
  { id: 'k_parl', ad: 'Parlamenter sistem 12 ayda Meclis’e gelir', ide: [3, -9], y: 'y_parlamenter', sure: 12 },
  { id: 'k_yargi', ad: 'Yargı reformu ilk 6 ayda', ide: [3, -7], y: 'y_yargi', sure: 6 },
  { id: 'k_emekli', ad: 'Emekli aylıklarına iyileştirme', ide: [0, -5], y: 'y_emekli', sure: 6 },
  { id: 'k_sinir', ad: 'Sınır ve göç yasası', ide: [1, 7], y: 'y_sinir', sure: 8 },
  { id: 'k_kayyum', ad: 'Kayyum düzenlemesi kalkar', ide: [1, -8], y: 'y_kayyum', sure: 6 },
  { id: 'k_aile', ad: 'Aile destek paketi', ide: [2, 6], y: 'y_aile', sure: 8 },
  { id: 'k_mali', ad: 'Bütçe açığı yüzde 4’ü geçmez', ide: [0, 6], olc: 'butce', sure: 18 },
  { id: 'k_ihale', ad: 'Yeni ihale kanunu', ide: [3, -4], y: 'y_ihale', sure: 10 },
  { id: 'k_laik', ad: 'Eğitimde müfredat yenilenir', ide: [2, -6], sure: 12, y: 'y_mesem' },
];

// Belediye projeleri. h: hizmet dizini, gun: ilgili yerel gündemler, sure: aşama başına ay, m: belediye bütçesi maliyeti
const PROJELER = [
  { id: 'p_metro', ad: 'Metro hattı', h: 0, gun: ['ulasim'], art: 22, sure: 3, m: 70, by: 1 },
  { id: 'p_tramvay', ad: 'Tramvay hattı', h: 0, gun: ['ulasim'], art: 15, sure: 2, m: 42, by: 1 },
  { id: 'p_otobus', ad: 'Elektrikli otobüs filosu', h: 0, gun: ['ulasim', 'cevre', 'enerji'], art: 9, sure: 1, m: 22 },
  { id: 'p_su', ad: 'İçme suyu ve kayıp-kaçak yenilemesi', h: 1, gun: ['su', 'altyapi'], art: 15, sure: 2, m: 34 },
  { id: 'p_dere', ad: 'Dere ıslahı ve yağmur suyu hattı', h: 1, gun: ['altyapi', 'su'], art: 13, sure: 2, m: 30 },
  { id: 'p_aritma', ad: 'İleri biyolojik arıtma', h: 2, gun: ['cevre', 'su', 'turizm'], art: 14, sure: 2, m: 36 },
  { id: 'p_kati', ad: 'Katı atıktan enerji tesisi', h: 2, gun: ['cevre', 'enerji'], art: 11, sure: 2, m: 28 },
  { id: 'p_lokanta', ad: 'Kent lokantaları', h: 3, gun: ['emekli', 'issizlik', 'kira'], art: 9, sure: 1, m: 14 },
  { id: 'p_kres', ad: 'Mahalle kreşleri', h: 3, gun: ['egitim', 'issizlik', 'memur'], art: 10, sure: 1, m: 18 },
  { id: 'p_yurt', ad: 'Belediye öğrenci yurdu', h: 3, gun: ['egitim', 'kira', 'goc'], art: 11, sure: 1, m: 22 },
  { id: 'p_uretici', ad: 'Üretici pazarı ve alım garantisi', h: 3, gun: ['tarim', 'hayvancilik', 'findik', 'cay'], art: 11, sure: 1, m: 18 },
  { id: 'p_donusum', ad: 'Yerinde kentsel dönüşüm', h: 4, gun: ['deprem', 'konut'], art: 18, sure: 3, m: 52 },
  { id: 'p_afet', ad: 'Afet koordinasyon merkezi', h: 4, gun: ['deprem', 'altyapi'], art: 10, sure: 1, m: 20 },
  { id: 'p_kiralik', ad: 'Belediyeden kiralık konut', h: 4, gun: ['kira', 'konut'], art: 13, sure: 2, m: 36 },
  { id: 'p_genc', ad: 'Gençlik ve kültür merkezi', h: 5, gun: ['goc', 'egitim', 'guvenlik'], art: 10, sure: 1, m: 18 },
  { id: 'p_sahil', ad: 'Sahil ve meydan düzenlemesi', h: 5, gun: ['turizm', 'esnaf'], art: 11, sure: 1, m: 22 },
];
const ASAMA = ['Fizibilite', 'Finansman', 'Kamulaştırma', 'İnşaat', 'İşletme'];

// Kürsü kartları: tur = konuşma tonu, gun = hangi gündeme oturur
const KURSU = [
  { t: 'Pazardaki file neden boş, onu konuşalım.', ton: 'dert', g: { emekli: 2, isci: 2 }, gun: ['emekli', 'issizlik', 'kira'] },
  { t: 'Bu şehrin gençleri otogarda vedalaşmayacak.', ton: 'umut', g: { genc: 3 }, gun: ['goc', 'issizlik', 'egitim'] },
  { t: 'Mazotun fiyatını tarladan değil masadan bilenlere sesleniyorum.', ton: 'elestiri', g: { ciftci: 3 }, gun: ['tarim', 'findik', 'cay', 'hayvancilik'] },
  { t: 'Kolon kesen de, göz yuman da hesap verecek.', ton: 'elestiri', g: { kentli: 2, emekli: 1 }, gun: ['deprem', 'konut'] },
  { t: 'Kimsenin inancıyla, kimliğiyle, kıyafetiyle işimiz yok.', ton: 'birlik', g: { kurt: 2, muhafazakar: 1, kentli: 1 }, gun: ['adalet'] },
  { t: 'Bayrak tektir, vatan tektir, millet birdir.', ton: 'birlik', g: { milliyetci: 3, kurt: -1 }, gun: ['guvenlik', 'sinir'] },
  { t: 'Hastanede sıra değil, şifa bekleyeceksiniz.', ton: 'vaat', g: { emekli: 3 }, gun: ['saglik'] },
  { t: 'Organize sanayiye tren hattı sözüdür.', ton: 'vaat', g: { isci: 2, esnaf: 2 }, gun: ['sanayi', 'ulasim'] },
  { t: 'Kiracı da ev sahibi de bu düzende kaybediyor.', ton: 'dert', g: { genc: 2, isci: 1, kentli: 1 }, gun: ['kira', 'konut'] },
  { t: 'Suyumuz azalıyor, aklımız azalmasın.', ton: 'dert', g: { ciftci: 2, kentli: 1 }, gun: ['su', 'cevre', 'tarim'] },
  { t: 'Esnafın kepengi borçla değil bereketle açılacak.', ton: 'umut', g: { esnaf: 3 }, gun: ['esnaf', 'turizm'] },
  { t: 'Madenci sabah indiği ocaktan akşam evine dönecek.', ton: 'dert', g: { isci: 3 }, gun: ['maden'] },
  { t: 'Sandık namustur, oyunuza sahip çıkın.', ton: 'cagri', g: { kentli: 1, kurt: 1, genc: 1 }, gun: [] },
  { t: 'Komşunun kapısını çalın, bir kişiyi ikna edin.', ton: 'cagri', g: { muhafazakar: 1, emekli: 1 }, gun: [] },
  { t: 'Rakiplerimize cevabım tek: projen nerede?', ton: 'elestiri', g: { kentli: 1, esnaf: 1 }, gun: ['ulasim', 'altyapi'] },
  { t: 'Sel gelince değil, sel gelmeden çalışacağız.', ton: 'vaat', g: { muhafazakar: 2 }, gun: ['altyapi', 'cevre'] },
  { t: 'Faturayı görünce ışığı kapatan teyzem için geldim.', ton: 'dert', g: { emekli: 2, isci: 1 }, gun: ['enerji', 'emekli'] },
  { t: 'Öğretmenim atama beklemesin, öğrencim öğretmen beklemesin.', ton: 'vaat', g: { memur: 3, genc: 1 }, gun: ['egitim', 'memur'] },
  { t: 'Bu memleketin sofrası hepimize yeter.', ton: 'umut', g: { muhafazakar: 2, isci: 1 }, gun: ['tarim'] },
  { t: 'Turizm denize sıfır betonla değil, emekle büyür.', ton: 'elestiri', g: { esnaf: 1, kentli: 2 }, gun: ['turizm', 'cevre'] },
  { t: 'Kreş sırası bekleyen anne, iş sırası da bekliyor.', ton: 'dert', g: { genc: 1, isci: 2 }, gun: ['issizlik', 'egitim'] },
  { t: 'Yarın sabah uyanınca ilk düşüncen fatura olmayacak.', ton: 'umut', g: { emekli: 2, isci: 1 }, gun: ['enerji', 'kira'] },
  { t: 'Bu yolda ölen her can, yapılmamış bir şeridin hesabıdır.', ton: 'elestiri', g: { kentli: 2, muhafazakar: 1 }, gun: ['ulasim', 'altyapi'] },
  { t: 'Çayın da fındığın da fiyatını toplayan belirleyecek.', ton: 'vaat', g: { ciftci: 3 }, gun: ['cay', 'findik', 'tarim'] },
  { t: 'Hekim gitmesin diye kapıya güvenlik değil, kalması için neden koyacağız.', ton: 'vaat', g: { kentli: 2, emekli: 1 }, gun: ['saglik'] },
  { t: 'Sınırın bu yanında da öte yanında da huzur isteyen biziz.', ton: 'birlik', g: { milliyetci: 1, kurt: 1, muhafazakar: 1 }, gun: ['sinir', 'guvenlik'] },
  { t: 'Farklı oy verdiniz, aynı pazardan alışveriş ettiniz.', ton: 'birlik', g: { isci: 1, muhafazakar: 1, kentli: 1 }, gun: ['esnaf', 'emekli'] },
  { t: 'Sütü döken üretici, yarın ineğini satar. Bugün duracağız.', ton: 'dert', g: { ciftci: 3 }, gun: ['hayvancilik', 'tarim'] },
  { t: 'Mahkeme kapısında yıllar geçiyor, adalet yolda kalıyor.', ton: 'dert', g: { kentli: 2, genc: 1 }, gun: ['adalet'] },
  { t: 'Boş dükkân, boş sokak, boş cüzdan. Hepsini birlikte dolduracağız.', ton: 'umut', g: { esnaf: 3 }, gun: ['esnaf', 'turizm', 'issizlik'] },
  { t: 'Temiz hava lütuf değil, haktır.', ton: 'elestiri', g: { kentli: 2, genc: 1 }, gun: ['cevre', 'sanayi'] },
  { t: 'Bir sandık, bir mühür, bir gün. Gerisi bizim işimiz.', ton: 'cagri', g: { genc: 1, isci: 1 }, gun: [] },
  { t: 'Ablanı ara, kuzenini uyandır, sandığa birlikte git.', ton: 'cagri', g: { genc: 2 }, gun: [] },
  { t: 'İlk evini alan gencin anahtarını birlikte çevireceğiz.', ton: 'vaat', g: { genc: 3 }, gun: ['konut', 'kira', 'goc'] },
];
const TON = { dert: 'Dert ortağı', umut: 'Umut', elestiri: 'Sert eleştiri', birlik: 'Birlik', vaat: 'Somut söz', cagri: 'Sandık çağrısı' };
// Ton geçişlerinin meydandaki karşılığı
const GECIS = { 'dert>vaat': 14, 'dert>elestiri': 8, 'elestiri>vaat': 12, 'elestiri>umut': 10, 'umut>cagri': 14, 'vaat>cagri': 15, 'vaat>umut': 9, 'birlik>cagri': 12, 'birlik>umut': 8, 'dert>umut': 6, 'elestiri>birlik': 7, 'umut>birlik': 6 };

// Canlı yayın soruları: d = doğru ton yok, her cevabın bedeli var. r = gaf olasılığı
const SORULAR = [
  { s: 'Vaatlerinizin kaynağı nerede? Rakam verin.', c: [{ t: 'Kalem kalem sayarım: israf, ihale, vergi kaçağı.', r: .25, g: { kentli: 3, esnaf: 1 }, guv: 3 }, { t: 'Önce sofraya bakalım, kaynak bulunur.', r: .1, g: { emekli: 2, isci: 2, kentli: -2 }, guv: -2 }, { t: 'Bütçeyi görmeden rakam vermek dürüst olmaz.', r: .02, g: { kentli: 1, isci: -1 }, guv: 2 }] },
  { s: 'Emekli bu maaşla nasıl geçinsin?', c: [{ t: 'Geçinemez. İlk imzam bunun için olacak.', r: .08, g: { emekli: 4 }, guv: -1 }, { t: 'Enflasyon düşmeden zam cebe girmiyor.', r: .12, g: { emekli: -2, kentli: 3 }, guv: 2 }, { t: 'Prim gününe göre adil bir tablo kuracağız.', r: .1, g: { emekli: 1, memur: 2 }, guv: 1 }] },
  { s: 'Partinizde liderlik tartışması mı var?', c: [{ t: 'Tartışma demokrasinin işaretidir.', r: .1, g: { kentli: 2 }, hiz: { reform: 4, gelenek: -2 } }, { t: 'Partimiz tek yumruktur.', r: .05, g: { muhafazakar: 1, milliyetci: 1 }, hiz: { teskilat: 3, reform: -4 } }, { t: 'Kurultay takvimi bellidir, isteyen çıkar.', r: .12, g: { genc: 1 }, hiz: { reform: 2, teskilat: 1 }, guv: 2 }] },
  { s: 'Göç konusunda takviminiz var mı?', c: [{ t: 'İki yıllık geri dönüş takvimi açıklıyorum.', r: .2, g: { milliyetci: 4, kurt: -1 }, guv: -1 }, { t: 'Önce sınır, sonra diplomasi, sonra dönüş.', r: .08, g: { milliyetci: 2, kentli: 1 }, guv: 1 }, { t: 'İnsan onurunu çiğnemeden çözeceğiz.', r: .08, g: { kentli: 1, kurt: 2, milliyetci: -3 }, guv: 1 }] },
  { s: 'Merkez Bankası’na karışacak mısınız?', c: [{ t: 'Hayır, bağımsızlığı yasayla güvenceye alınacak.', r: .05, g: { kentli: 3, esnaf: -1 }, guv: 2 }, { t: 'Faiz milletin sırtındaki yüktür, inecek.', r: .15, g: { esnaf: 3, muhafazakar: 1, kentli: -2 }, guv: -2 }, { t: 'Hedefi siyaset koyar, aracı kurum seçer.', r: .06, g: { esnaf: 1, kentli: 1 }, guv: 1 }] },
  { s: 'Bir bardak çay kaç lira, biliyor musunuz?', c: [{ t: 'Dün içtim, söyleyeyim.', r: .35, g: { isci: 3, emekli: 3, esnaf: 1 }, guv: 3 }, { t: 'Şehrine göre değişiyor, asıl mesele bu.', r: .1, g: { esnaf: 1 }, guv: 0 }, { t: 'Soru güzel, ama asıl soru neden bu fiyat.', r: .05, g: { kentli: 1, isci: -1 }, guv: -1 }] },
  { s: 'Rakibinize bir övgü söyler misiniz?', c: [{ t: 'Çalışkanlığını takdir ederim.', r: .05, g: { kentli: 3, genc: 2, milliyetci: -1 }, guv: 2, hiz: { gelenek: -2 } }, { t: 'Aradım, bulamadım.', r: .15, g: { milliyetci: 2, muhafazakar: 1, kentli: -2 }, hiz: { teskilat: 2 } }, { t: 'Memlekete hizmet eden herkese saygım var.', r: .02, g: { emekli: 1 }, guv: 1 }] },
  { s: 'Kürt meselesinde yeni bir adım atacak mısınız?', c: [{ t: 'Adres Meclis, yöntem açıklık.', r: .1, g: { kurt: 4, kentli: 1, milliyetci: -2 }, guv: 1 }, { t: 'Mesele kalkınma ve eşit yurttaşlıktır.', r: .06, g: { kurt: 1, muhafazakar: 1, milliyetci: 1 }, guv: 0 }, { t: 'Güvenlikten taviz verilmez.', r: .06, g: { milliyetci: 4, kurt: -4 }, guv: 0 }] },
  { s: 'Gençler neden gitmek istiyor?', c: [{ t: 'Çünkü torpil var. Mülakatı kaldıracağız.', r: .08, g: { genc: 4, memur: 1 }, hiz: { teskilat: -2 } }, { t: 'Dünyayı görsünler, dönecekleri ülkeyi kuracağız.', r: .08, g: { genc: 2, kentli: 2 }, guv: 1 }, { t: 'Gidenler azınlık, burada kalan milyonlar var.', r: .2, g: { muhafazakar: 2, genc: -4 }, guv: -1 }] },
  { s: 'Büyük depreme hazır mıyız?', c: [{ t: 'Değiliz. Takvimi bugün açıklıyorum.', r: .1, g: { kentli: 4, emekli: 1 }, guv: 2 }, { t: 'Belediyeyle merkez kavga etmezse hazır oluruz.', r: .06, g: { kentli: 2 }, hiz: { belediye: 3 } }, { t: 'Milletimiz her zorluğu aşar.', r: .1, g: { muhafazakar: 1, kentli: -3 }, guv: -2 }] },
  { s: 'Ortaklarınızla anlaşamazsanız ne olacak?', c: [{ t: 'Protokol yazılı, imzalı, herkese açık.', r: .05, g: { kentli: 2 }, guv: 3 }, { t: 'Millet kime yetki verdiyse o yönetir.', r: .1, g: { muhafazakar: 2, milliyetci: 1 }, guv: 0 }, { t: 'Uzlaşma zayıflık değildir.', r: .08, g: { genc: 1, kurt: 2, kentli: 1 }, guv: 1 }] },
  { s: 'Çiftçi traktörünü satıyor. Ne diyeceksiniz?', c: [{ t: 'Mazottan vergiyi kaldırıyorum.', r: .12, g: { ciftci: 4 }, guv: -1 }, { t: 'Alım fiyatını ekimden önce açıklayacağız.', r: .05, g: { ciftci: 3 }, guv: 2 }, { t: 'Ürün planlaması yapmadan destek boşa gider.', r: .1, g: { ciftci: -1, kentli: 2 }, guv: 2 }] },
];

const ADLAR = { e: 'Kerem,Tolga,Serkan,Mert,Halil,Onur,Yavuz,Cihan,Rıza,Ferhat,Nihat,Bülent,Okan,Sinan,Tarık,Vedat,Zafer,Uğur,Kadir,Levent,Hakkı,İlker,Metehan,Baran,Şerif,Taner'.split(','), k: 'Elif,Zeynep,Gülay,Nermin,Derya,Sevgi,Aslı,Pınar,Hülya,Berna,Nazlı,Şule,Defne,Rojin,Feride,Meltem,Yasemin,Ceren,Esra,Nurhan'.split(',') };
const SOYADLAR = 'Karasu,Akyel,Demirkol,Yıldızhan,Sönmezer,Toprakçı,Gürsel,Ormancı,Kavaklı,Tuncel,Bozdere,Erten,Kılınçer,Duranoğlu,Saygılı,Baltaş,Çınarlı,Uluçay,Pekdemir,Göktepe,Ünsalan,Karaca,Aydemiroğlu,Yazgan,Köprülü,Barlas,Sarıkaya,Tekeli,Özalper,Dağlı,Ertuna,Kırımlı,Sezgin,Altınok,Bayraklı,Gencer'.split(',');

const TALEPLER = [
  { id: 'koltuk', ad: 'Yönetimde iki koltuk', b: 2 }, { id: 'liste', ad: 'Milletvekili listesinde ağırlık', b: 2 }, { id: 'tuzuk', ad: 'Tüzükte önseçim şartı', b: 1 }, { id: 'kota', ad: 'Gençlik ve kadın kotası', b: 1 },
  { id: 'kaynak', ad: 'İl teşkilatına kaynak', b: 1, para: 18 }, { id: 'cizgi', ad: 'Parti çizgisinden taviz yok', b: 1 }, { id: 'aday', ad: 'Belediye adayını yerel belirlesin', b: 1 },
];
const BLOKLAR = [
  ['Marmara delegeleri', 'teskilat', 148], ['İstanbul ilçe başkanları', 'teskilat', 126], ['Trakya grubu', 'gelenek', 52], ['Ege yenilikçileri', 'reform', 92], ['İzmir teşkilatı', 'belediye', 84], ['Akdeniz delegeleri', 'belediye', 78], ['Çukurova grubu', 'teskilat', 66],
  ['Ankara merkez kadrosu', 'gelenek', 88], ['İç Anadolu delegeleri', 'gelenek', 74], ['Konya ovası grubu', 'teskilat', 44], ['Karadeniz delegeleri', 'gelenek', 72], ['Doğu Anadolu delegeleri', 'teskilat', 58], ['Güneydoğu delegeleri', 'reform', 62],
  ['Kadın kolları', 'genclik', 54], ['Gençlik kolları', 'genclik', 48], ['Belediye başkanları', 'belediye', 46], ['Milletvekilleri', 'reform', 34], ['Eski yöneticiler', 'gelenek', 24],
];

const BASARIM = [
  { id: 'b_kosk', ad: 'Beştepe’nin yolu', ne: 'Cumhurbaşkanlığını kazan' }, { id: 'b_ilk', ad: 'İlk turda', ne: 'İlk turda yüzde 50’yi geç' }, { id: 'b_301', ad: 'Tek başına', ne: '301 milletvekilini tek partiyle al' }, { id: 'b_baraj', ad: 'Barajın üstünde', ne: 'Meclis dışından barajı geç' },
  { id: 'b_parl', ad: 'Sistem değişti', ne: 'Parlamenter sisteme geçişi tamamla' }, { id: 'b_guven', ad: 'Güvenoyu', ne: 'Koalisyon hükümetine güvenoyu al' }, { id: 'b_kurultay', ad: 'Delegenin tercihi', ne: 'Rakipli kurultay kazan' }, { id: 'b_devrildi', ad: 'Küllerinden', ne: 'Kurultayı kaybettikten sonra devam et' },
  { id: 'b_enf', ad: 'Tek hane', ne: 'Enflasyonu yüzde 10’un altına indir' }, { id: 'b_mem', ad: 'Halkın gönlünde', ne: 'Halk memnuniyetini 65’in üstüne çıkar' }, { id: 'b_ist', ad: 'İstanbul’u alan', ne: 'İstanbul Büyükşehir’i kazan' }, { id: 'b_40', ad: 'Kırmızı-beyaz harita', ne: '40 belediye kazan' },
  { id: 'b_proje', ad: 'Kurdele', ne: '10 belediye projesi bitir' }, { id: 'b_soz', ad: 'Sözünün eri', ne: '6 vaadini tut' }, { id: 'b_iki', ad: 'İkinci dönem', ne: 'İki genel seçim üst üste kazan' }, { id: 'b_miting', ad: 'Meydanların sesi', ne: 'Bir mitingde coşkuyu 95’in üstüne çıkar' },
  { id: 'b_ref', ad: 'Evet', ne: 'Referandum kazan' }, { id: 'b_ortak', ad: 'Anahtar parti', ne: 'Küçük ortak olarak hükümete gir' }, { id: 'b_yil', ad: 'On yıl', ne: 'On yıl boyunca siyasette kal' }, { id: 'b_erken', ad: 'Baskın seçim', ne: '360 oyu bulup seçim kararı çıkar' },
];
if (typeof module !== 'undefined') Object.assign(globalThis, { PARTILER, BAG_RENK, KAY_RENK, ADAYLAR, GRUPLAR, GOSTERGE, GUNDEM, GUNDEM_GRUP, HIZIPLER, HIZMET, VAATLER, YASALAR, MADDELER, BAKANLIK, BUTCE, FAIZ_POL, PROTOKOL, PROJELER, ASAMA, KURSU, TON, GECIS, SORULAR, ADLAR, SOYADLAR, TALEPLER, BLOKLAR, BASARIM });

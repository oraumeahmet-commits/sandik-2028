// Rakip hamleleri, genel merkez yatırımları ve kurmay notu.
const MERKEZ = {
  medya: { ad: 'Medya stüdyosu', ik: 'medya', ne: ['Reklamların %20 daha etkili', 'Yayında gaf riski belirgin düşer', 'Reklam gücün zirvede'] },
  veri: { ad: 'Veri merkezi', ik: 'grafik', ne: ['Anketlerin netleşir', 'Rakip hamlelerine cevabın güçlenir', 'Sayıların neredeyse hatasız'] },
  filo: { ad: 'Otobüs filosu', ik: 'otobus', ne: ['Yol gideri yarıya iner', 'Her şehirde üç durak yaparsın', 'Her turda bir şehir daha gezersin'] },
  gonullu: { ad: 'Gönüllü ağı', ik: 'saha', ne: ['Teşkilat 81 ilde kendiliğinden büyür', 'Büyüme iki katına çıkar', 'Her mahallede bir gönüllü'] },
  akademi: { ad: 'Siyaset akademisi', ik: 'okul', ne: ['Her ay fazladan siyasi sermaye', 'Gelen sermaye iki katına çıkar', 'Kurmay kadron en üst düzeyde'] },
};
const MRK_UCRET = [60, 130, 240], mrkS = k => S.mrk?.[k] || 0, mrk = k => S.kay.kasa < 0 ? 0 : mrkS(k), mrkUcret = k => MRK_UCRET[mrkS(k)]; // kasa eksideyse birimler çalışmaz
const mrkUcuz = () => Math.min(...Object.keys(MERKEZ).map(k => mrkUcret(k) ?? Infinity));
function merkezYap(k) { const u = mrkUcret(k); if (u == null || S.kay.kasa < u || S.mrkT === S.tur) return false; S.kay.kasa -= u; (S.mrk ||= {})[k] = mrkS(k) + 1; S.mrkT = S.tur; S.hiz.teskilat = Math.min(100, S.hiz.teskilat + 2); if (Object.keys(MERKEZ).every(x => mrkS(x) >= 2)) basarim('b_merkez'); return true; }
function merkezTur(dt) { if (!S.mrk || S.kay.kasa < 0) return; const t = Object.values(S.mrk).reduce((a, b) => a + b, 0); S.kay.kasa -= Math.round(2 * t * dt); if (mrk('gonullu')) for (const x of S.il) x.org = Math.min(100, x.org + 1.1 * mrk('gonullu') * dt); S.kay.ss = sinir(S.kay.ss + .9 * mrk('akademi') * dt, 0, 120); }
BASARIM.push({ id: 'b_merkez', ad: 'Güçlü karargâh', ne: 'Genel merkezin bütün birimlerini ikinci seviyeye çıkar' }, { id: 'b_cevap', ad: 'Altta kalmaz', ne: 'On rakip hamlesine cevap ver' });

// ---------- RAKİP HAMLESİ ----------
const ucIl = L => L.map((i, n) => n === L.length - 1 ? ek(ILLER[i].ad, 'de') : ILLER[i].ad).join(', ').replace(/, ([^,]*)$/, ' ve $1');
function rakipKim() {
  const b = ben(), L = S.sira.filter(p => p !== S.ben && p !== 'DIGER' && !(S.P[p].sm > S.tur) && S.oyN[p] >= 4 && !(b.itt && S.P[p].itt === b.itt) && !(yonetimde() && (S.huk.ort.includes(p) || p === S.huk.bas)));
  const a = L.map(p => [p, S.oyN[p] * (uzak(S.P[p].ide, b.ide) < 2 ? 1.4 : 1) * (.5 + rnd())]).sort((x, y) => y[1] - x[1]); return a[0]?.[0];
}
function rakipHamle() { // tur sonunda: etkisi hemen işler, kartı bir sonraki turun başında gelir
  const ar = S.faz === 'donem' ? 5 : 2; if (S.tur < 2 || !['hazirlik', 'kampanya', 'yerel', 'donem'].includes(S.faz) || S.tur - (S.rkT ?? -9) < ar || (S.sirada || []).length || rnd() < .3) return;
  if (S.faz === 'kampanya' && S.secimT - S.t < 9) return; const p = rakipKim(); if (!p) return;
  const g = Math.sqrt(S.zor) * (S.oyN[S.ben] > 26 ? 1.2 : 1), acik = S.vaat.filter(v => !v.tut).length, W = { cikarma: 3, reklam: 2.2, kale: 1.6, transfer: S.tur > 4 ? 1.3 : 0, kaynak: acik > 2 && !iktidarda() ? 2.2 : 0, paket: p === S.huk.bas && !yonetimde() && S.faz !== 'donem' ? 2 : 0 };
  const L = Object.keys(W).filter(k => k !== S.rkS).map(k => [k, W[k] * rnd()]).sort((a, b) => b[1] - a[1]), tip = L[0][0], R = { p, tip, t: S.tur, il: [] };
  const fark = i => S.oyI[i][S.ben] - Math.max(...S.sira.filter(q => q !== S.ben && q !== 'DIGER').map(q => S.oyI[i][q]));
  if (tip === 'cikarma') { R.il = ILLER.map((d, i) => [i, Math.min(d.mv, 20) * .25 - Math.abs(fark(i)) * .25 + rnd() * 4]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]); for (const i of R.il) { ilEkle(i, p, 1.7 * g); ilEkle(i, S.ben, -.7 * g); } }
  if (tip === 'reklam') { R.g = Object.keys(GRUPLAR).map(k => [k, S.g[k].sem + rnd() * 14]).sort((a, b) => b[1] - a[1])[0][0]; kisN(-5.5 * g, R.g); }
  if (tip === 'kale') { R.il = [ILLER.map((d, i) => [i, fark(i) + Math.min(d.mv, 14) * .5 + rnd() * 5]).sort((a, b) => b[1] - a[1])[0][0]]; ilEkle(R.il[0], p, 3 * g); ilEkle(R.il[0], S.ben, -1.4 * g); }
  if (tip === 'transfer') { R.il = [ILLER.map((d, i) => [i, S.il[i].org + rnd() * 25]).sort((a, b) => b[1] - a[1])[0][0]]; const x = S.il[R.il[0]]; x.org = Math.max(0, x.org - 14); ilEkle(R.il[0], S.ben, -1 * g); }
  if (tip === 'paket') { S.g.emekli.mem = sinir(S.g.emekli.mem + 5 * g, 2, 98); S.g.isci.mem = sinir(S.g.isci.mem + 4 * g, 2, 98); }
  if (tip === 'kaynak') { S.kay.guv = Math.max(0, S.kay.guv - 2 * g); R.n = acik; }
  S.rkT = S.tur; S.rkS = tip; hesapla(); (S.sirada ||= []).push({ ozel: 'rakip', R });
}
function rakipOlay(R) {
  if (R.t !== S.tur) return null; const ad = pt(R.p).kisa, d = R.il.length ? ILLER[R.il[0]] : null, x = d && S.il[R.il[0]], o = (bas, metin, sec) => ({ ozel: 'rakip', kat: 'parti', rp: R.p, bas, metin, sec: sec.map(([t, s, e, k]) => ({ t, s, e, yap: 'rk:' + k })) }); S.rk = R;
  switch (R.tip) {
    case 'cikarma': return o(`${ad} üç ilde sahaya çıktı`, `${ad} otobüsleri bu hafta ${ucIl(R.il)} göründü. İl başkanların arayıp aynı şeyi soruyor: biz ne zaman geliyoruz?`, [['Aynı üç şehre sen de git', 'Konvoy gece yola çıktı.', { kasa: -22 }, 'git'], ['Yerel teşkilata bırak', 'İl başkanları kapı listelerini açtı.', {}, 'yerel'], ['Onların boş bıraktığı illere yüklen', 'Program bir telefonla değişti.', { ss: -6 }, 'bos']]);
    case 'reklam': { const g = GRUPLAR[R.g].ad; return o(`${ad} reklamları her ekranda`, `${ad} bu hafta reklam bütçesini tek gruba ayırdı: ${g.kucuk()}. Sana en yakın duran seçmenlerin bir kısmı kararsıza geçti.`, [['Aynı gruba karşı reklam ver', 'Afişler sabaha asıldı.', { kasa: -36 }, 'reklam'], ['Bu grupla yüz yüze buluş', 'Salon küçük, sorular zordu.', { ss: -6 }, 'yuz'], ['Kendi gündeminden şaşma', 'Kurmayların tartıştı, program değişmedi.', { ss: 4 }, 'sus']]); }
    case 'kale': return o(`${ad} kalene göz dikti`, `${ad} yöneticileri ${ek(d.ad, 'de')} üst üste dört gün geçirdi. Senin en rahat olduğun il burasıydı. Oyun orada %${f1(S.oyI[R.il[0]][S.ben])} görünüyor.`, [['Şehre in, ilçe ilçe gez', 'Dört ilçe, dört meydan, bir gün.', { kasa: -16 }, 'in'], [x.bsk.p === S.ben ? 'Belediye başkanını öne çıkar' : 'Eski milletvekillerini sahaya sür', 'Yerel yüzler devreye girdi.', {}, 'yuzler'], ['Espriyle geçiştir', 'Cümle akşam haberlerine yetişti.', {}, 'espri']]);
    case 'transfer': return o(`${d.ad} teşkilatında istifa`, `${ek(d.ad, 'de')} bir ilçe başkanın ${ad} rozeti taktı. Yanında götürmek istediği otuz kişilik bir liste var.`, [['Listedekileri tek tek ara', 'Telefonlar gece yarısına kadar sürdü.', { kasa: -12 }, 'ara'], ['Yerine genç bir isim getir', 'Yeni başkan yirmi dokuz yaşında.', { hizip: { genclik: 5, teskilat: -3 } }, 'genc'], ['Onların küskünlerine kapını aç', 'Rozet töreni bu kez senin salonunda.', { ss: -7 }, 'kapi']]);
    case 'paket': return o('Hükümet seçim paketi açıkladı', 'Emekliye ek ödeme, çalışana vergi iadesi. Paket pazartesi hesaplara yatıyor. Gazeteciler kapında senin cevabını bekliyor.', [['“Biz daha iyisini kalıcı yapacağız”', 'Cümle alkış aldı, hesabı soruldu.', { g: { emekli: 5, isci: 3 }, guven: -2 }, 'yok'], ['Paketin kaynağını sor', 'Ekonomi ekibin tabloyu ekrana getirdi.', {}, 'kaynak'], ['Doğru işe doğru de', 'Rakip seçmen şaşırdı, kendi teşkilatın homurdandı.', { guven: 4, g: { muhafazakar: 3, kentli: 2 }, hizip: { teskilat: -4 } }, 'yok']]);
    default: return o(`${ad} verdiğin sözleri saydı`, `${ad} grup toplantısında perdeye bir tablo yansıttı: söz verdiğin ${R.n} madde ve yanında boş bırakılmış bir “kaynak” sütunu.`, [['Sütunu canlı yayında doldur', 'Elinde kalem, arkanda tablo.', {}, 'doldur'], ['Bir sözünü geri çek', 'Zor bir cümleydi.', {}, 'geri'], ['Yeni bir sözle gündemi değiştir', 'Manşet değişti, soru kaldı.', { oy: .35, guven: -4 }, 'yok']]);
  }
}
function rakipCevap(k) {
  const R = S.rk; if (!R) return null; const K = 1 + .15 * mrk('veri'), b = S.ben, i = R.il[0], puan = v => ({ not: v }); S.sayac.rakip = (S.sayac.rakip || 0) + 1; if (S.sayac.rakip >= 10) basarim('b_cevap'); delete S.rk;
  switch (k) {
    case 'git': for (const j of R.il) ilEkle(j, b, 2 * K); return puan(`${ucIl(R.il)} fark yeniden kapandı.`);
    case 'yerel': { const v = R.il.filter(j => S.il[j].org >= 34); for (const j of R.il) ilEkle(j, b, v.includes(j) ? 1.3 * K : -.4); return puan(v.length === 3 ? 'Üç ilde de teşkilat ayaktaydı, kayıp büyük ölçüde geri alındı.' : v.length ? `${ucIl(v)} teşkilat işi bitirdi. Ötekilerde kapılar kapalı kaldı.` : 'Üç ilde de teşkilat zayıf çıktı. Önce sahaya yatırım gerekiyor.'); }
    case 'bos': { const L = ILLER.map((d, j) => j).filter(j => !R.il.includes(j) && S.oyI[j][b] > 5).sort((x, y) => ILLER[y].mv * (.6 + rnd()) - ILLER[x].mv * (.6 + rnd())).slice(0, 3); for (const j of L) ilEkle(j, b, 1.6 * K); return puan(`${ucIl(L)} meydanlar sana kaldı.`); }
    case 'reklam': kisN(7 * K * (1 + .2 * mrk('medya')), R.g); return puan(`${GRUPLAR[R.g].ad} yeniden seni konuşuyor.`);
    case 'yuz': kisN(4 * K, R.g); S.kay.guv = sinir(S.kay.guv + 1, 0, 100); return puan('Reklam kadar geniş değil, ama gelen herkes adını yazdırdı.');
    case 'in': ilEkle(i, b, 3.8 * K); return puan(`${ek(ILLER[i].ad, 'de')} eski fark geri geldi.`);
    case 'yuzler': { const x = S.il[i], ok = x.bsk.p === b ? x.mem > 47 : x.org > 32; ilEkle(i, b, ok ? 3.6 * K : -.8); return puan(ok ? 'Şehir kendi insanını dinledi.' : 'Yerel yüzler yıpranmış, beklenen ilgi oluşmadı.'); }
    case 'espri': { const ok = rnd() < .5; ilEkle(i, b, ok ? 2.6 : -1.6); return puan(ok ? 'Şehir üç gün bu espriyi anlattı.' : 'Espri yerine cevap bekliyorlardı.'); }
    case 'ara': S.il[i].org = Math.min(100, S.il[i].org + 16); ilEkle(i, b, 1.2 * K); return puan('Otuz kişinin yirmi yedisi kaldı.');
    case 'genc': S.il[i].org = Math.min(100, S.il[i].org + 6); return puan('Teşkilat küçüldü ama canlandı.');
    case 'kapi': ilEkle(i, b, 2.2 * K); S.P[R.p].ilis = sinir(S.P[R.p].ilis - 6, -100, 100); return puan(`${pt(R.p).kisa} ile aran biraz daha açıldı.`);
    case 'kaynak': case 'doldur': { const ok = rnd() < .3 + S.kay.guv / 140; uygula(ok ? { guven: 5, g: { kentli: 5, memur: 3 } } : { guven: -4, g: { kentli: -3 } }); return puan(ok ? 'Rakamlar tuttu. Ertesi gün tabloyu konuşan sendin.' : 'Toplam tutmadı. Muhabirler farkı hemen buldu.'); }
    case 'geri': { const v = S.vaat.filter(x => !x.tut).at(-1); if (v) { S.vaat.splice(S.vaat.indexOf(v), 1); const V = VAATLER.find(x => x.id === v.id); uygula({ guven: 5, g: bolu(V.g, -.6) }); return puan(`Listeden çıkan söz: ${V.ad.kucuk()}.`); } return null; }
  }
  return null;
}

// ---------- EKRANLAR ----------
function merkezEkran() {
  const t = Object.values(S.mrk || {}).reduce((a, b) => a + b, 0), bu = S.mrkT === S.tur; sahne(`<h1>Genel merkez</h1><p class="giris">Kasada ${Math.round(S.kay.kasa)} mn var. Her turda bir birim büyütebilirsin. ${t ? `Aylık işletme gideri ${2 * t} mn.` : 'Her seviye ayda 2 mn gider getirir.'}</p>${S.kay.kasa < 0 && t ? '<p class="tepki">Kasa ekside olduğu için birimler durdu. Önce bağış topla.</p>' : ''}${bu ? '<p class="tepki">Bu turun yatırımı yapıldı. Sonraki turda yenisini seçebilirsin.</p>' : ''}<div class="mrk">${Object.entries(MERKEZ).map(([k, m]) => { const s = mrkS(k), u = mrkUcret(k); return `<article class="kart">${ik(m.ik, 30)}<div><h3>${m.ad}</h3><span class="svy" aria-label="Seviye ${s} / 3">${[0, 1, 2].map(n => `<i class="${n < s ? 'dol' : ''}"></i>`).join('')}</span><p>${s ? `<b>Şimdi:</b> ${m.ne[s - 1]}.` : 'Henüz kurulmadı.'}${u != null ? ` <b>Sıradaki:</b> ${m.ne[s]}.` : ' En üst seviyede.'}</p></div>${u != null ? `<button class="kc" data-a="gmyap:${k}" ${S.kay.kasa < u || bu ? 'disabled' : ''}>${s ? 'Büyüt' : 'Kur'}, ${u} mn</button>` : ''}</article>`; }).join('')}</div><button class="ana" data-a="devam">Masaya dön</button>`, 'genis');
}
function kurmay() { // bu tur neyin önemli olduğunu söyler, tek dokunuşla götürür
  const L = [], a = (m, t, d) => L.push([m, t, d]), kamp = ['hazirlik', 'kampanya'].includes(S.faz), k = S.kay;
  if (k.ap <= 0) a('Bu turun enerjisi bitti.', 'Turu bitir', 'tur');
  if (k.kasa < 15 && k.ap > 0) a(k.kasa < 0 ? 'Kasa ekside. Her tur sermaye ve teşkilat kaybediyorsun.' : 'Kasa boşalıyor.', 'Bağış topla', 'bagis');
  if (S.faz === 'kampanya' && S.huk.sis !== 'parlamenter' && !ben().aday) a('Cumhurbaşkanı adayın hâlâ belli değil.', 'Aday seç', 'aday');
  if (S.faz === 'yerel' && S.yerel) { const n = S.yerel.kritik.filter(i => !S.yerel.yapilan[i].sec).length; if (n) a(`${n} kritik ilde belediye adayın seçilmedi.`, 'Adayları seç', 'sek:belediye'); }
  const c = S.ic, dd = delegeDurum(); if (S.krz && S.krz.cvp !== S.tur) a(`${KRIZ[S.krz.id].ad} sürüyor, şiddeti ${Math.round(S.krz.sid)}.`, 'Kriz masası', 'kriz');
  if (S.faz === 'hazirlik' && !S.sayac.genel && !S.ilkKur && k.ap > 0) a(`Aralık kurultayına gidiyorsun. ${dd[0]} delege seninle, 626 gerekiyor.`, 'Delege topla', 'delege');
  else if (S.faz === 'donem' && k.ap > 0 && !ben().emanet && (c.imza > 130 || (S.kurultayT && S.kurultayT - S.t < 150 && dd[0] < 760))) a(c.imza > 130 ? `${c.R[0].ad} ${Math.round(c.imza)} imza topladı. ${IMZA} olunca kurultay kurulur.` : `Kurultay yakın, delege desteğin ${dd[0]}.`, 'Delege masası', 'delege');
  if (S.faz === 'kampanya' && k.ap > 0 && k.ss >= 6 && !(S.uyari.duello > S.tur)) a('Rakip liderlerden birini canlı yayına çağırabilirsin.', 'Düelloya çağır', 'duello');
  if (S.faz === 'donem' && iktidarda() && S.sayac.genel) {
    if (hukMv() < 301 && k.ap > 0) a(`Meclis’te ${hukMv()} koltuğun var, 301 gerekiyor.`, 'Koalisyon kur', 'ortakara'); else if (S.huk.ort.length && S.huk.guven < 36 && !(S.uyari.kkr > S.tur)) a(`Ortağın soğudu, güven ${Math.round(S.huk.guven)}/100.`, 'Kurulu topla', 'koalt');
    if (S.eko.rez < 70) a(`Rezerv ${Math.round(S.eko.rez)} milyar dolara indi. Kur savunması zorlaşıyor.`, 'Ekonomi masası', 'eko'); else if (S.eko.dep > 32) a(`Lira yılda %${Math.round(S.eko.dep)} değer kaybediyor.`, 'Ekonomi masası', 'eko'); else if (S.nf.evl < 490) a(`Evlenen çift ${Math.round(S.nf.evl)} bine düştü. Aile paketine bak.`, 'Ekonomi masası', 'ekoa');
    if (k.ap > 0 && !(S.uyari.kab > S.tur)) a('Üç bakan dosya hazırladı, kararını bekliyor.', 'Kabineyi topla', 'kabine'); if (k.ap > 0 && k.ss >= 14 && !megaAktif().length) a('Yürüyen büyük projen yok.', 'Proje seç', 'mega');
  }
  if (S.faz === 'donem' && iktidarda()) {
    const n = Object.keys(BAKANLIK).filter(x => !S.huk.bak[x]).length; if (n) a(`${n} bakanlık koltuğu boş duruyor.`, 'Kabineyi kur', 'sek:hukumet');
    if (S.eko.enf > 25 && S.huk.fp < 3) a(`Enflasyon ${yz(S.eko.enf)}. Faiz politikan gevşek kalıyor.`, 'Ekonomi masası', 'eko');
    if (k.ss > 45 && k.ap > 0) a('Siyasi sermayen birikti, Meclis’te kullan.', 'Yasa çıkar', 'sek:meclis');
  } else if (S.faz === 'donem' && !yonetimde() && Object.keys(S.golge || {}).length < 6) a('Gölge kabinen eksik. Dolu kadro her ay oy getirir.', 'Kadroyu kur', 'sek:hukumet');
  const h = Object.entries(S.hiz).sort((x, y) => x[1] - y[1])[0]; if (h[1] < 38) a(`${HIZIPLER[h[0]].ad} küskün. Kurultay riski büyüyor.`, 'Partiye bak', 'sek:parti');
  if (mrkUcuz() + 40 < k.kasa && S.mrkT !== S.tur) a(`Kasada ${Math.round(k.kasa)} mn duruyor. Genel merkeze yatır.`, 'Birimleri gör', 'gmer');
  if ((kamp || S.faz === 'yerel') && k.ap > 0 && k.kasa >= 10) { const y = ILLER.map((d, i) => { const r = Math.max(...S.sira.filter(p => p !== S.ben && p !== 'DIGER').map(p => S.oyI[i][p])); return [i, S.oyI[i][S.ben] - r, d.mv]; }).filter(([i, f]) => Math.abs(f) < 4 && S.tur - S.il[i].son > 4).sort((x, z) => Math.min(z[2], 25) * .15 - Math.abs(z[1]) - Math.min(x[2], 25) * .15 + Math.abs(x[1]))[0]; if (y) a(`${ek(ILLER[y[0]].ad, 'de')} ${Math.abs(y[1]) < .1 ? 'yarış başa baş' : y[1] > 0 ? `${f1(y[1])} puan öndesin` : `${f1(-y[1])} puan geridesin`}.`, 'Kürsüyü kur', 'mitingil:' + y[0]); }
  return L.length ? `<section class="kmy"><h3>Kurmay notu</h3>${L.slice(0, 3).map(([m, t, d]) => `<button data-a="${d}"><span>${m}</span><b>${t}</b></button>`).join('')}</section>` : '';
}

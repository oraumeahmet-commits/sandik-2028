// Simülasyon motoru. Arayüzden bağımsızdır; node ile de çalışır (test/oyna.js).
const enfDirenc = () => Math.min(1, Math.max(.1, (S.eko.enf - 4) / 13)); // enflasyon tek haneye yaklaştıkça düşürmek zorlaşır
let S = null, SESSIZ = 0; // SESSIZ: tahmin hesabı sırasında rastgelelik ve haber yok
const GUN = 864e5, tarih = (y, a, g) => Date.UTC(y, a - 1, g) / GUN;
const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const tar = d => { const t = new Date(d * GUN); return { y: t.getUTCFullYear(), a: t.getUTCMonth() + 1, g: t.getUTCDate(), h: t.getUTCDay() }; };
const tarYaz = (d, gunlu = 1) => { const t = tar(d); return (gunlu ? t.g + ' ' : '') + AYLAR[t.a - 1] + ' ' + t.y; };
const sinir = (x, a, b) => Math.max(a, Math.min(b, x));
const yuv = (x, n = 1) => Math.round(x * 10 ** n) / 10 ** n;
const kopya = o => JSON.parse(JSON.stringify(o));

const f1 = (x, n = 1) => (Object.is(yuv(+x, n), -0) ? 0 : yuv(+x, n)).toLocaleString('tr-TR', { minimumFractionDigits: 0, maximumFractionDigits: n }), isr = (x, n = 1) => (yuv(x, n) > 0 ? '+' : '') + f1(x, n), yz = x => '%' + f1(x);
// Cümle içinde ilk harfi küçültür; KOBİ, OSB, Kürt gibi yazımları bozmaz
Object.defineProperty(String.prototype, 'kucuk', { value() { return /^(Kürt|Meclis|\p{Lu}{2})/u.test(this) ? String(this) : this[0].toLocaleLowerCase('tr') + this.slice(1); } });
const SON_S = {}; function taze(k, L) { let x; do x = sec(L); while (L.length > 1 && x === SON_S[k]); SON_S[k] = x; return x; } // üst üste aynı cümleyi seçmez
// Mevsimi olan olaylar yalnızca bu aylarda gelir
const MEVSIM = { a_yurt: [9, 10, 11, 2], a_servis: [11, 12, 1, 2, 3, 4], a_ikramiye: [2, 3, 4], a_kombi: [11, 12, 1, 2, 3], a_dugun: [5, 6, 7, 8, 9, 10, 11], a_sulama: [4, 5, 6, 7, 8, 9], a_deprem: [10, 11, 12], b_findik: [7, 8], b_dogalgaz: [11, 12], b_yurt: [9, 10], b_ikramiye: [3, 4], b_sulama: [6, 7, 8], b_yangin: [9, 10], b_tasima: [8, 9], b_balik: [9, 10, 11, 12, 1, 2, 3], c_tatil: [6, 7], d_mezarlik_yol: [2, 3] };

function rnd() { S.rs = (S.rs + 0x6D2B79F5) | 0; let t = Math.imul(S.rs ^ (S.rs >>> 15), 1 | S.rs); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const ara = (a, b) => a + rnd() * (b - a), tam = (a, b) => Math.floor(ara(a, b + 1)), sec = d => d[Math.floor(rnd() * d.length)];
const gauss = () => (rnd() + rnd() + rnd() + rnd() - 2) * 1.0;
const karistir = d => { d = d.slice(); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1));[d[i], d[j]] = [d[j], d[i]]; } return d; };
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

// Türkçe ek: İstanbul'da, Ankara'nın
function ek(ad, tur) {
  const u = (ad.match(/[aeıioöuüâî]/gi) || ['a']).pop().toLocaleLowerCase('tr'), kalin = 'aıouâ'.includes(u), son = ad.slice(-1).toLocaleLowerCase('tr'), unlu = 'aeıioöuü'.includes(son), sert = 'fstkçşhp'.includes(son);
  const dar = 'aıâ'.includes(u) ? 'ı' : 'eiî'.includes(u) ? 'i' : 'ou'.includes(u) ? 'u' : 'ü';
  const s = { de: (sert ? 't' : 'd') + (kalin ? 'a' : 'e'), den: (sert ? 't' : 'd') + (kalin ? 'an' : 'en'), in: (unlu ? 'n' : '') + dar + 'n', e: (unlu ? 'y' : '') + (kalin ? 'a' : 'e'), i: (unlu ? 'y' : '') + dar }[tur];
  return ad + '’' + s;
}

const ben = () => S.P[S.ben], pt = p => S.P[p] || { ad: 'Bağımsız', kisa: p === 'KAY' ? 'Kayyum' : 'Bağımsız', renk: p === 'KAY' ? KAY_RENK : BAG_RENK, ide: [0, 0, 0, 0] };
const uzak = (a, b) => Math.sqrt((a[0] - b[0]) ** 2 * .7 + (a[1] - b[1]) ** 2 * 1.4 + (a[2] - b[2]) ** 2 * 1.1 + (a[3] - b[3]) ** 2 * .7) / 10; // 0..~4
const iktidarda = () => S.huk.bas === S.ben, ortakta = () => S.huk.ort.includes(S.ben), yonetimde = () => iktidarda() || ortakta();
const kampanyada = () => S.faz === 'kampanya' || S.faz === 'hazirlik';

// ---------- KURULUŞ ----------
const REN = { Marmara: 0, Ege: 1, Akdeniz: 2, 'İç Anadolu': 3, Karadeniz: 4, 'Doğu Anadolu': 5, 'Güneydoğu': 6 };
function grupAgirlik(il) {
  const o = Object.fromEntries(PSIRA.map((k, i) => [k, il.oy[i]])), r = il.b, g = il.gun, buyuk = il.mv > 12 ? 1 : 0;
  const w = {
    emekli: 16 + ({ Ege: 5, Karadeniz: 5, Marmara: 2 }[r] || 0) + (g.includes('emekli') ? 5 : 0) - (REN[r] > 4 ? 7 : 0), isci: 15 + buyuk * 4 + (g.includes('sanayi') || g.includes('maden') ? 7 : 0),
    memur: 8 + (g.includes('memur') ? 9 : 0), genc: 13 + (REN[r] > 4 ? 6 : 0) + (g.includes('egitim') ? 2 : 0), esnaf: 10 + (g.includes('turizm') || g.includes('esnaf') ? 4 : 0),
    ciftci: 5 + (['tarim', 'findik', 'cay', 'hayvancilik'].some(x => g.includes(x)) ? 10 : 0) - buyuk * 4, kentli: 5 + buyuk * 9 + il.by * 3 + (o.YENI + o.CHP) * .12,
    muhafazakar: 4 + (o.AKP + o.YRP * 2) * .42, milliyetci: 3 + (o.MHP + o.IYI + o.ZAFER + o.ANAHTAR) * .5, kurt: o.DEM * .75 + (REN[r] === 6 ? 5 : 0),
  };
  let t = 0; for (const k in w) t += w[k] = Math.max(1, w[k]); for (const k in w) w[k] /= t; return w;
}
const GW = ILLER.map(grupAgirlik), TOPSEC = ILLER.reduce((a, i) => a + i.sec, 0);

function yeniOyun(o) {
  S = { surum: 1, rs: (o.tohum || Date.now()) | 0, tohum: 0, tur: 0, t: tarih(2027, 10, 4), faz: 'hazirlik', ben: o.parti, zor: o.zor ?? 1, P: {}, sira: PSIRA.slice(), il: [], g: {}, eko: {}, gos: {}, kuyruk: [], neden: [], gazete: [], olay: [], gecmis: [], arsiv: [], basarim: {}, vaat: [], yasa: {}, uyari: {}, sayac: { miting: 0, proje: 0, genel: 0, seri: 0 }, protokol: [], ses: 1 };
  S.tohum = S.rs;
  for (const k of PSIRA) { const p = PARTILER[k]; S.P[k] = { ad: p.ad, kisa: p.kisa, renk: p.renk, ide: p.ide.slice(), lider: { ad: p.lider || '' }, ul: 0, kasa: p.kasa, mv: p.mv, itt: null, ilis: 0, aday: null, guc: 1 }; }
  if (o.parti === 'SEN') {
    S.sira.splice(PSIRA.length - 1, 0, 'SEN');
    S.P.SEN = { ad: o.ad, kisa: o.kisa, renk: o.renk, ide: o.ide.slice(), lider: { ad: o.lider, av: o.av }, ul: 0, kasa: 90, mv: 0, itt: null, ilis: 0, aday: null, guc: 1 };
  } else if (o.lider) S.P[o.parti].lider = { ad: o.lider, av: o.av, sahte: 1 };
  const yak = k => Math.exp(-uzak(S.P[k].ide, o.ide || [0, 0, 0, 0]) * 1.5);
  S.il = ILLER.map((d, i) => {
    const oy = Object.fromEntries(PSIRA.map((k, j) => [k, d.oy[j]]));
    if (o.parti === 'SEN') { let top = 0; for (const k of PSIRA) top += oy[k] * yak(k); oy.SEN = 0; for (const k of PSIRA) { const x = Math.min(oy[k] * .3, 7 * oy[k] * yak(k) / top * (.75 + yak(k) * .4)); oy[k] -= x; oy.SEN += x; } }
    const s = hash(d.ad + S.tohum);
    const hz = HIZMET.map((_, j) => 38 + (hash(d.ad + j) % 22) + (REN[d.b] > 4 ? -6 : 0) + (s >> j) % 5);
    return { oy, ek: {}, hz, mem: 45, but: 40 + d.by * 15, bsk: { ad: d.bsk.ad, p: d.bsk.p, k: d.bsk.k, v: d.bsk.v, yet: 48 + hash(d.bsk.ad) % 28 }, proj: [], onc: -1, org: 0, ilgi: 0, bil: 0, son: -9, dep: d.gun.includes('deprem') ? 25 : 45 };
  });
  for (const k in GRUPLAR) S.g[k] = { mem: 40, sem: 0 };
  S.eko = { enf: 30.1, faiz: 36, iss: 9.3, buy: 3.0, butce: 3.2, borc: 24, kur: 51.8, ucret: 0, sok: 0 };
  S.gos = { alim: 36, is: 52, saglik: 46, egitim: 43, guvenlik: 56, adalet: 33, konut: 30, umut: 36 };
  S.huk = { bas: 'AKP', ort: ['MHP'], sis: 'baskanlik', cb: 'Recep Tayyip Erdoğan', cbp: 'AKP', bak: {}, ay: 40, ref: 0, but: Object.fromEntries(Object.keys(BUTCE).map(k => [k, 0])), ver: 0, fp: 3, baraj: 7, guven: 70 };
  S.kay = { ss: 40, kasa: S.P[S.ben].kasa, ap: 3, guv: 55, enerji: 100 };
  S.hiz = { teskilat: 58, reform: 50, gelenek: 55, genclik: 52, belediye: 54 };
  S.secimT = tarih(2028, 5, 7); S.yerelT = tarih(2029, 3, 25); S.kurultayT = null; S.oneAlindi = 0;
  S.P.AKP.itt = 'Cumhur'; S.P.MHP.itt = 'Cumhur';
  for (const k of S.sira) if (k !== S.ben) S.P[k].ilis = Math.round(30 - uzak(S.P[k].ide, ben().ide) * 22 + (S.P[k].itt && S.P[k].itt === ben().itt ? 35 : 0));
  S.kadro = kadroUret(16);
  hesapla(); S.huk.ref = ulusalMem(); for (const k in S.g) S.g[k].mem = grupHedef(k); hesapla(); S.huk.ref = ulusalMem();
  S.bas0 = kopya(S.oyN);
  gazete('Yarış başladı', `${ben().lider.ad}, ${ben().kisa} teşkilatına seferberlik çağrısı yaptı. Olağan seçim 7 Mayıs 2028’de.`);
  S.gorev = { ad: 'Teşkilatı ayağa kaldır', ne: 'Mayıs’a kadar 81 ilde hazır ol.' };
  tamamla(); kayitGecmis(); planTur(); turBasi(); return S;
}
function kisiUret(par = {}) {
  const k = rnd() < .42 ? 1 : 0, ad = sec(k ? ADLAR.k : ADLAR.e) + ' ' + sec(SOYADLAR);
  return { id: 'k' + Math.floor(rnd() * 1e9), ad, k, yet: tam(38, 88), sad: tam(35, 85), hir: tam(20, 90), iti: tam(30, 80), hz: sec(Object.keys(HIZIPLER)), uz: sec(Object.keys(BAKANLIK)), ...par };
}
const kadroUret = n => { const L = [], gor = {}; while (L.length < n) { const k = kisiUret(L.length < 12 ? { uz: Object.keys(BAKANLIK)[L.length] } : {}); if (!gor[k.ad]) { gor[k.ad] = 1; L.push(k); } } return L; };

// ---------- OY HESABI ----------
function hukEtki(p, i) { // hükümetin partisine memnuniyetten gelen etki (logit)
  const m = (S.il[i].hmem ?? S.huk.ref) - S.huk.ref, y = Math.min(.42, Math.max(0, S.huk.ay - 40) * .004);
  if (p === S.huk.bas) return m / 100 * 2.6 - y; if (S.huk.ort.includes(p)) return m / 100 * 1.5 - y * .6; return -m / 100 * .5;
}
function ilOy(i) {
  const il = S.il[i], u = {}; let t = 0;
  for (const p of S.sira) {
    let x = Math.log(Math.max(.15, il.oy[p])) + S.P[p].ul + (il.ek[p] || 0) + hukEtki(p, i);
    if (p === S.ben) { for (const g in GW[i]) x += GW[i][g] * S.g[g].sem / 60; x += il.org / 100 * .22; }
    if (il.bsk.p === p) x += (il.mem - 48) / 100 * .5;
    t += u[p] = Math.exp(x);
  }
  for (const p in u) u[p] = u[p] / t * 100; return u;
}
const katilim = i => sinir(.86 + (S.il[i].org || 0) / 100 * .03, .7, .95);
function hesapla() {
  const N = {}; let w = 0; for (const p of S.sira) N[p] = 0;
  S.oyI = ILLER.map((d, i) => { S.il[i].hmem = ilHukMem(i); const u = ilOy(i); w += d.sec; for (const p in u) N[p] += u[p] * d.sec; return u; });
  for (const p in N) N[p] /= w; S.oyN = N; return N;
}
function ilHukMem(i) { let m = 0; for (const g in GW[i]) m += GW[i][g] * S.g[g].mem; return sinir(m + (ort(S.il[i].hz) - 48) * .12, 3, 97); }
const ort = d => d.reduce((a, b) => a + b, 0) / d.length;
function ulusalMem() { let a = 0; ILLER.forEach((d, i) => a += S.il[i].hmem * d.sec); return a / TOPSEC; }
const dagilim = m => { const e = sinir(m * 1.02 - 5, 2, 95), h = sinir((100 - m) * .92 - 6, 2, 95); return { evet: Math.round(e), hayir: Math.round(h), orta: Math.max(0, 100 - Math.round(e) - Math.round(h)) }; };

function neden(m, d) { S.neden.push({ m, d: yuv(d, 2) }); }
const fren = () => { const t = S.taban ?? S.oyN?.[S.ben] ?? 5, f = (S.oyN?.[S.ben] ?? t) - t; return f > 0 ? 1 / (1 + f / (3 + t * .075) * (.7 + S.zor * .3)) : 1; };
function oyEkle(p, puan, m) { if (p === S.ben && puan > 0) puan *= fren(); const s = sinir((S.oyN?.[p] || 5) / 100, .04, .6); S.P[p].ul += puan / (100 * s * (1 - s)); if (p === S.ben && m) neden(m, puan); }
function ilEkle(i, p, puan) { if (p === S.ben && puan > 0) puan *= fren(); const s = sinir((S.oyI[i][p] || 5) / 100, .05, .6), y = 1 / (1 + Math.abs(S.il[i].ek[p] || 0) * 2); S.il[i].ek[p] = (S.il[i].ek[p] || 0) + puan / (100 * s * (1 - s)) * y; }
const kisN = (d, k) => S.g[k].sem = sinir(S.g[k].sem + d * (1 - Math.abs(S.g[k].sem) / 70), -45, 45);
function gazete(b, m, tip = '') { S.gazete.unshift({ b, m, tip, t: S.t }); S.gazete.length = Math.min(S.gazete.length, 40); }
function basarim(id) { if (!S.basarim[id]) { S.basarim[id] = S.t; (S.yeniBas ||= []).push(id); } }

function uygula(e, m = '', il = null) {
  if (!e) return [];
  const o = [], F = x => (x > 0 ? '+' : '') + String(yuv(x, 1)).replace('.', ',');
  const yaz = (ad, v, iyi = 1) => { if (v) o.push({ ad, v: F(v), iyi: v * iyi > 0 }); };
  if (e.oy) { oyEkle(S.ben, e.oy, m); yaz('Oy', e.oy); }
  if (e.g) for (const k in e.g) if (S.g[k]) { kisN(e.g[k], k); if (yonetimde()) S.g[k].mem = sinir(S.g[k].mem + e.g[k] * .7, 2, 98); yaz(GRUPLAR[k].ad, e.g[k]); if (m) neden(m + ': ' + GRUPLAR[k].ad.kucuk(), e.g[k] * GRUPLAR[k].n / 130 * .22); }
  if (e.ss) { S.kay.ss = sinir(S.kay.ss + e.ss, 0, 120); yaz('Siyasi sermaye', e.ss); }
  if (e.kasa) { S.kay.kasa += e.kasa; yaz('Kasa', e.kasa); }
  if (e.guven || e.guv) { const v = e.guven || e.guv; S.kay.guv = sinir(S.kay.guv + v, 0, 100); yaz('Güvenilirlik', v); }
  if (e.hizip || e.hiz) { const h = e.hizip || e.hiz; for (const k in h) if (k in S.hiz) { S.hiz[k] = sinir(S.hiz[k] + h[k], 0, 100); yaz(HIZIPLER[k].ad, h[k]); } }
  if (e.enf) { const v = e.enf * (e.enf < 0 ? enfDirenc() : 1); S.eko.sok += v; yaz('Enflasyon', yuv(v, 1), -1); }
  if (e.butce) { S.eko.butce += e.butce * .8; S.huk.kalici = (S.huk.kalici || 0) + e.butce * .5; yaz('Bütçe açığı', e.butce, -1); }
  if (e.buyume) { S.eko.buy += e.buyume; yaz('Büyüme', e.buyume); }
  if (e.iss) { S.eko.iss = sinir(S.eko.iss + e.iss, 3, 25); yaz('İşsizlik', e.iss, -1); }
  for (const k of ['adalet', 'guvenlik', 'saglik', 'egitim', 'alim', 'konut']) if (e[k]) { S.gos[k] = sinir(S.gos[k] + e[k], 3, 97); (S.huk.gosEk ||= {})[k] = (S.huk.gosEk[k] || 0) + e[k] * .7; yaz(GOSTERGE[k], e[k]); }
  if (e.ortak && S.huk.ort.length) { S.huk.guven = sinir(S.huk.guven + e.ortak, 0, 100); yaz('Ortak ilişkisi', e.ortak); }
  if (e.belediye) { S.il.forEach(x => x.but = Math.min(100, x.but + e.belediye)); yaz('Belediye bütçeleri', e.belediye); }
  if (e.deprem) S.il.forEach(x => x.dep = Math.min(100, x.dep + e.deprem));
  if (e.kayyum) { S.kayyumYok = 1; S.il.forEach(x => { if (x.bsk.p === 'KAY') { x.bsk = yeniBaskan('DEM'); } }); }
  if (e.baraj) { S.huk.barajY = { v: e.baraj, t: S.t + 365 }; o.push({ ad: `Baraj bir yıl sonra %${e.baraj}`, v: '', iyi: true }); }
  if (e.hiz6 && il != null) { S.il[il].hz[e.hiz6[0]] = sinir(S.il[il].hz[e.hiz6[0]] + e.hiz6[1], 0, 100); yaz(HIZMET[e.hiz6[0]], e.hiz6[1]); }
  if (e.ilmem && il != null) { S.il[il].mem = sinir(S.il[il].mem + e.ilmem, 2, 98); yaz(ILLER[il].ad + ' memnuniyeti', e.ilmem); }
  if (e.but && il != null) { S.il[il].but = sinir(S.il[il].but + e.but, 0, 100); yaz('Belediye bütçesi', e.but); }
  if (e.rez) { S.eko.rez = sinir(S.eko.rez + e.rez, 18, 420); yaz('Rezerv, milyar $', e.rez); }
  if (e.kurd) { S.eko.kur *= 1 + e.kurd / 100; yaz('Dolar, yüzde', e.kurd, -1); }
  if (e.piy) { S.eko.piy = sinir(S.eko.piy + e.piy, 2, 98); yaz('Piyasa güveni', e.piy); }
  if (e.evl) { S.nf.d.evl += e.evl; yaz('Evlilik, bin çift', e.evl); }
  if (e.dog) { S.nf.d.dog += e.dog; o.push({ ad: 'Doğurganlık hedefi', v: isr(e.dog, 2), iyi: e.dog > 0 }); }
  if (e.goc) { S.nf.d.goc += e.goc; yaz('Genç göçü, bin kişi', -e.goc, -1); }
  if (e.sonra) S.kuyruk.push({ tur: S.tur + (e.sonra.tur || 3), olay: e.sonra.id });
  return o;
}

// ---------- MECLİS ----------
function dhondt(oylar, n) { const mv = {}; for (const p in oylar) mv[p] = 0; for (let k = 0; k < n; k++) { let b = null, bv = -1; for (const p in oylar) { const v = oylar[p] / (mv[p] + 1); if (v > bv) { bv = v; b = p; } } mv[b]++; } return mv; }
const BOLGE = { 'İstanbul': [35, 27, 34], Ankara: [13, 11, 13], 'İzmir': [14, 14], Bursa: [11, 10] };
const barajNe = () => { const b = S.huk.barajY; if (b && S.t >= b.t) { S.huk.baraj = b.v; delete S.huk.barajY; gazete('Yeni baraj yürürlükte', `Seçim barajı artık yüzde ${b.v}.`); } return S.huk.baraj; };
function barajGecen(N) {
  const br = barajNe();
  const itt = {}; for (const p of S.sira) { const a = S.P[p].itt; if (a) itt[a] = (itt[a] || 0) + N[p]; }
  return S.sira.filter(p => p !== 'DIGER' ? N[p] > br || (S.P[p].itt && itt[S.P[p].itt] > br) : true);
}
function meclisDagit(oyI, N) {
  const gec = barajGecen(N), mv = Object.fromEntries(S.sira.map(p => [p, 0])), il = [];
  ILLER.forEach((d, i) => {
    const o = {}; for (const p of gec) if (p !== 'DIGER') o[p] = oyI[i][p]; if (gec.includes('DIGER')) o.DIGER = oyI[i].DIGER * .45; // küçük listeler dağınık
    const s = {}; (BOLGE[d.ad] || [d.mv]).forEach((n, b) => { const q = {}; for (const p in o) q[p] = o[p] * (1 + ((hash(d.ad + b + p) % 100) / 100 - .5) * .16 * (BOLGE[d.ad] ? 1 : 0)); const r = dhondt(q, n); for (const p in r) s[p] = (s[p] || 0) + r[p]; });
    for (const p in s) mv[p] += s[p]; il.push(s);
  });
  return { mv, il, gec };
}
const mvTop = L => L.reduce((a, p) => a + (S.P[p]?.mv || 0), 0);
const hukMv = () => mvTop([S.huk.bas, ...S.huk.ort]);

// ---------- SEÇİM ----------
function secimOyu(sapma = .035) { // sandık sonucu: anket gerçeği + il gürültüsü
  hesapla(); const nat = Object.fromEntries(S.sira.map(p => [p, gauss() * sapma]));
  const oyI = S.oyI.map(u => { const o = {}; let t = 0; for (const p in u) t += o[p] = u[p] * Math.exp(nat[p] + gauss() * .05); for (const p in o) o[p] = o[p] / t * 100; return o; });
  const N = {}; for (const p of S.sira) N[p] = ILLER.reduce((a, d, i) => a + oyI[i][p] * d.sec, 0) / TOPSEC;
  return { oyI, N };
}
function cbAdaylari() {
  const L = []; for (const p of S.sira) { const a = S.P[p].aday; if (a && !a.destek) L.push({ ...a, p, dst: S.sira.filter(q => S.P[q].aday?.destek === p) }); } return L;
}
function cbOyu(oyI, L, tur2 = false) {
  const N = Object.fromEntries(L.map(a => [a.ad, 0])), il = []; let w = 0;
  const gur = Object.fromEntries(L.map(a => [a.ad, gauss() * .05])), guc = Object.fromEntries(L.map(a => [a.ad, S.oyN[a.p] + a.dst.reduce((t, q) => t + S.oyN[q] * .7, 0) + Object.keys(a.uy || {}).length * 1.5]));
  ILLER.forEach((d, i) => {
    const o = Object.fromEntries(L.map(a => [a.ad, 0])); let t = 0;
    for (const p of S.sira) {
      const x = L.map(a => { const kendi = a.p === p ? (tur2 ? 3.4 : 2.6) : a.dst.includes(p) ? (tur2 ? 2.9 : 2.0) : 0; return Math.exp(kendi - uzak(S.P[p].ide, a.ide) * (tur2 ? 1.0 : .95) + a.kar * 1.1 + (tur2 ? 0 : Math.log(sinir(guc[a.ad], 2, 40) / 12) * .42) + (a.uy?.[p] || 0) + gur[a.ad] + (a.p === S.huk.bas ? (S.il[i].hmem - (S.sayac.genel ? 47 : 45.5)) / 100 * 4.2 : 0) + (a.p === S.ben ? (S.kay.guv - 55) / 100 * .7 : 0)); });
      const tx = x.reduce((a, b) => a + b, 0), kat = tur2 ? sinir(.55 + Math.max(...x.map(Math.log)) * .16, .6, .97) : 1;
      L.forEach((a, k) => { const v = oyI[i][p] * x[k] / tx * kat; o[a.ad] += v; t += v; });
    }
    for (const a in o) { o[a] = o[a] / t * 100; N[a] += o[a] * d.sec; } w += d.sec; il.push(o);
  });
  for (const a in N) N[a] /= w; return { N, il };
}
const cbHak = a => a.kilit ? !!S.oneAlindi && !S.sayac.genel : (S.cbD?.[a.ad] || 0) < 2; // iki dönem kuralı
function adayListe(p) { const L = (ADAYLAR[p] || []).filter(a => !(a.risk && S.uyari.ysk && p === S.ben)), l = S.P[p].lider; if (!L.length || (p === S.ben && l.sahte)) L.unshift({ ad: l.ad, k: l.k, kar: .45, ide: S.P[p].ide, av: l.av }); if (p === S.ben && S.sayac.genel) for (const k of S.kadro.slice().sort((a, b) => b.iti - a.iti).slice(0, 2)) L.push({ ad: k.ad, k: k.k, kar: yuv(k.iti / 130, 2), ide: S.P[p].ide, uyari: 'Parti yönetiminden. Tanınırlığını kampanyada kazanacak.' }); if (p !== S.ben && !L.some(cbHak)) { const k = kisiUret(); L.push({ ad: k.ad, k: k.k, kar: .3, ide: S.P[p].ide }); } return L; }
function adayBelirle() { // yapay zekâ adayları
  const P = S.P;
  if (!P.AKP.aday && S.ben !== 'AKP') P.AKP.aday = kopya(adayListe('AKP').find(cbHak));
  if (S.huk.sis === 'parlamenter') return;
  if (!P[S.ben].aday) P[S.ben].aday = kopya(adayListe(S.ben).find(a => cbHak(a) && !a.risk) || adayListe(S.ben)[0]);
  const yavasOlur = !S.sira.some(p => P[p].aday?.ad === 'Mansur Yavaş');
  if (!P.YENI.aday && S.ben !== 'YENI') { const L = adayListe('YENI').filter(a => cbHak(a) && !a.risk && (yavasOlur || a.ad !== 'Mansur Yavaş')); P.YENI.aday = kopya(L[L.length > 1 && rnd() < .5 ? 1 : 0] || adayListe('YENI')[0]); }
  for (const p of S.sira) {
    if (P[p].aday || p === S.ben || p === 'DIGER') continue;
    const buyuk = S.sira.filter(q => q !== p && P[q].aday && !P[q].aday.destek && (S.oyN[q] > S.oyN[p]));
    const y = buyuk.map(q => [q, uzak(P[p].ide, P[q].aday.ide) - (P[p].itt && P[p].itt === P[q].itt ? 3 : 0) - (P[q].aday.uy?.[p] || 0) * .5]).sort((a, b) => a[1] - b[1])[0];
    if (P[S.ben].aday?.destek === p) { P[p].aday = kopya(adayListe(p).find(cbHak)); continue; }
    if (y && P[p].itt && P[p].itt === P[y[0]].itt) P[p].aday = { destek: y[0] }; else if (y && (y[1] < .75 + (S.oyN[p] < 5 ? .25 : 0)) && rnd() < .8) P[p].aday = { destek: y[0] }; else P[p].aday = kopya(adayListe(p).find(cbHak));
  }
  const gor = {}; for (const p of S.sira) { const a = P[p].aday; if (!a?.ad) continue; if (gor[a.ad]) a.ad += ` (${P[p].kisa})`; gor[a.ad] = 1; } // oylar ada göre sayılır: adaşları ayır
}
function genelSecim() {
  adayBelirle(); ittifakOto();
  const o = secimOyu(), m = meclisDagit(o.oyI, o.N), par = S.huk.sis === 'parlamenter', cb = par ? null : cbOyu(o.oyI, cbAdaylari());
  const R = { tip: 'genel', t: S.t, N: o.N, oyI: o.oyI, mv: m.mv, mvI: m.il, gec: m.gec, cb: cb?.N, cbI: cb?.il, adaylar: par ? [] : cbAdaylari(), onceki: kopya(Object.fromEntries(S.sira.map(p => [p, S.P[p].mv]))) };
  if (cb) { const s = Object.entries(cb.N).sort((a, b) => b[1] - a[1]); R.cbSira = s; if (s[0][1] > 50) R.kazanan = s[0][0]; else R.tur2 = [s[0][0], s[1][0]]; }
  S.sonuc = R; return R;
}
function genelUygula() {
  const R = S.sonuc; for (const p of S.sira) S.P[p].mv = R.mv[p] || 0;
  S.arsiv.push({ tip: 'genel', t: S.t, N: R.N, mv: R.mv, cb: R.cbSira });
  if (R.mv[S.ben] >= 301) basarim('b_301'); if (R.onceki[S.ben] === 0 && R.mv[S.ben] > 0) basarim('b_baraj');
  S.sayac.genel++;
}
function ikinciTur() {
  const R = S.sonuc, L = R.adaylar.filter(a => R.tur2.includes(a.ad));
  for (const a of L) a.dst = S.sira.filter(p => p !== a.p && (S.P[p].aday?.destek === a.p || S.P[p].destek2 === a.p));
  const o = cbOyu(R.oyI, L, true); R.cb2 = o.N; R.cbI2 = o.il; R.kazanan = Object.entries(o.N).sort((a, b) => b[1] - a[1])[0][0]; return R;
}
// Cumhurbaşkanı göreve başlar (başkanlık sistemi)
function cbGoreve() {
  const R = S.sonuc, a = R.adaylar.find(x => x.ad === R.kazanan), eski = S.huk.bas;
  const ayni = eski === a.p; if (!ayni) { S.huk.but = Object.fromEntries(Object.keys(BUTCE).map(k => [k, 0])); S.huk.ver = 0; S.huk.fp = 3; S.huk.ay = 0; }
  S.huk.bas = a.p; S.huk.kriz = 0; (S.cbD ||= {})[a.ad] = (S.cbD[a.ad] || 0) + 1; S.huk.cb = a.ad; S.huk.cbp = a.p; S.huk.bak = {}; S.huk.baslangic = S.t; S.huk.gosEk = S.huk.gosEk || {};
  S.huk.ort = [...new Set([...(ayni && S.ben !== a.p ? S.huk.ort.filter(p => p !== S.ben || S.P[S.ben].itt === S.P[a.p].itt) : []), ...a.dst])].filter(p => p !== a.p && S.P[p]?.mv > 0);
  if (!ayni) { for (const k in S.g) S.g[k].mem = sinir(S.g[k].mem + 8, 5, 90); hesapla(); S.huk.ref = ulusalMem() - 2; }
  if (S.ben === a.p) { basarim('b_kosk'); if (!R.tur2) basarim('b_ilk'); S.sayac.seri++; if (S.sayac.seri >= 2) basarim('b_iki'); } else S.sayac.seri = 0;
  S.protokol = []; S.huk.guven = 70; donemBasla(); if (S.ben === a.p && hukMv() < 301) (S.sirada ||= []).push({ ozel: 'azinlik' });
}
function donemBasla() {
  S.faz = 'donem'; const t = tar(S.t);
  S.secimT = pazar(tarih(t.y + 5, 4, 20)); if (!S.yerelT || S.yerelT < S.t) S.yerelT = pazar(tarih(t.y + 1, 3, 22));
  for (const p of S.sira) { S.P[p].aday = null; S.P[p].destek2 = null; if (p !== S.huk.bas && !S.huk.ort.includes(p) && p !== S.ben) S.P[p].itt = null; }
  if (S.ben !== S.huk.bas) S.kurultayT = S.t + 165; else S.kurultayT = S.t + 520;
  S.kay.kasa += Math.round(ben().mv * .8 + S.oyN[S.ben] * 3); // Hazine yardımı
  S.ulusalTaban = kopya(S.oyN);
  S.gorev = iktidarda() ? { ad: 'İlk 100 gün', ne: 'Kabineyi kur, ilk yasanı çıkar, sözlerini tut.' } : { ad: 'Muhalefetin yeniden inşası', ne: 'Gölge kabine kur, kurultaya hazırlan, belediyeleri vitrin yap.' };
  hesapla();
}
const pazar = d => d + ((7 - tar(d).h) % 7);
function ittifakOto() { // küçük partiler baraj için blok arar
  for (const p of S.sira) {
    if (p === S.ben || p === 'DIGER' || S.P[p].itt || S.oyN[p] >= S.huk.baraj + .5) continue;
    const q = S.sira.filter(x => x !== p && x !== 'DIGER' && x !== S.ben && S.oyN[x] > 3).sort((a, b) => uzak(S.P[a].ide, S.P[p].ide) - uzak(S.P[b].ide, S.P[p].ide))[0];
    if (q && uzak(S.P[q].ide, S.P[p].ide) < 1.15) { const ad = S.P[q].itt || S.P[q].kisa + ' ittifakı'; S.P[q].itt = S.P[p].itt = ad; }
  }
}

// ---------- YEREL SEÇİM ----------
function yeniBaskan(p) { const k = kisiUret(); return { ad: k.ad, p, k: k.k, yet: k.yet }; }
function yerelOyu(i, son = false) {
  const il = S.il[i], u = {}; let t = 0;
  for (const p of S.sira) {
    if (p === 'DIGER' && il.bsk.p !== 'DIGER') { t += u[p] = (S.oyI[i][p] || 1) ** 1.0 * .5; continue; }
    const a = il.aday?.[p], gor = il.bsk.p === p; let x = Math.log(Math.max(.2, S.oyI[i][p])) * 1.5 + (il.yek?.[p] || 0);
    if (gor) x += .35 + (il.mem - 48) / 100 * 3.2 + (il.bsk.v ? -.15 : 0); if (a) x += (a.yet + a.iti - 110) / 100 * .55 + (a.tan || 0);
    if (S.P[p].cekil?.[i]) x -= 5; for (const q of S.sira) if (q !== p && S.P[q].cekil?.[i] === p) x += Math.log(1 + S.oyI[i][q] * .6 / Math.max(2, S.oyI[i][p]));
    if (son) x += gauss() * .16; t += u[p] = Math.exp(x);
  }
  if (['BAG', 'KAY'].includes(il.bsk.p) && il.bsk.p === 'BAG') t += u.BAG = Math.exp(Math.log(33) * 1.5 + (il.mem - 48) / 100 * 3 + (son ? gauss() * .2 : 0));
  for (const p in u) u[p] = u[p] / t * 100; return u;
}
const yerelLider = i => Object.entries(yerelOyu(i)).sort((a, b) => b[1] - a[1]);
function yerelHazirla() { // kritik iller ve aday seçenekleri
  hesapla(); S.yerel = { kritik: [], yapilan: {} };
  for (const p of S.sira) S.P[p].cekil = {};
  const itt = {}; for (const p of S.sira) if (S.P[p].itt && p !== 'DIGER') (itt[S.P[p].itt] ||= []).push(p);
  for (const a in itt) S.il.forEach((il, i) => { const L = itt[a], q = L.includes(il.bsk.p) ? il.bsk.p : L.slice().sort((x, y) => S.oyI[i][y] - S.oyI[i][x])[0]; for (const p of L) if (p !== q && p !== S.ben) S.P[p].cekil[i] = q; });
  S.il.forEach((il, i) => { il.aday = {}; il.yek = {}; for (const p of S.sira) if (p !== 'DIGER') il.aday[p] = il.bsk.p === p ? { ad: il.bsk.ad, k: il.bsk.k, yet: il.bsk.yet, iti: 58, gor: 1 } : kisiUret(); });
  const f = S.il.map((il, i) => { const L = yerelLider(i), benim = L.find(x => x[0] === S.ben)?.[1] || 0, en = L[0][0] === S.ben ? L[1][1] : L[0][1]; return [i, Math.abs(benim - en) - ILLER[i].mv * .12, benim]; }).filter(x => x[2] > 10).sort((a, b) => a[1] - b[1]).slice(0, 14);
  S.yerel.kritik = f.map(x => x[0]);
  for (const i of S.yerel.kritik) S.yerel.yapilan[i] = { sec: 0, op: [S.il[i].bsk.p === S.ben ? { ...S.il[i].aday[S.ben], tip: 'Görevdeki başkan' } : kisiUret({ tip: 'Teşkilatın adayı', yet: tam(40, 60), iti: tam(45, 65), hiz: { teskilat: 3 } }), kisiUret({ tip: 'Tanınan isim', yet: tam(35, 62), iti: tam(66, 88), kasa: -12, hiz: { teskilat: -3 } }), kisiUret({ tip: 'Teknokrat', yet: tam(72, 92), iti: tam(38, 58), hiz: { reform: 2 } })] };
}
function yerelAday(i, k) { const y = S.yerel.yapilan[i], a = y.op[k]; if (y.sec) return; y.sec = k + 1; S.il[i].aday[S.ben] = a; if (a.hiz) uygula({ hiz: a.hiz, kasa: a.kasa || 0 }); if (S.il[i].bsk.p === S.ben && !a.gor) S.hiz.belediye = Math.max(0, S.hiz.belediye - 3); }
function yerelSecim() {
  hesapla(); const il = S.il.map((x, i) => yerelOyu(i, true)), once = {}, sonra = {}, deg = [];
  S.il.forEach((x, i) => { once[x.bsk.p] = (once[x.bsk.p] || 0) + 1; const s = Object.entries(il[i]).sort((a, b) => b[1] - a[1]), k = s[0][0]; sonra[k] = (sonra[k] || 0) + 1; if (k !== x.bsk.p) deg.push([i, x.bsk.p, k, s[0][1] - s[1][1]]); });
  const N = {}; for (const p of [...S.sira, 'BAG']) N[p] = ILLER.reduce((a, d, i) => a + (il[i][p] || 0) * d.sec, 0) / TOPSEC;
  return S.sonuc = { tip: 'yerel', t: S.t, il, once, sonra, deg, N };
}
function yerelUygula() {
  const R = S.sonuc; R.il.forEach((o, i) => { const k = Object.entries(o).sort((a, b) => b[1] - a[1])[0][0], x = S.il[i]; if (k !== x.bsk.p) { const a = x.aday[k]; x.bsk = a ? { ad: a.ad, p: k, k: a.k, yet: a.yet } : yeniBaskan(k); x.onc = -1; x.mem = 52; x.proj = x.proj.filter(p => p.as > 1); } else { const a = k === S.ben && x.aday?.[k]; if (a && a.ad !== x.bsk.ad) { x.bsk = { ad: a.ad, p: k, k: a.k, yet: a.yet }; x.onc = -1; } else x.mem = sinir(x.mem + 3, 0, 100); x.bsk.v = 0; } delete x.aday; delete x.yek; });
  S.arsiv.push({ tip: 'yerel', t: S.t, sonra: R.sonra, N: R.N }); const n = R.sonra[S.ben] || 0, e = R.once[S.ben] || 0;
  if (n >= 40) basarim('b_40'); if (S.il[33].bsk.p === S.ben) basarim('b_ist');
  const d = n - e; uygula({ ss: sinir(d * 2, -15, 25), hiz: { belediye: sinir(d, -8, 10), teskilat: sinir(d, -8, 8) } }); oyEkle(S.ben, sinir(d * .12, -1.5, 1.5), 'Yerel seçim sonucu');
  if (R.sonra[S.huk.bas] < R.once[S.huk.bas] - 6 && !iktidarda()) S.huk.sarsinti = 6;
  S.faz = 'donem'; S.yerelT = pazar(tarih(tar(S.t).y + 5, 3, 22)); delete S.yerel; for (const p of S.sira) S.P[p].cekil = {}; hesapla();
}

// ---------- EKONOMİ ----------
function ekonomi(dt) { // dt: ay
  const e = S.eko, h = S.huk, reel = e.faiz - e.enf, bk = k => { const b = h.bak[k]; return b ? (b.yet - 55) / 100 : -.05; }, gz = () => SESSIZ ? 0 : gauss();
  const top = Object.values(h.but).reduce((a, b) => a + b, 0), hed = 3.0 + top * .42 - h.ver * .5 + (h.kalici || 0) + Math.max(0, e.borc - 40) * .03 + Math.max(0, S.nf.yas - 11.6) * .09 + megaAktif().reduce((a, x) => a + MEGA[x.id].b, 0) * (iktidarda() ? 1 : .4);
  h.kalici = (h.kalici || 0) * (1 - .014 * dt);
  e.butce += (hed - e.butce) * .12 * dt; e.borc += (e.butce - 1.9 - e.buy * .12) * dt / 12;
  const talep = Math.min(e.butce - 3, 3.2) * .45 + (e.buy - 3.2) * .3 + e.krd * .5;
  const it = -.055 * reel - .018 * (e.enf - 9) + talep * .55 - bk('hazine') * .7; e.enf += dt * (it * (it < 0 ? enfDirenc() : 1) + gz() * .35) + e.sok; e.sok = 0; e.enf = sinir(e.enf, 2.5, 130);
  const fh = Math.max(4, e.enf + FAIZ_POL[h.fp].r); e.faiz += sinir(fh - e.faiz, -1.4 * dt, 2 * dt);
  const bh = 4.3 - .17 * reel + (e.butce - 3) * .3 + h.but.altyapi * .35 + bk('sanayi') * 1.4 - Math.max(0, e.enf - 25) * .03 - (hukMv() < 301 ? .3 : 0) + (S.gos.adalet - 35) * .02 + e.krd * .7 - nufusYuku(); e.buy += (sinir(bh, -5, 8) - e.buy) * .1 * dt + gz() * .12 * dt;
  e.iss += ((9.8 - (e.buy - 3) * .9 - bk('calisma') * 1.2) - e.iss) * .07 * dt + gz() * .06 * dt; e.iss = sinir(e.iss, 3.5, 24);
  kurTur(dt, reel); e.ucret *= 1 - .055 * dt;
  const G = S.gos, x = h.gosEk || {}, hd = {
    alim: 56 - (e.enf - 10) * .95 + (e.buy - 3) * 2 + h.but.sosyal * 5 - h.ver * 3 + e.ucret + (x.alim || 0), is: 74 - (e.iss - 5) * 4.6, saglik: 46 + h.but.saglik * 9 + bk('saglik') * 24 + (x.saglik || 0), egitim: 43 + h.but.egitim * 9 + bk('egitim') * 24 + (x.egitim || 0),
    guvenlik: 56 + h.but.guvenlik * 7 + bk('icisleri') * 16 + bk('savunma') * 8 + (x.guvenlik || 0), adalet: 34 + h.but.yargi * 6 + bk('adalet') * 24 + (x.adalet || 0), konut: 31 + h.but.konut * 8 + bk('sehircilik') * 20 + (x.konut || 0),
  }; hd.umut = 12 + hd.alim * .22 + hd.is * .16 + hd.adalet * .22 + e.buy * 2 - Math.max(0, h.ay - 60) * .05;
  for (const k in hd) { const f = sinir(hd[k], 4, 96) - G[k]; G[k] += f * (f < 0 ? .16 : .11) * Math.min(1, dt * 1); }
}
function grupHedef(k) { const w = GRUPLAR[k].w; let t = 0, s = 0; for (const g in w) { t += w[g] * S.gos[g]; s += w[g]; } let m = t / s; m -= sinir((S.huk.ay - 18) * .13, 0, 8) + Math.max(0, S.eko.enf - 26) * .5 + Math.max(0, S.eko.iss - 11) * 1.2; if (k === 'ciftci') m += S.huk.but.tarim * 7 + ((S.huk.bak.tarim?.yet || 52) - 55) * .15; const id = S.P[S.huk.bas].ide; if (k === 'muhafazakar') m += id[2] * 1.1; if (k === 'milliyetci') m += id[1] * .7; if (k === 'kurt') m -= id[1] * 1.2; if (k === 'kentli') m -= id[2] * .5; return sinir(m, 4, 95); }

// ---------- BELEDİYELER ----------
function belediyeler(dt) {
  const mk = ((S.huk.bak.ulastirma?.yet || 55) - 55) / 100;
  S.il.forEach((il, i) => {
    const d = ILLER[i], y = (il.bsk.yet - 50) / 100; il.but = sinir(il.but + dt * (3.2 + y * 3 + mk * 2 + (S.huk.bas === il.bsk.p ? .7 : 0)), 0, 100);
    const onc = il.onc >= 0 ? il.onc : (hash(il.bsk.ad) + S.tur) % 6;
    il.hz.forEach((v, j) => { il.hz[j] = sinir(v + dt * (-.34 + (1.35 + y * 2.6) * (j === onc ? 1 : .17) * (1 - v / 118) + (il.kes ? -.5 : 0)), 5, 98); });
    if (il.kes) il.kes = Math.max(0, il.kes - dt);
    for (const p of il.proj) { if (p.as >= 5) continue; p.ay -= dt * (1 + y * .5); if (p.as === 3) il.hz[0] = Math.max(5, il.hz[0] - .4 * dt); if (p.ay <= 0) { p.as++; const pr = PROJELER.find(q => q.id === p.id); p.ay = pr.sure * (p.as === 3 ? 1.6 : 1); if (p.as >= 5) projeBitti(i, p, pr); else if (il.bsk.p === S.ben && rnd() < .5 && p.as > 1) S.kuyruk.push({ tur: S.tur + 1, proje: [i, p.id, p.as] }); } }
    const ilgili = d.gun.map(g => { const pr = PROJELER.find(q => q.gun.includes(g)); return pr ? il.hz[pr.h] : ort(il.hz); });
    const h = ort(il.hz) * .55 + ort(ilgili) * .45 + (il.ilgi || 0) + y * 8; il.mem += (sinir(h + 2, 5, 96) - il.mem) * .13 * dt * (h < il.mem ? 1.3 : 1); il.ilgi *= 1 - .08 * dt;
  });
}
function projeBitti(i, p, pr) {
  const il = S.il[i], uy = pr.gun.some(g => ILLER[i].gun.includes(g)); il.hz[pr.h] = sinir(il.hz[pr.h] + pr.art, 0, 99); il.mem = sinir(il.mem + (uy ? 7 : 3), 0, 98); if (pr.h === 4) il.dep = Math.min(100, il.dep + 25);
  defterIsle(i, pr); if (il.bsk.p === S.ben) { S.sayac.proje++; if (S.sayac.proje >= 10) basarim('b_proje'); ilEkle(i, S.ben, uy ? 2.2 : 1.1); S.hiz.belediye = Math.min(100, S.hiz.belediye + 2); neden(`${ILLER[i].ad}: ${pr.ad} açıldı`, (uy ? 2.2 : 1.1) * ILLER[i].sec / TOPSEC); gazete(`${ek(ILLER[i].ad, 'de')} kurdele kesildi`, `${pr.ad} hizmete girdi. Başkan ${il.bsk.ad} açılışı mahalle sakinleriyle yaptı.`, 'iyi'); }
}
function projeBaslat(i, id, merkez) {
  const il = S.il[i], pr = PROJELER.find(p => p.id === id), m = merkez ? Math.round(pr.m * .55) : pr.m; if (il.but < m || il.proj.some(p => p.id === id && p.as < 5) || il.proj.filter(p => p.as < 5).length >= 2) return false;
  il.but -= m; il.proj.push({ id, as: 0, ay: pr.sure }); return true;
}

// ---------- YASALAR ----------
function yasaDestek(y, ek = {}) { // partilerin tahmini evet oranı
  const r = {}, hiz = ort(Object.values(S.hiz)), yrg = Object.values(S.yasa).filter(t => S.tur - t < 5 && t > 0).length;
  for (const p of S.sira) {
    if (!S.P[p].mv) continue;
    if (p === S.ben) { r[p] = sinir(.74 + hiz / 220 - yrg * .02, .55, .99); continue; }
    const id = S.P[p].ide[y.ide[0]], uy = y.anayasa && y.ide[1] < 0 ? -id : y.ide[1] === 0 ? 5 : id * Math.sign(y.ide[1]);
    let s = uy * (.35 + Math.abs(y.ide[1]) / 14) * 5 + (S.P[p].ilis || 0) * .34;
    if (yonetimde() && (S.huk.ort.includes(p) || S.huk.bas === p)) s += 34 + (S.huk.guven - 50) * .5; else if (yonetimde()) s -= 19; else if (p === S.huk.bas || S.huk.ort.includes(p)) s -= 40;
    if (y.anayasa && y.id === 'y_parlamenter') for (const m of S.madde || []) s += (MADDELER.find(x => x.id === m).p[p] || 0) * 2.6;
    if (S.P[p].dsk > S.t) s += 20; s += (ek[p] || 0) - yrg * 2.5; r[p] = sinir(1 / (1 + Math.exp(-(s - 4) / 9)), .01, .985);
  }
  return r;
}
function yasaOyla(y, ek) { const r = yasaDestek(y, ek), o = {}; let e = 0, h = 0; for (const p in r) { const n = S.P[p].mv, v = sinir(Math.round(n * r[p] + gauss() * Math.sqrt(n * r[p] * (1 - r[p])) * 1.4), 0, n); o[p] = v; e += v; h += Math.round((n - v) * .93); } return { o, evet: e, hayir: h, gecer: y.anayasa ? e >= 360 : e > h && e >= 151, dogrudan: e >= 400 }; }
function yasaGecti(y, bizim = true) {
  S.yasa[y.id] = S.tur; const e = kopya(y.e), gec = y.gec; if (y.id === 'y_ittifak') S.kay.baraj = 1;
  if (bizim) { const hemen = {}; if (e.g) hemen.g = e.g; if (e.hizip) hemen.hizip = e.hizip; if (e.kayyum) hemen.kayyum = 1; if (e.baraj) hemen.baraj = e.baraj; uygula(hemen, y.ad); }
  else { for (const k in e.g || {}) S.g[k].mem = sinir(S.g[k].mem + e.g[k] * .8, 2, 98); if (e.kayyum) uygula({ kayyum: 1 }); if (e.baraj) uygula({ baraj: e.baraj }); }
  const son = {}; for (const k of ['enf', 'butce', 'buyume', 'iss', 'adalet', 'guvenlik', 'saglik', 'egitim', 'alim', 'konut', 'belediye', 'deprem']) if (e[k]) son[k] = e[k];
  if (Object.keys(son).length) { const p1 = {}, p2 = {}; for (const k in son) { p1[k] = son[k] * .35; p2[k] = son[k] * .65; } S.kuyruk.push({ tur: S.tur + 1, e: p1, sess: 1 }, { tur: S.tur + Math.max(2, gec), e: p2, ad: y.ad }); }
  for (const v of S.vaat) if (!v.tut && VAATLER.find(x => x.id === v.id).y === y.id && yonetimde()) vaatTut(v);
  for (const k of S.protokol) if (!k.tut && k.y === y.id) { k.tut = 1; S.huk.guven = sinir(S.huk.guven + 10, 0, 100); gazete('Protokol maddesi tamam', `Koalisyon sözü yerine geldi: ${k.ad}.`, 'iyi'); }
}
function vaatTut(v) { v.tut = 1; const d = VAATLER.find(x => x.id === v.id); uygula({ guv: 4, ss: 4 }); oyEkle(S.ben, .5, 'Tutulan söz: ' + d.ad); gazete('Söz tutuldu', d.ad + '.', 'iyi'); if (S.vaat.filter(x => x.tut === 1).length >= 6) basarim('b_soz'); }
function sistemDegis(par) {
  S.huk.sis = par ? 'parlamenter' : 'baskanlik'; if (par) basarim('b_parl'); S.kay.parlT = S.t;
  if (par) { if ((S.madde || []).includes('m_baraj')) S.huk.barajY = { v: 3, t: S.t + 365 }; S.huk.cb = 'Tarafsız cumhurbaşkanı'; S.huk.cbp = null; for (const v of S.vaat) if (v.id === 'v_parlamenter' && !v.tut) vaatTut(v); for (const k of S.protokol) if (k.id === 'k_parl') k.tut = 1; }
  gazete(par ? 'Başbakanlık geri geldi' : 'Başkanlık sistemi yeniden yürürlükte', par ? 'Anayasa değişikliği yürürlüğe girdi. Hükümeti artık Meclis’ten güvenoyu alan başbakan kuruyor.' : 'Yürütme yetkisi yeniden cumhurbaşkanında.', 'buyuk');
}
function referandumOyu() { hesapla(); let e = 0; const yon = S.ref.yon; ILLER.forEach((d, i) => { let v = 0; for (const p of S.sira) { const id = S.P[p].ide[3] * yon; v += S.oyI[i][p] * (1 / (1 + Math.exp(-(id * .28 + (p === S.ben && S.ref.taraf ? S.ref.taraf * 1.5 : 0) + S.ref.k + (S.il[i].hmem - 45) / 100 * (S.huk.bas === S.ref.p ? 1.2 : -1.2))))); } v /= 100; S.ref.il ||= []; S.ref.il[i] = v; e += v * d.sec; }); return e / TOPSEC; }

// ---------- KURULTAY ----------
function kurultayHazirla(neden) {
  const h = ort(Object.values(S.hiz)), rak = [], en = S.il.map((x, i) => [i, x]).filter(([, x]) => x.bsk.p === S.ben && x.mem > 46 && x.bsk.ad !== ben().lider.ad).sort((a, b) => (b[1].mem + ILLER[b[0]].mv * .3) - (a[1].mem + ILLER[a[0]].mv * .3));
  if (en[0]) rak.push({ ad: en[0][1].bsk.ad, k: en[0][1].bsk.k, un: ILLER[en[0][0]].ad + ' belediye başkanı', guc: 26 + (en[0][1].mem - 45) * .7, sev: { belediye: 16, reform: 5 } });
  const kd = S.kadro.slice().sort((a, b) => (b.hir - b.sad) - (a.hir - a.sad)); rak.push({ ad: kd[0].ad, k: kd[0].k, un: 'Genel başkan yardımcısı', guc: 20 + kd[0].iti * .22, sev: { [kd[0].hz]: 18, teskilat: 6 } });
  if (h < 48 || neden === 'olagan') { const x = kisiUret({ iti: 70 }); rak.push({ ad: x.ad, k: x.k, un: 'Eski il başkanı', guc: 24, sev: { gelenek: 12, genclik: -3 } }); }
  const R0 = S.ic.R.map((r, j) => ({ ad: r.ad, k: r.k, un: r.un, guc: r.guc, ic: j })).filter(r => !(S.ic.R[r.ic].cek > S.tur)); if (neden === 'secim') rak.length = 0; else if (R0.length) rak.length = Math.min(rak.length, 1); rak.unshift(...R0);
  const A = [{ ad: ben().lider.ad, ben: 1, un: 'Genel başkan', guc: 34 + (S.kay.guv - 50) * .3 + (S.oyN[S.ben] - (S.ulusalTaban?.[S.ben] || S.oyN[S.ben])) * 2 + (iktidarda() ? 14 : 0) + (S.kay.ss - 40) * .08 }, ...rak];
  const kul = new Set(A.map(a => a.ad)), tk = () => { let x; do x = kisiUret(); while (kul.has(x.ad)); kul.add(x.ad); return x; }; S.K = { neden, donus: S.faz, tur: 1, tm: neden === 'secim' ? 4 : 5, A, hak: 3, soz: icSoz(), yer: 10, verilen: [], gec: [], blok: BLOKLAR.map(([ad, hz, n], i) => { const c = S.ic.bl[i], q = icD(i), b = { ad, hz, n, i, bas: c.bas, tal: c.tal, gor: c.gor, soz: c.soz, d: {} }, mom = (S.oyN[S.ben] - (S.ulusalTaban?.[S.ben] || S.oyN[S.ben])) * 1.5; A.forEach((a, k) => b.d[k] = a.ben ? q[0] + sinir(mom, -9, 9) + gauss() * 3 : a.ic != null ? q[a.ic + 1] + gauss() * 3 : a.guc - 6 + gauss() * 8 + (a.sev?.[hz] || 0)); return b; }) };
  S.faz = 'kurultay'; return S.K;
}
function blokPay(b, akt) { const x = akt.map(k => Math.exp(b.d[k] / 9)), t = x.reduce((a, c) => a + c, 0); return Object.fromEntries(akt.map((k, j) => [k, x[j] / t])); }
const kAktif = () => S.K.A.map((a, i) => i).filter(i => !S.K.A[i].cek);
function delegeTahmin(net) { const o = {}, ak = kAktif(); for (const k of ak) o[k] = 0; let bil = 0; for (const b of S.K.blok) { if (!net && !b.gor) { bil += b.n; continue; } const p = blokPay(b, ak); for (const k of ak) o[k] += p[k] * b.n; } o.bilinmeyen = bil; return o; }
function blokGorus(i, yol) {
  const K = S.K, b = K.blok[i], T = TALEPLER.find(t => t.id === b.tal); if (K.hak <= 0) return null; K.hak--; b.gor = 1; let m;
  if (yol === 'dinle') { b.d[0] += 5; m = `${b.bas.ad} dinlendi. Asıl derdi belli oldu: ${T.ad.kucuk()}.`; }
  if (yol === 'soz') { K.soz += T.b; b.d[0] += 24; b.soz = 1; if (T.para) { S.kay.kasa -= T.para; } if (T.id === 'cizgi') K.blok.forEach(x => { if (x.hz === 'reform') x.d[0] -= 5; }); if (T.id === 'tuzuk') K.blok.forEach(x => { if (x.hz === 'teskilat') x.d[0] -= 4; }); m = `El sıkışıldı: ${T.ad.kucuk()}. ${K.soz > K.yer ? 'Verdiğin sözler dağıtabileceğinden fazla. Bu bir yerde patlar.' : 'Blok sandıkta yanında görünüyor.'}`; }
  if (yol === 'ikna') { const o = sinir(.35 + (S.kay.guv - 50) / 100 + (S.hiz[b.hz] - 50) / 120, .1, .85), ok = rnd() < o; b.d[0] += ok ? 15 : -5; m = ok ? `${b.bas.ad} ikna oldu: “Liderimizin arkasındayız.”` : `${b.bas.ad} dinledi, not aldı, söz vermedi.`; }
  if (yol === 'baski') { b.d[0] += 18; b.kirgin = 1; S.hiz[b.hz] = Math.max(0, S.hiz[b.hz] - 9); S.kay.guv = Math.max(0, S.kay.guv - 2); m = `${b.bas.ad} mesajı aldı. Oy gelir, gönül gelmez.`; }
  return m;
}
function rakipAnlas(k) { const K = S.K, a = K.A[k]; if (K.hak <= 0 || a.cek || a.red) return null; K.hak--; const pay = delegeTahmin(true)[k] / 1250, o = sinir(.75 - pay * 2.2 + (S.kay.guv - 50) / 140, .05, .8); if (rnd() < o) { a.cek = 1; K.soz += 3; for (const b of K.blok) b.d[0] += b.d[k] > 35 ? 7 : 2; return `${a.ad} yarıştan çekildi. Karşılığında yönetimde ağırlık istiyor.`; } a.red = 1; return `${a.ad} teklifi geri çevirdi: “Kararı delege verecek.”`; }
function kurultayTurGec() { const K = S.K; K.tur++; K.hak = 3; for (const b of K.blok) for (let k = 1; k < K.A.length; k++) if (!K.A[k].cek) b.d[k] += ara(-1.5, 5.2) * (S.zor * .25 + .75); K.gec.push(kurultayHaber()); return K.gec.at(-1); }
const kurultayHaber = () => { const ak = kAktif().filter(k => k); if (!ak.length) return 'Salonda tek liste konuşuluyor.'; const a = S.K.A[sec(ak)], b = sec(S.K.blok); b.d[S.K.A.indexOf(a)] += 5; return `${a.ad}, ${b.ad} ile yemekte buluştu.`; };
function kurultayOyla() { // turlar: ilk iki turda salt çoğunluk
  const K = S.K, turlar = []; let ak = kAktif(); const top = K.blok.reduce((a, b) => a + b.n, 0);
  for (let t = 1; t <= 4; t++) { const o = Object.fromEntries(ak.map(k => [k, 0])); for (const b of K.blok) { const q = { ...b, d: { ...b.d } }; for (const k of ak) q.d[k] += gauss() * 6; const p = blokPay(q, ak); let kal = b.n; ak.forEach((k, j) => { const v = j === ak.length - 1 ? kal : Math.min(kal, Math.round(b.n * p[k])); o[k] += v; kal -= v; }); } const s = Object.entries(o).sort((a, b) => b[1] - a[1]); turlar.push(o); if (s[0][1] > top / 2 || s.length < 2) { K.kaz = +s[0][0]; break; } if (ak.length > 2) { const el = +s.at(-1)[0]; ak = ak.filter(k => k !== el); } else { K.kaz = +s[0][0]; break; } }
  K.turlar = turlar; K.top = top; return turlar;
}
function kurultayBitir() {
  const K = S.K, kaz = K.kaz === 0; if (kaz) {
    if (K.A.length > 1) basarim('b_kurultay'); const fazla = Math.max(0, K.soz - K.yer); uygula({ ss: 18, guv: 3 - fazla * 2 });
    for (const b of K.blok) if (b.soz) S.hiz[b.hz] = sinir(S.hiz[b.hz] + (fazla ? 3 - fazla * 2 : 5), 0, 100); S.kurultayT = S.t + 800; oyEkle(S.ben, .8, 'Kurultaydan güçlü çıkış'); gazete('Delege “devam” dedi', `${ben().lider.ad} yeniden genel başkan.${fazla ? ' Listeye giremeyenler kulislerde homurdanıyor.' : ''}`, 'buyuk');
    K.son = 'kazandi'; delete ben().emanet;
  } else { K.son = 'kaybetti'; gazete('Genel başkan değişti', `${K.A[K.kaz].ad}, ${ben().kisa} genel başkanlığına seçildi.`, 'buyuk'); }
  kurultaySonu(kaz); S.faz = K.donus || 'donem'; return kaz;
}
function kayipSonrasi(yol) {
  const K = S.K, yeni = K.A[K.kaz], eskiAd = ben().lider;
  if (yol === 'parti') { // hizip yeni parti kurar
    const kay = S.ben, id = S.P.SEN ? 'YOL' + S.tur : 'SEN', pay = sinir(delegeTahmin(true)[0] / 1250, .15, .5) * .75; S.sira.splice(S.sira.length - 1, 0, id);
    S.P[id] = { ad: 'Yeni Yol Hareketi', kisa: 'Hareket', renk: '#0f8a8d', ide: S.P[kay].ide.map(x => x * .85), lider: eskiAd, ul: S.P[kay].ul, kasa: 40, mv: Math.round(S.P[kay].mv * pay), itt: null, ilis: 0, aday: null, guc: 1 };
    S.P[kay].mv -= S.P[id].mv; S.P[kay].lider = { ad: yeni.ad, k: yeni.k }; for (const il of S.il) { il.oy[id] = Math.max(.3, il.oy[kay] * pay); il.oy[kay] *= 1 - pay; il.ek[id] = il.ek[kay] || 0; }
    S.huk.ort = S.huk.ort.filter(p => p !== kay); S.ben = id; delete S.mrk; S.kay.kasa = 40; S.kay.ss = 30; for (const k in S.hiz) S.hiz[k] = 68; S.protokol = [];
    for (const k of S.sira) if (k !== id) S.P[k].ilis = Math.round(20 - uzak(S.P[k].ide, S.P[id].ide) * 20 - (k === kay ? 30 : 0)); gazete('Yeni parti kuruldu', `${eskiAd.ad} yol arkadaşlarıyla yeni bir hareket başlattı.`, 'buyuk'); S.kurultayT = S.t + 900;
  } else { // içeride kal: bir yıl sonra olağanüstü kurultay
    ben().emanet = { ad: yeni.ad, k: yeni.k }; for (const k in S.hiz) S.hiz[k] = sinir(S.hiz[k] + 10, 0, 100); S.kay.ss = 25; S.kay.guv = sinir(S.kay.guv + 6, 0, 100); oyEkle(S.ben, -1.5); S.kurultayT = S.t + 330;
    gazete('“Bu yol bitmedi”', `${eskiAd.ad} partide kaldı ve imza toplamaya başladı. Hizip lideri olarak gündemi belirlemeyi sürdürüyor.`);
  }
  if (yol === 'parti') { delete S.ic; partiKur(); for (const b of S.ic.bl) b.bag += 10; } else S.ic.R[0] = { ...icYeni(0), ad: yeni.ad, k: yeni.k, un: 'Genel başkan', guc: 33 };
  basarim('b_devrildi'); delete S.K; hesapla(); if (yol === 'parti') { S.taban = S.oyN[S.ben]; for (const o of [S.bas0, S.ulusalTaban]) if (o) for (const p of S.sira) o[p] = S.oyN[p]; }
}

// ---------- KOALİSYON ----------
function koalHazirla(kur) { S.C = { kur, gun: 1, tur: 1, tm: 5, davet: [], bak: {}, mad: [], ruh: {}, mesaj: [] }; for (const k in BAKANLIK) S.C.bak[k] = kur; S.faz = 'koalisyon'; return S.C; }
function koalPuan(p, C = S.C) {
  const top = Object.values(BAKANLIK).reduce((a, b) => a + b.deg, 0), al = Object.keys(C.bak).filter(k => C.bak[k] === p).reduce((a, k) => a + BAKANLIK[k].deg, 0), uy = [C.kur, ...C.davet], adil = top * S.P[p].mv / Math.max(1, mvTop(uy)) * 1.05 + 1.2;
  let s = 46 + (al - adil) * 3.4 + (S.P[p].ilis || 0) * .26 - uzak(S.P[p].ide, S.P[C.kur].ide) * 7 + Math.min(C.tur, 5) * 1.6; const d = [{ ad: 'Bakanlık payı', v: (al - adil) * 3.4 }];
  let md = 0; for (const m of C.mad) { const x = PROTOKOL.find(q => q.id === m), v = S.P[p].ide[x.ide[0]] * Math.sign(x.ide[1]) * Math.abs(x.ide[1]) / 14; md += v; } s += md * 1.5; d.push({ ad: 'Protokol maddeleri', v: md * 1.5 });
  let or = 0; for (const q of C.davet) if (q !== p) or -= Math.max(0, uzak(S.P[p].ide, S.P[q].ide) - 1.0) * 13; s += or; d.push({ ad: 'Diğer ortaklar', v: or }, { ad: 'Sana güven', v: (S.P[p].ilis || 0) * .26 - uzak(S.P[p].ide, S.P[C.kur].ide) * 7 }); return { s: sinir(s, 0, 100), d };
}
const protAcik = m => m.id === 'k_parl' ? S.huk.sis !== 'parlamenter' : !(m.y in S.yasa), vaatAcik = v => v.yon ? S.huk.sis === 'baskanlik' : !(v.y in S.yasa);
function koalIstek(p) { const L = PROTOKOL.filter(protAcik).map(m => [m, S.P[p].ide[m.ide[0]] * Math.sign(m.ide[1])]).sort((a, b) => b[1] - a[1]); return { ister: L.slice(0, 2).map(x => x[0]), istemez: L.at(-1)[0] }; }
function koalTeklif() { const C = S.C; C.son = {}; for (const p of C.davet) C.son[p] = koalPuan(p).s >= 52; C.gun += 9; const iz = JSON.stringify([C.davet, C.bak, C.mad]); if (iz !== C.iz) C.tur++; C.iz = iz; return C.son; }
const guvenOyu = L => { const mv = mvTop(L); const fire = Math.max(0, Math.round((gauss() + .2) * mv * .008)); return { evet: mv - fire, hayir: 600 - mv - tam(0, 12), gecer: mv - fire >= 301 }; };
function hukKur(bas, ort, prot = []) {
  const yeni = bas !== S.huk.bas; S.huk.bas = bas; S.huk.ort = ort.filter(p => p !== bas); S.huk.guven = 72; S.huk.kriz = 0; if (yeni) { S.huk.ay = 0; S.huk.fp = 3; S.huk.ver = 0; S.huk.but = Object.fromEntries(Object.keys(BUTCE).map(k => [k, 0])); for (const k in S.g) S.g[k].mem = sinir(S.g[k].mem + 6, 5, 92); hesapla(); S.huk.ref = ulusalMem() - 1; }
  S.protokol = prot.map(id => { const m = PROTOKOL.find(x => x.id === id); return { ...m, son: S.t + m.sure * 30.4, tut: protAcik(m) ? 0 : 1 }; }); S.huk.bak = {}; if (S.C) for (const k in S.C.bak) if (S.C.bak[k] !== bas) S.huk.bak[k] = { ...kisiUret({ yet: tam(48, 78) }), p: S.C.bak[k] };
  if (bas === S.ben && ort.length) basarim('b_guven'); if (ort.includes(S.ben)) basarim('b_ortak'); delete S.C; hesapla();
}
function aiHukumet(kur) { // yapay zekâ koalisyonu; oyuncunun partisi gerekiyorsa teklif gelir
  const L = [kur]; const ad = S.sira.filter(p => p !== kur && S.P[p].mv > 0 && p !== S.ben).sort((a, b) => uzak(S.P[a].ide, S.P[kur].ide) - uzak(S.P[b].ide, S.P[kur].ide));
  for (const p of ad) { if (mvTop(L) >= 301) break; if (uzak(S.P[p].ide, S.P[kur].ide) < 2.0 && L.every(q => uzak(S.P[q].ide, S.P[p].ide) < 2.4)) L.push(p); }
  while (L.length > 2) { const f = L.slice(1).filter(p => mvTop(L) - S.P[p].mv >= 301).sort((a, b) => S.P[a].mv - S.P[b].mv)[0]; if (!f) break; L.splice(L.indexOf(f), 1); }
  return { L, ok: mvTop(L) >= 301 };
}
function parlamentoSureci() { // parlamenter sistemde seçim sonrası sıra
  const s = S.sira.filter(p => p !== 'DIGER' && S.P[p].mv > 0).sort((a, b) => S.P[b].mv - S.P[a].mv); return s;
}

// ---------- TUR AKIŞI ----------
function turBasi() {
  S.kay.ap = S.faz === 'kampanya' || S.faz === 'yerel' ? 4 : 3; if (ort(Object.values(S.hiz)) > 68) S.kay.ap++;
  S.anket = {}; const net = (S.uyari.anket > S.tur ? .25 : 1) * (1 - .25 * mrk('veri')); for (const p of S.sira) S.anket[p] = Math.max(.2, S.oyN[p] + gauss() * 1.3 * net * Math.sqrt(S.oyN[p] / 20)); const t = Object.values(S.anket).reduce((a, b) => a + b, 0); for (const p in S.anket) S.anket[p] = S.anket[p] / t * 100;
  olaySec();
}
function sureGun() { const t = tar(S.t); if (S.faz === 'hazirlik') return 14; if (S.faz === 'kampanya') return 7; if (S.faz === 'yerel') return 14; return tarih(t.a === 12 ? t.y + 1 : t.y, t.a === 12 ? 1 : t.a + 1, 1) - S.t; }
function turBitir() {
  const once = kopya(S.oyN), om = ulusalMem(), dg = sureGun(), dt = dg / 30.4; S.tur++; S.t += dg; S.huk.ay += dt; const nd = S.neden;
  // kuyruk
  const ol = []; S.kuyruk = S.kuyruk.filter(k => { if (k.tur > S.tur) return true; if (k.e) { if (yonetimde() || k.sess) uygula(k.e, k.ad || ''); else uygula({ ...k.e, g: undefined, oy: undefined }); if (k.ad) gazete('Etkisi görülüyor', `${k.ad}: sonuçlar sahaya yansıdı.`); } if (k.olay || k.proje || k.ozel) ol.push(k); return false; });
  S.sirada = (S.sirada || []).concat(ol);
  S.taban ??= S.oyN[S.ben]; S.taban += (S.oyN[S.ben] - S.taban) * .018 * dt; if (S.oyN[S.ben] > S.taban) S.P[S.ben].ul -= (S.oyN[S.ben] - S.taban) * .0011 * S.zor * dt;
  aiHukumetTur(dt); ekonomi(dt); nufusTur(dt); for (const k in S.g) { const h = grupHedef(k), f = h - S.g[k].mem; S.g[k].mem += f * (f < 0 ? .2 : .12) * Math.min(1, dt); S.g[k].sem *= 1 - .045 * Math.min(1, dt * 1.6); }
  belediyeler(dt); hizipTur(dt); protokolTur(); rakipTur(dt); vaatTur(); geziTur(); merkezTur(dt); barajNe(); mutTur(); megaTur(dt); krizTur();
  for (const il of S.il) { il.org = Math.max(0, il.org - 1.1 * dt); for (const p in il.ek) il.ek[p] *= 1 - .03 * dt; }
  S.kay.kasa += Math.round(dt * (4 + ben().mv * .035 + S.oyN[S.ben] * .22)); S.kay.ss = sinir(S.kay.ss + dt * (3 + (ort(Object.values(S.hiz)) - 45) * .08 + (iktidarda() ? 3 : yonetimde() ? 1.5 : 0)), 0, 120); if (S.kay.kasa < 0) { S.kay.ss = Math.max(0, S.kay.ss - 4); S.hiz.teskilat = Math.max(0, S.hiz.teskilat - 3); }
  if (!iktidarda() && S.golge) { const L = Object.values(S.golge); if (L.length) { const v = (ort(L.map(k => k.yet)) - 48) / 100 * L.length / 12 * dt; oyEkle(S.ben, v * .35, 'Gölge kabine'); S.kay.guv = sinir(S.kay.guv + v * .8, 0, 90); } }
  if (yonetimde()) S.kay.guv += (50 - S.kay.guv) * .01 * dt; hesapla(); const mm = ulusalMem(); if (Math.abs(mm - om) > .15) nd.push({ m: iktidarda() ? 'Halkın hükümete bakışı' : ortakta() ? 'Hükümet ortaklığının havası' : 'Hükümetin puan kaybı/kazancı', d: yuv((mm - om) * (iktidarda() ? .5 : ortakta() ? .28 : -.12), 2) });
  const d = S.oyN[S.ben] - once[S.ben], bilinen = nd.reduce((a, b) => a + b.d, 0); const R = { once, d: yuv(d, 2), neden: nd.filter(x => Math.abs(x.d) >= .02).sort((a, b) => Math.abs(b.d) - Math.abs(a.d)).slice(0, 7), mem: mm, dm: yuv(mm - om, 1) }; if (Math.abs(d - bilinen) > .12) R.neden.push({ m: 'Rakiplerin hamleleri ve gündem', d: yuv(d - bilinen, 2) });
  S.neden = []; S.rapor = R; kayitGecmis();
  if (S.eko.enf < 10) basarim('b_enf'); if (yonetimde() && mm > 65) basarim('b_mem'); if (S.t > tarih(2037, 10, 1)) basarim('b_yil');
  planTur(); fazKontrol(); nufusTurOlay(); ortakTur(dt); icTur(dt); rakipHamle(); if (['hazirlik', 'kampanya', 'donem', 'yerel'].includes(S.faz)) turBasi(); return R;
}
function kayitGecmis() { S.gecmis.push({ t: S.t, oy: Object.fromEntries(S.sira.map(p => [p, yuv(S.oyN[p], 1)])), mem: yuv(ulusalMem(), 1), enf: yuv(S.eko.enf), iss: yuv(S.eko.iss), buy: yuv(S.eko.buy), faiz: yuv(S.eko.faiz), guv: yuv(S.kay.guv, 0), kur: yuv(S.eko.kur), rez: yuv(S.eko.rez, 0), evl: yuv(S.nf.evl), dog: yuv(S.nf.dog, 3), nuf: yuv(S.nf.nuf, 3), goc: yuv(S.nf.goc), yas: yuv(S.nf.yas, 2) }); if (S.gecmis.length > 260) S.gecmis.shift(); }
function fazKontrol() {
  if (S.faz === 'hazirlik' && S.t >= tarih(2027, 12, 27)) { S.faz = 'kampanya'; gazete('Kampanya resmen başladı', 'Partiler sahaya indi. Turlar artık birer hafta.', 'buyuk'); }
  if (S.faz === 'hazirlik' && !S.sayac.genel && !S.ilkKur && S.t >= tarih(2027, 12, 12)) { S.ilkKur = 1; kurultayHazirla('secim'); gazete('Seçim kurultayı toplandı', `${ben().kisa} delegeleri, partiyi sandığa kimin götüreceğini seçiyor.`, 'buyuk'); return; }
  // Oyunun büyük sürprizi: seçim iki hafta öne alınır ve Erdoğan'ın adaylığı açılır
  if (S.faz === 'kampanya' && S.sayac.genel === 0 && !S.oneAlindi && !S.oneDenendi && S.t >= tarih(2028, 3, 27)) { S.oneDenendi = 1; (S.sirada ||= []).unshift({ ozel: 'baskin' }); }
  if (S.faz === 'kampanya' && S.t + 7 > S.secimT) { S.t = S.secimT; S.faz = 'secim'; return; }
  if (S.faz === 'donem') {
    if (S.t >= S.secimT - 115) { S.faz = 'kampanya'; S.t = Math.max(S.t, S.secimT - 112); adaySifirla(); gazete('Yeniden sandık', `Genel seçim ${tarYaz(S.secimT)} günü. Ülke seçim havasına girdi.`, 'buyuk'); return; }
    if (S.t >= S.yerelT - 86 && S.t < S.yerelT) { S.faz = 'yerel'; S.t = S.yerelT - 84; yerelHazirla(); gazete('Belediye yarışı başladı', `81 ilin başkanı ${tarYaz(S.yerelT)} günü seçilecek.`, 'buyuk'); return; }
    if (S.kurultayT && S.t >= S.kurultayT && S.t < S.yerelT - 120 | S.t > S.yerelT + 10 && S.kurultayT && S.t >= S.kurultayT && S.secimT - S.t > 200) { S.kurultayT = null; kurultayHazirla('olagan'); return; }
    if (S.ic.cagri && S.kurultayT && S.t >= S.kurultayT || ((S.kurultayT && ort(Object.values(S.hiz)) < 34 || S.ic.imza >= IMZA) && S.secimT - S.t > 200)) { S.kurultayT = null; kurultayHazirla('olaganustu'); return; }
    if (S.huk.sis === 'parlamenter' && hukMv() < 301 && S.huk.kriz !== 1) { S.huk.kriz = 1; (S.sirada ||= []).unshift({ ozel: 'dustu' }); }
  }
  if (S.faz === 'yerel' && S.t + 14 > S.yerelT) { S.t = S.yerelT; S.faz = 'yerelgece'; }
}
function adaySifirla() { for (const p of S.sira) { S.P[p].aday = null; S.P[p].destek2 = null; } }
function erkenSecim(gun = 63) { S.secimT = pazar(S.t + gun); S.faz = 'kampanya'; adaySifirla(); gazete('Erken seçim kararı', `Sandık ${tarYaz(S.secimT)} günü kuruluyor.`, 'buyuk'); }

function hizipTur(dt) {
  const hed = { teskilat: 52 + (S.kay.kasa > 60 ? 4 : -6), reform: 50, gelenek: 53, genclik: 51, belediye: 50 + (S.il.filter(x => x.bsk.p === S.ben).length > 15 ? 4 : 0) }, mom = sinir((S.oyN[S.ben] - (S.gecmis.at(-6)?.oy[S.ben] ?? S.oyN[S.ben])) * 3, -10, 10);
  for (const k in S.hiz) S.hiz[k] = sinir(S.hiz[k] + (hed[k] + mom - S.hiz[k]) * .05 * dt, 0, 100);
  if (iktidarda()) for (const k in S.huk.bak) { const b = S.huk.bak[k]; if (!b.p && b.hir > 72 && b.sad < 45) S.hiz[b.hz] = Math.max(0, S.hiz[b.hz] - .25 * dt); }
}
function protokolTur() { if (!S.protokol.length) return; for (const k of S.protokol) if (!k.tut) { if (k.olc === 'butce' && S.t >= k.son) { k.tut = S.eko.butce <= 4 ? 1 : 2; S.huk.guven = sinir(S.huk.guven + (k.tut === 1 ? 8 : -14), 0, 100); } else if (S.t > k.son) { k.tut = 2; S.huk.guven = sinir(S.huk.guven - 20, 0, 100); gazete('Ortaktan uyarı', `Protokoldeki söz süresinde yerine gelmedi: ${k.ad}.`, 'kotu'); } } if (S.huk.ort.length && iktidarda() && S.huk.guven < 18 && !(S.sirada || []).some(x => x.ozel === 'kopus')) (S.sirada ||= []).push({ ozel: 'kopus' }); }
function rakipTur(dt) {
  const k = kampanyada() ? 1.5 : 1; let en = null; for (const p of S.sira) if (p !== S.ben) { const m = (S.bas0?.[p] || 3) - S.oyN[p]; S.P[p].ul += gauss() * .022 * Math.sqrt(dt) * k + sinir(m, -5, 5) * .0016 * dt; if (p !== 'DIGER' && (!en || S.oyN[p] > S.oyN[en])) en = p; if (p !== 'DIGER') S.P[p].ilis = sinir(S.P[p].ilis * (1 - .004 * dt), -100, 100); }
  if (S.oyN[S.ben] > 24) { const basinc = (S.oyN[S.ben] - 24) * .0011 * S.zor * dt * k; oyEkle(S.ben, -basinc * 10); } S.P[en].ul += .004 * S.zor * dt * k;
  if (kampanyada()) for (let n = 0; n < 3; n++) { const p = sec(S.sira.filter(q => q !== S.ben && q !== 'DIGER')), i = tam(0, 80); ilEkle(i, p, ara(.4, 1.4)); }
}
function vaatTur() { if (!yonetimde()) { for (const v of S.vaat) delete v.gt; return; } for (const v of S.vaat) if (!v.tut) { v.gt ??= S.t; const d = VAATLER.find(x => x.id === v.id); if (d.y in S.yasa || (d.yon === -1 && S.huk.sis === 'parlamenter')) { vaatTut(v); continue; } if (d.olc === 'enf') { if (S.eko.enf < 10) vaatTut(v); } else if (d.yon === 1 && S.huk.sis === 'baskanlik' && S.t - v.gt > 730) vaatTut(v); if (!v.tut && S.t - v.gt > 912 && !v.uy) { v.uy = 1; const e = { guv: -4, g: {} }; for (const k in d.g) if (d.g[k] > 0) e.g[k] = -Math.ceil(d.g[k] * .8); uygula(e, 'Tutulmayan söz'); gazete('“Nerede kaldı o söz?”', `İki buçuk yıl geçti: ${d.ad.kucuk()}. Muhalefet kürsüde takvim gösterdi.`, 'kotu'); } } }

function aiHukumetTur(dt) { // oyuncu yönetmiyorsa hükümetin kararları
  const h = S.huk; if (iktidarda()) return; const e = S.eko, yak = S.secimT - S.t < 300;
  if (S.sayac.genel) { h.fp = yak ? 1 : e.enf > 14 ? 3 : 2; if (rnd() < .25 * dt) { const id = S.P[h.bas].ide, k = sec(id[0] < 0 ? ['sosyal', 'saglik', 'egitim', 'tarim'] : ['altyapi', 'guvenlik', 'konut', 'saglik']); if (e.butce < 4.2 || yak) h.but[k] = Math.min(2, h.but[k] + 1); else { const b = Object.keys(h.but).sort((a, c) => h.but[c] - h.but[a])[0]; h.but[b] = Math.max(-2, h.but[b] - 1); } } }
  for (const k in BAKANLIK) if (!h.bak[k]) h.bak[k] = { yet: tam(45, 74) };
  const t = tar(S.t); if (t.a === 1 && t.g < 15 && !h['z' + t.y]) { h['z' + t.y] = 1; e.ucret = 7; e.sok += .5; gazete('Asgari ücret açıklandı', 'Yeni ücret yılbaşından itibaren geçerli. Sendikalar yetersiz buldu, işverenler prim desteği istedi.'); }
  if (S.faz === 'donem' && rnd() < .16 * dt) { const ad = YASALAR.filter(y => !y.anayasa && !(y.id in S.yasa) && S.P[h.bas].ide[y.ide[0]] * Math.sign(y.ide[1] || 1) > 1); if (ad.length && hukMv() > 290) { const y = sec(ad); (S.sirada ||= []).push({ ozel: 'aiyasa', y: y.id }); } }
  if (S.faz === 'donem' && h.sis === 'baskanlik' && S.P[h.bas].ide[3] < -5 && h.ay > 8 && !S.aiParl) { S.aiParl = 1; (S.sirada ||= []).push({ ozel: 'aiparl' }); }
}

// ---------- OLAYLAR ----------
const OLAYLAR = [];
function olayFaz() { return S.faz === 'hazirlik' || S.faz === 'kampanya' ? 'kampanya' : S.faz === 'yerel' ? 'yerel' : iktidarda() || ortakta() ? 'iktidar' : 'muhalefet'; }
function kosulTut(k = {}) { const m = ulusalMem(); return (k.enfMin == null || S.eko.enf >= k.enfMin) && (k.enfMax == null || S.eko.enf <= k.enfMax) && (k.issMin == null || S.eko.iss >= k.issMin) && (k.memMin == null || m >= k.memMin) && (k.memMax == null || m <= k.memMax) && (k.ssMin == null || S.kay.ss >= k.ssMin) && (k.guvenMax == null || S.kay.guv <= k.guvenMax) && (!k.koalisyon || (yonetimde() && S.huk.ort.length > 0)) && (!k.ortAlt || (iktidarda() && S.huk.ort.some(p => S.oyN[p] < S.huk.baraj))) && (!k.sistem || S.huk.sis === k.sistem) && (!k.enAzTur || S.tur >= k.enAzTur); }
function olaySec() {
  S.olay = []; const q = S.sirada || []; S.sirada = [];
  for (const k of q) { if (S.olay.length >= 2 && !k.ozel) { S.sirada.push(k); continue; } const o = k.ozel ? ozelOlay(k) : k.proje ? projeOlay(k.proje) : OLAYLAR.find(x => x.id === k.olay); if (o) S.olay.push(k.ozel || k.proje ? o : { id: o.id }); }
  if (S.tur === 0) { S.olay.push(ozelOlay({ ozel: 'acilis' })); return; }
  const t = tar(S.t); if (iktidarda() && (t.a === 1 || t.a === 7) && !S.uyari['zam' + t.y + t.a] && S.faz !== 'hazirlik') { S.uyari['zam' + t.y + t.a] = 1; S.olay.push(ozelOlay({ ozel: 'zam', a: t.a })); }
  if (S.olay.length < 2 && rnd() < (S.olay.length ? .35 : .88)) { const f = olayFaz(), g = S.gorulen ||= {}, uy = OLAYLAR.filter(o => !o.zincir && o.faz.includes(f) && (!MEVSIM[o.id] || MEVSIM[o.id].includes(t.a)) && kosulTut(o.kosul)), yeni = uy.filter(o => g[o.id] == null), L = yeni.length > 3 ? yeni : uy.filter(o => !(g[o.id] > S.tur - 40)); if (L.length) { const o = sec(L); g[o.id] = S.tur; S.olay.push({ id: o.id }); } }
  if (S.faz !== 'hazirlik' && rnd() < .022) { const i = S.il.map((x, i) => i).filter(i => ILLER[i].gun.includes('deprem')); const j = sec(i); if (!S.uyari.dep || S.tur - S.uyari.dep > 30) { S.uyari.dep = S.tur; S.olay.unshift(ozelOlay({ ozel: 'deprem', i: j })); } }
}
const olayAl = o => o.sec ? o : OLAYLAR.find(x => x.id === o.id);
function ozelOlay(k) {
  const B = ben(), d = k.i != null ? ILLER[k.i] : null;
  switch (k.ozel) {
    case 'rakip': return rakipOlay(k.R);
    case 'acilis': return { kat: 'parti', bas: 'İlk toplantı', metin: `Genel merkezde ışıklar yanıyor. Kurmayların masada: seçime yedi ay var, ${B.kisa} yüzde ${String(yuv(S.oyN[S.ben])).replace('.', ',')} görünüyor. Kampanyanın ruhunu bu gece belirleyeceksin.`, sec: [{ t: 'Sofra ve geçim kampanyası', s: 'Afişler pazar filesiyle basıldı.', e: { g: { emekli: 5, isci: 5, esnaf: 2 }, hizip: { teskilat: 4 } } }, { t: 'Adalet ve liyakat kampanyası', s: 'Gençler ve kentli seçmen kulak kesildi.', e: { g: { genc: 5, kentli: 4, memur: 4, kurt: 2 }, hizip: { reform: 6, gelenek: -2 } } }, { t: 'Birlik ve güvenlik kampanyası', s: 'Bayraklı salon toplantıları doldu.', e: { g: { milliyetci: 6, muhafazakar: 4 }, hizip: { gelenek: 6, reform: -2 } } }, { t: 'Kapı kapı saha kampanyası', s: 'Slogan yok, adres listesi var.', e: { ss: 8, kasa: -10, hizip: { teskilat: 7, genclik: 4 } } }] };
    case 'baskin': if (S.ben === 'AKP') return { ozel: 'baskin', kat: 'meclis', bas: 'Seçim kararı Meclis’e geliyor', metin: 'Seçime altı hafta kala Meclis’in seçimi yenilemesi gündemde. 360 oy bulunursa sandık iki hafta öne, 23 Nisan’a çekilecek ve Recep Tayyip Erdoğan yeniden aday olabilecek.', sec: [{ t: 'Önergeyi Genel Kurul’a getir', s: 'Oylama salonuna geçiliyor.', git: 'baskinoy' }, { t: 'Vazgeç, başka adayla devam et', s: 'Takvim 7 Mayıs’ta kaldı. Parti yeni adayını arıyor.', e: { hizip: { gelenek: -8, reform: 6 } } }] };
      return { ozel: 'baskin', kat: 'meclis', bas: 'Son dakika: sandık iki hafta öne alındı', metin: 'Seçime altı hafta kala Meclis 360 oyu aşan çoğunlukla seçimi yeniledi. Sandık 7 Mayıs yerine 23 Nisan 2028 Pazar günü kurulacak. Karar, Recep Tayyip Erdoğan’ın yeniden adaylığının önünü açtı. Takvimin iki haftası bir gecede silindi.', sec: [{ t: '“Hodri meydan, hazırız”', s: 'Teşkilat gece yarısı toplandı, program sıkıştırıldı.', e: { ss: 6, hizip: { teskilat: 6 }, oy: .4, kasa: -15 }, yap: 'one' }, { t: 'Kararı meydanlarda eleştir', s: 'Usul tartışması büyüdü, zaman daraldı.', e: { g: { kentli: 4, genc: 2, muhafazakar: -2 } }, yap: 'one' }, { t: 'Takvimi baştan yap, sessizce çalış', s: 'Kritik iller listesi yarıya indirildi.', e: { ss: 10, hizip: { reform: 3 } }, yap: 'one' }] };
    case 'zam': return { kat: 'ekonomi', bas: k.a === 1 ? 'Asgari ücret masası' : 'Temmuz zammı', metin: k.a === 1 ? `Komisyon dördüncü kez toplanıyor. Enflasyon yüzde ${f1(S.eko.enf)}. Sendika refah payı, işveren prim desteği istiyor.` : `Emekli ve memur zammı açıklanacak. Altı aylık enflasyon cebin gerisinde kaldı.`, sec: [{ t: 'Enflasyonun üzerinde refah payı ver', s: 'Meydanlar memnun, fiyat etiketleri hareketli.', e: { g: { isci: 7, emekli: 6, memur: 3, esnaf: -3 }, enf: 1.4, butce: .4 }, yap: 'ucret12' }, { t: 'Enflasyon kadar zam', s: 'Kimse bayram etmedi, kimse sokağa çıkmadı.', e: { g: { isci: 1, emekli: 1 }, enf: .5, butce: .15 }, yap: 'ucret7' }, { t: 'Hedeflenen enflasyona göre zam', s: 'Merkez Bankası rahatladı, çarşı sustu.', e: { g: { isci: -6, emekli: -6, memur: -4, esnaf: 1 }, enf: -.5 }, yap: 'ucret2' }] };
    case 'aiyasa': { const y = YASALAR.find(x => x.id === k.y); return { kat: 'meclis', bas: 'İktidar teklifi: ' + y.ad, metin: `${y.ack} Teklif bu hafta Genel Kurul’da. Partinin tavrını sen belirleyeceksin.`, sec: [{ t: 'Destek ver', s: 'Teklif geniş mutabakatla geçti.', e: { g: bolu(y.e.g, .5), hizip: { gelenek: -3 } }, yap: 'aiy:' + y.id }, { t: 'Karşı çık, kürsüyü kullan', s: 'Teklif geçti ama tutanağa sözlerin girdi.', e: { g: bolu(y.e.g, -.35), ss: 3, hizip: { teskilat: 2 } }, yap: 'aiy:' + y.id }, { t: 'Kendi önergenle düzelttir', s: 'Bir madde değişti, bir manşet senin.', e: { ss: -8, guven: 3, g: bolu(y.e.g, .35) }, yap: 'aiy:' + y.id }] }; }
    case 'aiparl': return { kat: 'meclis', bas: 'Parlamenter sistem paketi Meclis’te', metin: `${pt(S.huk.bas).kisa} hükümeti, seçim sözü olan anayasa paketini getirdi. Başbakanlık geri dönecek, cumhurbaşkanı tarafsız olacak. Oyların dengeyi belirleyebilir.`, sec: [{ t: 'Pakete evet', s: 'Gruplar kapalı oylamaya girdi.', e: { g: { kentli: 3, kurt: 2, muhafazakar: -1 } }, yap: 'aiparl1' }, { t: 'Pakete hayır', s: 'Gruplar kapalı oylamaya girdi.', e: { g: { muhafazakar: 3, milliyetci: 1, kentli: -2 } }, yap: 'aiparl0' }] };
    case 'deprem': { const h = S.il[k.i].dep; return { kat: 'afet', il: k.i, bas: `${ek(d.ad, 'de')} deprem`, metin: `Sabaha karşı ${d.ad} merkezli deprem oldu. ${h > 55 ? 'Yenilenen binalar ayakta; hasar sınırlı.' : 'Eski yapı stokunda ağır hasar var. Şehir dışarıda sabahlıyor.'} ${iktidarda() ? 'Koordinasyon sende.' : 'Gözler hem hükümette hem partilerde.'}`, sec: iktidarda() ? [{ t: 'Sahaya in, yetkiyi yerele ver', s: 'Karar hızlandı, bürokrasi homurdandı.', e: { g: { kentli: h > 55 ? 5 : 1 }, guven: 3, butce: .2, ilmem: 4 } }, { t: 'Tüm yönetimi merkezden yürüt', s: 'Tek ses var, ama ilk saatler yavaş geçti.', e: { g: { muhafazakar: 2, kentli: h > 55 ? 0 : -4 }, butce: .2, ilmem: -4 } }, { t: 'Hasarlı binalar için ek bütçe', s: 'Kira yardımı ve konut takvimi açıklandı.', e: { g: { emekli: 2, isci: 2, kentli: 2 }, butce: .45, konut: 2, ilmem: 7 } }] : [{ t: 'Partinin belediyelerini seferber et', s: 'Mutfak tırları sabah şehirdeydi.', e: { kasa: -25, guven: 4, hizip: { belediye: 6 }, oy: .5, ilmem: 3 } }, { t: 'İhmalleri gündeme taşı', s: 'Haklı sorular, erken bulunan bir dil.', e: { g: { kentli: 3, muhafazakar: -3 }, guven: -1 } }, { t: 'Kampanyayı durdur, dayanışma çağrısı yap', s: 'Siyaset sustu, yardım konuştu.', e: { guven: 5, ss: -4 } }] }; }
    case 'kopus': return { kat: 'meclis', bas: 'Ortağın masadan kalkıyor', metin: `${S.huk.ort.map(p => pt(p).kisa).join(', ')} yönetimi “protokol kâğıtta kaldı” dedi. Bakanlarını çekmeye hazırlanıyor.`, sec: [{ t: 'Yeni protokol ve bir bakanlık öner', s: 'Kapı aralandı.', e: { ss: -18, ortak: 34, hizip: { gelenek: -6, teskilat: -4 } } }, { t: 'Gitsinler, tek başımıza yürürüz', s: 'Ortaklık bitti.', e: { hizip: { gelenek: 5, teskilat: 3 }, oy: .3 }, yap: 'ortakgit' }] };
    case 'dustu': return { kat: 'meclis', bas: 'Hükümet çoğunluğunu yitirdi', metin: `Güvensizlik önergesi için yeter sayı var. ${iktidarda() ? 'Koltuğun ince bir ipte.' : 'Ankara yeni aritmetiği konuşuyor.'}`, sec: [{ t: 'Yeni hükümet görüşmeleri başlasın', s: 'Liderler turu yeniden başladı.', yap: 'yenihuk' }, { t: 'Çözüm sandık', s: 'Meclis seçim kararı aldı.', yap: 'erken' }] };
  }
  return ulkeOlay(k) || yarisOlay(k);
}
const bolu = (g, k) => Object.fromEntries(Object.entries(g || {}).map(([a, b]) => [a, Math.round(b * k)]).filter(x => x[1]));
function projeOlay([i, id, as]) {
  const p = PROJELER.find(x => x.id === id), d = ILLER[i], il = S.il[i], v = il.proj.find(x => x.id === id && x.as < 5); if (!v || il.bsk.p !== S.ben) return null; const T = `${d.ad} · ${p.ad}`;
  const m = { 1: { bas: T + ': para masada', metin: `Finansman aşamasında iki teklif var. Dış kredi hızlı ama kura bağlı; yerel banka yavaş ama öngörülebilir. Başkan ${il.bsk.ad} senin görüşünü soruyor.`, sec: [{ t: 'Dış krediyi al', s: 'İmza atıldı, kepçe bekliyor.', e: { but: -10, ilmem: 1 }, yap: `pj:${i}:${id}:-1.5` }, { t: 'Yerel finansmanla yürü', s: 'Takvim uzadı, borç sade.', e: { but: 4 }, yap: `pj:${i}:${id}:1` }, { t: 'Partiden destek ver', s: 'Kasadan çıktı, manşete girdi.', e: { kasa: -20, hizip: { belediye: 4 } }, yap: `pj:${i}:${id}:-1` }] },
    2: { bas: T + ': kamulaştırma', metin: 'Güzergâhtaki 40 dükkân sahibi bedeli düşük buluyor. Esnaf odası kapıda, basın peşinde.', sec: [{ t: 'Bedeli yükselt, uzlaş', s: 'Dükkânlar taşındı, kavga çıkmadı.', e: { but: -14, g: { esnaf: 2 }, ilmem: 2 } }, { t: 'Mahkemeye bırak', s: 'Dosya bilirkişide bekliyor.', e: { g: { esnaf: -2 } }, yap: `pj:${i}:${id}:2` }, { t: 'Güzergâhı değiştir', s: 'Yeni çizim, yeni fizibilite.', e: { but: -6, ilmem: -1 }, yap: `pj:${i}:${id}:1` }] },
    3: { bas: T + ': şantiye', metin: 'Kazı başladı, cadde kapandı. Esnaf cirosundan, sürücü trafikten şikâyetçi.', sec: [{ t: 'Gece vardiyası ekle', s: 'Mahalle uykusuz, takvim önde.', e: { but: -9, ilmem: -2 }, yap: `pj:${i}:${id}:-2` }, { t: 'Esnafa kira desteği ver', s: 'Kepenkler açık kaldı.', e: { but: -10, g: { esnaf: 3 }, ilmem: 2 } }, { t: 'Aynen devam', s: 'Baretler takıldı, şikâyet hattı doldu.', e: { ilmem: -4 } }] },
    4: { bas: T + ': açılış öncesi', metin: 'İnşaat bitti. İşletme gideri tahminin üstünde. Ücreti sen belirle.', sec: [{ t: 'İlk altı ay ücretsiz', s: 'Kuyruk oldu, bütçe inledi.', e: { but: -14, ilmem: 7, hiz6: [p.h, 2] } }, { t: 'İndirimli tarife', s: 'Emekli ve öğrenciye yarı fiyat.', e: { but: -5, ilmem: 3, g: { emekli: 1, genc: 1 } } }, { t: 'Maliyetine işlet', s: 'Hesap tuttu, tebrik az geldi.', e: { but: 6, ilmem: -2 } }] } }[as];
  return m ? { kat: 'belediye', il: i, ...m } : null;
}
function olayCevap(o, k) {
  const x = olayAl(o), c = x.sec[k]; const et = uygula(c.e, x.bas, x.il); let ek2 = null;
  if (c.yap) ek2 = yap(c.yap); let hf = null; if (o.id && !x.zincir) { const H = S.hafiza ||= {}, h = H[o.id]; if (h) { if (h.k === k) { h.n++; if (h.n < 4) { S.kay.guv = sinir(S.kay.guv + 1.5, 0, 100); hf = 'Yine aynı yerde durdun. Seçmen tutarlılığı fark etti: güvenilirlik +1,5.'; } } else { S.kay.guv = Math.max(0, S.kay.guv - 2); hf = 'Eski kararın arşivden çıktı. Fikir değiştirmenin bedeli: güvenilirlik −2.'; h.n = 1; } h.k = k; h.t = S.t; } else H[o.id] = { k, t: S.t, n: 1 }; }
  hesapla(); return { s: c.s, et, git: c.git || ek2?.git, not: ek2?.not || hf };
}
function yap(y) {
  if (y === 'one') { S.oneAlindi = 1; S.secimT = tarih(2028, 4, 23); if (S.ben !== 'AKP') S.P.AKP.aday = kopya(ADAYLAR.AKP[0]); oyEkle('AKP', 1.6); gazete('Seçim 23 Nisan’a alındı', 'Meclis kararıyla takvim iki hafta kısaldı. Recep Tayyip Erdoğan’ın adaylığının önü açıldı.', 'buyuk'); }
  else if (y.startsWith('u:')) ulkeYap(y.slice(2));
  else if (y.startsWith('ic:')) return icCevap(y.slice(3));
  else if (y.startsWith('ok:')) return ortakCevap(y.slice(3));
  else if (y.startsWith('rk:')) return rakipCevap(y.slice(3));
  else if (y.startsWith('ucret')) S.eko.ucret = +y.slice(5);
  else if (y.startsWith('aiy:')) { const Y = YASALAR.find(x => x.id === y.slice(4)); yasaGecti(Y, false); gazete('Yasa Resmî Gazete’de', Y.ad + '. ' + Y.ack); }
  else if (y === 'aiparl1' || y === 'aiparl0') { S.madde = ['m_yapici', 'm_yedi', 'm_yargi', 'm_butce', 'm_dil']; const Y = YASALAR.find(x => x.id === 'y_parlamenter'); let e = 0; for (const p of S.sira) { const id = -S.P[p].ide[3]; e += S.P[p].mv * (p === S.ben ? +y.slice(-1) * .97 : sinir(1 / (1 + Math.exp(-(id + (S.huk.ort.includes(p) || p === S.huk.bas ? 6 : 0)) / 2.4)), .02, .98)); } e = Math.round(e); if (e >= 400) { S.yasa.y_parlamenter = S.tur; sistemDegis(true); return { not: `${e} oy: cumhurbaşkanı paketi referanduma götürmeden yayımladı. Hükümet artık Meclis’in güvenine dayanıyor.`, git: 'parlgecis' }; } if (e >= 360) { S.ref = { yon: -1, k: 0, p: S.huk.bas, tur: 0, taraf: +y.slice(-1) ? 1 : -1 }; return { not: `${e} oy: karar halkın. Referanduma gidiliyor.`, git: 'referandum' }; } return { not: `${e} oy çıktı, 360 bulunamadı. Paket geri çekildi.` }; }
  else if (y === 'ortakgit') { const g = S.huk.ort.slice(); S.huk.ort = []; for (const p of g) S.P[p].ilis -= 25; for (const k in S.huk.bak) if (S.huk.bak[k].p) delete S.huk.bak[k]; S.protokol = []; gazete('Koalisyon dağıldı', g.map(p => pt(p).kisa).join(' ve ') + ' hükümetten çekildi.', 'buyuk'); S.huk.kriz = 0; if (S.huk.sis === 'parlamenter' && hukMv() < 301) return { git: 'hukumet' }; }
  else if (y === 'yenihuk') { S.huk.kriz = 0; return { git: 'hukumet' }; }
  else if (y === 'erken') { S.huk.kriz = 0; erkenSecim(); return { git: 'yenile' }; }
  else if (y.startsWith('pj:')) { const [, i, id, a] = y.split(':'), p = S.il[i].proj.find(x => x.id === id && x.as < 5); if (p) p.ay = Math.max(.2, p.ay + +a); }
}

// ---------- OYUNCU EYLEMLERİ ----------
const harca = (ap, kasa = 0, ss = 0) => { if (S.kay.ap < ap || (kasa && S.kay.kasa < kasa) || S.kay.ss < ss) return false; S.kay.ap -= ap; S.kay.kasa -= kasa; S.kay.ss -= ss; return true; };
function mitingSonuc(i, cosku, kart) { // coşku 0-100
  const il = S.il[i], ara2 = S.tur - il.son, yorgun = ara2 < 3 ? .35 : ara2 < 6 ? .7 : 1, k = (cosku - 38) / 62 * yorgun * (S.faz === 'kampanya' ? 1.15 : .85); il.son = S.tur; S.sayac.miting++; if (cosku >= 95) basarim('b_miting');
  const puan = k * 3.4; ilEkle(i, S.ben, puan); il.org = Math.min(100, il.org + 4 + k * 5); const e = { g: {} }; for (const c of kart) for (const g in c.g) e.g[g] = (e.g[g] || 0) + c.g[g] * .55 * Math.max(.2, k); for (const g in e.g) kisN(e.g[g], g);
  const nat = puan * ILLER[i].sec / TOPSEC; oyEkle(S.ben, k * .22); neden(`${ILLER[i].ad} mitingi`, nat + k * .22); hesapla(); return { puan: yuv(puan, 1), nat: yuv(nat + k * .22, 2) };
}
const mitingKalabalik = i => Math.round(ILLER[i].sec * 1000 * sinir(.01 + S.oyI[i][S.ben] / 100 * .05 + S.il[i].org / 100 * .02, .008, .06) / 100) * 100;
function teskilatCalis(b) { if (!harca(1, 12)) return 0; let n = 0; S.il.forEach((il, i) => { if (ILLER[i].b === b) { il.org = Math.min(100, il.org + 13); il.bil = 1; n += .5 * ILLER[i].sec; ilEkle(i, S.ben, .55); } }); S.hiz.teskilat = Math.min(100, S.hiz.teskilat + 1.5); neden(b + ' saha çalışması', n / TOPSEC); hesapla(); return n / TOPSEC; }
function reklam(g) { if (!harca(1, 26)) return 0; const d = 6 * (1 + .2 * mrk('medya')) * (1 / (1 + (S.uyari['rk' + g] > S.tur - 4 ? 1.4 : 0))); S.uyari['rk' + g] = S.tur; const b = S.g[g].sem; kisN(d, g); neden('Reklam: ' + GRUPLAR[g].ad.kucuk(), (S.g[g].sem - b) * GRUPLAR[g].n / 130 * .22); hesapla(); return d; }
function vaatVer(id) { const v = VAATLER.find(x => x.id === id); if (S.vaat.some(x => x.id === id && !x.tut) || !harca(1)) return null; const top = S.vaat.filter(x => !x.tut).reduce((a, x) => a + VAATLER.find(y => y.id === x.id).f, 0) + v.f, n = S.vaat.filter(x => !x.tut).length, inan = sinir((S.kay.guv / 60) * (top > 3 ? .55 : top > 2 ? .8 : 1) * (n > 6 ? .6 : 1), .2, 1.3); S.vaat.push({ id, t: S.t, tut: 0 }); const e = { g: {} }; for (const k in v.g) e.g[k] = yuv(v.g[k] * (v.g[k] > 0 ? inan : 1), 1); if (top > 3) e.guv = -3; const c = S.vaat.map(x => x.id); if (c.includes('v_parlamenter') && c.includes('v_istikrar')) e.guv = -12; return { inan, et: uygula(e, 'Vaat'), top }; }
function bagis() { if (!harca(1)) return 0; const y = S.tur - (S.uyari.bagis ?? -9) < 3 ? .55 : 1; S.uyari.bagis = S.tur; const x = Math.round(y * (14 + S.oyN[S.ben] * .9 + rnd() * 12 + (S.kay.guv - 50) * .2)); S.kay.kasa += x; return x; }
function hizipGorus(k) { if (!harca(1, 0, 6)) return null; const d = tam(7, 12); S.hiz[k] = Math.min(100, S.hiz[k] + d); const kr = { teskilat: 'reform', reform: 'gelenek', gelenek: 'genclik', genclik: 'gelenek', belediye: 'teskilat' }[k]; S.hiz[kr] = Math.max(0, S.hiz[kr] - 3); return { d, kr }; }
function partiGorus(p) { if (!harca(1, 0, 5)) return null; const u = uzak(S.P[p].ide, ben().ide), d = Math.round(sinir(16 - u * 5 + ara(-4, 5), 1, 18)); S.P[p].ilis = sinir(S.P[p].ilis + d, -100, 100); return d; }
function ittifakTeklif(p) { const B = ben(), esik = 34 + (S.oyN[p] >= S.huk.baraj ? 14 : -8) + (S.P[p].itt ? 30 : 0); if (!harca(1, 0, 10)) return null; if (S.P[p].ilis + ara(-8, 8) >= esik) { ittifakKur(p); return true; } S.P[p].ilis -= 3; return false; }
function ittifakKur(p) { const B = ben(); const ad = B.itt || B.kisa + ' ittifakı'; B.itt = ad; S.P[p].itt = ad; if (S.P[p].aday && !S.P[p].aday.destek && rnd() < .5) S.P[p].aday = { destek: S.ben }; else if (!S.P[p].aday && S.oyN[p] < S.oyN[S.ben]) S.P[p].aday = { destek: S.ben }; oyEkle(S.ben, .5, 'İttifak: ' + S.P[p].kisa); const u = uzak(S.P[p].ide, B.ide); if (u > 1.4) uygula({ hiz: { gelenek: -8 }, g: S.P[p].ide[1] < -5 ? { milliyetci: -4, kurt: 4 } : S.P[p].ide[1] > 7 ? { milliyetci: 3, kurt: -4 } : {} }, 'İttifak tartışması'); hesapla(); }
function muhalefetHamle(tip) {
  const M = { arastirma: [1, 0, 5], gensoru: [2, 0, 15], alternatif: [1, 8, 4], meydan: [1, 14, 4], erken: [2, 10, 16] }[tip]; if (!harca(...M)) return null; const zay = sinir((48 - ulusalMem()) / 20, -.6, 1.4), y = S.uyari['mh' + tip] > S.tur - 5 ? .35 : 1; S.uyari['mh' + tip] = S.tur;
  if (tip === 'arastirma') { const d = (.25 + zay * .3) * y; oyEkle(S.ben, d, 'Meclis araştırması'); oyEkle(S.huk.bas, -d * .7); S.kay.guv = sinir(S.kay.guv + 1, 0, 100); return { d, m: d > .3 ? 'Araştırma önergesi reddedildi ama gündem oldu.' : 'Önerge gündemde yer bulamadı.' }; }
  if (tip === 'alternatif') { uygula({ guv: 2 * y, g: { kentli: 3 * y, memur: 2 * y, esnaf: 2 * y }, hiz: { reform: 3 } }, 'Alternatif bütçe'); return { d: .3, m: 'Gölge kabinen bütçeyi kalem kalem karşı öneriyle sundu.' }; }
  if (tip === 'meydan') { const d = (.3 + zay * .5) * y; oyEkle(S.ben, d, 'Meydan eylemi'); S.hiz.genclik = Math.min(100, S.hiz.genclik + 4); return { d, m: 'Meydan doldu. ' + (zay > .4 ? 'Sloganlar akşam haberlerine taştı.' : 'Katılım beklenenin altında kaldı.') }; }
  if (tip === 'erken') { const o = sinir((40 - ulusalMem()) / 60 + (hukMv() < 301 ? .3 : 0) + (S.huk.sarsinti ? .25 : 0) + (S.secimT - S.t < 700 ? .12 : 0), .02, .7); if (rnd() < o) { erkenSecim(90); return { d: 0, m: 'İktidar sandığı kabul etti: erken seçim!', git: 'yenile' }; } oyEkle(S.ben, zay * .4, 'Erken seçim çağrısı'); return { d: 0, m: `İktidar “seçim zamanında” dedi. (İhtimal %${Math.round(o * 100)} idi.)` }; }
  if (tip === 'gensoru') { const gv = 600 - hukMv(), o = sinir((gv - 270) / 80 + (45 - S.huk.guven) / 90, 0, .8); if (S.huk.sis === 'parlamenter' && rnd() < o) { S.huk.bas === S.ben || (S.huk.kriz = 1); return { d: 0, m: 'Gensoru kabul edildi. Hükümet düştü!', git: 'hukumet' }; } oyEkle(S.ben, .2 * y, 'Gensoru'); S.huk.guven = Math.max(0, S.huk.guven - 6); return { d: .2, m: `Gensoru reddedildi. ${gv} muhalefet oyundan fire çıktı.` }; }
}
function ortakTalep(y) { if (!harca(1, 0, 10)) return null; const Y = YASALAR.find(x => x.id === y), o = sinir(.35 + S.huk.guven / 200 + S.P[S.huk.bas].ide[Y.ide[0]] * Math.sign(Y.ide[1] || 1) / 22, .05, .9); if (rnd() < o) { yasaGecti(Y, true); S.huk.guven -= 6; return true; } S.huk.guven -= 9; return false; }
function ortakliktanCik() { const b = S.huk.bas; S.huk.ort = S.huk.ort.filter(p => p !== S.ben); S.P[b].ilis -= 30; oyEkle(S.ben, ulusalMem() < 42 ? 1 : -.6, 'Hükümetten çekilme'); gazete('Hükümetten çekildik', `${ben().kisa} bakanlarını geri çağırdı.`, 'buyuk'); hesapla(); }
function kayyumVar() { return S.il.some(x => x.bsk.p === 'KAY'); }
function karne() { const g = S.gecmis, a = g[0], b = g.at(-1), v = S.vaat.filter(x => x.tut === 1).length; const p = Math.round(S.sayac.genel * 40 + S.sayac.seri * 120 + S.sayac.proje * 12 + v * 25 + S.il.filter(x => x.bsk.p === S.ben).length * 4 + Object.keys(S.basarim).length * 30 + Math.max(0, b.oy[S.ben] - (a.oy[S.ben] || 5)) * 10 + (yonetimde() ? (ulusalMem() - 40) * 6 : 0)); return { p: Math.max(0, p), un: p > 1600 ? 'Devlet adamı' : p > 1000 ? 'Tarihe geçen lider' : p > 600 ? 'Usta siyasetçi' : p > 300 ? 'Dirençli lider' : 'Kısa bir hikâye' }; }
if (typeof module !== 'undefined') { module.exports = { get S() { return S; }, set S(v) { S = v; } }; }

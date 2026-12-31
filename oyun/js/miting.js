// Miting: cümle seç, alkış anını yakala, laf atana cevap ver, tempo tutup sloganla bitir. Meydanın sesi coşkuyla açılır.
const LAF = [ // cevap: [metin, coşku etkisi, sonuç]
  { s: 'Hep aynı laflar, sıkıldık!', c: [['Haklısın abi. Sen söyle, ben dinleyeyim.', 12, 'Mikrofonu uzattın. Meydan seni alkışladı.'], ['Sıkılan evine gitsin.', -10, 'Ön sıralarda yüzler düştü.'], ['Bu laf değil, imza. Altına adımı yazıyorum.', 8, 'Broşürler havaya kalktı.']] },
  { s: 'Geçen sefer de geldiniz, yol hâlâ çukur!', c: [['Çukurun adresini ver, yarın ekip orada.', 13, 'Adam adresi bağırdı, meydan güldü ve alkışladı.'], ['Bunu bana değil belediyeye sor.', -6, 'Topu atman gözden kaçmadı.'], ['O çukur gibi derdi kapatmaya geldik!', 5, 'Fena espri değildi.']] },
  { s: 'Kiramı sen mi ödeyeceksin?', c: [['Ödemeyeceğim. Ev yapacağım, kira düşecek.', 11, 'Dürüst cevap iyi geldi.'], ['Ev sahibini de getir, ikisini de konuşalım.', 6, 'Meydan güldü.'], ['Şimdi sırası değil kardeşim.', -11, 'Uğultu yükseldi.']] },
  { s: 'Başkan, sesin gelmiyor!', c: [['Arkadakiler! Şimdi duyuyor musunuz?', 12, '“Evet!” sesi binalardan döndü.'], ['Teknik ekip, şu sesi açın.', 3, 'Hoparlör cızırdadı, sonra açıldı.'], ['Duymayan öne gelsin.', -4, 'Arkada bir homurtu.']] },
  { s: 'Emekliyi unuttun yine!', c: [['Unutmadım amca, gel yanıma. Birlikte söyleyelim.', 14, 'Amca kürsüye çıktı. Meydan yıkıldı.'], ['Emekli maaşı ilk imzam olacak.', 9, 'Kasketler havaya kalktı.'], ['Her şeyi bir mitingde anlatamam.', -9, 'Ön sıradaki emekliler başını salladı.']] },
  { s: 'Rakibin geçen hafta daha kalabalıktı!', c: [['Onlar meydanı doldurur, biz sandığı.', 13, 'Bu cümle akşam haberlerine çıktı.'], ['Saymayı onlardan mı öğrendin?', 2, 'Gülen de oldu, kızan da.'], ['Kalabalık benim derdim değil.', -5, 'Cümle havada kaldı.']] },
  { s: 'Oğlum işsiz, ne yapacaksın?', c: [['Adı ne oğlunun? Mitingden sonra beni bulsun.', 11, 'Kadın gözyaşını sildi, meydan sustu, sonra alkış koptu.'], ['İş sözü veriyorum: ilk yıl yüz bin kadro.', 5, 'Alkış geldi, bir yandan da “görürüz” sesleri.'], ['İşsizlik düşüyor aslında.', -14, 'Yuh sesleri yükseldi.']] },
  { s: 'Selfi çekilecek miyiz?', c: [['Önce sandık, sonra selfi. İkisine de varım!', 10, 'Telefonlar havaya kalktı.'], ['Şimdi ciddi bir şey anlatıyorum.', -5, 'Gençler telefonları indirdi.'], ['Gel yukarı, bütün meydan girsin kareye.', 13, 'Kare akşama kadar her yerdeydi.']] },
  { s: 'Benim köyün suyu yok, suyu!', c: [['Köyünün adını söyle, buradan herkes duysun.', 13, 'Bütün meydan köyün adını tekrarladı.'], ['O iş valiliğin işi.', -9, 'Yanındakiler omuz silkti.'], ['Boruyu da getireceğim, suyu da.', 7, 'Alkışla birlikte bir “inşallah” yükseldi.']] },
  { s: 'Beş yıl önce neredeydin?', c: [['Buradaydım, az konuşup çok dinledim. Şimdi söz bende.', 9, 'Adam başıyla onayladı.'], ['Sen neredeydin?', -11, 'Meydan bu cevabı sevmedi.'], ['Geç kaldıysam özrüm, gitmediysem sözüm var.', 12, 'Kısa bir sessizlik, sonra uzun bir alkış.']] },
  { s: 'Çiftçiye ne var, çiftçiye?', c: [['Ekmeden önce fiyat, biçince para var.', 12, 'Traktör kornaları meydanı inletti.'], ['Tarımı da konuşacağız, sabret.', -4, 'Sabretmekten yorulmuşlardı.'], ['Elini göster ağabey. Bu nasır boşa değil.', 9, 'Adam iki elini birden kaldırdı.']] },
  { s: 'Bu kürsüye her gelen aynısını dedi!', c: [['O zaman bu sefer sen söyle, ben yazayım.', 13, 'Kalemi çıkardın, meydan güldü.'], ['Ben her gelen değilim.', 1, 'Yarısı alkışladı, yarısı bekledi.'], ['Beğenmiyorsan dinleme.', -13, 'Uğultu arka sıralara yayıldı.']] },
  { s: 'Yağmur geliyor, kısa kes!', c: [['Islanırsak beraber ıslanırız!', 13, 'Şemsiyeler kapandı, sloganlar başladı.'], ['İki cümlem kaldı, söz.', 7, 'Kısa kesmen hoşlarına gitti.'], ['Yağmurdan korkan sandığa gidemez.', -3, 'Çocuklular saçak altına yürüdü.']] },
];
const SLOGAN = [['Sandık bizim, söz bizim!', 4], ['Omuz omuza, meydandan sandığa!', 6], ['Bu şehir değişecek!', 4], ['Birlikte başaracağız!', 4], ['Korkma, sandığa gel!', 4], ['Söz milletin, sıra bizim!', 4], ['Bir oy da komşudan!', 4], ['Hep beraber, el ele!', 4], ['Yol uzun, umut büyük!', 4]];
let M = null, mAnim = 0;
function mitingBasla(i) {
  if (!harca(1, 10)) return; U.il = null; Ses.mod('gergin'); const d = ILLER[i], es = S.krs || [], uy = KURSU.map((k, j) => j).filter(j => !es.includes(j) && KURSU[j].gun.some(g => d.gun.includes(g)));
  M = { i, c: 34 + S.il[i].org * .12 + S.oyI[i][S.ben] * .18, n: 0, kul: [], ton: null, kal: mitingKalabalik(i), log: '', uy, y: karistir(KURSU.map((k, j) => j).filter(j => !es.includes(j))), laf: karistir(LAF.map((_, j) => j)), lafT: tam(1, 2), seri: 0 }; S.mt = M; mitingEl(); mitingCiz(); Ses.meydan(M.c); Ses.zurna(.3); Ses.cosku(1.6, .2); kaydet();
}
function mitingDevam() { // sayfa yenilense de miting kaldığı yerden sürer
  M = S.mt; if (M.bek) { M.c = sinir(M.c + M.bek.p - 6, 5, 100); M.bek = null; } M.lf = null; M.sl = null; M.log ||= ''; Ses.meydan(M.c); if (M.n >= 3) sloganBas(); else { if (!M.el?.length) mitingEl(); mitingCiz(); }
}
const mSahne = (alt, ek2 = '') => { cancelAnimationFrame(mAnim); clearInterval(sayac); const d = ILLER[M.i], s = $('#sahne'), y = s.classList.contains('miting') ? s.scrollTop : 0; sahne(`<div class="kursu ${M.c > 72 ? 'cosk' : ''} ${ek2}">${meydan()}<div class="ust"><h2>${d.ad} ${S.faz === 'donem' ? 'buluşması' : 'mitingi'}</h2><span>${M.kal.toLocaleString('tr-TR')} kişi</span></div></div><div class="cos"><span>Coşku</span>${cubuk(M.c, 'var(--vur)')}<b>${Math.round(M.c)}</b></div>${alt}`, 'miting'); s.scrollTop = y; Ses.meydan(M.c); };
function mitingCiz(son) {
  const d = ILLER[M.i]; mSahne(`<p class="tepki" aria-live="polite">${M.log || `Şehrin derdi: ${d.gun.map(g => GUNDEM[g].kucuk()).join(', ')}. Önce derdi, sonra çözümü söyle; finali sandık çağrısıyla bağla.`}</p>${son ? `<div class="sncm"><b>${ek(d.ad, 'de')} ${isr(son.puan)} puan</b><span>Türkiye genelinde ${isr(son.nat, 2)} puan</span></div><button class="ana" data-a="devam">Kürsüden in</button>` : `<div class="el">${M.el.map(j => { const k = KURSU[j]; return `<button data-a="kur:${j}"><q>${k.t}</q><small>${TON[k.ton]}</small></button>`; }).join('')}</div>`}`);
}
function kursuSec(j) { // cümle söylendi: şimdi alkış anını yakala
  const k = KURSU[j], d = ILLER[M.i], g = GW[M.i]; let p = 3, L = []; if (k.gun.some(x => d.gun.includes(x))) { p += 11; L.push('Tam yerine dokundun'); } for (const x in k.g) p += k.g[x] * (g[x] - .08) * 28; if (M.ton) { const b = GECIS[M.ton + '>' + k.ton]; if (b) { p += b * .8; L.push('konuşma akıyor'); } else if (M.ton === k.ton) { p -= 6; L.push('aynı tonda ısrar meydanı yordu'); } } p += ara(-3, 3);
  if (rnd() < .05 - S.kay.guv / 2500) { p -= 14; L = ['Mikrofon cızırdadı, bir kelime yanlış çıktı']; } M.kul.push(j); M.ton = k.ton; M.n++;
  M.bek = { p, L, b: ara(28, 74), g: sinir(13 + M.c * .07, 13, 21), hz: 1.25 - M.n * .13, t0: performance.now() }; kaydet(); Ses.uguldama();
  mSahne(`<p class="soyle"><q>${k.t}</q></p><div class="zmn" aria-hidden="true"><i class="hdf" style="left:${M.bek.b}%;width:${M.bek.g}%"></i><i class="orta" style="left:${M.bek.b + M.bek.g / 2}%"></i><u id="ibre"></u></div><button class="ana dev" data-a="mvur">Meydanı coştur</button><p class="not">İbre renkli bölgeye girince bas. Tam ortası en iyisi.</p>`);
  const cal = z => { if (!M?.bek || !$('#ibre')) return; const x = ibreYer(z); $('#ibre').style.left = x + '%'; if (z - M.bek.t0 > 6500) return mitingVur(1); mAnim = requestAnimationFrame(cal); }; mAnim = requestAnimationFrame(cal); $('#sahne .dev').focus({ preventScroll: true });
}
const ibreYer = z => { const f = (z - M.bek.t0) / 1000 / M.bek.hz % 2; return (f < 1 ? f : 2 - f) * 100; };
function mitingVur(gec) {
  const B = M.bek; if (!B) return; const x = ibreYer(performance.now()), u = gec ? 99 : Math.abs(x - B.b - B.g / 2), k = u < B.g * .22 ? 3 : u < B.g / 2 ? 2 : u < B.g ? 1 : 0; M.bek = null; M.seri = k > 1 ? M.seri + 1 : 0;
  const p0 = B.p + [-6, 1, 6, 11][k] + (M.seri > 1 ? 3 : 0), p = p0 > 0 && M.c > 55 ? p0 * (1 - (M.c - 55) / 75) : p0, t = B.L.join(', ').replace('dokundun, aynı', 'dokundun ama aynı'); M.c = sinir(M.c + p, 5, 100); const an = ['Alkış anı kaçtı', 'Biraz erken ya da geç', 'Zamanlama iyi', 'Tam anında'][k] + (M.seri > 1 ? ', arka arkaya' : ''); M.log = `${an}. ${t ? t[0].toLocaleUpperCase('tr') + t.slice(1) + '.' : p > 6 ? 'Alkış geldi.' : 'Meydan kibarca dinledi.'} <b class="${p > 0 ? 'art' : 'eks'}">${isr(p, 0)}</b>`;
  if (k === 3) { Ses.cosku(2, .36); Ses.islik(3); Ses.tempo(6); } else if (p > 10) { Ses.alkis(1.6, .26); Ses.islik(1); } else if (p > 2) Ses.alkis(1); else if (p < -6) Ses.yuh(); else Ses.uguldama();
  if (M.n === M.lafT && !M.lafOldu) { M.lafOldu = 1; return lafAt(); } mitingIleri();
}
function mitingIleri() { kaydet(); if (M.n >= 3) return sloganBas(); mitingEl(); mitingCiz(); }
function lafAt() {
  const l = M.lf = LAF[M.laf[0]]; M.sira = karistir([0, 1, 2]); setTimeout(() => { if (M?.lf) { Ses.uguldama(); } }, 500);
  mSahne(`<p class="tepki" aria-live="polite">${M.log}</p><div class="laf"><b>Kalabalıktan biri bağırdı</b><q>${l.s}</q></div><span class="cbk sure"><i id="lsr" style="width:100%"></i></span><div class="el tek">${M.sira.map(k => `<button data-a="laf:${k}">${l.c[k][0]}</button>`).join('')}</div>`, 'lafli');
  let t = 11; sayac = setInterval(() => { t -= .2; const s = $('#lsr'); if (!s || !M?.lf) return clearInterval(sayac); s.style.width = t / 11 * 100 + '%'; if (t <= 0) lafCevap(-1); }, 200);
}
function lafCevap(k) { const l = M.lf; if (!l) return; clearInterval(sayac); M.lf = null; const [, v, s] = k < 0 ? ['', -9, 'Cevap veremedin, sessizlik uzadı.'] : l.c[k]; M.c = sinir(M.c + v, 5, 100); M.log = `${s} <b class="${v > 0 ? 'art' : 'eks'}">${isr(v, 0)}</b>`; if (v > 10) { Ses.cosku(1.8, .34); Ses.islik(2); } else if (v > 0) Ses.alkis(1.1); else Ses.yuh(); mitingIleri(); }
function sloganBas() { // sekiz vuruşluk tempo
  const [s, h] = sec(SLOGAN); M.sl = { s, h, bek: 0 }; mSahne(`<p class="tepki" aria-live="polite">${M.log}</p><p class="soyle"><q>${s}</q></p><button class="ana dev" data-a="mslg">Sloganı başlat</button><button class="lk" data-a="msla">Slogansız bitir</button><p class="not">Davul sekiz kez vuracak. Her vuruşta düğmeye bas, meydan sana katılsın.</p>`);
}
const VUR = 560;
function sloganCal() {
  const Q = M.sl; if (!Q || Q.t0) return; Q.t0 = performance.now() + 1500; Q.v = Array(8).fill(null); Q.k = -1; mSahne(`<p class="soyle"><q>${Q.s}</q></p><div class="tmp">${Q.v.map((_, i) => `<i id="tv${i}"></i>`).join('')}</div><button class="davul" data-a="mtmp" aria-label="Davulla birlikte bas"><span id="dvs">Hazır</span></button><p class="not" id="tnot">Davulla birlikte bas.</p>`); $('.davul').focus({ preventScroll: true });
  const cal = z => { if (M?.sl !== Q || !$('.davul')) return; const k = Math.floor((z - Q.t0) / VUR); if (k !== Q.k && k >= 0) { Q.k = k; if (k < 8) { Ses.vurus(); const D = $('.davul'); D.classList.remove('vur'); void D.offsetWidth; D.classList.add('vur'); $('#dvs').textContent = k + 1; } } if (k > 8) return sloganBit(); mAnim = requestAnimationFrame(cal); }; mAnim = requestAnimationFrame(cal);
}
function tempoVur() { const Q = M?.sl; if (!Q?.t0) return; const z = performance.now() - Q.t0, k = Math.round(z / VUR); if (k < 0 || k > 7 || Q.v[k] != null) return; const u = Math.abs(z - k * VUR), iyi = u < 170; Q.v[k] = iyi ? 1 : 0; $('#tv' + k).className = iyi ? 'iyi' : 'kacti'; if (iyi) { Ses.tempo(1); if (k % 2) Ses.slogan(Math.min(4, Q.h)); M.c = sinir(M.c + 1.6, 5, 100); Ses.meydan(M.c); const c = $('.cos .cbk i'), b = $('.cos b'); if (c) c.style.width = M.c + '%'; if (b) b.textContent = Math.round(M.c); } }
function sloganBit() {
  cancelAnimationFrame(mAnim); const Q = M.sl; if (!Q) return; M.sl = null; delete S.mt; S.krs = [...M.kul, ...(S.krs || [])].slice(0, 9); const n = Q.v ? Q.v.filter(x => x === 1).length : 0; if (Q.t0) { if (n < 3) M.c = sinir(M.c - 5, 5, 100); if (n === 8) M.c = sinir(M.c + 5, 5, 100); M.log = `Slogan: 8 vuruşun ${n} tanesini tutturdun. ${n > 6 ? 'Bütün meydan aynı anda bağırdı.' : n > 3 ? 'Ön sıralar sana katıldı.' : 'Tempo dağıldı, slogan yarıda kaldı.'}`; }
  const r = mitingSonuc(M.i, M.c, M.kul.map(x => KURSU[x])), d = ILLER[M.i]; mitingCiz(r); if (M.c > 74) { Ses.kazan(); Ses.zurna(.9); Ses.islik(4); } else if (M.c > 48) Ses.alkis(2); else Ses.uguldama();
  gazete(`${d.ad}: ${M.kal.toLocaleString('tr-TR')} kişilik meydan`, M.c > 70 ? `${ben().kisa} mitinginde meydan doldu taştı.` : M.c > 48 ? `${ben().kisa} mitingi sakin geçti.` : `${ben().kisa} mitinginde beklenen coşku oluşmadı.`); kaydet();
}

// Gezi dengesi: ortalama kazanç, komşuluk, içerik ve defter ödülü.
const T=require('./temel.js');console.log(JSON.stringify(T(`
yeniOyun({parti:'YENI',tohum:5,zor:1});const o={top:0,n:0,min:9,max:-9,tur:{}},m=[];
for(const q of SOHBET){if(!GUNDEM[q.gun]||!DURAK[q.d]||!PROJELER.some(p=>p.id===q.p)||q.c.length!==3||q.c.some(c=>!TUR[c[1]]))o.bozuk=(o.bozuk||0)+1}
for(let k=0;k<60;k++){S.kay.ap=5;S.kay.kasa=500;S.kay.guv=55;S.tur+=3;const r=[tam(0,80)];while(r.length<3){const c=KOMSU[r.at(-1)].filter(i=>!r.includes(i));if(!c.length)break;r.push(sec(c))}
 const b=S.oyN[S.ben];geziBasla(r);while(S.gz.asama!=='son'){geziVar();for(const n of S.gz.sec.slice(0,2)){S.gz.dn=n;S.gz.kisi={ad:'X Y'};const c=geziCevap(tam(0,2)),z=o.tur[c.t]||=[0,0,0];z[0]++;z[1]+=c.f;z[2]+=c.ok?1:0;o.min=Math.min(o.min,c.f);o.max=Math.max(o.max,c.f)}geziBitirIl()}delete S.gz;hesapla();m.push(S.oyN[S.ben]-b)}
for(const t in o.tur){const z=o.tur[t];o.tur[t]=[z[0],yuv(z[1]/z[0],2),yuv(z[2]/z[0],2)]}
o.ulusal=yuv(ort(m.slice(0,8)),3);o.sonra=yuv(ort(m.slice(-8)),3);o.gezilen=gezilen();o.ikram=IKRAM.length;o.defter=S.defter.length;const k=S.defter.find(x=>!x.son);const e=S.oyI[k.i][S.ben];defterIsle(k.i,PROJELER.find(p=>p.id===k.p));hesapla();o.odul=yuv(S.oyI[k.i][S.ben]-e,2);
S.kay.ap=5;S.kay.kasa=500;const b=S.oyN[S.ben];mitingSonuc(33,75,KURSU.slice(0,3));o.mitingUlusal=yuv(S.oyN[S.ben]-b,3);return o`)));

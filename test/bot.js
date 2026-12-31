// Oyunu arayüzsüz oynayan bot. Kullanım: node test/bot.js <parti> <strateji> <tohum> <yıl> [ayrıntı]
const kos=require('./temel.js');
module.exports=(parti,str,tohum,yil,ayr,zor=1)=>{globalThis.__a={parti,str,tohum,yil,ayr,zor};return kos(`
const A=globalThis.__a,L=[],say={};const log=m=>{if(A.ayr)L.push(tarYaz(S.t)+' '+m)};
yeniOyun({parti:A.parti,zor:A.zor,tohum:A.tohum,ad:'Ortak Gelecek',kisa:'OGP',renk:'#0f8a8d',ide:[-2,0,-2,-6],lider:A.parti==='SEN'?'Deniz Aksoy':null});
const nan=()=>{const bad=[];const w=(o,p)=>{if(typeof o==='number'&&!Number.isFinite(o))bad.push(p);else if(o&&typeof o==='object')for(const k in o)w(o[k],p+'.'+k)};w(S,'S');if(bad.length)throw new Error('NaN '+tarYaz(S.t)+' '+bad.slice(0,5).join(', '))};
const son=S.t+A.yil*365,skor=c=>{const e=c.e||{};let s=(e.oy||0)*3+(e.guven||0)*.5+(e.ss||0)*.15+(e.kasa||0)*.03-(e.butce||0)*4-(e.enf||0)*1.2;for(const g in e.g||{})s+=e.g[g];for(const h in e.hizip||{})s+=e.hizip[h]*.5;return s+(c.git?0:0)};
let hs=null,ref=null;
function hukSur(){for(let d=0;d<3;d++){const P=parlamentoSureci(),p=P[d];if(!p)break;if(p===S.ben){if(S.P[p].mv>=301){hukKur(p,[]);log('tek başına');return}
  koalHazirla(p);const ad=S.sira.filter(q=>q!==p&&q!=='DIGER'&&S.P[q].mv>0).sort((a,b)=>uzak(S.P[a].ide,ben().ide)-uzak(S.P[b].ide,ben().ide));for(const q of ad){if(mvTop([p,...S.C.davet])>=301)break;S.C.davet.push(q)}
  for(const q of S.C.davet){const n=Math.max(1,Math.round(12*S.P[q].mv/mvTop([p,...S.C.davet])));let k=0;for(const b in S.C.bak)if(k<n&&S.C.bak[b]===p){S.C.bak[b]=q;k++}S.C.mad.push(koalIstek(q).ister[0].id)}S.C.mad=[...new Set(S.C.mad)];
  let ok=0;for(let t=0;t<5&&!ok;t++){const r=koalTeklif();if(Object.values(r).every(Boolean)&&mvTop([p,...S.C.davet])>=301){const g=guvenOyu([p,...S.C.davet]);if(g.gecer){hukKur(p,S.C.davet,S.C.mad);ok=1}}else{const q=S.C.davet.find(q=>!r[q]);const b=q&&Object.keys(S.C.bak).find(b=>S.C.bak[b]===p&&b!=='x');if(b)S.C.bak[b]=q}}
  if(ok){S.faz='donem';delete S.C;say.koal=(say.koal||0)+1;log('koalisyon '+S.huk.ort);return}S.faz='donem';log('koalisyon kuramadı');delete S.C}
 else{const a=aiHukumet(p);if(a.ok){const g=guvenOyu(a.L);if(g.gecer){hukKur(p,a.L.slice(1));log('AI hükümet '+a.L);return}}if(mvTop([...a.L,S.ben])>=301&&uzak(S.P[p].ide,ben().ide)<2.3){hukKur(p,[...a.L.slice(1),S.ben]);say.ortak=(say.ortak||0)+1;log('ortak girdim '+a.L);return}}}
 say.kurulamadi=(say.kurulamadi||0)+1;erkenSecim();S.olay=[];log('hükümet yok, erken seçim')}
function refer(){S.ref.k+=.2*S.ref.taraf;const e=referandumOyu();const y=S.ref.yon;delete S.ref;log('referandum '+(e*100).toFixed(1));say.ref=(say.ref||0)+1;if(e>.5){sistemDegis(y<0);S.yasa[y<0?'y_parlamenter':'y_baskanlik']=S.tur;delete S.yasa[y<0?'y_baskanlik':'y_parlamenter'];if(y<0&&hukMv()<301)hukSur()}hesapla()}
function gitI(g){if(g==='baskinoy'){yap('one');S.P[S.ben].aday=kopya(ADAYLAR.AKP[0])}if(g==='referandum'&&S.ref)refer();if(g==='hukumet'||(g==='parlgecis'&&hukMv()<301))hukSur();if(g==='yenile')S.olay=[]}
let gov=0;const izl=[];
for(let n=0;n<700&&S.t<son;n++){
 if(S.faz==='secim'){genelSecim();const R=S.sonuc;genelUygula();log('GENEL '+Object.entries(R.N).sort((a,b)=>b[1]-a[1]).slice(0,7).map(([p,v])=>p+' '+v.toFixed(1)+'/'+(R.mv[p]||0)).join(' '));
  if(R.cb){log('CB '+Object.entries(R.cb).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([p,v])=>p+' '+v.toFixed(1)).join(' '));if(!R.kazanan){S.t+=14;ikinciTur();log('2.TUR '+JSON.stringify(R.cb2))}cbGoreve();log('KAZANAN '+R.kazanan+' hük '+S.huk.bas+'+'+S.huk.ort+' '+hukMv())}else{donemBasla();hukSur()}say.genel=(say.genel||0)+1;(say.kaz||=[]).push(S.huk.bas===S.ben?'B':S.huk.ort.includes(S.ben)?'o':'-');S.olay=[];if(S.faz!=='kampanya')turBasi();nan();continue}
 if(S.faz==='yerelgece'){yerelSecim();log('YEREL '+JSON.stringify(S.sonuc.sonra));(say.yer||=[]).push((S.sonuc.once[S.ben]||0)+'>'+(S.sonuc.sonra[S.ben]||0));yerelUygula();turBasi();nan();continue}
 if(S.faz==='kurultay'){const K=S.K;while(K.tur<=K.tm){while(K.hak>0){if(A.str==='bos')break;const g=K.blok.map((b,i)=>[i,b]).filter(([i,b])=>!b.gor||!b.soz).sort((a,b)=>b[1].n-a[1].n)[0];if(!g)break;const m=blokGorus(g[0],!g[1].gor?'dinle':K.soz<K.yer&&!g[1].soz?'soz':'ikna');if(m==null)break}if(K.tur>=K.tm)break;kurultayTurGec()}
  kurultayOyla();kurultayBitir();log('KURULTAY '+K.son);(say.kur||=[]).push(K.son);if(K.son!=='kazandi'){kayipSonrasi(rnd()<.5?'parti':'kal')}delete S.K;S.faz='donem';turBasi();nan();continue}
 while(S.olay.length){const o=S.olay[0],x=olayAl(o);if(!x){S.olay.shift();continue}S.olay.shift();say.olay=(say.olay||0)+1;let k=0;if(A.str!=='bos')x.sec.forEach((c,i)=>{if(skor(c)>skor(x.sec[k]))k=i});else k=Math.floor(rnd()*x.sec.length);const r=olayCevap(o,k);gitI(r.git);if(o.ozel)log('özel '+o.ozel);}
 if(A.str!=='bos'){
  if(kampanyada()&&!ben().aday&&S.faz==='kampanya'&&S.huk.sis!=='parlamenter'){const a=adayListe(S.ben).filter(cbHak).filter(a=>!a.risk)[0];if(a)ben().aday=kopya(a)}
  let g=0;while(S.kay.ap>0&&g++<8){const kas=S.kay.kasa;const z=S.tur%5;if(S.faz==='donem'&&iktidarda()&&S.kay.ss>22&&z===1){const y=YASALAR.filter(y=>!y.anayasa&&!(y.id in S.yasa)&&(y.e.butce||0)<(A.str==='usta'?(S.eko.butce>3.6?.06:.35):.5)&&(y.e.enf||0)<.8).sort((a,b)=>Object.values(b.e.g||{}).reduce((p,q)=>p+q,0)-Object.values(a.e.g||{}).reduce((p,q)=>p+q,0))[0];if(y&&harca(1,0,5)){const r=yasaOyla(y,{});if(r.gecer)yasaGecti(y,true);say.yasa=(say.yasa||0)+(r.gecer?1:0);say.yasaRet=(say.yasaRet||0)+(r.gecer?0:1);continue}}
   if(S.faz==='donem'&&A.str==='usta'&&iktidarda()&&S.huk.sis==='baskanlik'&&ben().ide[3]<-4&&S.kay.ss>30&&S.tur%6===0&&!S.uyari['pd'+S.tur]){S.uyari['pd'+S.tur]=1;const y=YASALAR.find(y=>y.id==='y_parlamenter');S.madde=['m_yapici','m_yargi'];if(harca(1,0,5)){const lob={};for(const p of S.sira)if(S.kay.ss>12&&p!==S.ben){S.kay.ss-=6;lob[p]=12}const r=yasaOyla(y,lob);log('ANAYASA '+r.evet);if(r.dogrudan){sistemDegis(true);S.yasa.y_parlamenter=S.tur;if(hukMv()<301)hukSur()}else if(r.gecer){S.ref={yon:-1,k:0,p:S.ben,tur:0,taraf:1};refer()}continue}}
   if(S.faz==='donem'&&!yonetimde()&&S.kay.ss>12&&z===2){const m=muhalefetHamle(['arastirma','alternatif','meydan'][S.tur%3]);if(m)continue}
   if(z===3&&S.kay.ss>20){const h=Object.keys(S.hiz).sort((a,b)=>S.hiz[a]-S.hiz[b])[0];hizipGorus(h);continue}
   if(z===4&&S.vaat.length<5&&!iktidarda()){const v=VAATLER.find(v=>!S.vaat.some(x=>x.id===v.id)&&v.f<.5);if(v&&vaatVer(v.id))continue}
   if(kas>30&&harca(1,10)){const i=ILLER.map((d,i)=>[i,d.mv*(S.tur-S.il[i].son<6?.2:1)]).sort((a,b)=>b[1]-a[1])[0][0];mitingSonuc(i,A.str==='usta'?80:62,KURSU.slice(0,3));continue}
   if(kas<30)bagis();else if(!teskilatCalis(Object.keys(REN)[S.tur%7]))break}
  if(S.faz==='yerel'&&S.yerel)for(const i of S.yerel.kritik)if(!S.yerel.yapilan[i].sec)yerelAday(i,S.yerel.yapilan[i].op.map((a,k)=>[k,a.yet+a.iti+(a.kasa&&S.kay.kasa<-a.kasa?-999:0)]).sort((a,b)=>b[1]-a[1])[0][0]);
  if(iktidarda()&&S.sayac.genel)for(const k in BAKANLIK)if(!S.huk.bak[k]){const u=new Set(Object.values(S.huk.bak).map(x=>x.id)),x=S.kadro.filter(x=>!u.has(x.id)).sort((a,b)=>b.yet+(b.uz===k)*18-a.yet-(a.uz===k)*18)[0];if(x)S.huk.bak[k]=x}
  if(iktidarda()&&S.sayac.genel){if(S.eko.enf>15&&S.huk.fp<3&&S.kay.ss>10){S.huk.fp++;S.kay.ss-=3}if(S.eko.enf<10&&S.huk.fp>2){S.huk.fp--}if(A.str==='usta'&&S.kay.ss>8){if(S.eko.butce>4.2&&S.huk.ver<1){S.huk.ver++;S.kay.ss-=3}else if(S.eko.butce>4.8){const k=Object.keys(S.huk.but).sort((a,b)=>S.huk.but[b]-S.huk.but[a])[0];if(S.huk.but[k]>-1){S.huk.but[k]--;S.kay.ss-=3}}}}
 }
 if(iktidarda())gov++;
 turBitir();nan();
 if(A.ayr&&n%12===0)log('oy '+S.oyN[S.ben].toFixed(1)+' mem '+ulusalMem().toFixed(0)+' enf '+S.eko.enf.toFixed(1)+' iş '+S.eko.iss.toFixed(1)+' borç '+S.eko.borc.toFixed(0)+' açık '+S.eko.butce.toFixed(1)+' ss '+S.kay.ss.toFixed(0)+' kasa '+S.kay.kasa.toFixed(0)+' guv '+S.kay.guv.toFixed(0)+' hiz '+ort(Object.values(S.hiz)).toFixed(0)+' tel '+S.huk.bas);
}
return {L,say,tur:S.tur,oy:+S.oyN[S.ben].toFixed(1),enf:+S.eko.enf.toFixed(1),iss:+S.eko.iss.toFixed(1),borc:+S.eko.borc.toFixed(0),mem:+ulusalMem().toFixed(0),puan:karne().p,ben:S.ben,sis:S.huk.sis,gov,bas:Object.keys(S.basarim).length};
`)};
if(require.main===module){const [,,p='YENI',s='orta',t='1',y='8',a]=process.argv;const r=module.exports(p,s,+t,+y,a);console.log(r.L.join('\n'));delete r.L;console.log(JSON.stringify(r));}

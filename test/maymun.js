// Tarayıcıda çalışır: arayüzde rastgele gezinir, hataları toplar.
window.maymun=async function(parti,saniye,tohum=1,ilk){
 const oT=window.__oT||(window.__oT=window.setTimeout.bind(window)),oI=window.__oI||(window.__oI=window.setInterval.bind(window));const ch=new MessageChannel(),q=[];ch.port1.onmessage=()=>{const f=q.shift();f&&f()};
 window.setTimeout=(f,d)=>{if(d>=3000)return oT(f,60);q.push(f);ch.port2.postMessage(0);return 0};window.setInterval=(f,d)=>oI(f,1);
 const H=[],say={},iz=[];window.onerror=(m,s,l,c,e)=>{H.push(m+' @'+(e?.stack||'').split('\n').slice(1,3).join('|').replace(/http:\S+\/js\//g,'')+' iz:'+iz.slice(-4).join(' > '))};window.onunhandledrejection=e=>H.push('P '+e.reason?.message+' '+(e.reason?.stack||'').split('\n').slice(1,3).join('|').replace(/http:\S+\/js\//g,'')+' iz:'+iz.slice(-4).join(' > '));
 Ses.ayar(0,0);let r=tohum;const R=()=>{r=(r*16807)%2147483647;return r/2147483647};
 YN.parti=parti;YN.ozel=0;EY.baslat();if(ilk)ilk();const son=performance.now()+saniye*1000;let bos=0,n=0;const ekr={};
 while(performance.now()<son&&H.length<6){
  await new Promise(z=>{q.push(z);ch.port2.postMessage(0)});if(!S){EY.baslat();continue}
  const sah=document.querySelector('#sahne.acik'),kok=sah||document.body;let L=[...kok.querySelectorAll('button[data-a]:not(:disabled),#sahne.acik [data-a]:not(button)')].filter(b=>!/^(yeni|birak|menu|kyaz|kok|kkop|kyap|devamoyun|baslat|karne|kaydir|erkenkarar|erkenev)/.test(b.dataset.a));
  if(!L.length){bos++;await new Promise(z=>oT(z,8));if(bos>1500){H.push('TAKILDI faz='+S.faz+' '+kok.innerText.slice(0,150)+' iz:'+iz.slice(-5).join(' > '));break}continue}bos=0;
  if(sah){const t=(sah.querySelector('h1,h2')||{}).innerText||'?';const k=t.replace(/[0-9]+/g,'#').slice(0,40);ekr[k]=(ekr[k]||0)+1}
  const g=L.find(b=>b.dataset.a==='gson');const tur=L.find(b=>b.dataset.a==='tur'),ileri=L.filter(b=>b.classList.contains('ana'));let b=g||(tur&&R()<.22?tur:ileri.length&&R()<.3?ileri[Math.floor(R()*ileri.length)]:L[Math.floor(R()*L.length)]);
  iz.push(b.dataset.a);const k=b.dataset.a.split(':')[0];say[k]=(say[k]||0)+1;b.dispatchEvent(new MouseEvent('click',{bubbles:true}));n++;if(k==='gson')await new Promise(z=>oT(z,12));
  if(n%7===0){const t=document.body.innerText,m=t.match(/.{0,50}(undefined|NaN|\[object|null).{0,40}/);if(m)H.push('METİN '+m[0]+' iz:'+iz.slice(-4).join(' > '))}
  if(R()<.02){const c=[...kok.querySelectorAll('input[type=checkbox]')];if(c.length)c[Math.floor(R()*c.length)].click()}
 }
 window.setTimeout=oT;window.setInterval=oI;return {n,tarih:S&&tarYaz(S.t),tur:S?.tur,faz:S?.faz,oy:S&&yuv(S.oyN[S.ben]),sis:S?.huk.sis,ben:S?.ben,hatalar:H,ekr,bas:S&&Object.keys(S.basarim).length,arsiv:S&&S.arsiv.map(a=>a.tip).join(','),say};
};

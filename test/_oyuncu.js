// Geçici: oyunu gerçek düğmelere basarak oynar, her ekranın metnini yazar.
window.oyna=async function(o){const LOG=window.LOG||=[];const gor=window.GOR||={};const w=ms=>new Promise(r=>setTimeout(r,ms));window.HATA||=[];window.onerror=(m,s,l,c,e)=>{HATA.push(m+' '+(e?.stack||'').split('\n')[1])};window.onunhandledrejection=e=>HATA.push('P '+e.reason?.stack?.slice(0,200));
const yaz=t=>LOG.push(t);const bas=b=>{yaz('   > '+b.innerText.replace(/\s+/g,' ').slice(0,110));b.click()};const son=performance.now()+o.sn*1000;let ilkT=S?S.tur:0,tkr=0,sonIz='';const yap=o.is||[];
while(performance.now()<son&&(!o.tur||S.tur-ilkT<o.tur)){await w(15);const s=document.querySelector('#sahne.acik');
 if(s){const t=s.innerText.replace(/\n+/g,' / '),b=[...s.querySelectorAll('button[data-a]:not(:disabled)')];const bk=(s.querySelector('h1,h2')?.innerText||'')+'|'+t.length;const nn=t.replace(/[\d.,%+−-]+/g,'#').slice(0,220);if(!gor[nn]){gor[nn]=1;yaz(`[${tarYaz(S.t)} f=${S.faz}] `+t.slice(0,o.uz||650))}
  if(!b.length){await w(120);if(++tkr>120){yaz('!!! TAKILDI '+t.slice(0,200));break}continue}tkr=0;
  const D=k=>b.find(x=>x.dataset.a.startsWith(k));let h;
  if(D('gson')){h=D('gson')}else if(D('mvur')){for(let i=0;i<200&&M?.bek;i++){const B=M.bek,x=ibreYer(performance.now());if(Math.abs(x-B.b-B.g/2)<B.g*.35)break;await w(12)}h=D('mvur')}else if(D('mtmp')){for(let k=0;k<8&&M?.sl?.t0;k++){const z=M.sl.t0+k*VUR-performance.now();if(z>0)await w(z);if(k!==5)tempoVur()}while(M?.sl)await w(50);continue}
  else if(D('laf:'))h=b.filter(x=>x.dataset.a.startsWith('laf:'))[Math.random()*3|0];
  else if(o.sec&&(h=o.sec(b,s,D))){}
  else if(D('adys:'))h=D('adys:');else if(D('itiraz:'))h=D('itiraz:');else if(D('refk:'))h=D('refk:');else if(D('cevap:')){const L=b.filter(x=>x.dataset.a.startsWith('cevap:'));h=L[Math.random()*L.length|0]}
  else if(D('blok:')&&S.K&&!S.K.turlar){const K=S.K;if(K.hak>0){const g=K.blok.map((x,i)=>i).filter(i=>!K.blok[i].gor||!K.blok[i].soz)[0];if(g!=null){if(U.blok!==g)EY.blok(g);const q=[...document.querySelectorAll('#sahne [data-a^="bg:"]:not(:disabled)')];const c=q.find(x=>/dinle/i.test(x.innerText)&&!K.blok[g].gor)||q.find(x=>/kabul|ikna/i.test(x.innerText));if(c){bas(c);continue}}}h=D('krgun')||D('kroy')}
  else if(D('koalver')&&S.C){const C=S.C,uy=S.sira.filter(p=>p!==C.kur&&p!=='DIGER'&&S.P[p].mv>0).sort((x,y)=>uzak(S.P[x].ide,S.P[C.kur].ide)-uzak(S.P[y].ide,S.P[C.kur].ide));const p=uy.find(p=>!C.davet.includes(p));if(mvTop([C.kur,...C.davet])<301&&p)h=D('dvt:'+p);else{const e=C.davet.find(p=>koalPuan(p).s<52);C.__n=(C.__n||0)+1;if(e&&C.__n%6){const k=b.filter(x=>x.dataset.a.startsWith('bks:')&&C.bak[x.dataset.a.slice(4)]===C.kur);h=k[Math.random()*k.length|0]||D('koalver')}else h=D('koalver')}}
  else if(D('bkn:')&&S.baskin?.hak>0)h=D('bkn:');else if(D('gezcvp'))h=b.filter(x=>x.dataset.a.startsWith('gezcvp'))[Math.random()*3|0];else if(D('gezdur'))h=D('gezdur');
  else if(D('ara:')&&S.ara?.hak>0&&!S.ara.karar)h=b.filter(x=>x.dataset.a.startsWith('ara:'))[0];else if(D('gezgit')&&GR.length>=2)h=D('gezgit');else if(D('gezis')&&GR.length<2)h=D('gezis');
  h||=b.find(x=>x.classList.contains('ana'))||b.find(x=>!/^(yeni|menu|birak)/.test(x.dataset.a));const n0=document.querySelector('#sahne').innerText;bas(h);await w(o.b||25);const t1=document.querySelector('#sahne .gvd .etki,#sahne .tepki,#sahne .mtn');if(t1&&document.querySelector('#sahne').innerText!==n0)yaz('     = '+document.querySelector('#sahne').innerText.replace(/\n+/g,' / ').slice(0,260));continue}
 // masa: iş yap
 const J=yap.length&&S.kay.ap>0?yap[(window.__j=(window.__j||0)+1)%yap.length]:null;if(J&&(window.__t!==S.tur+':'+S.kay.ap+':'+__j)){const r=J();if(r!==false&&r!=null){yaz('   * '+r);await w(20);if((window.__d=(window.__d||0)+1)>6){window.__d=0;EY.tur()}continue}if((window.__d=(window.__d||0)+1)<6)continue}
 window.__d=0;const e=S.oyN[S.ben];EY.tur();yaz(`--- ${tarYaz(S.t)} ${S.faz} oy ${e.toFixed(1)}→${S.oyN[S.ben].toFixed(1)} mem ${ulusalMem().toFixed(0)} enf ${S.eko.enf.toFixed(1)} ss ${S.kay.ss.toFixed(0)} kasa ${S.kay.kasa} guv ${S.kay.guv.toFixed(0)}`)}
return LOG.length};
window.oku=(a,b)=>LOG.slice(a,b).join('\n');

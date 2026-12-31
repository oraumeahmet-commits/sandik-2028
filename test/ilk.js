require('./temel.js')(`
for(const p of ['AKP','YENI']){ yeniOyun({parti:p,tohum:7}); const f=o=>Object.entries(o).map(([k,v])=>k+':'+(+v).toFixed(1)).join(' ');
 console.log(p,f(S.oyN),'mem',ulusalMem().toFixed(1),f(Object.fromEntries(Object.keys(S.g).map(k=>[k,S.g[k].mem]))));
 for(let n=0;n<3;n++){adaySifirla();S.oneAlindi=1;const R=genelSecim();console.log(f(R.mv),'|',R.cbSira.map(x=>x[0]+' '+x[1].toFixed(1)).join(', '));if(R.tur2){ikinciTur();console.log('  2.tur',f(R.cb2));}}
 const o=ILLER.map((d,i)=>[d.ad,Object.entries(S.oyI[i]).sort((a,b)=>b[1]-a[1])[0]]);console.log('MV mevcut AKP',S.P.AKP.mv);
}
yeniOyun({parti:'YENI',tohum:3}); yerelHazirla(); console.log('kritik',S.yerel.kritik.map(i=>ILLER[i].ad).join()); const r=yerelSecim(); console.log(r.once,r.sonra);
for(const a of ['Muş','Uşak','Kilis','Ordu','Van','İzmir','Sinop','Tokat','Bartın','Iğdır'])console.log(ek(a,'de'),ek(a,'den'),ek(a,'in'),ek(a,'e'));
`);

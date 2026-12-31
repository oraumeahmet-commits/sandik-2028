// index.html sırasındaki bütün betikleri tek kapsamda derle: çakışan ad varsa söyle.
const fs=require('fs'),vm=require('vm');const h=fs.readFileSync('oyun/index.html','utf8');const L=[...h.matchAll(/src="(js\/[^"]+)"/g)].map(x=>x[1]);const ad={};
for(const f of L){const s=fs.readFileSync('oyun/'+f,'utf8');for(const m of s.matchAll(/^(?:async )?(?:const|let|function|class) ([\wÇ-ş$]+)/gm)){if(ad[m[1]])console.log('ÇAKIŞMA',m[1],ad[m[1]],f);ad[m[1]]=f}}
try{new vm.Script(L.map(f=>fs.readFileSync('oyun/'+f,'utf8')).join('\n;\n'));console.log('derlendi',L.length)}catch(e){console.log(e.message,e.stack.split('\n').slice(0,3).join(' ').slice(0,300))}

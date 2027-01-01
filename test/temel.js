const fs=require('fs'),vm=require('vm');
const kod=['veri','icerik','motor','olaylar','gezi','rakip','ulke','yaris'].filter(f=>fs.existsSync(`oyun/js/${f}.js`)).map(f=>fs.readFileSync(`oyun/js/${f}.js`,'utf8')).join('\n');
module.exports=(ek)=>vm.runInThisContext('(()=>{'+kod.replace(/if \(?typeof module[^\n]*\n/g,'\n').replace(/if\(typeof module[^\n]*\n/g,'\n')+'\n'+ek+'})()');

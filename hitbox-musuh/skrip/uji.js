const {HITBOX,kotakMusuh,periksa}=require('../halaman/hitbox.js');
const A=[-1/6,-1/5,-1/4,-1/3,-1/2,-2/3,-3/4,-1,-3/2,-2];
const pct=v=>(100*v).toFixed(0).padStart(4)+'%';
console.log('musuh'.padEnd(17),'| tebak akar2&a: kena inti | tahu akar kaki: kena inti | persamaan kena/soal (min) inti(min) | jatuh di kaki selalu kena?');
const R={};
for(const id of Object.keys(HITBOX)){ if(id==='aturan')continue; const H=HITBOX[id];
 const ys=H.udara?(id==='ren-berserk'?[0]:id==='shaman-terbang'?[1.55]:[2,3,4]):[0]; let n=0,k=0,c=0,n2=0,k2=0,c2=0,soal=0,mk=99,mc=99,sk=0,sc=0,tt={};
 for(const y of ys)for(let d=2;d<=8;d++){ // crystal di kiri musuh, jarak d
  if(id==='ren-berserk'&&d<3)continue; const ex=id==='shaman-terbang'?.75:0,K=kotakMusuh(id,ex,y); let a1=0,b1=0,set=new Set;
  for(let r=-d+1;r<=5;r++)for(const a of A){ const h=(r-d)/2,q=-a*((r+d)/2)**2; const f=x=>a*(x+d)*(x-r),o=periksa(f,[-d,0],K); if(q>8)continue; n++; tt[o.jenis]=(tt[o.jenis]||0)+1; const z=o.jenis==='badan'||o.jenis==='inti'; if(z){k++;a1++} if(o.jenis==='inti'){c++;b1++}
   if(r===0){n2++;if(z)k2++;if(o.jenis==='inti')c2++}}
  soal++;sk+=a1;sc+=b1;mk=Math.min(mk,a1);mc=Math.min(mc,b1)}
 R[id]={tebak:k/n,tebakInti:c/n,kakiKena:k2/n2,kakiInti:c2/n2,rata:sk/soal,min:mk,rataInti:sc/soal,minInti:mc};
 console.log(id.padEnd(17),pct(k/n),pct(c/n),'|',pct(k2/n2),pct(c2/n2),'|',(sk/soal).toFixed(1),`(${mk})`,(sc/soal).toFixed(1),`(${mc})`,JSON.stringify(tt))}
require('fs').writeFileSync('hasil.json',JSON.stringify(R,null,1));

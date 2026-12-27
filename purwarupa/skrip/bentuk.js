/* Bentuk persamaan (a, jarak akar) yang paling sering kena, rata-rata per serangan raja. */
const R=require('../halaman/aturan.js'),C={};let n=0,L=[];for(const id in R.SERANGAN)for(let h=-5;h<=5;h++)for(const s of[1,-1])for(let v=0;v<2;v++){const o=R.situasi(id,h,s,v);if(R.adil(o)){n++;L.push([id,o,s])}}
const N=Object.fromEntries(Object.keys(R.SERANGAN).map(k=>[k,L.filter(l=>l[0]===k).length]));
for(const[id,o,s]of L)for(const w of['katana','crossbow','staff'])for(const[m,k]of R.NILAI_A)for(let q=1;q<14;q+=.5){const x0=R.asal(w,o),r=R.nilai([-m/k,x0,x0+s*q],w,o),c=(C[w]??={})[m+'/'+k+' '+q]??=[0,0];if(!r.gagal){if(r.jenis==='inti')c[0]+=1/N[id]/6;if(r.jenis==='badan')c[1]+=1/N[id]/6;}}
console.log(n,JSON.stringify(N));for(const w in C)console.log(w,Object.entries(C[w]).sort((a,b)=>b[1][0]-a[1][0]).slice(0,3).map(e=>e[0]+' inti '+e[1][0].toFixed(2)+' badan '+e[1][1].toFixed(2)).join(' | '));console.log('1/3 6',C.katana['1/3 6']);

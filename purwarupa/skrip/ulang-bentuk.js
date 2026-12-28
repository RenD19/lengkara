/* Siswa yang terus memakai satu lintasan (a dan jarak akar), atau dua lintasan yang selalu dipilih tepat. Menunjukkan apakah satu persamaan cukup untuk menang.
   node ulang-bentuk.js <archer|petarung|shaman|serigala|penjaga|raja> [katana|crossbow|staff] [jumlah pertarungan] */
const R=require('../halaman/aturan.js'),A=R.ATURAN;
const M=process.argv[2],w=process.argv[3]||'katana',N=+(process.argv[4]||200),L1=['archer','petarung','shaman'].includes(M),boleh=L1?['katana']:['katana','crossbow','staff'],bal=A[M].balas??A.balasKatana,NY=A[M].nyawa,q=.75;
const sm=new Map(),memo=new Map();
function sit(id,h,s,v){const k=[id,h,s,v].join();if(!sm.has(k)){const o=R.situasi(id,h,s,v);sm.set(k,R.adil(o,boleh)?o:null);}return sm.get(k);}
function pilih(id,h,s,st){for(const t of[s,-s]){const L=R.SERANGAN[id].inti.map((_,v)=>[sit(id,h,t,v),v,t]).filter(z=>z[0]);if(!L.length)continue;const v=R.pilihBentuk(id,L.map(z=>z[1]),boleh,st.jejak);return L.find(z=>z[1]===v);}return null;}
function hsl(o,v,[a,d]){const k=[o.id,o.h,o.s,v,a,d].join();let r=memo.get(k);if(r)return r;const x0=R.asal(w,o);const L=w==='staff'?[-(a-1)/(d*d),x0+o.s*d,a]:[a,x0,x0+o.s*d],n=R.nilai(L,w,o);if(n.gagal)r={g:1};else{R.jadwal(n,w,o);const x=n.lompat&&!R.BUNTU.includes(n.jenis)?n.x2:o.h;r={j:n.jenis,hj:!!n.hijau,x,sk:R.kenaSapu(o,n),b:!o.sapu&&R.dalamBahaya(o,x,w),tp:w==='katana'&&!R.BUNTU.includes(n.jenis)&&R.tertimpa(o,x),jt:n.lompat&&n.puncak[1]>A.puncakMaks,tanda:w==='crossbow'&&!!R.penanda(o)};}memo.set(k,r);return r;}
const satu=(b,o,v)=>{let r=hsl(o,v,b);if(r.g)r=hsl(o,v,[b[0],-b[1]]);return r;};
function duel(B,C){let hp=100,ny=NY,h=-2,s=1,g=0,ur=0,jt=0,f=M==='raja'?1:M,prev=null;const c={inti:0,badan:0,tebas:0,lain:0,beruntun:0,pas:0};const st={g:0,jejak:R.jejakBaru()};const f0=()=>({hp,ny,h,s,f,ur});let cek=[f0()];
 while(ny>0&&g<60){let z=null,k=0;st.g++;for(;k<4&&!z;k++)z=pilih(R.URUTAN[f][ur++%3],h,s,st);if(!z){h=Math.round(h);if(Math.abs(h)>10)h-=Math.sign(h);g++;continue;}const[o,v]=z;s=z[2];g++;
  let e=satu(B[0],o,v);if(B[1]){const y=satu(B[1],o,v),n={inti:3,tebas:2,badan:1,lintas:1};if((n[y.j]||0)>(n[e.j]||0))e=y;}if(e.g){prev=null;c.lain++;continue;}
  const D=o.S.damage,I=e.j==='inti';if(prev!==null){if(prev){c.pas++;if(I)c.beruntun++;}}prev=I;let l=0;if(e.tanda)ny-=A.penanda;const W=A.senjata[w];if(I){ny-=W.inti;c.inti++;}else if(e.j==='badan'){ny-=W.badan;c.badan++;if(w==='katana')l+=bal;}else if(e.j==='lintas'){ny-=12;c.badan++;}else if(e.j==='tebas')c.tebas++;else c.lain++;
  if(e.hj&&ny>0)for(let i=0;i<3;i++)if(Math.random()<q)ny-=10;if(ny<=0)break;if(e.jt)l+=6;let tk=false;if(e.tp&&!I&&e.j!=='badan'){l+=20;tk=true;}else if(e.sk){l+=D;tk=true;}else if(e.b&&!I&&!e.tp&&Math.random()>q*q){l+=D;tk=true;}
  hp=Math.max(A[M].minHp||-999,hp-l);h=e.x;if(tk)h=R.tempatPental(h,o.ke,s);s=Math.sign(o.ke-h)||s;if(hp<=0){jt++;({hp,ny,h,s,f,ur}=cek[cek.length-1]);continue;}
  if(f===1&&ny<=140){ny=140;f=2;ur=0;st.jejak=R.jejakBaru();}if(f==='shaman'&&ny<=100){ny=100;f='murka';ur=0;st.jejak=R.jejakBaru();}while((A[M].cekPoin||[]).filter(b=>ny<=b).length>=cek.length)cek.push(f0());}
 return{g,jt,gagal:+(ny>0),c};}
function rata(B,n){let g=0,j=0,x=0;const c={inti:0,badan:0,tebas:0,lain:0,beruntun:0,pas:0};for(let i=0;i<n;i++){const r=duel(B);g+=r.g;j+=r.jt;x+=r.gagal;for(const k in c)c[k]+=r.c[k];}const T=c.inti+c.badan+c.tebas+c.lain;return{g:+(g/n).toFixed(1),jt:+(j/n).toFixed(2),gagal:+(x/n).toFixed(2),inti:Math.round(100*c.inti/T),badan:Math.round(100*c.badan/T),tebas:Math.round(100*c.tebas/T),lain:Math.round(100*c.lain/T),lagi:c.pas?Math.round(100*c.beruntun/c.pas):0};}
const bentuk=[];if(w==='staff'){for(const yp of R.NILAI_YP)if(yp>1)for(let d=1;d<=8;d++)bentuk.push([yp,d]);}else for(const[m,n]of R.NILAI_A)for(let d=1;d<=10;d+=.5)bentuk.push([-m/n,d,m+'/'+n]);
const T=bentuk.map(b=>[rata([b],25),b]).sort((x,y)=>x[0].g-y[0].g),fin=T.slice(0,12).map(([,b])=>[rata([b],N),b]).sort((x,y)=>x[0].g-y[0].g);const L=fin[0];
const Li=T.slice(0,60).map(([r,b])=>[r,b]).sort((x,y)=>y[0].inti-x[0].inti)[0],Lt=rata([Li[1]],N);
let D=null;const K=T.slice(0,24).map(t=>t[1]);for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++){const r=rata([K[i],K[j]],20);if(!D||r.g<D[0].g)D=[r,K[i],K[j]];}D=[rata([D[1],D[2]],N),D[1],D[2]];
const f=r=>`${r.g} gil, tumbang ${r.jt}, gagal ${r.gagal}, inti ${r.inti} badan ${r.badan} tebas ${r.tebas} lain ${r.lain}, inti beruntun ${r.lagi}%`;
console.log(M.padEnd(9),w.padEnd(9),'SATU',JSON.stringify(L[1].slice(-2)),f(L[0]),'\n     titik lemah tersering',JSON.stringify(Li[1].slice(-2)),f(Lt),'\n     DUA',f(D[0]));

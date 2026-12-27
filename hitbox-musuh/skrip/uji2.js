const {HITBOX,kotakMusuh,periksa}=require('../halaman/hitbox.js'),R=(process.env.PERMAINAN||require('path').join(__dirname,'../../../permainan'))+'/';
const fs=require('fs'),vm=require('vm');
const muat=(p,n)=>{const c={module:undefined,window:{},Math,Set,Map,console};vm.createContext(c);vm.runInContext(fs.readFileSync(R+p,'utf8').replace("'use strict';",'')+`;globalThis.__o={${n}}`,c);return c.__o};
const kotakMedan=b=>[b.kiri,b.bawah,b.kanan,b.atas];
// Level 1: semua pola lama (akar, a) harus tetap kena katana; hitung kebebasan
const {TAHAP}=muat('duel-pertama/soal.js','TAHAP');const mus={latihan:'boneka',archer:'archer',petarung:'petarung',melee:'shaman-darat',jatuh:'shaman-jatuh'};
const P=[];for(let d=1;d<=9;d++)for(let n=1;n<=4;n++)if(!P.some(v=>Math.abs(v-n/d)<1e-9))P.push(n/d);
for(const [t,m] of Object.entries(mus)){let n=0,ok=0,kini=0,baru=0,inti=0,nT=0,minB=99,kasar=0,nk=0,gerbang=0;for(const D of TAHAP[t].giliran.flat()){const K=kotakMusuh(m,D.D,0),g=(a,r)=>x=>a*x*(x-r),pakai=TAHAP[t].jenis==='a',lolos=(f,r)=>!pakai||D.t[0]<r&&Math.abs(f(D.t[0])-D.t[1])<=0.5+1e-9;
 n++;const o=periksa(g(D.a,D.D),[0,0],K,{senjata:'katana'});if(['badan','inti'].includes(o.jenis))ok++;let b=0;
 for(let r=1;r<=D.D+3;r++)for(const a of P){const f=g(-a,r);if(a*r*r/4>8)continue;const o=periksa(f,[0,0],K,{senjata:'katana'});if(['badan','inti'].includes(o.jenis)&&lolos(f,r)){b++;if(o.jenis==='inti')inti++}nT++}baru+=b;minB=Math.min(minB,b)}
 console.log('L1',t,m,`pola lama kena ${ok}/${n}`,'persamaan sah rata2',(baru/n).toFixed(1),'min',minB,'inti',(inti/n).toFixed(1),'tebak',(100*baru/nT).toFixed(0)+'%')}
// Level 2: lompatan Crescent Claw: raja 1,5 di belakang titik mendarat
const L2=muat('duel-werewolf/soal.js','GELOMBANG,AKHIR,PENJAGA,JARAK_TEBAS');
{let ok=0,n=0,b=[];for(const G of L2.GELOMBANG){n++;const K=kotakMusuh('raja-cakar',G.D+L2.JARAK_TEBAS,0),f=(a,r)=>x=>a*x*(x-r);const o=periksa(f(G.a,G.D),[0,0],K,{senjata:'katana'});if(/badan|inti/.test(o.jenis))ok++;let c=0,t=0;for(let r=1;r<=G.D+3;r++)for(const a of P){if(a*r*r/4>8)continue;t++;const F=f(-a,r);if(G.titik[0]<r&&Math.abs(F(G.titik[0])-G.titik[1])<=.5+1e-9&&/badan|inti/.test(periksa(F,[0,0],K,{senjata:'katana'}).jenis))c++}b.push(c+'/'+t)}console.log('L2 Crescent Claw lama kena',ok+'/'+n,'sah/calon',b.join(' '))}
{let ok=0,h={},c2=[];for(const D of L2.PENJAGA){const K=kotakMusuh('moonguard',D.D/2,0),f=(a,r)=>x=>a*x*(x-r);const o=periksa(f(D.a,D.D),[0,0],K,{senjata:'katana'});h[o.jenis]=(h[o.jenis]||0)+1;
 // crossbow dari akar yang sama
 const v=periksa(f(D.a,D.D),[0,0],K);c2.push(v.jenis)}console.log('L2 Moon Guard lompat lama: langsung',h,'crossbow',c2)}
// Level 3: semua sasaran crossbow & katana di game
const S3=require(R+'duel-gunung/soal.js');
for(const [m,ids] of Object.entries({hawk:['hawk'],griffin:['griffin-terbang','griffin-darat'],wyvern:['wyvern-terbang','wyvern-darat']}))for(const id of ids){const h={},hk={};let bebas=[],n=0;
 for(const M0 of S3.MEDAN[m])for(const c of [false,true]){const M=S3.pasangMedan(M0,0,c);const rint=M.benda.map(b=>kotakMedan(S3.kotakMedan(b)));const darat=id.endsWith('darat');
  const L=S3.giliranSerang(M,m,M.mulai,darat?{p:M.benda.slice(1).map(b=>b.x),q:M.benda.slice(1).map(b=>b.y+1)}:{});
  for(const l of L){const y=darat?l.q-1:l.q;if(darat&&!M.benda.some(b=>b.x===l.p&&b.y===y))continue;
   for(const x of l.crossbow||[]){const K=kotakMusuh(id,l.p,y,l.p>x.r1?-1:1),o=periksa(S3.puncakF(x.soal),[x.r1,0],K,{rintangan:rint});h[o.jenis]=(h[o.jenis]||0)+1;n++;
     let c=0;const s=Math.sign(l.p-x.r1);for(let r=x.r1+s;Math.abs(r-x.r1)<=12;r+=s)for(const a of P){const f=X=>-a*(X-x.r1)*(X-r);if(/badan|inti/.test(periksa(f,[x.r1,0],K,{rintangan:rint}).jenis))c++}bebas.push(c)}
   if(l.katana){const K=kotakMusuh(id,l.p,y,l.p>M.mulai[0]?-1:1),o=periksa(S3.puncakF(l.katana.soal),M.mulai,K,{senjata:'katana',rintangan:rint});hk[o.jenis]=(hk[o.jenis]||0)+1}}}
 console.log('L3',id,'crossbow lama',h,'katana lama',hk,'persamaan sah per soal: rata2',bebas.length?(bebas.reduce((a,b)=>a+b,0)/bebas.length).toFixed(1):'-','min',bebas.length?Math.min(...bebas):'-')}
// ukuran sprite Level 1 terhadap grid
for(const sk of [30,33,40,45,52,60,70,80,100,120,140]){const pr=sk*1.3/68,px=pr>=2?2*Math.round(pr):pr>=1?Math.round(2*pr):2*pr;process.stdout.write(sk+':'+(px/2/pr).toFixed(2)+' ')}console.log();

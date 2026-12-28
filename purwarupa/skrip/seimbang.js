/* Cek keseimbangan tiga senjata. node seimbang.js '<json aturan>' [jumlah pertarungan] [archer|petarung|shaman|serigala|penjaga|raja]
   Siswa merencanakan satu persamaan yang bagus, lalu menuliskannya benar dengan peluang p; bila keliru, a bergeser atau x2 meleset 1-2 kotak.
   Angka bawaannya dibaca dari aturan.js; json menimpanya, mis. '{"kat":{"tebas":14}}'. */
const fs = require('fs'), R = require('../halaman/aturan.js'), A = R.ATURAN, S = A.senjata, C = { kat: { inti: S.katana.inti, badan: S.katana.badan, balas: A.balasKatana, tebas: A.tebas.damage, n: A.tebas.soal, timpa: A.tebas.tertimpa }, xb: { tanda: A.penanda, badan: S.crossbow.badan, inti: S.crossbow.inti }, st: { lewat: S.staff.lintas, puncak: S.staff.badan, inti: S.staff.inti, charge: A.charge, maks: A.chargeMaks, orb: S.staff.orbMeleset } };
{ const u = process.argv[2]?.[0] === '{' ? JSON.parse(process.argv[2]) : {}; for (const k in u) C[k] = typeof u[k] === 'object' ? { ...C[k], ...u[k] } : u[k]; }
const N = +(process.argv[3] || 200), MUSUH = process.argv[4] || 'raja', FASE = { raja: [1, 2], shaman: ['shaman', 'murka'] }[MUSUH] || [MUSUH], F = `/tmp/seimbang-${MUSUH}.json`   /* hapus berkas ini setelah mengubah situasi atau hitbox */, NA = R.NILAI_A, dlm = R.dlm;
/* hasil semua persamaan bulat di tiap situasi, memakai nilai() + jadwal() yang sama dengan halaman; dihitung sekali */
function hitungSemua() { const H = {}; for (const id in R.SERANGAN) if (FASE.some(f => R.URUTAN[f].includes(id))) for (let h = -12; h <= 12; h++) for (const s of [1, -1]) for (let v = 0; v < R.SERANGAN[id].inti.length; v++) { const o = R.situasi(id, h, s, v); if (!R.adil(o)) continue; const L = {}, tanda = !!R.penanda(o); H[[id, h, s, v]] = L;
  NA.forEach(([m, n], i) => { for (let q = h - 9; q <= h + 9; q++) { const a = -m / n;
    for (const [t, w, aksi] of [['k', 'katana', 'serang'], ['c', 'staff', 'charge'], ['x', 'crossbow', 'serang'], ['s', 'staff', 'serang']]) { let L3 = [a, R.asal(w, o), q];
      if (w === 'staff') { const yp = R.NILAI_YP[i], c = aksi === 'charge', x0 = c ? h : R.asal(w, o), A3 = yp && q !== x0 && R.aPuncak(q, yp, x0, c ? 0 : 1); if (!A3) continue; L3 = [-A3[0] / A3[1], q, yp]; }   // staff: i = tinggi puncak, q = letak puncak; a yang keliru tidak melewati ORB, jadi tidak ditembakkan
      const r = R.nilai(L3, w, o, aksi); if (r.gagal) continue; if (aksi === 'serang') R.jadwal(r, w, o); const x = r.lompat && !R.BUNTU.includes(r.jenis) ? Math.round(r.x2) : h;
      L[`${t},${i},${q}`] = { jk: r.jenis === 'inti' ? R.jejakAkar(r) : undefined, j: r.jenis, b: !o.sapu && R.dalamBahaya(o, x, w === 'katana' ? w : ''), sk: R.kenaSapu(o, r) ? o.S.damage : 0, hj: !!r.hijau, timpa: t === 'k' && x === q && R.tertimpa(o, q), jatuh: !!r.lompat && r.puncak[1] > A.puncakMaks, tanda, x }; } } }); } return H; }
let H; if (fs.existsSync(F)) H = JSON.parse(fs.readFileSync(F)); else { H = hitungSemua(); fs.writeFileSync(F, JSON.stringify(H)); }
if (process.argv[2] === 'siapkan') { console.log(Object.keys(H).length, 'situasi'); process.exit(); }
const BOLEH = R.senjataBoleh(FASE[0], 'normal');
const GAYA = { kuat: { p: 0.9, q: 0.95, K: 4 }, sedang: { p: 0.6, q: 0.75, K: 8 }, lemah: { p: 0.35, q: 0.5, K: 16 } };
/* akibat satu persamaan: beri = damage ke raja, balas = damage pasti, tebas = banyak soal tebas, hindar = banyak soal hindar */
function akibat(w, e, simpan) {
  const z = { beri: 0, balas: (e.jatuh ? A.damageJatuh : 0) + (e.sk || 0), tebas: 0, dT: 0, hindar: e.b ? 2 : 0, simpan: 0, kena: false, jenis: e.j };
  const D = (n, q) => { z.beri += n + simpan; z.kena = true; if (q) { z.tebas = 1; z.dT = q; } };
  if (w === 'k') { const K = C.kat; if (e.hj) { z.tebas = K.n; z.dT = K.tebas; } if (e.j === 'inti') { D(K.inti); z.hindar = 0; } else if (e.j === 'badan') { D(K.badan); z.balas += K.balas; if (e.timpa) z.hindar = 0; } else if (e.j === 'tebas') { z.tebas = K.n; z.dT = K.tebas; z.beri += simpan; z.kena = true; } else if (e.timpa) { z.balas += K.timpa; z.hindar = 0; z.jenis = 'tertimpa'; } }
  else if (w === 'x') { const K = C.xb; if (e.j === 'inti') { D(K.inti); z.hindar = 0; } else if (e.j === 'badan') D(K.badan); if (e.tanda) z.beri += K.tanda; }
  else if (w === 's') { const K = C.st; if (e.j === 'inti') { D(K.inti); z.hindar = 0; } else if (e.j === 'badan') D(K.puncak); else if (e.j === 'lintas') D(K.lewat); if (e.kecil) z.beri = Math.round(z.beri * K.orb); }
  else if (e.j === 'charge') z.simpan = C.st.charge;
  return z; }
const salah = (i, q) => [[i - 1, q], [i + 1, q], [i - 2, q], [i + 2, q], [i, q - 1], [i, q + 1], [i, q - 2], [i, q + 2]];
const cache = {};
function rencana(kun, w, G, sim, D) { const kk = [kun, w, G.p, sim, D].join('|'); if (cache[kk]) return cache[kk]; const L = H[kun], O = [];
  for (const k in L) { const [t, i, q] = k.split(','); if (w === 's' ? t !== 's' && !(t === 'c' && sim < C.st.maks) : t !== w) continue; const v = e => { if (!e) return -5; const z = akibat(t, e, sim); return z.beri + z.tebas * z.dT * G.q + z.simpan * 0.75 - (z.balas + (z.hindar ? 1 - G.q ** 2 : 0) * D) * 1.2; };
    const g = salah(+i, +q).map(z => L[[t, ...z]]).map(e => !e && (t === 's' || t === 'c') ? v(L[k]) : v(e)); if (t === 's') g.splice(4, 4, ...Array(4).fill(v({ ...L[k], kecil: true }))); O.push([G.p * v(L[k]) + (1 - G.p) * g.reduce((a, b) => a + b, 0) / 8, t, +i, +q]); }
  return cache[kk] = O.sort((a, b) => b[0] - a[0]).slice(0, G.K); }
const ac = L => L[Math.floor(Math.random() * L.length)];
const NY = A[MUSUH].nyawa; if (A[MUSUH].balas) C.kat.balas = A[MUSUH].balas;
function duel(mode, G) { let hp = 100, raja = NY, h = -2, s = 1, g = 0, fase = MUSUH === 'raja' ? 1 : MUSUH, ur = 0, sim = 0, jt = 0, soal = 0, luka = 0, tp = 0, diam = 0, jauh = 0, maks = 0; const pk = { k: 0, x: 0, s: 0 }, jn = {}; let jejak = R.jejakBaru(), lama = [], fl; let cek = [{ hp, raja, h, s, fase, ur, sim }];
  while (raja > 0 && g < 100) { let kun, id; for (let c = 0; c < 9 && !kun; c++) { id = R.URUTAN[fase][ur++ % 3]; for (const t of [s, -s]) { const V = R.SERANGAN[id].inti.map((_, v) => v).filter(v => H[[id, h, t, v]]); if (V.length) { kun = [id, h, t, R.pilihBentuk(id, V, BOLEH, jejak)].join(); s = t; break; } } } if (!kun) throw Error('buntu ' + h + ' ' + fase); g++;
    const D = R.SERANGAN[id].damage; let p; if (mode === 'campur') { const c = ['k', 'x', 's'].map(w => rencana(kun, w, G, sim, D)).flat().sort((a, b) => b[0] - a[0]).slice(0, G.K); p = ac(c); } else p = ac(rencana(kun, mode, G, sim, D));
    let [, t, i, q] = p, e = H[kun][[t, i, q]]; pk[t === 'c' ? 's' : t]++; if (process.env.ORB === 'abai' && t === 's') e = { ...e, kecil: true }; else if (t === 's' && Math.random() > G.p) { if (Math.random() < 0.5) e = { ...e, kecil: true }; else { const x = salah(i, q).filter(z => H[kun][[t, ...z]]); if (x.length) e = H[kun][[t, ...ac(x)]]; } }   // staff: separuh kekeliruan pada a (ORB terbentuk di akar), separuh pada titik puncak
    else if (t !== 's' && Math.random() > G.p) { const x = salah(i, q).filter(z => H[kun][[t, ...z]]); if (x.length) [i, q] = ac(x); e = H[kun][[t, i, q]]; }
    const z = akibat(t, e, sim); jn[z.jenis] = (jn[z.jenis] || 0) + 1; if (z.kena) sim = 0; sim = Math.min(C.st.maks, sim + z.simpan); raja -= z.beri; for (let j = 0; j < z.tebas; j++) if (Math.random() < G.q) raja -= z.dT; soal += z.tebas; if (raja <= 0) break;
    let l = z.balas, tk = false; for (let j = 0; j < z.hindar; j++) { soal++; if (Math.random() > G.q) { l += D; tk = true; break; } } hp = Math.max(A[MUSUH].minHp || -999, hp - l); luka += l;
    const ke = R.situasi(id, +kun.split(',')[1], s, +kun.split(',')[3]).ke, h0 = h; h = e.x; maks = Math.max(maks, Math.abs(h)); if (Math.abs(h) > A.dekatOrigin) jauh++; if (z.jenis === 'tertimpa' || e.sk || tk) { h = R.tempatPental(h, ke, s); tp++; } else if (h === h0) diam++; s = Math.sign(ke - h) || s;
    if (hp <= 0) { jt++; ({ hp, raja, h, s, fase, ur, sim } = cek[cek.length - 1]); continue; } fl = fase;
    if (fase === 1 && raja <= 140) { raja = 140; fase = 2; ur = 0; jejak = R.jejakBaru(); } if (fase === 'shaman' && raja <= A.shaman.ganti) { raja = A.shaman.ganti; fase = 'murka'; ur = 0; jejak = R.jejakBaru(); } if (process.env.MARAH !== '0' && fl === fase && e.j === 'inti') { lama = [e.jk, ...lama].slice(0, A.marah.ingat); const m = R.dorongMarah(fase, h, ke, s, lama, BOLEH); if (m) { h = m.ke; s = Math.sign(m.boss - h) || s; } } else if (fl !== fase) lama = [];   // MARAH=0: boss tidak marah
    while ((A[MUSUH].cekPoin || []).filter(b => raja <= b).length >= cek.length) cek.push({ hp, raja, h, s, fase, ur, sim }); }
  return { g, jt, soal: soal / g, luka: luka / g, gagal: +(raja > 0), pk, jn, tot: g, tp: tp / g, diam: diam / g, jauh: jauh / g, maks }; }
module.exports = { H, C, akibat };
if (require.main === module) { console.log(JSON.stringify(C)); for (const gy in GAYA) for (const m of ['k', 'x', 's', 'campur']) { const L = Array.from({ length: N }, () => duel(m, GAYA[gy])), r = k => (L.reduce((a, b) => a + b[k], 0) / N), J = {}, T = L.reduce((a, b) => a + b.g, 0); for (const l of L) for (const k in l.jn) J[k] = (J[k] || 0) + l.jn[k];
  console.log(gy.padEnd(6), m.padEnd(6), 'giliran', r('g').toFixed(1).padStart(5), '| tumbang', r('jt').toFixed(2).padStart(5), '| luka/giliran', r('luka').toFixed(1).padStart(4), '| soal/giliran', r('soal').toFixed(1), '| terpental', Math.round(r('tp') * 100) + '%', 'tetap', Math.round(r('diam') * 100) + '%', 'jauh', Math.round(r('jauh') * 100) + '% maks', r('maks').toFixed(1), '| gagal', r('gagal').toFixed(2), '|', m === 'campur' ? 'pakai k/x/s ' + ['k', 'x', 's'].map(w => Math.round(L.reduce((a, b) => a + b.pk[w], 0) / T * 100)).join('/') : Object.entries(J).map(([k, v]) => k + ' ' + Math.round(v / T * 100)).join(' ')); } }

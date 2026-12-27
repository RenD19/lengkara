/* Satu medan tetap per level (tingkat Sulit, tulis persamaan sendiri). Menguji semua tempat berdiri x semua serangan. Hanya rancangan.
   Benda = [x kiri, x kanan, tinggi] di lantai. jurang = lantai yang hilang. Satu "situasi" = tempat berdiri, sisi musuh, dan satu titik kontak musuh.
   Lintasan dan akibatnya memakai nilai() dari aturan.js; angka damage dan siswa sedang sama dengan seimbang.js. */
const fs = require('fs'), path = require('path'), R = require('../halaman/aturan.js'), { akibat } = require('./seimbang.js'), { kotakMusuh } = require('./skema-level.js'), NA = R.NILAI_A, T = R.ATURAN.tebas, G = { p: 0.6, q: 0.75, K: 8 }, JATUH = 20, DAMAGE = 13;
const SEMUA = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
/* Level 2 = enam serangan raja di purwarupa. Level lain belum punya serangan mode tulis sendiri, jadi titik kontaknya ANDAIAN dari pose dan jurus boss itu: [nama, kotak musuh, jarak, tinggi, jarak mendarat]. */
const S1 = [['Spirit Orb', 'shaman-darat', 4, 0], ['Spirit Orb', 'shaman-darat', 5, 0], ['Teleport', 'shaman-darat', 3, 0, -2.5], ['Diving Orb', 'shaman-terbang', 4, 1.5], ['Diving Orb', 'shaman-terbang', 3, 2], ['Shaman jatuh', 'shaman-jatuh', 3, 0]];
const S3 = [['Feather Volley', 'hawk', 4, 3], ['Dive Strike', 'hawk', 3, 2, 1], ['Sky Pounce', 'griffin-terbang', 3, 3, -2.5], ['Talon Rush', 'griffin-darat', 4, 0], ['Boulder Toss', 'wyvern-darat', 4, 0], ['Summit Dive', 'wyvern-terbang', 4, 3, 2]];
const S4a = [['Ember Slash', 'ren-ksatria', 3, 0], ['Crater Leap', 'ren-ksatria', 3, 2, -2.5], ['Flame Burst', 'ren-ksatria', 4, 0], ['Flame Burst', 'ren-ksatria', 5, 0], ['Savage Lunge', 'raja-cakar', 4, 2, 0.5], ['Crescent Claw', 'raja-cakar', 4, 0]];
const S4b = [['Diving Orb', 'shaman-terbang', 4, 1.5], ['Diving Orb', 'shaman-terbang', 3, 2], ['Summit Dive', 'wyvern-terbang', 4, 3], ['Dragon Rush', 'ren-naga', 4, 2, -3], ['Dragon Rush', 'ren-naga', 3, 3], ['Boulder Toss', 'wyvern-terbang', 4, 2]];
function daftarSituasi(level) { const L = [];
  for (const h of SEMUA) for (const s of [1, -1]) {
    if (level === '2') { for (const id in R.SERANGAN) for (const v of [0, 1]) { const o = R.situasi(id, h, s, v); if (!R.adil(o)) continue; o.penghalang = o.alas; o.nama = o.S.nama; o.tanda = !!R.penanda(o); o.hit = o.S.damage; L.push(o); } continue; }
    ({ 1: S1, 3: S3, '4a': S4a, '4b': S4b })[level].forEach(([nama, m, d, y, k], i) => { const x = h + s * d, ke = k === undefined ? x : h + s * k; if (Math.max(Math.abs(x), Math.abs(ke)) > 5.6) return; const K = kotakMusuh(m, x, y, -s), g = k !== undefined;
      L.push({ id: nama + i, nama, m, h, s, x, y, badan: K.badan, kotakInti: K.inti[0], inti: [(K.inti[0][0] + K.inti[0][2]) / 2, (K.inti[0][1] + K.inti[0][3]) / 2], gerak: g, ke, bayangan: { x, y }, tanda: !g, hit: DAMAGE, daerahRaja: g ? [ke - T.daerah, ke + T.daerah] : null, bahaya: [[h - 1, h + 1]], bahayaKatana: g ? [[ke - T.daerah, ke + T.daerah], ...(Math.abs(ke - h) > 2.25 ? [[h - 1, h + 1]] : [])] : [[h - 1, h + 1]] }); }); }
  return L; }
/* Semua persamaan bulat di tanah datar, dihitung sekali; benda diperiksa sesudahnya. */
function siapkan(o) { o.E = []; NA.forEach(([m, n], i) => { for (let q = -11; q <= 11; q++) for (const [t, w, aksi] of [['k', 'katana', 'serang'], ['c', 'staff', 'charge'], ['x', 'crossbow', 'serang'], ['s', 'staff', 'serang']]) {
  const r = R.nilai([-m / n, R.asal(w, o), q], w, o, aksi); if (r.gagal) continue; const diam = !r.lompat || r.jenis === 'penghalang' || r.jenis === 'tersangkut';
  if (t === 'k' && r.jenis === 'tebas' && !o.gerak && Math.abs(q - o.ke) < T.daerah) r.jenis = 'lewat';
  o.E.push({ t, i, q, a: m / n, x0: r.x0, x2: r.x2, d: r.d, j: r.jenis, sampai: ['inti', 'badan', 'lintas', 'penghalang'].includes(r.jenis) && (!r.lompat || r.jenis === 'inti') ? r.x : r.jenis === 'penghalang' ? r.x : r.x2, px: r.x, lompat: r.lompat, tujuan: diam ? o.h : q, b: R.dalamBahaya(o, diam ? o.h : q, w === 'katana' ? w : ''), timpa: t === 'k' && !diam && R.tertimpa(o, q), jatuh: r.lompat && r.puncak[1] > R.ATURAN.puncakMaks, tanda: o.tanda }); } }); return o; }
const kenaBenda = (e, B) => { const f = x => -e.a * (x - e.x0) * (x - e.x2), [p, q] = e.d > 0 ? [e.x0, e.sampai] : [e.sampai, e.x0]; for (const [l, r, t] of B) { const a = Math.max(l, p), b = Math.min(r, q); if (a < b && Math.min(f(a), f(b)) < t - 1e-6) return true; } return false; };
const BAIK = { k: ['inti', 'tebas'], x: ['inti', 'badan'], s: ['inti', 'badan'] };
function nilaiSituasi(o, M) { const Q = new Map(), n = { k: 0, x: 0, s: 0 }, V = { k: [], x: [], s: [] };
  const di = o.h, asalBahaya = { k: R.dalamBahaya(o, di, 'katana'), l: R.dalamBahaya(o, di, '') };
  for (const e of o.E) { let j = e.j, x = e.tujuan, b = e.b, timpa = e.timpa, jr = false; if (kenaBenda(e, M.benda)) { j = 'penghalang'; x = di; b = e.t === 'k' ? asalBahaya.k : asalBahaya.l; timpa = false; } else if (e.lompat && x !== di && M.jurang.some(([l, r]) => x > l && x < r)) { jr = true; if (j !== 'inti') j = 'lewat'; }
    if (BAIK[e.t]?.includes(j) && !jr) n[e.t]++; const z = akibat(e.t, { ...e, j, b, timpa }, 0), beri = z.beri + z.tebas * z.dT * G.q; Q.set(`${e.t}${e.i},${e.q}`, { v: beri + z.simpan * 0.75 - (z.balas + z.hindar * (1 - G.q) * o.hit + (jr ? JATUH : 0)) * 1.2, e, j, x, jr }); }
  for (const [k, u] of Q) { const { t, i, q } = u.e, c = (a, b) => Q.get(`${t}${a},${b}`)?.v ?? -5, S = (c(i - 1, q) + c(i + 1, q) + c(i - 2, q) + c(i + 2, q) + c(i, q - 1) + c(i, q + 1) + c(i, q - 2) + c(i, q + 2)) / 8; u.w = G.p * u.v + (1 - G.p) * S; V[t === 'c' ? 's' : t].push(u); }
  const v = {}; for (const w in V) { V[w].sort((a, b) => b.w - a.w); v[w] = V[w].slice(0, G.K).reduce((a, b) => a + b.w, 0) / G.K; } return { n, v, V, unggul: Object.keys(v).sort((a, b) => v[b] - v[a])[0] }; }
const bisaBerdiri = (h, M) => !M.benda.some(([l, r]) => h > l - 0.15 && h < r + 0.15) && !M.jurang.some(([l, r]) => h > l && h < r);
/* musuh yang berdiri atau mendarat di tanah tidak boleh menimpa benda */
const muat = (o, M) => !M.benda.some(([l, r, t]) => { const z = [[o.ke, 0.35]]; if (!o.gerak && o.bayangan.y < 0.1) z.push([o.bayangan.x, 0.35]); return z.some(([x, d]) => x > l - d && x < r + d) && !(o.m && o.bayangan.y > t && !o.gerak); }) ;
function uji(L, M) { const T_ = {}; for (const o of L) { if (!bisaBerdiri(o.h, M) || !muat(o, M)) continue; (T_[o.h] ??= []).push({ o, ...nilaiSituasi(o, M) }); } return T_; }
module.exports = { SEMUA, daftarSituasi, siapkan, nilaiSituasi, uji, bisaBerdiri, muat, kenaBenda, BAIK };

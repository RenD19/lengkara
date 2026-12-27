/* Memilih letak titik lemah tiap serangan supaya tidak ada satu bentuk persamaan (a dan jarak akar) yang kena titik lemah di banyak serangan. */
const R = require('../halaman/aturan.js'), S = R.SERANGAN, OPSI = {
  mark: [[4, 2], [5, 2]], leap: [[2, 3], [2, 4], [3, 3]], volley: [[3, 3], [4, 3, 3.5, 5.5], [4, 4, 3.5, 5.5]], lunge: [[4, 4], [3, 3], [4, 3], [5, 3], [5, 4]],
  crusher: [[2, 4], [3, 3], [2, 3], [4, 4, 6.5, 4.5]], crescent: [[4, 2], [3, 2], [5, 2], [4, 3], [3, 3]] };
const H = -3, ids = Object.keys(OPSI), B = [], data = {};
for (const w of ['katana', 'crossbow', 'staff']) for (const [m, n] of R.NILAI_A) for (let q = 1; q <= 14; q += 0.5) B.push([w, m, n, q]);
for (const id of ids) data[id] = OPSI[id].map(t => { S[id].inti = [t]; const o = R.situasi(id, H, 1); if (!o) { console.log('tidak muat', id, t); return null; } const c = B.map(([w, m, n, q]) => { const x0 = R.asal(w, o), r = R.nilai([-m / n, x0, x0 + q], w, o); return !r.gagal && r.jenis === 'inti' ? 1 : 0; }); const nw = w => B.reduce((s, b, i) => s + (b[0] === w && c[i]), 0); return { t, c, n: ['katana', 'crossbow', 'staff'].map(nw) }; }).filter(Boolean);
for (const id of ids) console.log(id, data[id].map(d => JSON.stringify(d.t) + ':' + d.n).join('  '));
const pas = id => { const L = data[id].filter(d => d.n.every(x => x >= 1)), P = []; for (let i = 0; i < L.length; i++) for (let j = i; j < L.length; j++) if (i < j || L.length === 1) P.push({ t: [L[i].t, L[j].t], c: L[i].c.map((x, k) => x + L[j].c[k]) }); return P; }, P = ids.map(pas); console.log('pasangan', P.map(p => p.length).join());
let best = []; const jum = Array.from({ length: 7 }, () => new Int8Array(B.length));
(function cari(k, pilih) { if (k === 6) { let mk = 0, x2 = 0; for (let i = 0; i < B.length; i++) { const v = jum[6][i]; if (v > mk) mk = v; x2 += v * v; } best.push([mk, x2, pilih.map(p => p.t)]); if (best.length > 3000) best = best.sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 5); return; } for (const p of P[k]) { const a = jum[k], b = jum[k + 1]; for (let i = 0; i < a.length; i++) b[i] = a[i] + p.c[i]; cari(k + 1, [...pilih, p]); } })(0, []);
best.sort((a, b) => a[0] - b[0] || a[1] - b[1]); for (const b of best.slice(0, 4)) console.log(b[0] + '/12', b[1], JSON.stringify(b[2]));

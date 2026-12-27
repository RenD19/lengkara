/* Skema medan Level 1 sampai 4 untuk tingkat Sulit (tiga senjata di semua level). Hanya rancangan; game tidak membacanya.
   kotak = benda padat [kiri, bawah, kanan, atas], jurang = [kiri, kanan] tempat pendekar tidak bisa mendarat. Musuh diam di titik kontak, kotaknya dari hitbox-musuh. */
const fs = require('fs'), path = require('path'), R = require('../halaman/aturan.js');
const { kotakMusuh } = new Function(fs.readFileSync(path.join(__dirname, '../../hitbox-musuh/halaman/hitbox.js'), 'utf8').replace(/if \(typeof module[\s\S]*$/, '') + ';return { kotakMusuh };')();
const D = R.KATANA?.tebas || { daerah: 1.25, dekat: 2.25 }, dlm = (k, x, y) => x >= k[0] && x <= k[2] && y >= k[1] && y <= k[3];
/* Hasil satu persamaan y = -a(x - x0)(x - q). Katana: titik lemah atau mendarat 1,25 sampai 2,25 kotak dari musuh. Crossbow: menyentuh tubuh. Staff: titik puncak di tubuh. */
function nilai(S, w, a, q) {
  const x0 = S.h + (w === 'x' ? 1 : 0), f = x => -a * (x - x0) * (x - q), p = (x0 + q) / 2, K = kotakMusuh(S.m, S.e[0], S.e[1], -1), h = { x0, a, q, p, kena: false };
  if (q - x0 < 1) return null; if (w !== 'x' && f(p) > 6.4) return { ...h, akhir: x0, sebab: 'tinggi' };
  const sampai = w === 's' ? p : q; for (let x = x0 + 0.01; x <= sampai + 1e-9; x += 0.01) { const y = f(x);
    if (S.kotak.some(k => dlm(k, x, y))) return { ...h, akhir: x, sebab: 'benda' };
    if (w !== 's' && K.kebal.some(k => dlm(k, x, y)) && !K.badan.some(k => dlm(k, x, y))) return { ...h, akhir: x, sebab: 'perisai' };
    if (w === 'x' && K.badan.some(k => dlm(k, x, y))) return { ...h, akhir: x, kena: true, inti: K.inti.some(k => { for (let u = x; u < x + 1.5; u += 0.02) if (dlm(k, u, f(u))) return true; return false; }) };
    if (w === 'k' && K.inti.some(k => dlm(k, x, y))) return { ...h, akhir: x, kena: true, inti: true }; }
  if (w === 's') return { ...h, akhir: p, kena: K.badan.some(k => dlm(k, p, f(p))), inti: K.inti.some(k => dlm(k, p, f(p))), sebab: 'puncak' };
  if (w === 'x') return { ...h, akhir: q, sebab: 'meleset' };
  const d = Math.abs(q - S.e[0]), jurang = S.jurang.some(([l, r]) => q > l && q < r); return { ...h, akhir: q, kena: !jurang && d >= 1.25 && d <= 2.25, sebab: jurang ? 'jurang' : 'mendarat', tebas: true };
}
function hitung(S) { const n = { k: 0, x: 0, s: 0 }, L = { k: [], x: [], s: [] }; for (const w in n) for (const [a, b] of R.NILAI_A) for (let q = S.h + 2; q <= 11; q++) { const r = nilai(S, w, a / b, q); if (!r) continue; r.m = [a, b]; L[w].push(r); if (r.kena) n[w]++; } return { n, L }; }
const datar = S => hitung({ ...S, kotak: [], jurang: [] }).n;
module.exports = { nilai, hitung, datar, kotakMusuh };

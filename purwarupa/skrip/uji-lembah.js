/* node uji-lembah.js [id serangan ...] : mencoba serangan lewat bawah tanah (a > 0) dengan persamaan wajar di semua situasi.
   Per senjata: berapa persen persamaan yang kena, ada tidaknya jawaban titik lemah di tiap situasi, a terbesar yang masih menang, dan satu lintasan yang terlalu sering berhasil. */
const R = require('../halaman/aturan.js'), W = ['katana', 'crossbow', 'staff'], NA = [...R.NILAI_A, [4, 1], [5, 1], [6, 1], [8, 1], [10, 1], [20, 1], [50, 1], [99, 1]], YP = [-6, -5, -4, -3, -2.5, -2, -1.5, -1, -0.5, 0, 0.25, 0.5, 0.75];
const arg = process.argv.slice(2), T = {}, pola = {}, kosong = {}; let geser = 0, situasi = 0;
for (const id in R.SERANGAN) if (id !== 'boneka' && (!arg.length || arg.includes(id))) for (let h = -12; h <= 12; h++) for (const s of [1, -1]) for (let v = 0; v < R.SERANGAN[id].inti.length; v++) { const o = R.situasi(id, h, s, v); if (!R.adil(o)) continue; situasi++;
  for (const w of W) { const t = T[w] = T[w] || { n: 0, inti: 0, badan: 0, lain: {}, ada: 0, sit: 0, curam: 0 }, x0 = R.asal(w, o); let ni = 0; t.sit++;
    const P = w === 'staff' ? YP.flatMap(y => Array.from({ length: 21 }, (_, i) => h - 10 + i).filter(x => x !== x0).map(x => [(1 - y) / (x - x0) ** 2, x, y])) : NA.flatMap(([m, n]) => Array.from({ length: 33 }, (_, i) => h - 8 + i / 2).filter(q => q !== x0).map(q => [m / n, x0, q]));
    for (const L of P) { const r = R.nilai(L, w, o); if (r.gagal) { t.lain[r.gagal] = (t.lain[r.gagal] || 0) + 1; continue; } t.n++; const bayang = ['inti', 'badan'].includes(r.jenis), J = R.jadwalLembah(r, w, o); if (r.jenis === 'inti') { t.inti++; ni++; if (L[0] >= 4) t.curam++; } if (r.jenis === 'badan') t.badan++; 
      if (bayang) { const z = R.letakRaja(o, J.kontak - J.raja), k = R.letakLembah(r, (J.kontak - J.mulai) / J.cepat); if (Math.hypot(z.x - o.bayangan.x, z.y - o.bayangan.y) > 1e-6 || Math.hypot(k[0] - r.x, k[1] - r.y) > 0.03) geser++; }
      const kk = `${w} a=${+L[0].toFixed(3)} ${w === 'staff' ? 'puncak' : 'akar'} ${(L[1 + (w !== 'staff')] - x0) * s}${w === 'staff' ? ' yp=' + L[2] : ''}`, g = pola[kk] = pola[kk] || [0, 0, 0]; g[0]++; g[1] += r.jenis === 'inti'; g[2] += r.jenis === 'badan'; }
    if (ni) t.ada++; else kosong[`${id}/${v} ${w}`] = (kosong[`${id}/${v} ${w}`] || 0) + 1; } }
console.log('situasi', situasi, 'kontak tidak selaras', geser);
for (const w of W) { const t = T[w]; console.log(w.padEnd(9), 'titik lemah', (100 * t.inti / t.n).toFixed(1) + '%', 'tubuh', (100 * t.badan / t.n).toFixed(1) + '%', '| situasi dengan jawaban titik lemah', t.ada + '/' + t.sit, '| titik lemah dengan a >= 4:', t.curam, '| tidak berangkat', JSON.stringify(t.lain)); }
console.log('tanpa jawaban titik lemah di antara persamaan yang dicoba:', JSON.stringify(kosong));
for (const w of W) console.log(Object.entries(pola).filter(([k, g]) => k.startsWith(w) && g[0] > 60).map(([k, g]) => [k, g[0], +(g[1] / g[0]).toFixed(2), +((g[1] + g[2]) / g[0]).toFixed(2)]).sort((a, b) => b[2] - a[2]).slice(0, 4));

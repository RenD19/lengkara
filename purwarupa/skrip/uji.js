/* node uji.js : mencoba semua persamaan wajar di semua situasi. */
const R = require('../halaman/aturan.js'), { ATURAN: A, POSE } = R, W = ['katana', 'crossbow', 'staff'];
const BATAS = +(process.env.BATAS || 12), arg = process.argv.slice(2);   // node uji.js [id serangan ...] : hanya serangan itu
const semua = []; for (const id in R.SERANGAN) if (arg.length ? arg.includes(id) : R.levelFase(R.SERANGAN[id].fase) < 4)   /* Level 4: uji-level4.js */
  for (let h = -BATAS; h <= BATAS; h++) for (const s of [1, -1]) for (let v = 0; v < R.SERANGAN[id].inti.length; v++) for (const kk of R.SERANGAN[id].kaki || [0]) { const o = R.situasi(id, h, s, v, null, kk); if (R.adil(o)) semua.push([id, h, s, v, o, kk]); }
console.log('situasi:', semua.length);
for (const h of [-5,-4,-3,-2,-1,0]) console.log('h', h, Object.keys(R.SERANGAN).filter(id => [1, -1].some(s => (R.SERANGAN[id].kaki || [0]).some(kk => R.situasi(id, h, s, 0, null, kk)))).join(' '));
const T = {}, ganda = {}; let min = 1e9;
for (const [id, h, s, v, o, kk] of semua) for (const w of W) {
  const Q = Array.from({ length: 33 }, (_, i) => h - 8 + i / 2).filter(x => Math.abs(x) <= 12.5), QS = Array.from({ length: 21 }, (_, i) => h - 10 + i), x0 = R.asal(w, o), k = `${id}/${v}${o.puncakan ? '@' + kk : ''} ${w}`, t = T[k] = T[k] || { n: 0, inti: 0, badan: 0, sit: 0, minInti: 1e9, minBadan: 1e9, aman: 0, tabrak: 0, lewat: 0, dini: 0, geser: 0 }; t.sit++; let ni = 0, nb = 0;
  for (const [m, n, p, q] of R.pakaiPuncak(w, o) ? (o.puncakan ? R.pilihanYp(R.tinggiAsal(w, o)) : R.NILAI_YP).flatMap(yp => QS.map(xp => xp === x0 ? null : [...(R.aPuncak(xp, yp, x0, R.tinggiAsal(w, o)) || []), xp, yp])).filter(z => z && z.length === 4) : R.NILAI_A.flatMap(([m, n]) => Q.map(q => [m, n, x0, q]))) { if (!R.pakaiPuncak(w, o) && q === x0) continue; const r = R.nilai([-m / n, p, q], w, o); if (r.gagal) continue; t.n++;
    if (r.jenis === 'inti') { t.inti++; ni++; } else if (r.jenis === 'badan') { t.badan++; nb++; }
    const kena = r.jenis === 'inti' || r.jenis === 'badan'; if (kena && !R.dalamBahaya(o, r.lompat ? r.x2 : o.h)) t.aman++;
    { const key = `${w} ${m}/${n} ${(R.pakaiPuncak(w, o) ? 2 * (p - x0) : q - x0) * s}`; const G = ganda[key] = ganda[key] || [0, 0, 0]; G[0]++; if (kena) { G[1]++; if (!R.dalamBahaya(o, r.lompat ? r.x2 : o.h)) G[2]++; } }
    const kenaBayangan = kena, J = R.jadwal(r, w, o); if (r.serempet) t.tabrak++; if (r.jenis === 'lewat') t.lewat++;
    if (kenaBayangan) { const z = R.letakRaja(o, J.kontak - J.raja), c = R.waktu(r, w), xp = r.x0 + r.d * Math.abs(r.x2 - r.x0) * (J.kontak - J.mulai) / c.total; if (Math.hypot(z.x - o.bayangan.x, z.y - o.bayangan.y) > 1e-6 || z.pose !== o.bayangan.pose || Math.abs(xp - r.x) > 1e-6) t.geser++; }
  }
  t.minInti = Math.min(t.minInti, ni); t.minBadan = Math.min(t.minBadan, nb);
}
console.log('serangan senjata          inti%  badan% | min inti/badan per situasi | kena&aman% | serempet/lewat | tidak selaras');
for (const k in T) { const t = T[k], p = x => (100 * x / t.n).toFixed(0).padStart(4); console.log(k.padEnd(24), p(t.inti), p(t.badan), ' |', String(t.minInti).padStart(3), String(t.minBadan).padStart(4), ' |', p(t.aman), ' |', t.tabrak + '/' + t.lewat, '|', t.geser); }
const G = Object.entries(ganda).filter(([, g]) => g[0] >= 20).map(([k, g]) => [k, g[0], +(g[1] / g[0]).toFixed(2), +(g[2] / g[0]).toFixed(2)]).sort((a, b) => b[3] - a[3]).slice(0, 5); console.log('bentuk yang sama [situasi yang muat, bagian kena, bagian kena+aman]:', G);
let gagal = 0; for (const [id, h, s, v, o] of semua) for (const w of W) for (const b of ['a', 'x2']) { const p = R.pandu(o, w, b); if (!p) { gagal++; console.log('pandu kosong', id, h, s, v, w, b); } } console.log('pandu gagal', gagal);

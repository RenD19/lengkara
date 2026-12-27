/* Uji lima medan tetap: tempat unggul, senjata ketiga, jumlah lompatan, dan apakah menetap di satu tempat lebih untung. node uji-tetap.js [level] */
const Z = require('./medan-tetap.js'), { akibat } = require('./seimbang.js'), G = { p: 0.6, q: 0.75 }, NAMA = { k: 'katana', x: 'crossbow', s: 'staff' };
const MEDAN = {
  1: { benda: [[-2.8, -2.2, 0.8], [-1.8, -1.2, 0.8], [2.2, 2.8, 0.8], [3.2, 3.8, 0.8]], jurang: [] },
  2: { benda: [[-2.8, -2.2, 0.8], [-1.8, -1.2, 0.8], [0.2, 0.8, 0.8], [2.2, 2.8, 0.8]], jurang: [] },
  3: { benda: [[-2.8, -2.2, 1.5], [2.2, 2.8, 0.8], [3.2, 3.8, 0.8]], jurang: [] },
  '4a': { benda: [[-3.8, -3.2, 0.8], [-2.8, -2.2, 0.8], [2.2, 2.8, 0.8], [3.2, 3.8, 0.8]], jurang: [] },
  '4b': { benda: [[-2.8, -2.2, 0.8], [1.2, 1.8, 0.8], [2.2, 2.8, 1.5]], jurang: [[-9, -4.6], [-2.4, -1.1], [1.1, 2.4], [4.6, 9]] },
};
function siap(lv) { const M = MEDAN[lv], T = Z.uji(Z.daftarSituasi(lv).map(Z.siapkan), M), P = {};
  for (const h in T) { const r = T[h], rt = w => r.reduce((a, z) => a + z.v[w], 0) / r.length; P[h] = { n: r.length, menang: Object.fromEntries(['k', 'x', 's'].map(w => [w, r.filter(z => z.unggul === w).length / r.length])), v: { k: rt('k'), x: rt('x'), s: rt('s') }, nol: Object.fromEntries(['k', 'x', 's'].map(w => [w, r.filter(z => !z.n[w]).length])) }; }
  return { M, T, P }; }
/* Lompatan paling sedikit dari tiap tempat ke tujuan: katana (atau Charge) di sembarang situasi, tanpa menabrak benda, jurang, atau tertimpa. */
function lompatan(T, tujuan) { const J = { [tujuan]: 0 }; for (let k = 1; k < 9; k++) for (const h in T) if (J[h] === undefined && T[h].some(z => [...z.V.k, ...z.V.s].some(u => u.e.lompat && u.j !== 'penghalang' && u.j !== 'badan' && !u.jr && !u.e.timpa && !u.e.jatuh && u.x !== +h && J[u.x] === k - 1))) J[h] = k; return J; }
const ac = L => L[Math.floor(Math.random() * L.length)];
/* gaya: diam = tidak pernah melompat; bebas = pilihan terbaik giliran itu; dorong = sesudah 2 giliran di tempat yang sama pendekar terdorong 2 kotak menjauhi musuh */
function tarung(T, gaya, h0, dorong) { let raja = 280, h = h0, s = 1, g = 0, luka = 0, tetap = 0, sama = 0; const pk = { k: 0, x: 0, s: 0 };
  while (raja > 0 && g < 80) { const r = T[h] || [], c = r.filter(z => z.o.s === s), z = ac(c.length ? c : r); if (!z) return null; g++;
    let L = [...z.V.k, ...z.V.x, ...z.V.s]; if (gaya === 'diam') L = L.filter(u => !u.e.lompat); L = L.filter(u => T[u.x]).sort((a, b) => b.w - a.w).slice(0, 8); let u = ac(L); pk[u.e.t === 'c' ? 's' : u.e.t]++;
    if (Math.random() > G.p) { const S = [...z.V.k, ...z.V.x, ...z.V.s].filter(q => q.e.t === u.e.t && Math.abs(q.e.i - u.e.i) + Math.abs(q.e.q - u.e.q) <= 2 && T[q.x]); u = ac(S); }
    const a = akibat(u.e.t, { ...u.e, j: u.j, b: u.x === h ? z.o.bahaya.some(([p, q]) => h > p && h < q) : u.e.b, timpa: u.e.timpa && u.x !== h }, 0); raja -= a.beri; for (let i = 0; i < a.tebas; i++) if (Math.random() < G.q) raja -= a.dT; luka += a.balas + (u.jr ? 20 : 0); for (let i = 0; i < a.hindar; i++) if (Math.random() > G.q) luka += z.o.hit;
    const h1 = u.x; if (h1 === h) { tetap++; sama++; } else sama = 0; h = h1; s = Math.sign(z.o.ke - h) || s;
    if (dorong && sama >= 2) { for (const d of [2, 1, 3]) if (T[h - s * d]) { h -= s * d; sama = 0; break; } if (sama) for (const d of [2, 1, 3]) if (T[h + s * d]) { h += s * d; sama = 0; break; } } }
  return { g, luka, tetap: tetap / g, pk }; }
function rata(T, gaya, h, dorong, N = 1500) { const o = { g: 0, luka: 0, tetap: 0, k: 0, x: 0, s: 0 }; for (let i = 0; i < N; i++) { const r = tarung(T, gaya, h, dorong); o.g += r.g / N; o.luka += r.luka / N; o.tetap += r.tetap / N; for (const w in r.pk) o[w] += r.pk[w] / r.g / N; } return o; }
module.exports = { MEDAN, siap, lompatan, rata };
if (require.main === module) for (const lv of process.argv[2] ? [process.argv[2]] : Object.keys(MEDAN)) { const { M, T, P } = siap(lv), f = o => `giliran ${o.g.toFixed(1)} luka ${o.luka.toFixed(0)} tetap ${Math.round(o.tetap * 100)}% k/x/s ${['k', 'x', 's'].map(w => Math.round(o[w] * 100)).join('/')}`; console.log('=== Level', lv, JSON.stringify(M));
  for (const h of Object.keys(P).map(Number).sort((a, b) => a - b)) { const p = P[h]; console.log(String(h).padStart(3), 'situasi', p.n, 'menang%', ['k', 'x', 's'].map(w => Math.round(p.menang[w] * 100)).join('/'), 'nilai', ['k', 'x', 's'].map(w => p.v[w].toFixed(0)).join('/'), 'nol', ['k', 'x', 's'].map(w => p.nol[w]).join('/')); }
  const H = Object.keys(P).map(Number), top = w => H.filter(h => P[h].n >= 4).sort((a, b) => P[b].menang[w] - P[a].menang[w] || P[b].v[w] - P[a].v[w])[0]; for (const w of ['k', 'x', 's']) { const t = top(w), J = lompatan(T, t); console.log('tempat', NAMA[w], t, 'lompatan dari', H.sort((a, b) => a - b).map(h => `${h}:${J[h] ?? '-'}`).join(' ')); }
  const di = H.filter(h => T[h].length >= 4).map(h => [h, rata(T, 'diam', h, false, 600)]).sort((a, b) => a[1].g - b[1].g); console.log('diam terbaik', di.slice(0, 2).map(([h, o]) => h + ': ' + f(o)).join(' | ')); console.log('bebas', f(rata(T, 'bebas', -4, false))); for (const [h, o] of di.slice(-1)) console.log('diam terburuk', h + ': ' + f(o)); console.log('diam + dorong', f(rata(T, 'diam', di[0][0], true))); console.log('bebas + dorong', f(rata(T, 'bebas', -4, true))); }

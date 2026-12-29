/* ULTIMATE tiap senjata (KEPUTUSAN j 2026-12-29): katana Meteor Parabola, crossbow Comet Bolt, staff Twin Meteor.
   Musuh bergerak ke bayangannya, dibekukan di sana dalam SATU impact frame (juga di udara), lalu serangan utama menempuh persamaan siswa sampai titik kena.
   Berkas ini hanya gambar dan tempo SAMPAI titik kena. Damage, combo, jatuhnya musuh, dan pendaratan tetap di main() (duel.js). Tempo di ATURAN.ultimateTempo. */
'use strict';
const { ULTIMATE, ULT_AKTIF } = (() => {
Object.assign(ST, { uMaju: hero192('dash-maju'), uTebas: hero192('dash-tebas'), uCharge: hero192('charge'), uBekas: { f: 'bekas-tebasan', w: 241, h: 120, ax: 120, ay: 62 }, uAura: { f: 'aura-3', w: 256, h: 200, ax: 128, ay: 186 }, uApi: { f: 'tebasan-api', w: 88, h: 88, ax: 41, ay: 44 } });   // uApi = tebasan terakhir Meteor Flame (gambar j 2026-12-29), 6 gambar: 1 menyala, 2-3 penuh, 4-6 padam
for (const k of ['uMaju', 'uTebas', 'uCharge', 'uBekas', 'uAura', 'uApi']) ST[k].img = muat(ST[k].f);
const T_ULT = ATURAN.ultimateTempo;
const EMAS_ = ['#fffceb', '#ffd66e', '#de9632'], BIRU_ = ['#f2fbff', '#8fdcff', '#3f7fd0'];
const V_ = { aktif: false, belakang: [], depan: [], impact: null, sembunyi: false, beku: 0, pita: [], pita2: [] };
const lerp_ = (a, b, u) => a + (b - a) * u, jp = (u, a = 0, b = 1) => Math.max(a, Math.min(b, u)), keluar_ = u => 1 - (1 - u) ** 3, masuk_ = u => u * u;
/* ---------- bentuk ---------- */
function sabet(x1, y1, x2, y2, tebal, isi, tepi, tumbuh = 1, susut = 0, lengkung = 0) {   // garis tebasan meruncing, koordinat kotak
  const X1 = SX(x1), Y1 = SY(y1), X2 = SX(x2), Y2 = SY(y2), L = Math.hypot(X2 - X1, Y2 - Y1) || 1, nx = -(Y2 - Y1) / L, ny = (X2 - X1) / L, a = [], b = [];
  for (let j = 0; j <= 30; j++) { const u = (susut / 2 + j / 30 * (1 - susut)) * tumbuh, s = tebal * S / U * Math.sin(jp(j / 30) * Math.PI) ** 0.7, m = lengkung * S * Math.sin(u * Math.PI), x = X1 + (X2 - X1) * u + nx * m, y = Y1 + (Y2 - Y1) * u + ny * m; a.push([x + nx * s, y + ny * s]); b.push([x - nx * s * .6, y - ny * s * .6]); }
  g.beginPath(); a.concat(b.reverse()).forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); if (tepi) { g.strokeStyle = tepi; g.lineWidth = px(3); g.stroke(); } g.fillStyle = isi; g.fill();
}
function sinar(x, y, warna, n = 40, r0 = 1.5, benih = 3) { const X = SX(x), Y = SY(y), R = Math.max(W, H) * 1.5; g.fillStyle = warna; let s = benih; for (let j = 0; j < n; j++) { s = (s * 9301 + 49297) % 233280; const q = s / 233280, a = 2 * Math.PI * j / n + (q - .5) * .12, r = (r0 + q * 1.1) * S, w = (.5 + q) * S * .32; g.beginPath(); g.moveTo(X + Math.cos(a) * r, Y + Math.sin(a) * r); g.lineTo(X + Math.cos(a) * R + Math.sin(a) * w, Y + Math.sin(a) * R - Math.cos(a) * w); g.lineTo(X + Math.cos(a) * R - Math.sin(a) * w, Y + Math.sin(a) * R + Math.cos(a) * w); g.fill(); } }
/* Siluet satu pose saja. Mewarnai seluruh lembar sprite musuh memakan belasan MB per warna, terlalu berat untuk ponsel. */
const kainSiluet = document.createElement('canvas');
function siluetSatu(k, f, x, y, o, w) { const s = ST[k], im = s.img; if (!(im.naturalWidth || im.width)) return; const c = kainSiluet, q = c.getContext('2d'); c.width = s.w; c.height = s.h; q.drawImage(im, f * s.w, 0, s.w, s.h, 0, 0, s.w, s.h); q.globalCompositeOperation = 'source-in'; q.fillStyle = w; q.fillRect(0, 0, s.w, s.h); ST.siluetUlt = { ...s, img: c, balik: s.balik, ax: s.axf && s.axf[f] || s.ax, ay: s.ayf && s.ayf[f] || s.ay, axf: null, ayf: null }; tempelAsli('siluetUlt', 0, x, y, o); }
const siluetRaja = w => siluetSatu(G.raja.s, G.raja.f, G.raja.x, G.raja.y, { arah: G.raja.arah }, w);
const siluetHero = (w, h = G.hero) => siluetSatu(h.s, h.f, h.x, h.y, { arah: h.arah, putar: h.putar }, w);
function balikWarna(fn) { g.save(); g.globalCompositeOperation = 'difference'; fn('#ffffff'); g.restore(); }   // tebasan memotong siluet: putih di badan hitam, hitam di latar putih
function pita(P, C, lama) { const Q = P.filter(p => G.t - p.t < lama); if (Q.length < 2) return; for (const [w, c] of [[1, C[2]], [.66, C[1]], [.3, C[0]]]) { g.fillStyle = c; g.beginPath(); const n = Q.length, atas = [], bawah = []; Q.forEach((p, i) => { const u = i / (n - 1), s = p.w * w * u; atas.push([SX(p.x) + p.nx * s * S, SY(p.y) + p.ny * s * S]); bawah.push([SX(p.x) - p.nx * s * S, SY(p.y) - p.ny * s * S]); }); atas.concat(bawah.reverse()).forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill(); } }
function titikPita(P, r, x, w = .3, dy = .75, arah = r.d) { const m = (r.f(x + .01) - r.f(x - .01)) / .02, q = Math.hypot(1, m), y = Math.max(0, r.f(x)) + dy; P.push({ x, y, nx: m / q, ny: 1 / q, w, t: G.t }); }
const efekHidup = (L, fn, ms) => { const e = { t0: G.t, ms, fn }; L.push(e); return e; };
const jalankan = L => { for (const e of L) { const t = G.t - e.t0; if (t >= 0 && t < e.ms) { g.save(); e.fn(t, t / e.ms); g.restore(); } } };
function impact(ms, fn) { const I = V_.impact = { t0: G.t, ms, fn }; return jeda(ms).then(() => { if (V_.impact === I) V_.impact = null; }); }
const debu_ = (x, k = 1.1, y = G.hero.dasar) => G.fx.push({ s: 'debu', f: [8, 9, 10, 11], d: 80, x, y, t0: G.t, skala: k });
const serpih = (x, y, n = 26, C = EMAS_, k = 1) => efekHidup(V_.depan, t => { for (let i = 0; i < n; i++) { const a = i * 2.4, v = (1.6 + (i * 37 % 10) / 4) * k, s = t / 1000, hidup = .45 + (i * 13 % 10) / 25, u = s / hidup; if (u >= 1) continue; const q = Math.ceil(px(4) * (1 - u)); g.fillStyle = C[i % 3]; g.fillRect(SX(x + Math.cos(a) * v * s), SY(y + (Math.sin(a) * v + 1) * s - 4 * s * s), q, q); } }, 900);

/* ---------- lapisan gambar ---------- */

/* ---------- lapisan gambar: hanya aktif selama ULTIMATE ---------- */
const tempelAsli = tempel; tempel = function (k, f, x, y, o = {}) { if (V_.aktif && !V_.gambarSendiri && !o.warna && x === G.hero.x && y === G.hero.y && k !== G.raja.s) { V_.gambarSendiri = true; jalankan(V_.belakang); pita(V_.pita, EMAS_, V_.lamaPita || 200); pita(V_.pita2, BIRU_, V_.lamaPita || 200); if (!V_.sembunyi) tempelAsli(k, f, x, y, { ...o, putar: G.hero.putar }); V_.gambarSendiri = false; return; } return tempelAsli(k, f, x, y, o); };
const gambarAsli = gambar; gambar = function () {
  if (V_.aktif && V_.tutup !== null && G.t > V_.tutup) V_.aktif = false; if (!V_.aktif) return gambarAsli(); gambarAsli(); V_.gambarSendiri = true; g.save(); jalankan(V_.depan); g.restore(); for (const a of G.angka) { const u = (G.t - a.t0) / 1100; if (u >= 0 && u < 1) { g.globalAlpha = Math.min(1, (1 - u) * 3); teks(a.n, SX(a.x), SY(a.y) - u * px(34), a.w, a.b || 24); g.globalAlpha = 1; } }   // angka damage selalu di atas efek
  const I = V_.impact; if (I && G.t - I.t0 < I.ms) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); I.fn(G.t - I.t0, (G.t - I.t0) / I.ms); g.restore(); } V_.gambarSendiri = false;
};
function bersih() { Object.assign(V_, { aktif: true, tutup: null, belakang: [], depan: [], impact: null, sembunyi: false, pita: [], pita2: [], lamaPita: 200 }); }


/* ---------- bagian bersama ---------- */
const garisLantai = () => { if (!G.tebing.length && !PULAU_()) g.fillRect(0, SY(0), W, px(3)); }, PULAU_ = () => G.o?.pulau;
const kurvaKe = (r, x, w) => { G.kurva = { f: r.f, a: r.x0, b: x, w }; };
const impactKena = (r, tebasan) => impact(T_ULT.kena.reduce((a, b) => a + b), t => { const s = t < T_ULT.kena[0] ? 0 : t < T_ULT.kena[0] + T_ULT.kena[1] ? 1 : 2, [bg, fg] = [['#ffffff', '#000000'], ['#160b14', '#fff4e0'], ['#2a170d', '#ffce5a']][s]; g.fillStyle = bg; g.fillRect(0, 0, W, H); sinar(r.x, r.y, s ? fg + '' : fg, 40, 2.6 + s * .5, 3 + s); siluetRaja(fg); if (!V_.sembunyi) siluetHero(fg); tebasan('#c8141e', s, t); });
const pusatBadan = o => { const B = o.badan, a = Math.min(...B.map(k => k[0])), b = Math.max(...B.map(k => k[2])), c = Math.min(...B.map(k => k[1])), d = Math.max(...B.map(k => k[3])); return [(a + b) / 2, (c + d) / 2]; };
const sudutDi = (r, x, d) => Math.atan2(-(r.f(x + d * .02) - r.f(x - d * .02)), d * .04);
const baut_ = (x, y, a, skala, o = {}) => tempel('bautBiru', Math.floor(G.t / 80) % 4, x, y, { putar: a, skala, ...o });
const cahaya_ = (x, y, R, c, a = 1) => { const X = SX(x), Y = SY(y), z = R * S, q = g.createRadialGradient(X, Y, 0, X, Y, z); q.addColorStop(0, c); q.addColorStop(1, c.slice(0, 7) + '00'); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; g.fillStyle = q; g.fillRect(X - z, Y - z, 2 * z, 2 * z); g.restore(); };
const lingkar_ = (x, y, R, tebal, c, a = 1, gelap = true) => { if (R <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; for (const [w, k] of gelap ? [[tebal + 3, '#150b1b'], [tebal, c]] : [[tebal, c]]) { g.strokeStyle = k; g.lineWidth = px(w); g.beginPath(); g.arc(SX(x), SY(y), R * S, 0, 7); g.stroke(); } g.restore(); };
/* ekor cahaya sepanjang lintasan dari x mundur sejauh p kotak */
function ekor_(r, x0, x, p, tebal, C = BIRU_) { const d = Math.sign(x - x0); if (!d) return; for (const [w, c] of [[1, C[2]], [.62, C[1]], [.28, C[0]]]) { const a = [], b = []; for (let i = 0; i <= 22; i++) { const u = i / 22, xi = x - d * Math.min(p, Math.abs(x - x0)) * u, m = (r.f(xi + .01) - r.f(xi - .01)) / .02, q = Math.hypot(1, m), t = tebal * w * (1 - u) * S; a.push([SX(xi) + m / q * t, SY(r.f(xi)) + t / q]); b.push([SX(xi) - m / q * t, SY(r.f(xi)) - t / q]); } g.fillStyle = c; g.beginPath(); a.concat(b.reverse()).forEach(([X, Y], i) => i ? g.lineTo(X, Y) : g.moveTo(X, Y)); g.fill(); } }
/* Pembuka: aura, musuh tiba di bayangan tepat saat dikunci */
async function kunci(r, staff) {
  bersih(); const o = r.o, dasar = G.hero.dasar, h = G.hero, k = G.raja, d = r.d, taruh = t => { const z = letakRaja(o, t); k.x = z.x; k.y = z.y; pasang(z.pose); }, tiba = o.gerak ? waktuRaja(o) : 0, ms = Math.max(T_ULT.charge, tiba) + 60; G.judul = null; h.arah = d; h.s = staff ? 'rapal' : 'panah'; h.f = 1;
  efekHidup(V_.belakang, t => { g.globalAlpha = jp(t / 120); tempel('uAura', Math.floor(t / 70) % 4, h.x, dasar, { skala: lerp_(.7, 1.05, jp(t / ms)) }); }, ms); if (staff) efekHidup(V_.depan, t => ProyektilVertex.gambar(g, { W, H, S, OX, OY }, G.t, { kumpul: { x: r.x0, y: r.f(r.x0), L: 6, u: jp(t / ms) } }), ms);
  await gerak(ms, (_, t) => taruh(t - ms + tiba)); taruh(tiba); h.f = 2; const [cx, cy] = pusatBadan(o), T = 2 * T_ULT.tebas + T_ULT.tahan; G.goyang = G.t + T + 90; let lepas = null; const q = [.42, -.42];
  if (staff) {
    await impact(T, t => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.fillStyle = '#000000'; garisLantai(); siluetRaja('#000000'); siluetHero('#000000'); const u = keluar_(jp(t / 180)); balikWarna(w => { g.strokeStyle = w; for (const [R, z] of [[2.1, 9], [1.55, 4]]) { g.lineWidth = px(z); g.beginPath(); g.arc(SX(cx), SY(cy), lerp_(R * 3, R, u) * S, 0, 7); g.stroke(); } }); if (u > .9) { g.fillStyle = '#c8141e'; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + t / 900; g.beginPath(); g.arc(SX(cx) + Math.cos(a) * 1.82 * S, SY(cy) + Math.sin(a) * 1.82 * S, px(6), 0, 7); g.fill(); } } });
    efekHidup(V_.depan, t => { const a = lepas === null ? 1 : jp(1 - (G.t - lepas) / 160); if (a <= 0) return; lingkar_(cx, cy, 2.1, 3.5, '#ffd66e', a); lingkar_(cx, cy, 1.55, 2, '#fffceb', a); for (let i = 0; i < 6; i++) { const b = i * Math.PI / 3 + t / 700; g.save(); g.globalAlpha = a; g.translate(SX(cx) + Math.cos(b) * 1.82 * S, SY(cy) + Math.sin(b) * 1.82 * S); g.rotate(b + Math.PI / 4); for (const [z, c] of [[9, '#150b1b'], [6, '#ffd23c']]) { g.fillStyle = c; g.fillRect(-px(z) / 2, -px(z) / 2, px(z), px(z)); } g.restore(); } }, 6000);
  } else {
    const letak = (i, u) => { const L = lerp_(5.5, .15, u); return [cx - d * Math.cos(q[i]) * L, cy - Math.sin(q[i]) * L, d > 0 ? -q[i] : Math.PI + q[i]]; };
    await impact(T, t => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.fillStyle = '#000000'; garisLantai(); siluetRaja('#000000'); siluetHero('#000000'); for (const i of [0, 1]) { const u = keluar_(jp((t - i * T_ULT.tebas) / T_ULT.tebas)); if (!u) continue; const [x, y, a] = letak(i, u), [X0, Y0] = letak(i, 0); balikWarna(w => { sabet(X0, Y0, x, y, 5, w); baut_(x, y, a, 2.1, { warna: w }); }); } if (t > 2 * T_ULT.tebas) { g.fillStyle = '#c8141e'; const z = S * .4; g.beginPath(); for (let i = 0; i < 8; i++) { const e = i % 2 ? .28 : 1, c = i * Math.PI / 4; g.lineTo(SX(cx) + Math.cos(c) * z * e, SY(cy) + Math.sin(c) * z * e); } g.fill(); } });
    efekHidup(V_.depan, t => { const a = lepas === null ? 1 : jp(1 - (G.t - lepas) / 160); if (a <= 0) return; for (const i of [0, 1]) { const [x, y, p] = letak(i, 1); baut_(x, y, p + .1 * Math.sin(t / 18) * jp(1 - t / 220), 1.7, { alpha: a }); } }, 6000);
  }
  serpih(cx, cy, 18, staff ? EMAS_ : BIRU_, .8); h.f = 0; await jeda(260); return { cx, cy, lepas: () => { lepas = G.t; } };
}
/* ledakan kristal biru melingkar di titik kena */
const ledakBiru = (x, y, R = 2) => { efekHidup(V_.depan, t => { const u = jp(t / 620), v = keluar_(u); cahaya_(x, y, R * 1.5, '#6fc8ffc0', 1 - u); if (u < .35) { g.fillStyle = '#f2fbff'; g.beginPath(); g.arc(SX(x), SY(y), S * R * .5 * (1 - u / .35), 0, 7); g.fill(); } lingkar_(x, y, R * v, 5 * (1 - u) + 1, '#f2fbff', 1 - u, false); lingkar_(x, y, R * .68 * v, 3, '#8fdcff', 1 - u, false); }, 620); G.fx.push({ s: 'bautBiru', f: [8, 9, 10, 11], d: 80, x, y, t0: G.t, skala: 3 }); };
const cincinMerah = r => impactKena(r, (w, s) => { g.strokeStyle = '#c8141e'; for (const [R, z] of [[1.7, 11], [2.5, 5], [3.4, 3]]) { g.lineWidth = px(z); g.beginPath(); g.arc(SX(r.h), SY(r.k), (R + s * .22) * S, 0, 7); g.stroke(); } });

/* ===== KATANA: METEOR PARABOLA ===== */
async function meteorParabola(r) {
  bersih(); const o = r.o, h = G.hero, k = G.raja, d = r.d, A_ = r.x0, y0 = h.dasar, T = T_ULT, taruh = t => { const z = letakRaja(o, t); k.x = z.x; k.y = z.y; pasang(z.pose); }, tiba = o.gerak ? waktuRaja(o) : 0, ms = Math.max(T.charge, tiba), mulai = ms + T.terjang;
  h.arah = d; h.s = 'uCharge'; efekHidup(V_.belakang, t => { g.globalAlpha = jp(t / 120); tempel('uAura', Math.floor(t / 70) % 4, h.x, y0, { skala: lerp_(.7, 1.1, jp(t / ms)) }); }, ms);
  await gerak(ms, (u, t) => { h.f = Math.floor(u * 7.9) % 4; taruh(t - mulai + tiba); }); h.s = 'uMaju'; h.f = 1; debu_(A_, 1.4); await gerak(T.terjang, (u, t) => { h.x = lerp_(A_, A_ + d * .7, u); taruh(t - T.terjang + tiba); }); taruh(tiba);
  const [cx, cy] = pusatBadan(o), L = 3, n = cy > 1.7 ? .95 : .85, S1 = [cx - d * L, cy - n, cx + d * L, cy + n], S2 = [cx + d * L, cy - n, cx - d * L, cy + n]; G.goyang = G.t + 2 * T.tebas + T.tahan + 90;
  await impact(2 * T.tebas + T.tahan, t => {
    const a = jp(t / T.tebas), b = jp((t - T.tebas) / T.tebas), S_ = t < T.tebas ? S1 : S2, u = keluar_(t < T.tebas ? a : b); g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.fillStyle = '#000000'; garisLantai(); siluetRaja('#000000');
    siluetHero('#000000', t >= 2 * T.tebas ? { ...h, x: A_, y: y0, s: 'uTebas', f: 2, arah: -d } : { ...h, s: 'uTebas', f: 0, arah: t < T.tebas ? d : -d, x: lerp_(S_[0], S_[2], u), y: Math.max(y0, lerp_(S_[1], S_[3], u) - .7) });
    balikWarna(w => sabet(...S1, 13, w, null, keluar_(a))); if (b) balikWarna(w => sabet(...S2, 13, w, null, keluar_(b))); if (b >= 1) bintangMerah(cx, cy, 1 + .5 * Math.sin((t - 2 * T.tebas) / T.tahan * Math.PI));
  });
  h.x = A_; h.y = y0; h.arah = d; h.s = 'uMaju'; h.f = 2; debu_(A_, .9); serpih(cx, cy, 18, EMAS_, .8); let lepas = null;
  efekHidup(V_.depan, t => { if (lepas !== null) return; const denyut = 6 * (1 + .18 * Math.sin(t / 90)), f = .16 * jp(t / 300); for (const q of [S1, S2]) { const c = v => cx + (v - cx) * .6, e = v => cy + (v - cy) * .6; sabet(c(q[0]), e(q[1]), c(q[2]), e(q[3]), denyut, '#fffceb', '#de9632', 1, f); } }, 4000); await jeda(240);
  /* lompat di lintasan persamaan. Titik kena sebelum puncak: pendekar menyayat sambil naik, tanpa menggantung di puncak yang belum dilewati. */
  const naik = (r.x - r.h) * d <= .05; h.s = 'lompat'; h.f = 1; await jeda(70); debu_(A_, 1.4); V_.lamaPita = 260; const maju = (x, f, w) => { h.x = x; h.y = Math.max(0, r.f(x)); h.f = f; kurvaKe(r, x, '#ffd23c'); titikPita(V_.pita, r, x, w); };
  const kilat = () => impact(T.puncak, () => { g.fillStyle = '#2a170d'; g.fillRect(0, 0, W, H); sinar(h.x - d * .5, h.y + 1.5, '#ffce5a', 34, 1.4, 7); siluetRaja('#ffce5a'); siluetHero('#ffffff'); });
  if (naik) { await gerak(T.naik, u => maju(lerp_(A_, r.x, 1 - (1 - u) ** 2), u < .5 ? 2 : u < .85 ? 3 : 5, .34 * (.5 + .6 * u))); }
  else { await gerak(T.naik, u => maju(lerp_(A_, r.h, keluar_(u)), u < .45 ? 2 : 3, .34 * (.4 + .3 * u))); await kilat(); await gerak(110, () => { h.f = 4; }); await gerak(T.turun, u => maju(lerp_(r.h, r.x, masuk_(u)), u < .55 ? 4 : 5, .34 * (.7 + .5 * u))); }
  h.f = 5; lepas = G.t; const api = f => tempel('uApi', f, r.x + d * .2, r.y, { skala: 5.6 * U / 93, arah: d });   // 93 = panjang tebasan di gambarnya, 5,6 = panjangnya di arena (kotak)
  await impactKena(r, (w, s, t) => api(t < 45 ? 0 : 1 + Math.floor((t - 45) / 55) % 2)); efekHidup(V_.depan, t => { if (t < 330) api(3 + Math.floor(t / 110)); }, 400);
  const D = [40, 50, 70, 170, 230, 240]; efekHidup(V_.depan, t => { let f = 0; while (f < 5 && t >= D[f]) { t -= D[f]; f++; } tempel('uBekas', f, r.x + d * .15, r.y - .35, { skala: 1.9, arah: d }); }, 800); serpih(r.x, r.y);
}
const bintangMerah = (x, y, q) => { g.fillStyle = '#c8141e'; const X = SX(x), Y = SY(y), z = S * .42 * q; g.beginPath(); for (let i = 0; i < 8; i++) { const s = i % 2 ? .28 : 1, c = i * Math.PI / 4; g.lineTo(X + Math.cos(c) * z * s, Y + Math.sin(c) * z * s); } g.fill(); };
/* ===== CROSSBOW: COMET BOLT ===== */
async function cometBolt(r) {
  const K = await kunci(r), h = G.hero, d = r.d, y0 = r.f(r.x0) + .35; let x = r.x0, mulai = null, habis = null; const besar = () => lerp_(1.6, 3.4, jp(Math.abs(x - r.x0) / Math.max(.5, Math.abs(r.x - r.x0))));
  h.f = 1; efekHidup(V_.depan, t => { if (mulai === null) { const u = jp(t / T_ULT.isi); for (let i = 0; i < 14; i++) { const v = (t / 420 + i / 14) % 1, a = i * 2.4; g.fillStyle = BIRU_[i % 2]; g.globalAlpha = v; const R = (1 - v) * 1.6 * S; g.fillRect(SX(r.x0) + Math.cos(a) * R, SY(y0) + Math.sin(a) * R, px(4), px(4)); } g.globalAlpha = 1; cahaya_(r.x0, y0, 1.3 * u, '#8fdcffd0'); baut_(r.x0, y0, sudutDi(r, r.x0, d), .6 + 1.2 * u); return; }
    if (habis !== null) return; ekor_(r, r.x0, x, 4.5, .16 * besar()); cahaya_(x, r.f(x), 1.5, '#6fc8ffb0'); baut_(x, r.f(x), sudutDi(r, x, d), besar()); }, 6000);
  await jeda(T_ULT.isi); h.f = 2; mulai = G.t; G.goyang = G.t + 120; debu_(h.x, 1.5); G.fx.push({ s: 'bautBiru', f: [4, 5, 6, 7], d: 60, x: r.x0, y: y0, t0: G.t, skala: 2 }); await gerak(T_ULT.naik, u => { x = lerp_(r.x0, r.x, u); kurvaKe(r, x, '#8fdcff'); }); K.lepas();
  await impactKena(r, (w, s) => { const a = sudutDi(r, r.x, d), c = Math.cos(a), i = -Math.sin(a); sabet(r.x - c * 5, r.y - i * 5, r.x + c * 5, r.y + i * 5, 12 - s * 2, '#c8141e'); }); habis = G.t; ledakBiru(r.x, r.y, 2.2);
  /* panah menembus dan menyelesaikan lintasannya sampai tempat berakhirnya, lalu menancap */
  let z = r.x; const yz = r.y2 ?? 0, tancap = d > 0 ? .97 : Math.PI - .97; efekHidup(V_.depan, t => { const a = jp((1500 - t) / 250), diam = z === r.x2; if (!diam) ekor_(r, r.x, z, 3, .3); baut_(z - (diam ? .28 * d : 0), diam ? yz + .72 : r.f(z), diam ? tancap : sudutDi(r, z, d), 2, { alpha: a }); }, 1500); gerak(330, u => { z = u >= 1 ? r.x2 : lerp_(r.x, r.x2, u); kurvaKe(r, z, '#8fdcff'); });
}
/* ===== STAFF: TWIN METEOR. Ledakan melingkar dan debrisnya digambar gambarVertex() seperti serangan biasa ===== */
async function twinMeteor(r) {
  const PV = s => ProyektilVertex.gambar(g, { W, H, S, OX, OY }, G.t, s), K = await kunci(r, true), h = G.hero, d = r.d, m = 2 * r.h - r.x0, y0 = r.f(r.x0); let x = r.x0, terbang = false, habis = false; h.f = 1;
  efekHidup(V_.belakang, t => { const u = keluar_(jp(t / 300)); g.strokeStyle = '#ffd23c'; g.lineWidth = px(2.5); g.setLineDash([px(9), px(6)]); g.beginPath(); g.moveTo(SX(r.h), SY(0)); g.lineTo(SX(r.h), SY((r.k + 1.6) * u)); g.stroke(); }, 1500);
  efekHidup(V_.depan, t => { if (habis) return; if (!terbang) { PV({ simpanan: { x: r.x0, y: y0, L: 6 } }); g.save(); g.globalAlpha = jp(t / 200); PV({ kumpul: { x: m, y: y0, L: 6, u: jp(t / 380) } }); g.restore(); return; }
    const w = 2 * r.h - x; PV({ terbang: { f: r.f, x0: r.x0, x, d, L: 6 } }); PV({ terbang: { f: r.f, x0: m, x: w, d: -d, L: 6 } }); if (Math.abs(x - w) > .9) { g.strokeStyle = '#ffffff'; g.lineWidth = px(1.5); g.globalAlpha = .9; g.setLineDash([px(4), px(5)]); g.beginPath(); g.moveTo(SX(x) + d * px(18), SY(r.f(x))); g.lineTo(SX(w) - d * px(18), SY(r.f(x))); g.stroke(); } }, 6000);
  await jeda(T_ULT.isi); h.f = 2; terbang = true; G.goyang = G.t + 90; await gerak(T_ULT.kembar, u => { x = lerp_(r.x0, r.h, 1 - (1 - u) ** 1.7); kurvaKe(r, x, '#ffd23c'); }); K.lepas(); await cincinMerah(r); habis = true;
  efekHidup(V_.depan, t => { for (const [td, z, c] of [[60, 7, '#fffceb'], [170, 4, '#ffd66e'], [290, 3, '#de9632']]) { const u = jp((t - td) / 620); if (u > 0 && u < 1) lingkar_(r.h, r.k, 3.4 * keluar_(u), z * (1 - u) + 1, c, jp((1 - u) * 1.4), false); } }, 1000);
}
const JURUS = { katana: meteorParabola, crossbow: cometBolt, staff: twinMeteor };
/* Animasinya hanya untuk lintasan yang benar-benar sampai di bayangan musuh. Selain itu (menyerempet, puncak meleset, ORB tidak dilewati) serangannya tampil biasa. */
const ULT_AKTIF = (r, w, o) => (r.jenis === 'inti' || r.jenis === 'badan') && !r.serempet && !r.kecil && !o.S.jatuh && !!JURUS[w];
/* r = hasil nilai(). Selesai tepat di titik kena; sisa efeknya hilang sendiri. */
async function ULTIMATE(r, w, o) { await JURUS[w]({ f: r.f, x0: r.x0, x2: r.x2, y2: r.y2, h: r.puncak[0], k: r.puncak[1], x: r.x, y: r.y, d: r.d, o }); V_.tutup = G.t + 2400; }
return { ULTIMATE, ULT_AKTIF };
})();

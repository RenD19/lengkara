/* Gambar Level 1: halaman Nenek Parabela dan hutan goblin (jebakan gantung + Goblin Trapper). Dipanggil gambar.js.
   G.tempat = 'halaman' | 'hutan' | 'lair'. G.jebak = jebakan yang sedang digantung { x, y (ujung duri), naik (belum terpasang) }. */
'use strict';
/* Lapisan yang tidak bergerak digambar sekali per ukuran layar. */
const lapis = {}; function lapisan(nama, w, h, isi) { const k = `${W}x${H}x${S}`, L = lapis[nama]; if (L && L.k === k) return L.c; const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); const b = c.getContext('2d'); b.imageSmoothingEnabled = S / U < 1; isi(b, c.width, c.height); lapis[nama] = { k, c }; return c; }
function ubinkan(c, y, laju = 1) { const w = c.width, o = W / 2 - G.kam * S * laju; for (let x = ((o % w) + w) % w - w; x < W; x += w) g.drawImage(c, Math.round(x), Math.round(y)); }
const strip1 = (n, y, laju, naik = 0) => { const i = IMG[n], z = S / U, c = lapisan(n, i.naturalWidth * z, i.naturalHeight * z, (b, w, h) => b.drawImage(i, 0, 0, w, h)); ubinkan(c, y === null ? OY - c.height + naik * z : y, laju); };
const benda = (n, x, bawah = 0, sx = 0, sw = 0, skala = 1) => { const i = IMG[n], z = S / U * skala, w = (sw || i.naturalWidth) * z; if (SX(x) + w < 0 || SX(x) - w > W) return; g.drawImage(i, sx, 0, sw || i.naturalWidth, i.naturalHeight, SX(x) - w / 2, OY - i.naturalHeight * z + bawah * S / U, w, i.naturalHeight * z); };

/* ---------- Halaman Nenek ---------- */
const NENEK = { x: -5.3, rumah: -7.7 };
function latarHalaman() {
  const z = S / U, i = IMG['halaman-langit'], hz = OY - 60 * z; g.imageSmoothingEnabled = z < 1; g.fillStyle = '#27387c'; g.fillRect(0, 0, W, H);
  const c = lapisan('langit', Math.max(i.naturalWidth, hz / i.naturalHeight * i.naturalWidth * 0.8), hz + 1, (b, w, h) => b.drawImage(i, 0, 0, w, h)); ubinkan(c, 0, 0.1);
  strip1('halaman-level-1-mendatar', null, 0.5, -20); g.fillStyle = '#10202440'; g.fillRect(0, 0, W, OY); g.fillStyle = '#6b4128'; g.fillRect(0, OY, W, H - OY);
  strip1('halaman-rumput', null, 1, 33); strip1('halaman-pagar', null, 1, -12); benda('halaman-rumah', NENEK.rumah, -10, 0, 148); g.fillStyle = '#10202430'; g.fillRect(0, 0, W, H);
  if (G.rak !== undefined && G.rak !== null) { benda('halaman-rak', G.rak.x, -8); if (G.rak.isi) { const X = SX(G.rak.x), Y = OY - 46 * z; for (const [a, b, l, t, w] of [[-6, 0, 30, 2, '#e8edf2'], [-6, 2, 28, 1, '#9fb0bd'], [-8, -2, 2, 6, '#d8a63c'], [-20, 0, 12, 3, '#8c2430']]) { g.fillStyle = w; g.fillRect(X + a * z, Y + b * z, l * z, t * z); } } }
  const n = IMG['halaman-nenek-duduk']; g.save(); g.translate(SX(NENEK.x), OY + 2 * z); g.scale(-z, z); g.drawImage(n, 66 * (G.nenekPose || 0), 0, 66, 69, -33, -69, 66, 69); g.restore();
}
/* Sasaran gantung di latihan nilai a */
function gambarSasaran() { const s = G.sasaran; if (!s) return; const z = S / U, a = s.kena ? Math.sin((G.t - s.kena) / 70) * 0.35 * Math.max(0, 1 - (G.t - s.kena) / 900) : 0; g.save(); g.translate(SX(s.x), 0); g.strokeStyle = '#8a5a34'; g.lineWidth = Math.max(2, 2 * z); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, SY(s.y)); g.stroke(); g.translate(0, SY(s.y)); g.rotate(a); g.imageSmoothingEnabled = z < 1; g.drawImage(IMG['halaman-sasaran'], 0, 0, 39, 39, -19.5 * z, -19.5 * z, 39 * z, 39 * z); g.restore(); teks(`(${bilangan(s.x)}, ${bilangan(s.y)})`, SX(s.x), SY(s.y) + 19.5 * z + px(14), '#ffd23c', 15); }

/* ---------- Hutan goblin ---------- */
const PROP_H = [['tunggul', -0.75], ['gubuk', 1.55], ['batu-jamur', 2.75], ['pagar', 4.1], ['totem', 5.55], ['peti', 6.5], ['panji', 7.45]], POHON = 9.15, POSJAGA = { x: -4.68, y: 3.75, skala: 0.7 }, OBOR = [3.2, 10.45], TAJUK = 6.4;
const tiap12 = f => { for (const n of [-24, -12, 0, 12]) f(n); };
const redup_ = {}, redup = n => redup_[n] || (redup_[n] = (() => { const i = IMG['hutan-' + n], c = document.createElement('canvas'); c.width = i.naturalWidth || 1; c.height = i.naturalHeight || 1; const b = c.getContext('2d'); b.drawImage(i, 0, 0); b.globalCompositeOperation = 'source-atop'; b.fillStyle = '#1c2c3a96'; b.fillRect(0, 0, c.width, c.height); return c; })());
function latarHutan() {
  const z = S / U, I = n => IMG['hutan-' + n]; g.imageSmoothingEnabled = z < 1; const J = I('jauh'), zj = z * 1.5;
  const c = lapisan('jauh', J.naturalWidth * zj, OY + 2, (b, w, h) => {   // bagian atas hutan jauh (hanya batang) dicerminkan ke atas sampai tepi layar
    const t = J.naturalHeight * zj, p = 40 * zj; b.drawImage(J, 0, h - t, w, t); for (let i = 0, y = h - t; y > 0; i++, y -= p) { b.save(); if (i % 2) b.translate(0, y - p); else { b.translate(0, y); b.scale(1, -1); } b.drawImage(J, 0, 0, J.naturalWidth, 40, 0, 0, w, p + 1); b.restore(); } b.fillStyle = '#0f1b268c'; b.fillRect(0, 0, w, h); }); ubinkan(c, 0, 0.3);
  const k = lapisan('kampung', 12 * S, OY + 2, (b, w, h) => {   // prop dan pohon besar, berulang tiap 12 kotak
    const taruh = (n, x, y = h - 1, gelap) => { const i = I(n), a = i.naturalWidth * z, t = i.naturalHeight * z; for (const d of [-w, 0, w]) b.drawImage(i, x * S - a / 2 + d, y - t, a, t); };
    for (const [n, x] of PROP_H) taruh(n, (x + 12) % 12); const B = I('batang'), tb = B.naturalHeight * z - 1; for (let y = h - 1 - I('pangkal').naturalHeight * z + tb; y > 0; y -= tb) taruh('batang', POHON, y); taruh('pangkal', POHON);
    b.globalCompositeOperation = 'source-atop'; b.fillStyle = '#1c2c3a96'; b.fillRect(0, 0, w, h); });
  { const o = SX(0), w = k.width; for (let x = ((o % w) + w) % w - w; x < W; x += w) g.drawImage(k, Math.round(x), 0); }
  g.fillStyle = '#423134'; g.fillRect(0, OY, W, H - OY); strip1('hutan-tanah', OY - 6 * z, 1);
  const ob = I('obor'), wo = ob.naturalWidth / 5, zo = z * 0.85; tiap12(n => OBOR.forEach((x, i) => { const X = SX(x + n); if (X < -S || X > W + S) return; g.globalAlpha = 0.85; g.drawImage(ob, (1 + Math.floor(G.t / 160 + i * 2) % 4) * wo, 0, wo, ob.naturalHeight, X - wo * zo / 2, OY - ob.naturalHeight * zo, wo * zo, ob.naturalHeight * zo); g.globalAlpha = 1; }));
  const T = I('trapper'), j = G.jebak, f = j && j.naik ? 2 + Math.floor(G.t / 90) % 4 : j && G.t - (j.kena ?? -9e9) < 900 ? 6 : Math.floor(G.t / 700) % 2, zt = z * POSJAGA.skala; const X = SX(POSJAGA.x);   // satu pos jaga saja, diredupkan supaya tidak disangka lawan; terang saat jebakannya bekerja
  if (X > -S * 3 && X < W + S * 3) { const P = redup('pos'), xb = SX(POHON - 12) - I('batang').naturalWidth * z / 2; g.drawImage(P, xb + 2 - P.width * z, OY + 1 - POSJAGA.y * S - 87 * z, P.width * z, P.height * z); g.drawImage(f > 1 ? T : redup('trapper'), f * 110, 0, 110, 92, X - 28 * zt, SY(POSJAGA.y) + 1 - 91 * zt, 110 * zt, 92 * zt); }
}
/* Tajuk di depan tali jebakan, supaya jebakan tampak digantung dari dalam daun. */
function gambarTajuk() {
  if (G.tempat !== 'hutan') return; const i = IMG['hutan-tajuk'], z = S / U, y = OY - TAJUK * S - 51 * z, atas = Math.max(0, y), l = 40 * z;
  const c = lapisan('tajuk', i.naturalWidth * z, atas + i.naturalHeight * z, (b, w, h) => { const t = i.naturalHeight * z; for (let n = Math.ceil(atas / l); n >= 0; n--) for (const d of [0, 1]) b.drawImage(i, -((n * 0.37) % 1) * w + d * w, h - t - n * l, w, t); b.globalCompositeOperation = 'source-atop'; b.fillStyle = '#18283447'; b.fillRect(0, 0, w, h); }); ubinkan(c, Math.min(0, y), 1);
}
const LEBAR_JEBAKAN = 1.75;
function gambarJebakan() {
  const j = G.jebak; if (!j) return; const i = IMG[G.t - (j.kena ?? -9e9) < 900 ? 'hutan-jebakan-kena' : 'hutan-jebakan'], N = IMG['hutan-jaring'], T = IMG['hutan-tali'], z = S * LEBAR_JEBAKAN / 96, kt = G.t - (j.kena ?? -9e9), a = kt < 900 ? Math.sin(kt / 75) * 0.05 * (1 - kt / 900) : j.naik ? Math.sin(G.t / 90) * 0.012 : 0;
  g.save(); g.imageSmoothingEnabled = z < 1; g.translate(SX(j.x), SY(j.y) - 6 * S); g.rotate(a); g.translate(0, 6 * S); const atas = -39 * z;
  for (let y = atas; y > atas - 8 * S; y -= T.naturalHeight * z) for (const x of [-35, 35]) g.drawImage(T, (x - 5) * z, y - T.naturalHeight * z + 6 * z, 10 * z, T.naturalHeight * z + 1);
  for (let y = atas; y > atas - 8 * S; y -= 64 * z) g.drawImage(N, -34.5 * z, y - 64 * z + 6 * z, 69 * z, 64 * z + 1); g.drawImage(i, -49 * z, atas, 98 * z, 47 * z); g.restore();
}
/* Batas lintasan di bawah jebakan, sesuai senjata yang dipegang */
function batasJebakan(o) {
  const J = o.jebakan; if (!J || G.jebak?.naik) return; const t = G.senjata === 'katana' ? J.batas : J.bawah, X = SX(J.kiri), w = (J.kanan - J.kiri) * S; g.fillStyle = '#ff3a2e26'; g.fillRect(X, SY(J.bawah), w, (J.bawah - t) * S);
  g.strokeStyle = '#150b1bcc'; g.lineWidth = px(5); g.beginPath(); g.moveTo(X, SY(t)); g.lineTo(X + w, SY(t)); g.stroke(); g.strokeStyle = '#ff7a68'; g.lineWidth = px(2.5); g.setLineDash([px(8), px(5)]); g.stroke(); g.setLineDash([]); teks(`batas ${bilangan(t)}`, X + w / 2, SY(t) - px(11), '#ff9d8f', 14);
}
/* Asap teleport shaman: keluar = menghilang */
function gambarAsap() { const a = G.asap; if (!a) return; const u = (G.t - a.t0) / a.ms, i = IMG['efek-teleport'], z = S / U; if (u >= 1) { G.asap = null; return; } const f = Math.min(3, Math.floor(u * 4)) + (a.keluar ? 0 : 4); g.drawImage(i, f * 128, 0, 128, 171, SX(a.x) - 64 * z, SY(a.y) - 151 * z, 128 * z, 171 * z); }

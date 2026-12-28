/* Boss marah setelah titik lemahnya kena (permintaan j): pendekar bergeser bilangan bulat, tanpa damage. Arah dan jaraknya dari dorongMarah() di aturan.js, angkanya di ATURAN.marah.
   G.marah = reaksi yang sedang digambar { fase, x, y (sumber), x0, x1, n, d, t0, tGeser }. */
'use strict';
const POSE_MARAH = { shaman: { s: 'shamanRapal', f: [1, 2, 3] }, murka: { s: 'shamanTerbang', f: [3], y: 2 }, 1: { s: 'xbow', f: [5] }, 2: { s: 'mundur', f: [0, 3] } };
const KATA_MARAH = { shaman: 'Arwah menarikmu', murka: 'Angin arwah mendorongmu', 1: 'Raungannya mendorongmu', 2: 'Raungannya mendorongmu' };
async function marah(r) {
  if (r.jenis !== 'inti' || G.naikFase || G.nyawaRaja <= 0 || G.nyawa <= 0) return;
  const h = G.hero, b = G.raja; if (G.akarLama?.fase !== G.fase || G.giliranLawan < G.akarLama.g) G.akarLama = { fase: G.fase, L: [] }; const Q = G.akarLama; Q.g = G.giliranLawan; Q.L = [jejakAkar(r), ...Q.L].slice(0, A.marah.ingat);
  const M = dorongMarah(G.fase, h.x, b.x, G.sisi, Q.L, boleh()); if (!M) return;
  const P = POSE_MARAH[G.fase], x0 = h.x, y0 = b.y, y1 = P.y || 0; h.s = 'diam'; h.y = 0; Object.assign(G, { lihat: false, kurva: null, bidik: null, titik: [], crystal: null, jejakBayangan: false });
  if (M.pindah) {   // boss berpindah sisi supaya pendekar punya tempat bergeser
    if (lawan().gerak === 'asap') { await asap(true); b.x = M.boss; b.y = y1; pasang(lawan().pose.siaga); b.arah = Math.sign(h.x - b.x) || 1; await asap(false); }
    else { const a = b.x; b.arah = Math.sign(M.boss - a) || 1; await gerak(520, u => { pasang(lawan().pose.pindah); b.x = a + (M.boss - a) * u; b.y = y0 * (1 - u) + 4 * 3 * u * (1 - u); }); b.y = 0; G.goyang = G.t + 120; }
  } else if (y0 !== y1) { pasang(lawan().pose.siaga); await gerak(260, u => { b.y = y0 + (y1 - y0) * u; }); }
  b.y = y1; b.arah = Math.sign(h.x - b.x) || b.arah; h.arah = -b.arah; const pose = () => { b.s = P.s; b.f = P.f[Math.floor(G.t / 110) % P.f.length]; };
  G.judul = `${M.nama}!`; G.REKAP.marah = (G.REKAP.marah || 0) + 1; kata(`<b class="kuning">${Sebut()} marah karena titik lemahnya kena.</b> ${KATA_MARAH[G.fase]} ${M.n} satuan ke ${M.d < 0 ? 'kiri' : 'kanan'}.`, G.kenal.has('marah') ? '' : 'Tanpa damage. Tempat berangkatmu berubah, jadi hitung akarnya lagi.'); G.kenal.add('marah');
  G.marah = { fase: G.fase, x: b.x + b.arah * 0.6, y: y1 + (P.y ? 1 : 1.7), x0, x1: M.ke, n: M.n, d: M.d, t0: G.t, tGeser: null }; G.goyang = G.t + 420; await gerak(420, pose);
  G.marah.tGeser = G.t; h.arah = -M.d; let debu = 0;   // terseret: badannya menghadap ke arah datangnya
  await gerak(260 + 130 * M.n, u => { pose(); h.s = 'hempas'; h.f = 3; h.x = x0 + (M.ke - x0) * (1 - (1 - u) ** 2); if (G.t - debu > 90) { debu = G.t; G.fx.push({ s: 'debu', f: [8, 9, 10, 11], d: 70, x: h.x, y: 0, t0: G.t, skala: 0.7 }); } });
  h.x = M.ke; h.f = 5; await gerak(450, u => { if (u < 0.3) pose(); else pasang(lawan().pose.siaga); }); h.s = 'diam'; h.arah = Math.sign(b.x - h.x) || h.arah; await jeda(G.REKAP.marah === 1 ? 1200 : 200); G.marah = null; G.judul = null;
}

/* ---------- Gambar ---------- */
function gambarMarah() {
  const m = G.marah; if (!m) return; const t = G.t - m.t0, X = SX(m.x), Y = SY(m.y); g.save(); g.lineCap = 'round';
  if (m.fase === 'shaman') {   // arwah ungu mengalir dari pendekar ke tongkat
    const x1 = G.hero.x, y1 = 0.8; for (let i = 0; i < 9; i++) { const u = (t / 700 + i / 9) % 1, a = u, b = Math.max(0, u - 0.14), l = k => [SX(x1 + (m.x - x1) * k), SY(y1 + (m.y - y1) * k + Math.sin(k * 5 + i * 2.1) * 0.55 * (1 - k))]; g.globalAlpha = Math.sin(Math.PI * u) * Math.min(1, Math.max(0, (1500 - t) / 300)); for (const [w, c] of [[7, '#3a1458'], [3.5, '#d79bff']]) { g.strokeStyle = c; g.lineWidth = px(w); g.beginPath(); g.moveTo(...l(b)); g.lineTo(...l((a + b) / 2)); g.lineTo(...l(a)); g.stroke(); } }
  } else if (m.fase === 'murka') {   // garis angin mendatar, searah dorongannya
    const pudar = Math.min(1, t / 150, Math.max(0, (1500 - t) / 300)); for (let i = 0; i < 12; i++) { const u = (t / 620 + i * 0.37) % 1, x = m.d > 0 ? u * (W + S * 4) - S * 4 : W - u * (W + S * 4), y = SY(0.3 + (i * 0.71) % 3.4), l = S * (1.6 + i % 3 * 0.6); g.globalAlpha = 0.75 * pudar; for (const [w, c] of [[5, '#3a1458'], [2.5, '#ead2ff']]) { g.strokeStyle = c; g.lineWidth = px(w); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - S * 0.18, x + l, y); g.stroke(); } }
  } else for (let i = 0; i < 4; i++) {   // raungan: busur yang melebar ke arah pendekar
    const u = (t - i * 170) / 700; if (u <= 0 || u >= 1) continue; const R = S * (0.5 + 5.5 * u), k = m.d > 0 ? 0 : Math.PI; g.globalAlpha = 1 - u; for (const [w, c] of [[9, '#5a1420'], [4.5, '#ffd9b0']]) { g.strokeStyle = c; g.lineWidth = px(w); g.beginPath(); g.arc(X, Y, R, k - 0.55, k + 0.55); g.stroke(); }
  }
  g.globalAlpha = 1;
  if (m.tGeser !== null) {   // panah geser: dari tempat lama ke tempat baru, dengan banyak satuannya
    const y = SY(2.75), a = SX(m.x0), b = SX(m.x1), d = m.d; for (const [w, c] of [[7, '#150b1b'], [3.5, '#ffd23c']]) { g.strokeStyle = c; g.lineWidth = px(w); g.beginPath(); g.moveTo(a, y); g.lineTo(b, y); g.moveTo(b - d * px(9), y - px(7)); g.lineTo(b, y); g.lineTo(b - d * px(9), y + px(7)); g.stroke(); }
    teks(`${m.n} satuan`, (a + b) / 2, y - px(16), '#ffd23c', 17);
  }
  g.restore();
}

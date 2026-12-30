/* Boss marah setelah titik lemahnya kena (permintaan j): pendekar bergeser bilangan bulat, tanpa damage. Arah dan jaraknya dari dorongMarah() di aturan.js, angkanya di ATURAN.marah.
   G.marah = reaksi yang sedang digambar { fase, x, y (sumber), x0, x1, n, d, t0, tGeser }. */
'use strict';
const POSE_MARAH = { shaman: { s: 'shamanRapal', f: [1, 2, 3] }, murka: { s: 'shamanTerbang', f: [3], y: 2 }, 1: { s: 'xbow', f: [5] }, 2: { s: 'mundur', f: [0, 3] }, wyvern: { s: 'wyvern', f: [1, 3, 4, 3] }, badai: { s: 'wyvern', f: [1, 3, 4, 3], y: 1 } };
for (const f in GEMA) POSE_MARAH[f] = POSE_MARAH[GEMA[f]];
Object.assign(POSE_MARAH, { ksatria: { s: 'renKsatria', f: [POSE['ren-rapal'].f] }, naga: { s: 'renNaga', f: [POSE['naga-tegak'].f], y: 1 }, berserk: { s: 'renBerserk', f: [POSE['berserk-raung'].f] } });
const KATA_MARAH = { shaman: 'Arwah menarikmu', murka: 'Angin arwah mendorongmu', 1: 'Raungannya mendorongmu', 2: 'Raungannya mendorongmu', wyvern: 'Kepakannya menghembusmu', badai: 'Kepakannya menghembusmu' };
async function marah(r) {
  if (r.jenis !== 'inti' || G.naikFase || G.nyawaRaja <= 0 || G.nyawa <= 0) return;
  await rapikanKaki(); const h = G.hero, b = G.raja; if (G.akarLama?.fase !== G.fase || G.giliranLawan < G.akarLama.g) G.akarLama = { fase: G.fase, L: [] }; const Q = G.akarLama; Q.g = G.giliranLawan; Q.L = [jejakAkar(r), ...Q.L].slice(0, A.marah.ingat);
  const gema = REN_.includes(G.fase), T = gema ? A.marah.tiru[acak(0, A.marah.tiru.length - 1)] : faseAsli(G.fase), M = dorongMarah(G.fase, h.x, b.x, G.sisi, Q.L, boleh(), Math.random, T, G.tebing.length ? t => diTebing(G.tebing, t, 0.2)?.atas ?? null : null, G.tebing.length ? G.tebing : null); if (!M) return; if (G.tebing.length) M.boss = dekatTebing(M.boss);   // Ren: Echo, meniru reaksi boss sebelumnya
  const P = POSE_MARAH[G.fase], x0 = h.x, y0 = b.y, y1 = (P.y || 0) + (G.tebing.length ? permukaanG(M.boss) : 0); h.s = 'diam'; h.y = h.dasar; Object.assign(G, { lihat: false, kurva: null, bidik: null, titik: [], crystal: null, jejakBayangan: false });
  if (M.pindah) {   // boss berpindah sisi supaya pendekar punya tempat bergeser
    if (lawan().gerak === 'asap') { await asap(true); b.x = M.boss; b.y = y1; pasang(lawan().pose.siaga); b.arah = Math.sign(h.x - b.x) || 1; await asap(false); }
    else { const a = b.x; b.arah = Math.sign(M.boss - a) || 1; await gerak(520, u => { pasang(lawan().pose.pindah); b.x = a + (M.boss - a) * u; b.y = y0 + ((G.tebing.length ? y1 : 0) - y0) * u + 4 * 3 * u * (1 - u); }); if (!G.tebing.length) b.y = 0; G.goyang = G.t + 120; }
  } else if (y0 !== y1) { pasang(lawan().pose.siaga); await gerak(260, u => { b.y = y0 + (y1 - y0) * u; }); }
  b.y = y1; b.arah = Math.sign(h.x - b.x) || b.arah; h.arah = -b.arah; const pose = () => { b.s = P.s; b.f = P.f[Math.floor(G.t / 110) % P.f.length]; };
  G.judul = `${gema ? 'Echo: ' : ''}${M.nama}!`; pulauDi(M.ke); G.REKAP.marah = (G.REKAP.marah || 0) + 1; kata(`<b class="kuning">${Sebut()} marah karena titik lemahnya kena.</b> ${KATA_MARAH[T]} ${M.dua ? `dua kali: ${tulis(M.dua[0] * G.skala.sx)} + ${par(M.dua[1] * G.skala.sx)} = ${tulis(M.d * M.n * G.skala.sx)}` : `${M.n * G.skala.sx} satuan ke ${M.d < 0 ? 'kiri' : 'kanan'}`}${M.lain ? ', ke tebing lain' : ''}.`, G.kenal.has('marah') ? '' : 'Tanpa damage. Tempat berangkatmu berubah, jadi hitung lagi dari sana.'); G.kenal.add('marah');
  G.marah = { fase: T, x: b.x + b.arah * 0.6, y: y1 + (P.y ? 1 : 1.7), x0, x1: M.ke, n: M.n, d: M.d, t0: G.t, tGeser: null }; G.goyang = G.t + 420; bunyi(SUARA_ATURAN.marah[T] || 'marah_raung'); await gerak(420, pose);
  /* Satu dorongan, atau dua hembusan berurutan yang dijumlahkan (Twin Gust) */
  let dari_ = x0; for (const [i, v] of (M.dua || [M.d * M.n]).entries()) { const a = dari_, b = a + v, n = Math.abs(v), d = Math.sign(v); let debu = 0; const ya = h.y, yb = b === M.ke ? permukaanG(b) : diTebing(G.tebing, b)?.atas ?? ya; if (i) { await gerak(260, pose); G.marah.lalu = { x0: G.marah.x0, x1: G.marah.x1, n: G.marah.n, d: G.marah.d }; G.goyang = G.t + 250; }
    Object.assign(G.marah, { x0: a, x1: b, n, d, t0: i ? G.t : G.marah.t0, tGeser: G.t }); h.arah = -d;   // terseret: badannya menghadap ke arah datangnya
    await gerak(260 + 130 * n, u => { pose(); h.s = 'hempas'; h.f = 3; h.x = a + (b - a) * (1 - (1 - u) ** 2); h.y = G.tebing.length ? ya + (yb - ya) * u + (0.5 + Math.max(0, yb - ya)) * 4 * u * (1 - u) : Math.max(permukaanG(h.x, h.dasar), h.y - 0.13); if (G.t - debu > 90) { debu = G.t; G.fx.push({ s: 'debu', f: [8, 9, 10, 11], d: 70, x: h.x, y: h.y, t0: G.t, skala: 0.7 }); } }); h.x = dari_ = b; }
  h.x = M.ke; h.y = h.dasar = G.tebing.length ? permukaanG(h.x) : permukaanG(h.x, h.dasar); h.f = 5; await gerak(450, u => { if (u < 0.3) pose(); else pasang(lawan().pose.siaga); }); h.s = 'diam'; h.arah = Math.sign(b.x - h.x) || h.arah; await jeda(G.REKAP.marah === 1 ? 1200 : 200); G.marah = null; G.judul = null;
}

/* ---------- Gambar ---------- */
function gambarMarah() {
  const m = G.marah; if (!m) return; const t = G.t - m.t0, X = SX(m.x), Y = SY(m.y); g.save(); g.lineCap = 'round';
  if (m.fase === 'shaman') {   // arwah ungu mengalir dari pendekar ke tongkat
    const x1 = G.hero.x, y1 = 0.8; for (let i = 0; i < 9; i++) { const u = (t / 700 + i / 9) % 1, a = u, b = Math.max(0, u - 0.14), l = k => [SX(x1 + (m.x - x1) * k), SY(y1 + (m.y - y1) * k + Math.sin(k * 5 + i * 2.1) * 0.55 * (1 - k))]; g.globalAlpha = Math.sin(Math.PI * u) * Math.min(1, Math.max(0, (1500 - t) / 300)); for (const [w, c] of [[7, '#3a1458'], [3.5, '#d79bff']]) { g.strokeStyle = c; g.lineWidth = px(w); g.beginPath(); g.moveTo(...l(b)); g.lineTo(...l((a + b) / 2)); g.lineTo(...l(a)); g.stroke(); } }
  } else if (m.fase === 'murka' || m.fase === 'wyvern' || m.fase === 'badai') {   // garis angin mendatar, searah dorongannya
    const pudar = Math.min(1, t / 150, Math.max(0, (1500 - t) / 300)); for (let i = 0; i < 12; i++) { const u = (t / 620 + i * 0.37) % 1, x = m.d > 0 ? u * (W + S * 4) - S * 4 : W - u * (W + S * 4), y = SY(0.3 + (i * 0.71) % 3.4), l = S * (1.6 + i % 3 * 0.6); g.globalAlpha = 0.75 * pudar; for (const [w, c] of m.fase === 'murka' ? [[5, '#3a1458'], [2.5, '#ead2ff']] : [[5, '#22315c'], [2.5, '#fff3d0']]) { g.strokeStyle = c; g.lineWidth = px(w); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - S * 0.18, x + l, y); g.stroke(); } }
  } else for (let i = 0; i < 4; i++) {   // raungan: busur yang melebar ke arah pendekar
    const u = (t - i * 170) / 700; if (u <= 0 || u >= 1) continue; const R = S * (0.5 + 5.5 * u), k = m.d > 0 ? 0 : Math.PI; g.globalAlpha = 1 - u; for (const [w, c] of [[9, '#5a1420'], [4.5, '#ffd9b0']]) { g.strokeStyle = c; g.lineWidth = px(w); g.beginPath(); g.arc(X, Y, R, k - 0.55, k + 0.55); g.stroke(); }
  }
  g.globalAlpha = 1;
  /* panah geser: dari tempat lama ke tempat baru, dengan banyak satuannya; hembusan pertama tetap terlihat di atasnya */
  const panah = (q, t) => { const y = SY(t), a = SX(q.x0), b = SX(q.x1), d = q.d; for (const [w, c] of [[7, '#150b1b'], [3.5, '#ffd23c']]) { g.strokeStyle = c; g.lineWidth = px(w); g.beginPath(); g.moveTo(a, y); g.lineTo(b, y); g.moveTo(b - d * px(9), y - px(7)); g.lineTo(b, y); g.lineTo(b - d * px(9), y + px(7)); g.stroke(); }
    teks(m.fase === 'wyvern' || m.fase === 'badai' ? `${d < 0 ? '−' : '+'}${q.n * G.skala.sx}` : `${q.n * G.skala.sx} satuan`, (a + b) / 2, y - px(16), '#ffd23c', 17); };
  if (m.lalu) panah(m.lalu, 3.7); if (m.tGeser !== null) panah(m, 2.75);
  g.restore();
}

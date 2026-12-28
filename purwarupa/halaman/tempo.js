/* TEMPO GERAKAN MUSUH (permintaan j): tanda serangan tertunda dan serangan cepat, terlihat sebelum siswa menulis persamaannya. Angkanya di ATURAN.tempo, bentuk serangannya di SERANGAN.inti (aturan.js).
   Tertunda: cincin tenaga di kaki musuh dan jam pasir. Cepat: garis kecepatan di belakang bayangan dan dua panah. Warnanya berbeda, dan namanya selalu tertulis, jadi tidak bergantung pada warna. */
'use strict';
const WARNA_TEMPO = { tunda: '#ffb648', cepat: '#7df3e1' }, tempoSerang = o => o && ATURAN.tempo[o.bentuk.tempo] ? o.bentuk.tempo : null;
/* Penjelasan serangan di panel: nama serangan, temponya, lalu apa yang terjadi */
function kataSerang(o) {
  const t = tempoSerang(o), nama = `<b class="kuning">${o.S.nama}${t ? ', ' + ATURAN.tempo[t].nama.toLowerCase() : ''}.</b> `;
  return nama + (o.bentuk.kata || (t === 'tunda' ? `${Sebut()} menahan gerakannya. Saat bertemu, ia baru sedikit bergerak.` : t === 'cepat' ? `${Sebut()} bergerak sangat cepat. Saat bertemu, ia sudah di dekatmu.` : o.S.kata));
}
function ikonTempo(t, X, Y, n) {   // n = tinggi ikon (piksel kanvas)
  const isi = () => { g.beginPath(); if (t === 'tunda') { g.moveTo(X - n * 0.36, Y - n / 2); g.lineTo(X + n * 0.36, Y - n / 2); g.lineTo(X - n * 0.36, Y + n / 2); g.lineTo(X + n * 0.36, Y + n / 2); g.closePath(); } else for (const d of [-0.42, 0.08]) { g.moveTo(X + d * n, Y - n / 2); g.lineTo(X + (d + 0.42) * n, Y); g.lineTo(X + d * n, Y + n / 2); } };
  g.lineJoin = 'round'; g.lineCap = 'round'; for (const [l, c] of [[7, '#150b1be0'], [3, WARNA_TEMPO[t]]]) { isi(); g.lineWidth = px(l); g.strokeStyle = c; g.stroke(); } if (t === 'tunda') { g.fillStyle = WARNA_TEMPO[t]; g.fill(); } g.lineCap = 'butt';
}
/* Dipanggil gambar() tiap frame. Sebelum menyerang tandanya lengkap; saat bertarung cincinnya tetap berputar selama musuh masih menahan gerakannya. */
function gambarTempo() {
  const o = G.o, t = tempoSerang(o); if (!t || !(G.lihat || G.isyarat)) return; const r = G.raja, w = WARNA_TEMPO[t], diam = Math.abs(r.x - o.dari) < 0.02 && Math.abs(r.y - o.tinggi(0)) < 0.02, X = SX(o.dari);
  if (t === 'tunda' && diam) for (let i = 0; i < 2; i++) { const u = (G.t / 900 + i / 2) % 1; g.globalAlpha = Math.min(1, u * 2.5); g.strokeStyle = w; g.lineWidth = px(2.5); g.beginPath(); g.ellipse(X, SY(G.tebing.length ? o.tinggi(0) : 0) - px(3), S * (1.35 - u), S * 0.28 * (1.35 - u), 0, 0, 7); g.stroke(); }
  if (t === 'cepat' && !G.main) { const B = o.bayangan, d = o.s, x0 = o.badan.reduce((m, k) => Math.max(m, d > 0 ? k[2] : -k[0]), -99) + 0.12, k0 = Math.min(...o.badan.map(k => k[1])), k1 = Math.max(...o.badan.map(k => k[3])); g.strokeStyle = w; g.lineWidth = px(3); g.lineCap = 'round';
    for (let i = 0; i < 4; i++) { const u = (G.t / 700 + i * 0.37) % 1, y = k0 + (k1 - k0) * (i + 0.5) / 4, a = d * (x0 + 0.25 * u), b = a + d * (1.5 - 0.35 * (i % 2)) * (1 - 0.4 * u); g.globalAlpha = 0.9 - 0.5 * u; g.beginPath(); g.moveTo(SX(a), SY(y)); g.lineTo(SX(b), SY(y)); g.stroke(); } g.lineCap = 'butt'; }
  g.globalAlpha = 1; if (G.main) return;
  const n = px(14), z = kotakRaja(o, letakRaja(o, -1)), atas = SY(Math.max(...z.map(k => k[3]))) - px(20), Y = Math.max(px(58), t === 'tunda' ? Math.min(atas, SY(o.inti[1] + ATURAN.inti) - px(38)) : atas), nama = ATURAN.tempo[t].nama; g.font = huruf(15);
  const L = g.measureText(nama).width, x = Math.max(px(26), Math.min(W - L - px(8), X - L / 2 + px(10))); ikonTempo(t, x - px(13), Y, n); teks(nama, x, Y, w, 15, 'left');
}
/* Gerakan singkat sebelum bayangannya muncul. Tertunda: musuh bergetar di tempat. Cepat: ia melesat sekejap ke bayangannya, lalu kembali. */
async function isyaratTempo(o) {
  const t = tempoSerang(o); if (!t) return; const r = G.raja; G.isyarat = true;
  if (t === 'tunda') await gerak(700, u => { r.x = o.dari + 0.05 * Math.sin(u * 60) * (1 - u); });
  else { const B = o.bayangan, pose = letakRaja(o, -1).pose, L = o.ke - o.dari, y = x => o.tinggi((x - o.dari) / L); for (const [ms, a, b] of [[190, o.dari, B.x], [330, B.x, o.dari]]) { await gerak(ms, u => { pasang(B.pose); r.x = a + (b - a) * u; r.y = y(r.x); }); await jeda(130); } pasang(pose); }
  r.x = o.dari; r.y = o.tinggi(0); G.isyarat = false;
}

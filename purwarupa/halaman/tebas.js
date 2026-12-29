/* Animasi tebasan QTE katana (permintaan j 2026-12-29: "gunakan animasi tebas beragam untuk QTE tebas katana").
   Urutannya tetap: satu hitung cepat, lalu satu tebasan. Berkas ini hanya gerak dan gambar; damage dihitung di qteTebas (duel.js), tempo di ATURAN.tebasTempo.
   Biasa: sapu (mendatar), naik (bawah ke atas), belah (lompat, atas ke bawah), putar (berputar satu lingkaran). Penutup, bila semua jawaban benar: silang (menembus musuh bolak-balik). */
'use strict';
const TEBASAN = (() => {
  Object.assign(ST, { tMaju: hero192('dash-maju'), tTebas: hero192('dash-tebas') }); for (const k of ['tMaju', 'tTebas']) ST[k].img = muat(ST[k].f);
  /* Jejak bilah digambar per piksel sekali saat halaman dibuka, sebesar piksel sprite. bentuk: elips rx, ry diputar m, dari sudut a ke b (derajat, 0 = depan, 90 = bawah), tebal t. */
  const N = 112, F = 5, WARNA = ['#fffceb', '#ffd66e', '#de9632'], rad = Math.PI / 180;
  function busur({ rx, ry, m = 0, a, b, t }) {
    const c = document.createElement('canvas'); c.width = N * F; c.height = N; const q = c.getContext('2d'), P = 220, cm = Math.cos(m * rad), sm = Math.sin(m * rad);
    for (let f = 0; f < F; f++) { const ujung = [0.55, 1, 1, 1, 1][f], ekor = [0, 0, 0.3, 0.6, 0.82][f], tipis = [1, 1, 0.8, 0.5, 0.3][f];
      for (const [w, k] of [[1, 2], [0.68, 1], [0.36, 0]]) { q.fillStyle = WARNA[k]; for (let i = 0; i <= P; i++) { const u = i / P; if (u < ekor || u > ujung) continue; const v = (u - ekor) / (ujung - ekor), s = (a + (b - a) * u) * rad, tb = t * tipis * w * Math.sin(Math.PI * Math.min(1, v * 0.62 + 0.04)) ** 1.2 * (v > 0.94 ? (1 - v) / 0.06 : 1);
        for (let e = 0; e <= tb; e += 0.5) { const x = (rx - e) * Math.cos(s), y = (ry - e * ry / rx) * Math.sin(s); q.fillRect(f * N + Math.round(N / 2 + x * cm - y * sm), Math.round(N / 2 + x * sm + y * cm), 1, 1); } } } }
    return c;
  }
  function garis_(dy) {   // bekas tebasan lurus meruncing, miring dy piksel dari ujung ke ujung
    const c = document.createElement('canvas'); c.width = N * F; c.height = N; const q = c.getContext('2d');
    for (let f = 0; f < F; f++) for (const [w, k] of [[1, 2], [0.66, 1], [0.34, 0]]) { q.fillStyle = WARNA[k]; const ujung = f ? 1 : 0.6, ekor = [0, 0, 0, 0.25, 0.55][f], T = [4, 4.5, 3.4, 2.2, 1.2][f] * w; for (let i = 0; i < N; i++) { const u = i / (N - 1); if (u < ekor || u > ujung) continue; const s = T * Math.sin(Math.PI * (u - ekor) / (ujung - ekor)) ** 0.6, y = N / 2 + dy * (u - 0.5); for (let e = Math.round(y - s); e <= y + s; e++) q.fillRect(f * N + i, e, 1, 1); } }
    return c;
  }
  const lembar = (k, img) => { ST[k] = { f: 'jejak-' + k, w: N, h: N, ax: N / 2, ay: N / 2, img }; };
  lembar('jSapu', busur({ rx: 50, ry: 17, a: 175, b: -15, t: 15 })); lembar('jNaik', busur({ rx: 46, ry: 46, a: 80, b: -80, t: 14 })); lembar('jBelah', busur({ rx: 48, ry: 48, a: -110, b: 62, t: 15 })); lembar('jPutar', busur({ rx: 53, ry: 16, a: 200, b: -170, t: 11 }));
  lembar('jTurun', garis_(46));
  const BIASA = ['sapu', 'naik', 'belah', 'putar'], T = ATURAN.tebasTempo;
  /* Jenis tebasan ke-i: urutannya bergeser tiap QTE, jadi tiga tebasan dalam satu QTE selalu berbeda. */
  const pilih = (qte, i, penutup) => penutup ? 'silang' : BIASA[(qte + i) % BIASA.length];
  const jejak = (s, x, y, arah, skala, d = T.jejak) => G.fx.push({ s, f: [0, 1, 2, 3, 4], d, x, y, arah, t0: G.t, skala });
  /* kena() dipanggil tepat saat bilah menyentuh musuh. Pendekar selalu kembali ke tempatnya mendarat, karena letak itu dipakai di giliran berikutnya. */
  async function main_(jenis, { tinggi, besar, kuat, kena }) {
    const h = G.hero, r = G.raja, x0 = h.x, y0 = h.y, d = h.arah, jauh = Math.abs(r.x - x0), x1 = x0 + d * Math.max(0, jauh - (besar ? 1.35 : 1)), k = (besar ? 1.25 : 1) * (kuat ? 1.6 : 1), my = y0 + (besar ? 0.8 : 0.65), pose = (s, f) => { h.s = s; h.f = f; }, maju = (s, f, ms = T.maju) => { pose(s, f); return gerak(ms, u => { h.x = x0 + (x1 - x0) * u; }); };
    if (jenis === 'silang') {
      const xl = r.x + d * 1.5, xm = r.x; pose('tMaju', 1); let sudah = false; await gerak(T.tembus, u => { h.x = x0 + (xl - x0) * u; if (!sudah && (h.x - xm) * d > -0.4) { sudah = true; r.putih = G.t + 70; jejak('jTurun', xm, tinggi, d, k * 1.15, T.jejak * 1.6); } });
      pose('tTebas', 2); await jeda(T.balik); h.arah = -d; pose('tTebas', 0); await gerak(T.tembus, u => { h.x = xl + (x0 - xl) * u; if (sudah && (h.x - xm) * d < 0.4) { sudah = false; jejak('jTurun', xm, tinggi, -d, k * 1.15, T.jejak * 1.6); kena(); } }); if (sudah) kena(); pose('tTebas', 2); await jeda(T.tahan); h.x = x0; h.arah = d;
    } else {
      if (jenis === 'sapu') { await maju('tTebas', 0); pose('tTebas', 1); jejak('jSapu', h.x + d * 0.45, my, d, k); kena(); await jeda(T.tebas); pose('tTebas', 2); }
      else if (jenis === 'naik') { await maju('tMaju', 0); pose('tMaju', 2); jejak('jNaik', h.x + d * 0.25, my, d, k); kena(); await gerak(T.tebas, u => { h.y = y0 + 0.35 * Math.sin(Math.PI * u); }); h.y = y0; }
      else if (jenis === 'belah') { pose('lompat', 3); await gerak(T.maju * 1.6, u => { h.f = u < 0.5 ? 3 : 4; h.x = x0 + (x1 - x0) * u; h.y = y0 + 0.8 * Math.sin(Math.PI / 2 * u); }); h.f = 5; jejak('jBelah', h.x + d * 0.3, my, d, k); kena(); await gerak(T.tebas * 0.7, u => { h.y = y0 + 0.8 * (1 - u * u); }); h.y = y0; h.f = 6; }
      else { await maju('tTebas', 0); jejak('jPutar', h.x + d * 0.1, my - 0.05, d, k); for (const [i, s] of [1, -1, 1].entries()) { h.arah = s * d; pose('tTebas', 1); if (i === 2) kena(); await jeda(T.tebas * 0.55); } pose('tTebas', 2); }
      await jeda(T.tahan); if (Math.abs(h.x - x0) > 0.02) { const xa = h.x; pose('elak', 1); await gerak(T.mundur, u => { h.x = xa + (x0 - xa) * u; }); }
    }
    h.x = x0; h.y = y0; h.arah = d; pose('lompat', 6);
  }
  return { main: main_, pilih, BIASA };
})();

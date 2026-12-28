/* PROYEKTIL STAFF OF VERTEX: Meteor Rune (gaya pilihan j) untuk pendekar dan Staff of Vertex.
   Meteor lahir dari lingkaran rune di kaki pendekar (titik akar x0), mengikuti persamaan, lalu SELALU meledak di titik puncak.
     'biasa'   = tidak ada target di puncak: letupan kecil, cincinnya sebesar jarak kena (0,5 kotak)
     'dahsyat' = target ada di puncak: hentakan, dua lengkung parabola, tiang cahaya di sumbu simetri, cincin rune
     'inti'    = seperti 'dahsyat', berwarna emas, untuk titik lemah
   Setelah meledak, debrisnya melanjutkan lintasan yang sama dan berakhir tepat di akar kedua (x2, 0).
   Semua digambar dengan kode di lapisan piksel yang sama besar dengan sprite (52 piksel = 1 kotak).
   Tidak menyimpan keadaan: tiap gambar hanya bergantung pada waktu yang diberikan. */
'use strict';
const ProyektilVertex = (() => {
  const U = 52, TAU = Math.PI * 2;
  /* warna dari terang ke gelap */
  const BIRU = ['#ffffff', '#dff1ff', '#8fd0ff', '#4a8cf0', '#2b46a8', '#1a2257'], EMAS = ['#ffffff', '#fff3c4', '#ffd95a', '#f2a02c', '#b3561c', '#4f2016'];
  /* tingkat 0-6 seperti rancangan Meteor Rune: r = inti, glif = tanda rune di cincin, ekor = panjang trail (kotak) */
  const TINGKAT = [
    { r: 5, glif: 0, ekor: 0.9 }, { r: 6, glif: 2, ekor: 1.2 }, { r: 7, glif: 3, ekor: 1.5 }, { r: 8, glif: 4, ekor: 1.8 }, { r: 9, glif: 6, ekor: 2.2 }, { r: 11, glif: 6, ekor: 2.7 }, { r: 13, glif: 8, ekor: 3.2 },
  ];
  const LAMA = { siap: 620, biasa: 520, dahsyat: 1250, inti: 1400 }, HENTI = 110;   // ms; HENTI = lama kilat sebelum ledakan mengembang
  const LEDAK = { biasa: 0.5, dahsyat: 1.7, inti: 1.9 };                            // jari-jari cincin (kotak)

  /* ---------- Lapisan piksel ---------- */
  const lap = document.createElement('canvas'), g = lap.getContext('2d'); let V = null;
  const X = x => Math.round((V.OX + x * V.S) / V.z), Y = y => Math.round((V.OY - y * V.S) / V.z);
  /* v = { W, H, S, OX, OY }: ukuran kanvas, piksel kanvas per kotak, letak (0, 0) */
  function mulai(v) { V = { ...v, z: v.S / U }; const w = Math.ceil(v.W / V.z), h = Math.ceil(v.H / V.z); if (lap.width !== w || lap.height !== h) { lap.width = w; lap.height = h; } else g.clearRect(0, 0, w, h); }
  function tempel(k) { k.save(); k.globalAlpha = 1; k.imageSmoothingEnabled = V.z < 1; k.drawImage(lap, 0, 0, lap.width * V.z, lap.height * V.z); k.restore(); }
  const kotak = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
  function cakram(x, y, r, c) { x = Math.round(x); y = Math.round(y); r = Math.round(r); if (r < 1) return kotak(x, y, 1, 1, c); g.fillStyle = c; for (let j = -r; j <= r; j++) { const w = Math.floor(Math.sqrt(r * r + r * 0.8 - j * j)); g.fillRect(x - w, y + j, w * 2 + 1, 1); } }
  /* cincin; gepeng = perbandingan tinggi (lingkaran di lantai), putus = [banyak ruas, putaran] */
  function cincin(x, y, r, t, c, gepeng = 1, putus) {
    if (r < 1) return; g.fillStyle = c; const n = Math.ceil(r * TAU / Math.max(1, t * 0.7)); for (let i = 0; i < n; i++) { const a = i / n * TAU; if (putus && ((a + putus[1]) / TAU * putus[0] % 1 + 1) % 1 > 0.6) continue; g.fillRect(Math.round(x + Math.cos(a) * r - t / 2), Math.round(y + Math.sin(a) * r * gepeng - t / 2), t, t); }
  }
  const GLIF = ['010111010', '110010011', '101010101', '011010110', '111101010', '010101111'];   // tanda rune 3 x 3
  function glif(x, y, k, c, u = 1, tepi) { const p = GLIF[((k % 6) + 6) % 6]; x = Math.round(x - 1.5 * u); y = Math.round(y - 1.5 * u); if (tepi) for (let i = 0; i < 9; i++) if (p[i] === '1') kotak(x + i % 3 * u - 1, y + Math.floor(i / 3) * u - 1, u + 2, u + 2, tepi); for (let i = 0; i < 9; i++) if (p[i] === '1') kotak(x + i % 3 * u, y + Math.floor(i / 3) * u, u, u, c); }
  const acak = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const jepit = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), keluar = u => 1 - (1 - u) ** 3, warna = L => L >= 6 ? EMAS : BIRU;
  function cahaya(x, y, r, c, a) { if (r < 1 || a <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; const d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, c); d.addColorStop(1, c + '00'); g.fillStyle = d; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); }

  /* ---------- Meteor ---------- */
  function bola(x, y, L, t, skala = 1) {   // x, y dalam piksel lapisan
    const T = TINGKAT[L], C = warna(L), r = T.r * skala, ri = r + 5 * skala;
    cahaya(x, y, r * 3.4, C[3], 0.55);
    if (L >= 4) cincin(x, y, ri + 5, 1, C[2], 1, [6, -t / 260]);
    if (L >= 6) for (let j = 0; j < 8; j++) { const a = j * TAU / 8 + t / 420; for (let k = 8; k < 14; k++) kotak(x + Math.cos(a) * (ri + k), y + Math.sin(a) * (ri + k), k < 11 ? 2 : 1, k < 11 ? 2 : 1, C[k < 11 ? 1 : 2]); }
    if (L >= 2 && skala > 0.5) cincin(x, y, ri, 1, C[2]);
    cakram(x, y, r + 1, C[5]); cakram(x, y, r, C[3]); cakram(x, y, r * 0.78, C[2]); cakram(x - r * 0.1, y - r * 0.12, r * 0.55, C[0]);
    if (skala > 0.5) for (let j = 0; j < T.glif; j++) { const a = t / 210 + j * TAU / T.glif; glif(x + Math.cos(a) * ri, y + Math.sin(a) * ri, j, C[0], 1, C[5]); }
  }
  /* trail sepanjang lintasan f dari x0 sampai x; d = arah (1 / -1) */
  function trail(f, x0, x, d, L, t) {
    const T = TINGKAT[L], C = warna(L), P = []; let s = 0, px = x, py = f(x); P.push([px, py, 0]);
    while (s < T.ekor) { const m = (f(px) - f(px - d * 0.01)) / 0.01, q = px - d * 0.05 / Math.sqrt(1 + m * m); if ((q - x0) * d <= 0) break; s += Math.hypot(q - px, f(q) - py); px = q; py = f(q); P.push([px, py, s]); }
    for (const [w, c] of [[1.15, 4], [0.85, 3], [0.55, 2], [0.28, 0]]) for (let i = P.length - 1; i >= 0; i--) { const u = P[i][2] / (T.ekor * (0.55 + w * 0.4)); if (u >= 1) continue; cakram(X(P[i][0]), Y(P[i][1]) + Math.sin(i * 0.9 + t / 45) * 1.5 * u, T.r * w * (1 - u), C[c]); }
    /* percikan dan serpihan glif tertinggal di titik lintasan yang tetap, jadi bentuk parabolanya ikut terbaca */
    const jarak = 0.22, n0 = Math.floor(Math.abs(x - x0) / jarak); for (let i = Math.max(0, n0 - 14); i <= n0; i++) { const xi = x0 + d * i * jarak, u = Math.abs(x - xi) / (1.2 + T.ekor); if (u >= 1 || u < 0.08) continue; const sx = X(xi) + (acak(i) - 0.5) * 16 * u, sy = Y(f(xi)) + (acak(i + 40) - 0.35) * 22 * u;
      if (L >= 3 && i % 3 === 0) { if (u < 0.8) glif(sx, sy, i, C[u < 0.4 ? 1 : 2], 1); } else kotak(sx, sy, u < 0.5 ? 2 : 1, u < 0.5 ? 2 : 1, C[u < 0.35 ? 0 : u < 0.7 ? 2 : 3]); }
  }
  /* ---------- Awal: tenaga berkumpul di crystal, tongkat dihentakkan, lingkaran rune terbuka di titik akar ---------- */
  function kumpul(cx, cy, L, u, t) {   // u 0..1; cx, cy = crystal tongkat (kotak)
    const C = warna(L), x = X(cx), y = Y(cy); for (let i = 0; i < 6 + L * 2; i++) { const v = (u * 1.6 + acak(i)) % 1, a = acak(i + 9) * TAU + v * 2.2, r = (1 - v) * (26 + L * 3); kotak(x + Math.cos(a) * r, y + Math.sin(a) * r, v > 0.5 ? 2 : 1, v > 0.5 ? 2 : 1, C[v > 0.6 ? 0 : 2]); } bola(x, y, L, t, 0.25 + 0.35 * keluar(jepit(u)));
  }
  const simpanan = (cx, cy, L, t) => bola(X(cx), Y(cy) + Math.sin(t / 300) * 1.5, L, t, 1.15);
  function segel(x0, L, u) {   // lingkaran rune di lantai, u 0..1
    const C = warna(L), x = X(x0), y = Y(0) - 2, r = (14 + L * 3) * keluar(jepit(u * 2.2)), a = jepit((1 - u) * 2.5); if (a <= 0) return; g.globalAlpha = a; cahaya(x, y, r * 1.6, C[3], 0.5 * a); cincin(x, y, r, 2, C[2], 0.3); cincin(x, y, r * 0.66, 1, C[1], 0.3); const n = TINGKAT[L].glif + 2; for (let j = 0; j < n; j++) { const s = j * TAU / n + u * 2.4; glif(x + Math.cos(s) * r * 0.84, y + Math.sin(s) * r * 0.25, j, C[0], 1, C[5]); } g.globalAlpha = 1;
  }

  /* ---------- Ledakan di titik puncak ---------- */
  function bintang(x, y, r, tebal, C) { for (const [q, c] of [[1, C[2]], [0.62, C[1]], [0.4, C[0]]]) { const R = Math.round(r * q); g.fillStyle = c; for (let i = -R; i <= R; i++) { const w = Math.max(1, Math.round(tebal * q * (1 - Math.abs(i) / R) ** 2)); g.fillRect(x + i, y - (w >> 1), 1, w); g.fillRect(x - (w >> 1), y + i, w, 1); } } }
  /* serpihan jatuh berpasangan, sama jauh dari sumbu simetri: tiap serpihan juga menempuh parabola */
  function serpihan(x, y, n, laju, s, C, lantai) { for (let i = 0; i < n; i++) { const vx = (0.25 + acak(i + 3)) * laju, vy = (0.2 + acak(i + 17)) * laju * 1.15, hidup = 0.55 + acak(i + 31) * 0.45, u = s / hidup; if (u >= 1) continue; const yy = y - vy * s + 210 * s * s; if (yy > lantai) continue; const b = u < 0.45 ? 3 : u < 0.75 ? 2 : 1; for (const d of [-1, 1]) kotak(x + d * vx * s, yy, b, b, C[u < 0.3 ? 0 : u < 0.6 ? 2 : 3]); } }
  function biasa(x, y, L, t, C, lantai) {
    const u = jepit(t / LAMA.biasa), R = LEDAK.biasa * U; if (u < 0.22) { cahaya(x, y, R * 1.3, C[3], 0.6); bintang(x, y, R * 0.95, 5, C); cakram(x, y, 6 + L * 0.6, C[0]); return; }
    const v = (u - 0.22) / 0.78, r = R * (0.55 + 0.45 * keluar(v)); g.globalAlpha = jepit((1 - v) * 1.8); cahaya(x, y, R, C[3], 0.35 * (1 - v)); if (v < 0.5) cakram(x, y, (1 - v * 2) * (7 + L), C[1]); cincin(x, y, r, v < 0.5 ? 2 : 1, C[2]); g.globalAlpha = 1; serpihan(x, y, 3 + L, 46, v * 0.5, C, lantai);
  }
  function dahsyat(x, y, L, t, C, jenis, lantai) {
    const k = 0.86 + L * 0.045, R = LEDAK[jenis] * U * k;
    if (t < HENTI) { cahaya(x, y, R * 1.2, C[2], 0.8); bintang(x, y, Math.round(R * 1.25), 13, C); cakram(x, y, 15 + L, C[1]); cakram(x, y, 11 + L, C[0]); return; }
    const s = (t - HENTI) / 1000, u = jepit((t - HENTI) / (LAMA[jenis] - HENTI)), m = keluar(jepit(u * 2.1));
    /* tiang cahaya di sumbu simetri x = h, dari puncak sampai lantai */
    if (u < 0.75) { const a = jepit((0.75 - u) * 3), w = Math.round((13 + L) * (1 - u) * jepit(u * 14)), H = lantai - y; g.save(); g.globalCompositeOperation = 'lighter'; for (const [q, c, b] of [[1.9, C[3], 0.28], [1, C[2], 0.5], [0.4, C[0], 0.85]]) { const ww = Math.max(1, Math.round(w * q)); g.globalAlpha = a * b; g.fillStyle = c; g.fillRect(x - (ww >> 1), y - Math.round(R * 1.15 * m), ww, H + Math.round(R * 1.15 * m)); } g.restore();
      g.globalAlpha = a; cincin(x, lantai - 2, 34 * k * m + 4, 2, C[2], 0.28); cincin(x, lantai - 2, 22 * k * m + 3, 1, C[1], 0.28); g.globalAlpha = 1; }
    cahaya(x, y, R * 1.25, C[3], 0.75 * (1 - u) ** 1.5);
    /* gumpalan api */
    if (u < 0.5) { const v = u / 0.5; for (const [q, c] of [[1, 4], [0.86, 3], [0.66, 2], [0.42, 0]]) for (let i = 0; i < 16; i++) { const a = i * 2.4 + acak(i) * 0.5, d = R * 0.56 * keluar(v) * Math.sqrt((i + 1) / 16), r = R * (0.31 - 0.009 * i) * q * (1 - v ** 1.7) * (0.7 + acak(i + 5) * 0.6) * (1 - (1 - q) * v * 1.1); if (r > 1) cakram(x + Math.cos(a) * d, y + Math.sin(a) * d, r, C[c]); } if (v < 0.45) cakram(x, y, R * 0.34 * (1 - v * 2), C[0]); }
    /* dua lengkung kejut berbentuk parabola, puncaknya di titik ledakan */
    for (const [tunda, tb, c] of [[0, 5, 1], [0.13, 3, 2]]) { const v = jepit((u - tunda) / 0.5); if (v <= 0 || v >= 1) continue; const lebar = R * 1.35 * keluar(v), yy = y - R * 0.55 * keluar(v); g.globalAlpha = jepit((1 - v) * 2.2); for (let i = -lebar; i <= lebar; i++) { const q = i / (R * 1.35), e = Math.max(1, Math.round(tb * (1 - (i / lebar) ** 2) + 0.4)); kotak(x + i, yy + q * q * R * 1.5, 1, e, C[c]); } g.globalAlpha = 1; }
    /* cincin kejut + cincin rune */
    if (u < 0.55) { g.globalAlpha = jepit((0.55 - u) * 4); cincin(x, y, R * m, u < 0.18 ? 4 : u < 0.35 ? 3 : 2, C[u < 0.18 ? 0 : 2]); g.globalAlpha = 1; }
    const a = jepit((1 - u) * 2.2) * jepit(u * 9); g.globalAlpha = a; const rr = R * 0.72 * m; cincin(x, y, rr, 1, C[2], 1, [12, t / 900]); const n = 6 + Math.round(L * 0.7); for (let j = 0; j < n; j++) { const b = j * TAU / n - t / 900; glif(x + Math.cos(b) * rr, y + Math.sin(b) * rr, j, C[u < 0.5 ? 0 : 1], 2, C[5]); } g.globalAlpha = 1;
    serpihan(x, y, 10 + L * 2, 150 * k, s, C, lantai);
  }

  /* ---------- Debris: pecahan meteor yang meneruskan persamaannya sampai akar kedua ----------
     p = { f, h, x2, L, jenis, umur, laju }: h = x titik puncak, laju = kotak mendatar per ms (sama dengan laju meteor).
     Pecahan pertama tepat di lintasan; yang lain menyebar di tengah jalan lalu merapat lagi, jadi semuanya jatuh di x2. */
  const susul = L => 150 + L * 28;   // ms antara pecahan pertama dan terakhir
  /* a > 0 (lembah.js): letak(u) = titik di lintasan, tiba = lama perjalanan, y2 = tinggi ujungnya */
  const lamaDebris = p => (p.tiba ?? Math.abs(p.x2 - p.h) / p.laju) + susul(p.L) + 620;
  function debris(p, t) {
    const C = p.jenis === 'inti' ? EMAS : warna(p.L), d = Math.sign(p.x2 - p.h), J = Math.abs(p.x2 - p.h), tiba = p.tiba ?? J / p.laju, besar = p.jenis === 'biasa' ? 0 : 1, n = 9 + p.L * 2 + besar * 5, sebar = (8 + p.L + besar * 7) * Math.min(1, J / 2);
    const di = (i, um) => { const u = um / tiba, x = p.letak ? p.letak(jepit(u))[0] : p.h + d * J * u, m = (p.f(x + 0.01) - p.f(x - 0.01)) / 0.02, q = Math.hypot(1, m), o = i ? (acak(i + 60) - 0.5) * 2 * sebar * Math.sin(Math.PI * Math.sqrt(jepit(u))) : 0; return [X(x) + o * m / q, Y(p.f(x)) + o / q]; };
    for (let i = n - 1; i >= 0; i--) {
      const um = p.umur - i / n * susul(p.L); if (um < 0 || um >= tiba) continue; const b = i === 0 ? 4 + besar : acak(i + 80) > 0.55 ? 3 + besar : 2 + besar * 0.6;
      for (let k = 7; k >= 1; k--) { const v = um - k * 13; if (v < 0) continue; const [x, y] = di(i, v), w = Math.max(1, b * (1 - k / 8)); cakram(x, y, w - 1, C[k > 4 ? 4 : k > 2 ? 3 : 2]); }
      const [x, y] = di(i, um); if (i && i % 3 === 0) glif(x, y, i + Math.floor(t / 90), C[0], b > 3 ? 2 : 1, C[5]); else { cakram(x, y, b, C[4]); cakram(x, y, b - 1, C[2]); cakram(x, y, b - 2, C[0]); }
    }
    const z = p.umur - tiba; if (z >= 0) {   // berakhir di akar: percikan dan lingkaran rune kecil di (x2, 0)
      const u = jepit(z / (susul(p.L) + 620)), x = X(p.x2), y = Y(p.y2 ?? 0) - 2, a = jepit((1 - u) * 2.2), r = (12 + p.L + besar * 5) * keluar(jepit(u * 3)); g.globalAlpha = a; cahaya(x, y, r * 1.7, C[3], 0.6 * a); if (!p.y2) { cincin(x, y, r, 2, C[2], 0.3); cincin(x, y, r * 0.55, 1, C[1], 0.3); } g.globalAlpha = 1;
      if (z < 160) bintang(x, y, Math.round((12 + besar * 6) * (1 - z / 220)), 4, C); serpihan(x, y - 2, 5 + besar * 3, 62, z / 1000, C, Y(0));
    }
  }

  /* ---------- Yang dipanggil halaman ---------- */
  return {
    TINGKAT, LAMA, LEDAK, HENTI, lamaDebris,
    /* Charge duel bebas: 0, +20, +40, dan ULTIMATE */
    tingkatDuel: (simpan, ultimate) => ultimate ? 6 : simpan >= 40 ? 5 : simpan >= 20 ? 4 : 2,
    /* s = { kumpul: {x, y, L, u}, simpanan: {x, y, L}, segel: {x0, L, u}, terbang: {f, x0, x, d, L}, ledak: {x, y, L, jenis, umur}, debris: {f, h, x2, L, jenis, umur, laju} }; semua boleh kosong */
    gambar(k, v, t, s) {
      const e = s.ledak && s.ledak.umur >= 0 && s.ledak.umur < LAMA[s.ledak.jenis] ? s.ledak : null, b = s.debris && s.debris.umur >= 0 && s.debris.umur < lamaDebris(s.debris) ? s.debris : null; if (!s.kumpul && !s.simpanan && !s.segel && !s.terbang && !e && !b) return; mulai(v);
      if (s.segel) segel(s.segel.x0, s.segel.L, s.segel.u); if (s.simpanan) simpanan(s.simpanan.x, s.simpanan.y, s.simpanan.L, t); if (s.kumpul) kumpul(s.kumpul.x, s.kumpul.y, s.kumpul.L, s.kumpul.u, t);
      if (s.terbang) { const p = s.terbang; trail(p.f, p.x0, p.x, p.d, p.L, t); bola(X(p.x), Y(p.f(p.x)), p.L, t); }
      if (b) debris(b, t);   // di bawah ledakan, jadi keluar dari dalam apinya
      if (e) { const C = e.jenis === 'inti' ? EMAS : warna(e.L), x = X(e.x), y = Y(e.y), lantai = Y(e.y < 0 ? e.y - 1.2 : 0); if (e.jenis === 'biasa') biasa(x, y, e.L, e.umur, C, lantai); else dahsyat(x, y, e.L, e.umur, C, e.jenis, lantai); }
      tempel(k);
    },
  };
})();

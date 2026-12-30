/* LEVEL 3, Vertex Mount: arena gunung, batu yang menghalangi lintasan, fase terbang Mountain Wyvern, dan soal penutup dengan Staff of Vertex. Angka dan bentuk serangannya di aturan.js.
   G.batu = batu penghalang yang sedang berdiri { kiri, kanan, bawah, atas, dari, t0, kena }, G.pijak = pijakan pendekar, G.runtuhan = batu yang sedang runtuh. G.tongkat = Staff of Vertex yang tertancap { x }. */
'use strict';
/* ---------- Latar ---------- */
const SUSUN_GUNUNG = [['dinding-tebing', -9.5], ['batu-salju', -7.5], ['gapura-batu', -5.5], ['pinus', -3.5], ['menara-batu', -2.5], ['tumpukan-batu', -0.5], ['pinus', 1.5], ['batu-salju', 3.5], ['dinding-tebing', 5.5], ['menara-batu', 7.5], ['sarang', 9.5], ['gapura-batu', 11.5], ['pinus', 13.5]];
function latarGunung() {
  const z = S / U, I = n => IMG['gunung-' + n]; g.imageSmoothingEnabled = z < 1; g.fillStyle = '#2a365c'; g.fillRect(0, 0, W, H); const s = I('langit'); if (s.naturalWidth) g.drawImage(s, 0, 0, W, OY + 1);
  g.globalAlpha = 0.59; for (const [n, u, v, laju] of [['awan-1', 0.42, 0.14, 1.2], ['awan-3', 0.02, 0.27, 0.7], ['awan-2', 0.8, 0.38, 1]]) { const a = I(n), w = a.naturalWidth * z, p = W + w; g.drawImage(a, (((W * u - G.kam * 0.08 * S - G.t * laju * 0.002 * z) % p) + p) % p - w, OY * v, w, a.naturalHeight * z); }
  g.globalAlpha = 1; strip1('gunung-jauh', null, 0.3);
  g.globalAlpha = 0.5; [['apung-1', -4.2, 4.9], ['apung-2', 4.9, 5.6], ['apung-3', 0.2, 4.4], ['apung-3', 8.3, 4.7]].forEach(([n, x, y], i) => { const a = I(n); g.drawImage(a, W / 2 + (x - G.kam * 0.6) * S - a.naturalWidth * z / 2, OY - y * S + 3 * z * Math.sin(G.t / 700 + i * 2), a.naturalWidth * z, a.naturalHeight * z); }); g.globalAlpha = 1;   // batu melayang di latar dipudarkan dan bergeser lebih lambat, supaya tidak dikira penghalang
  if (G.tebing.length) {   // tanpa lantai: kaki gunung tenggelam dalam kabut, jurangnya makin gelap ke bawah
    g.fillStyle = 'rgba(38,60,112,.3)'; g.fillRect(0, 0, W, OY); const q = g.createLinearGradient(0, OY - S * 0.4, 0, Math.max(H, OY + S)); q.addColorStop(0, '#5a6ba600'); q.addColorStop(0.25, '#5a6ba6'); q.addColorStop(0.6, '#27325c'); q.addColorStop(1, '#0d1128'); g.fillStyle = q; g.fillRect(0, OY - S * 0.4, W, H);
    g.globalAlpha = 0.28; for (const [n, u, y, laju] of [['awan-3', 0.1, 0.35, 1], ['awan-3', 0.62, 0.9, 0.6], ['awan-1', 0.4, 1.3, 0.8]]) { const a = I(n), w = a.naturalWidth * z * 1.6, p = W + w; g.drawImage(a, (((W * u - G.kam * 0.4 * S - G.t * laju * 0.004 * z) % p) + p) % p - w, OY + y * S, w, a.naturalHeight * z * 1.6); } g.globalAlpha = 1; return; }
  for (const [n, x] of SUSUN_GUNUNG) benda('gunung-' + n, x, 1); g.fillStyle = 'rgba(38,60,112,.3)'; g.fillRect(0, 0, W, OY); g.fillStyle = '#28324f'; g.fillRect(0, OY, W, H - OY); strip1('gunung-lantai', OY - 6 * z, 1); if (G.bawah) { const y = OY + 34 * z; g.fillStyle = '#28324f'; g.fillRect(0, y, W, H - y); }
}

/* ---------- Batu ---------- */
const LAMA_BATU = 620;
/* Mengganti batu penghalang yang berdiri. null = runtuh. Batu yang letaknya sama tidak runtuh dulu. */
const runtuhkan = b => { if (!b) return; G.runtuhan.push({ ...b, runtuh: G.t }); if (b.bawah === 0) G.goyang = G.t + 200; };
function pasangBatu(B) {
  const b = G.batu; if (b && B && ['kiri', 'kanan', 'bawah', 'atas'].every(k => Math.abs(b[k] - B[k]) < 0.01)) return false;
  runtuhkan(b); G.batu = B ? { ...B, dari: B.bawah === 0 ? 0 : B.atas + 1, t0: G.t } : null; if (B && B.bawah === 0) G.goyang = G.t + 500; return !!B;
}
/* ---------- Tebing dan jurang (aturan j: Level 3 dan Gema Wyvern, tata letaknya berubah tiap 2 giliran) ----------
   G.tebing = tebing yang berdiri [{ kiri, kanan, atas, a, b, dari (tepi dan tinggi sebelum bergerak), t0 }]; kosong = lantai utuh. G.umurTebing = sudah berapa giliran tata letak itu dipakai, G.xTebing = tempat pendekar saat tata letak itu dipasang.
   G.pijak = batu penghalang yang didarati pendekar { kiri, kanan, bawah, atas }; hero.dasar = tinggi tempat ia berdiri. Cara memilih tata letak ada di aturan.js (pilihTebing). */
Object.assign(G, { pijak: null, batu: null, runtuhan: [], tebing: [], umurTebing: 0, xTebing: null });
const medanG = () => [...G.tebing, G.pijak, G.batu].filter(Boolean), permukaanG = (x, maks) => permukaan(medanG(), x, maks), LAMA_TEBING = 800;
/* Tempat berdiri terdekat dari x di puncak tebing; bulat = hanya angka bulat (untuk pendekar) */
function dekatTebing(x, m = 0.7, bulat = false) {
  if (!G.tebing.length) return x; const B = Math.floor(A.arena), L = G.tebing.flatMap(t => bulat ? Array.from({ length: 2 * B + 1 }, (_, i) => i - B).filter(n => n > t.kiri + 0.2 && n < t.kanan - 0.2) : t.kanan - t.kiri < 2 * m ? [(t.kiri + t.kanan) / 2] : [Math.max(t.kiri + m, Math.min(t.kanan - m, x))]).filter(v => Math.abs(v) <= A.arena - 0.35);
  return L.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a, L[0] ?? x);
}
/* Tata letak saat lawan baru datang, sebelum giliran pertama: pendekar dan lawan di tebing setinggi lantai */
function siapkanTebing(x, xr) { let T = null; for (let i = 0; i < 40 && !T; i++) T = buatTebing(x, 0, [[xr, 0]]); G.tebing = (T || [{ kiri: -13, kanan: 13, atas: 0 }]).map(t => ({ ...t, a: t.kiri, b: t.kanan, dari: t.atas, t0: G.t })); G.umurTebing = A.tebing.tiap; G.xTebing = x; }
/* Memilih serangan beserta tata letaknya: { o, sk (skala, hanya Level 4), T, baru } */
function pilihGunung(blh) {
  const h = G.hero, U = URUTAN[G.fase], ids = [0, 1, 2].map(i => U[(G.urut + i) % 3]), lama = G.akarLama?.fase === G.fase ? G.akarLama.L : [];
  const cek = L4() ? L => { if (G.sisaSkala > 0) { const muat = L.filter(o => muatSkala(o, blh, G.skala, G.senjata)); if (muat.length) return { K: G.skala, naik: 0, muat, tetap: true }; } return pilihSkala(L, blh, G.skala, G.senjata); } : L => { const muat = L.filter(o => amanTebing(o, blh, G.senjata)); return muat.length ? { muat } : null; }, uji = L => { const B = lama.length ? L.filter(o => !masihKena(lama[0], o, blh)) : L; return B.length ? cek(B) : null; };   // serangan yang masih bisa dikenai persamaan terakhir tidak dipilih
  let P = pilihTebing(ids, h.x, h.dasar, G.sisi, G.tebing.length ? { T: G.tebing, umur: G.umurTebing, pindah: h.x !== G.xTebing } : null, uji, t => (G.giliran === 0 && t === A.pijakan.awal ? -6 : 0) + lama.reduce((v, e, i) => v + (bisaDiulang(e, h.x, blh, t) ? 10 - i : 0), 0));
  if (!P) { const T = [{ kiri: -13, kanan: 13, atas: 0 }]; for (const id of ids) for (const s of [G.sisi, -G.sisi]) for (let v = 0; v < SERANGAN[id].inti.length && !P; v++) { const o = situasi(id, h.x, s, v, null, 0, T); if (o) P = { id, T, baru: true, hasil: { muat: [o], K: L4() && { sx: 1, sy: 1 }, naik: 0 } }; } }   // cadangan: satu puncak yang lebar
  G.urut = U.indexOf(P.id) + 1; const { muat, K, naik, tetap } = P.hasil, v = pilihBentuk(P.id, muat.map(o => o.v), blh, G.jejak), o = muat.find(z => z.v === v); return { o, sk: K ? { o, K: { sx: K.sx, sy: K.sy, ...titikAsal4(o, naik) }, baru: !tetap } : null, T: P.T, baru: P.baru };
}
/* Tebing naik, turun, dan bergeser ke tata letak baru; pendekar terbawa oleh tebing di bawahnya */
async function pasangTebing(T, baru) {
  if (!baru) { G.umurTebing++; return; } const h = G.hero, r = G.raja, y0 = h.y, r0 = r.y, lama = G.tebing, pakai = new Set(); G.umurTebing = 1; G.xTebing = h.x; runtuhkan(G.pijak); G.pijak = null;
  G.tebing = T.map(t => { const m = (t.kiri + t.kanan) / 2, l = lama.filter(o => !pakai.has(o) && o.kanan > t.kiri && o.kiri < t.kanan).sort((p, q) => Math.abs((p.kiri + p.kanan) / 2 - m) - Math.abs((q.kiri + q.kanan) / 2 - m))[0]; if (l) pakai.add(l); return { kiri: t.kiri, kanan: t.kanan, atas: t.atas, a: l ? l.kiri : t.kiri, b: l ? l.kanan : t.kanan, dari: l ? l.atas : -4, t0: G.t }; });
  for (const l of lama) if (!pakai.has(l)) G.runtuhan.push({ ...l, tebing: true, runtuh: G.t }); const k = permukaanG(h.x), kr = Math.max(permukaanG(r.x), r0 > 1 ? r0 : 0); h.s = 'diam'; G.goyang = G.t + LAMA_TEBING * 0.7;
  if (!G.kenal.has('naik')) { G.kenal.add('naik'); kata('<b class="kuning">Tebingnya bergerak!</b> Tebing pijakanmu tidak bergeser, tetapi yang lain berubah.'); }
  await gerak(LAMA_TEBING, u => { const n = u * u * (3 - 2 * u); h.y = y0 + (k - y0) * n; if (!r.hilang) r.y = r0 + (kr - r0) * n; }); h.y = h.dasar = k; r.y = kr;
}
/* Tebing merapat menjadi lantai utuh: soal penutup, dan lawan yang tidak memakai tebing */
async function ratakanTebing() { if (!G.tebing.length) return; const h = G.hero, r = G.raja, y0 = h.y, r0 = r.y; for (const t of G.tebing) G.runtuhan.push({ ...t, tebing: true, runtuh: G.t }); runtuhkan(G.pijak); G.pijak = null; G.tebing = []; G.goyang = G.t + 500; await gerak(480, u => { h.y = y0 * (1 - u); r.y = r0 * (1 - u); }); h.y = h.dasar = 0; r.y = 0; }
/* Pendekar melangkah ke angka bulat terdekat di pijakan yang sama: bentuk puncak jarang mendarat tepat di angka bulat */
async function rapikanKaki(wajib = false) {
  const h = G.hero, x0 = h.x; if (Math.abs(x0 - Math.round(x0)) < 1e-6) { h.x = Math.round(x0); return; } if (!wajib && !LEVEL3.includes(G.fase) && !L4()) return;
  const B = medanG(), kini = B.find(b => x0 > b.kiri - 0.01 && x0 < b.kanan + 0.01 && Math.abs(b.atas - h.dasar) < 0.01), ok = x => Math.abs(x) < A.arena && (kini ? x >= kini.kiri && x <= kini.kanan : !B.some(b => b.bawah === 0 && x > b.kiri && x < b.kanan));
  const L = [Math.round(x0), Math.floor(x0), Math.ceil(x0), Math.floor(x0) - 1, Math.ceil(x0) + 1].filter(ok), x1 = L.sort((a, b) => Math.abs(a - x0) - Math.abs(b - x0))[0] ?? Math.round(x0);
  h.arah = Math.sign(x1 - x0) || h.arah; await gerak(150 + 120 * Math.abs(x1 - x0), u => { h.s = 'lompat'; h.f = 6; h.x = x0 + (x1 - x0) * u; h.y = h.dasar + 0.25 * Math.sin(Math.PI * u); }); Object.assign(h, { x: x1, y: h.dasar, s: 'diam' });
}
/* Pendekar mendarat di batu penghalang: batu itu menjadi pijakannya, dan pijakan lamanya runtuh */
function tukarPijak() { const h = G.hero, b = G.batu; if (!b || !h.dasar || Math.abs(b.atas - h.dasar) > 0.01 || h.x < b.kiri - 0.02 || h.x > b.kanan + 0.02) return; runtuhkan(G.pijak); G.pijak = { ...b, dari: b.atas }; G.batu = null; }
const kulit = {}, kulitBatu = n => G.tempat !== 'kawah' ? IMG[n] : kulit[n] || (kulit[n] = Object.assign(warnai(IMG[n], 'abu'), { naturalWidth: IMG[n].naturalWidth, naturalHeight: IMG[n].naturalHeight }));   // batu yang sama, warna kawah
function satuBatu(b) {
  const u = b.runtuh ? 1 : Math.min(1, (G.t - b.t0) / LAMA_BATU), r = b.runtuh ? (G.t - b.runtuh) / 480 : 0; if (r >= 1) return; const n = u * (2 - u), atas = b.dari + (b.atas - b.dari) * n, tengah = (b.kiri + b.kanan) / 2, lebar = b.kanan - b.kiri, goyang = b.kena && G.t - b.kena < 400 ? Math.sin(G.t / 18) * px(2) : 0; g.save();
  if (b.bawah === 0) { const i = kulitBatu(lebar > 2 ? 'gunung-bukit-L' : 'gunung-bukit-S'), z = (lebar + 0.3) * S / i.naturalWidth, y = SY(atas * (1 - r * r)); g.beginPath(); g.rect(0, 0, W, OY + 1); g.clip(); g.globalAlpha = 1 - r * 0.6; g.imageSmoothingEnabled = z < 1; g.drawImage(i, SX(tengah) - i.naturalWidth * z / 2 + goyang, y, i.naturalWidth * z, i.naturalHeight * z); }
  else { const i = kulitBatu(lebar > 2 ? 'gunung-platform-L-a' : 'gunung-platform-M-a'), w = lebar * S, h = (b.atas - b.bawah) * S; g.globalAlpha = (1 - r) * (b.pijak ? 1 : n); g.imageSmoothingEnabled = w < i.naturalWidth; g.drawImage(i, SX(b.kiri) + goyang, SY(atas) + r * r * S * 2 + (b.runtuh || b.pijak ? 0 : Math.sin(G.t / 600) * px(1)), w, h * (b.pijak ? 1.2 : 1.08)); }
  g.restore(); const f = r ? Math.floor(r * 4) : u < 1 && b.bawah === 0 && b.atas > b.dari ? Math.floor(u * 4) : -1; if (f >= 0) { const i = kulitBatu(r ? 'gunung-runtuh' : 'gunung-naik'), z = S / U * 1.2; g.imageSmoothingEnabled = z < 1; g.drawImage(i, f * 96, 0, 96, i.naturalHeight, SX(tengah) - 48 * z, (b.bawah ? SY(b.bawah) + r * S : OY) - i.naturalHeight * z + 2, 96 * z, i.naturalHeight * z); }
}
/* Satu tebing: puncaknya rata, dindingnya menerus sampai ke dasar jurang di bawah layar */
function satuTebing(t) {
  const n = t.runtuh ? 1 : (u => u * u * (3 - 2 * u))(Math.min(1, (G.t - t.t0) / LAMA_TEBING)), r = t.runtuh ? (G.t - t.runtuh) / 480 : 0; if (r >= 1) return; const a = t.a + (t.kiri - t.a) * n, b = t.b + (t.kanan - t.b) * n, atas = t.dari + (t.atas - t.dari) * n - 5 * r * r, X = SX(a), w = (b - a) * S, y = SY(atas); if (X > W || X + w < 0 || y > H) return;
  const i = kulitBatu(b - a > 2.2 ? 'gunung-bukit-L' : 'gunung-bukit-S'), [iw, ih] = [i.naturalWidth, i.naturalHeight], banyak = Math.max(1, Math.round((b - a) / 3.4)), z = (w / banyak + 0.3 * S) / iw; g.save(); g.imageSmoothingEnabled = z < 1; g.globalAlpha = 1 - r * 0.7;
  for (let m = 0; m < banyak; m++) { const xm = X + w * (m + 0.5) / banyak - iw * z / 2; for (let yy = y + (ih - 26) * z; yy < H; yy += (ih - 60) * z) g.drawImage(i, 0, 26, iw, ih - 26, xm - iw * z * 0.03, yy, iw * z * 1.06, (ih - 26) * z); g.drawImage(i, xm, y, iw * z, ih * z); }
  g.restore();
}
const gelapJurang = () => { const y = OY + S * 0.4; if (y >= H) return; const q = g.createLinearGradient(0, y, 0, H), w = G.tempat === 'kawah' ? '58,15,20' : '13,17,40'; q.addColorStop(0, `rgba(${w},0)`); q.addColorStop(1, `rgba(${w},.75)`); g.fillStyle = q; g.fillRect(0, y, W, H - y); };
function gambarBatu() { if (G.tempat !== 'gunung' && G.tempat !== 'kawah') return; for (const b of G.runtuhan) if (b.tebing) satuTebing(b); G.tebing.forEach(satuTebing); if (G.tebing.length) gelapJurang(); for (const b of [...G.runtuhan, G.batu, G.pijak]) if (b && !b.tebing) satuBatu(b); G.runtuhan = G.runtuhan.filter(b => G.t - b.runtuh < 480); if (G.tongkat) { const i = IMG['gunung-tongkat'], z = S / U * 1.15; g.imageSmoothingEnabled = z < 1; g.drawImage(i, 48 * (Math.floor(G.t / 400) % 2), 0, 48, 72, SX(G.tongkat.x) - 24 * z, OY - 70 * z, 48 * z, 72 * z); } }
/* Kotak batu + batas yang berlaku untuk senjata yang dipegang: bukit dilewati di atasnya, platform di bawahnya */
function batasBatu(o) {
  const B = o.batu; if (!B) return; const bukit = B.bawah === 0, t = bukit ? B.atas : B.bawah - (G.senjata === 'katana' ? ATURAN.tubuhJebakan : 0), X = SX(B.kiri), w = (B.kanan - B.kiri) * S; kotak([B.kiri, B.bawah, B.kanan, B.atas], '#ff7a68', 1.5, '#ff3a2e20');
  if (!bukit && t < B.bawah) { g.fillStyle = '#ff3a2e26'; g.fillRect(X, SY(B.bawah), w, (B.bawah - t) * S); } g.strokeStyle = '#150b1bcc'; g.lineWidth = px(5); g.beginPath(); g.moveTo(X - px(6), SY(t)); g.lineTo(X + w + px(6), SY(t)); g.stroke(); g.strokeStyle = '#ff7a68'; g.lineWidth = px(2.5); g.setLineDash([px(8), px(5)]); g.stroke(); g.setLineDash([]);
  teks(`${bukit ? 'di atas' : 'di bawah'} ${bilangan(dY(t))}`, X + w / 2, (bukit ? SY(t) : SY(B.atas)) - px(12), '#ff9d8f', 14);   // tulisannya selalu di atas batu, supaya tidak menutupi titik lemah
}
/* Kalimat saat lintasan terhalang: jebakan goblin atau batu */
function kataHalang(r, o) {
  const x = uX2(Math.round(r.x * 2) / 2), J = o.jebakan, B = (o.medan || []).find(b => r.x > b.kiri - 0.05 && r.x < b.kanan + 0.05); if (!B) return `<b class="merah">Menabrak jebakan</b> di sekitar ${x_} = ${x}.` + (r.lembah ? '' : ` Lintasanmu di sana lebih tinggi dari batas ${tulis(r.lompat ? J.batas : J.bawah)}.`);
  const bukit = B.bawah === 0; return `<b class="merah">Menabrak ${bukit ? 'tebing' : 'batu melayang'}</b> di sekitar ${x_} = ${x}. Tinggimu di sana ${uY2(Math.max(0, Math.round(r.y * 4) / 4))}, ${bukit ? `puncak tebingnya ${uY2(B.atas)}` : `batasnya ${uY2(B.bawah - (r.lompat ? A.tubuhJebakan : 0))}`}.`;
}

/* ---------- Penjelasan sekali per hal baru, percakapan antar lawan ada di cerita.js ---------- */
const KENAL_GUNUNG = [
  ['pijakan', o => o.k > 0, o => `Kamu berdiri di (${tulis(o.h)}, ${o.k}), jadi kakimu <b>bukan akar</b>. Pilih titik puncak (${NAMA.xp}, ${NAMA.yp}), lalu masukkan letak kakimu untuk mencari ${NAMA.a}.`, 1],
  ['rendah', o => o.k >= o.inti[1] && o.k > 0 && G.giliran > 2, () => 'Titik lemahnya <b class="kuning">tidak lebih tinggi dari kakimu</b>. Taruh titik puncak di antara kalian, supaya lintasannya turun ke sana.', 2],
  ['jurang', o => o.tebing && G.giliran > 1, () => 'Di antara tebing ada <b class="merah">jurang</b>. Dengan katana, lintasanmu harus berakhir <b class="hijau">di puncak tebing</b>. Letak tebingnya berubah tiap 2 giliran.', 4],
  ['crossbow', () => boleh().includes('crossbow') && !G.ulang && G.tingkat !== 'sulit', () => `<b class="kuning">Magic Crossbow</b> yang sudah murni itu milikmu. Buka lewat ikon gear. Crystalnya berangkat <b>1 kotak di depan kakimu</b>, setinggi pijakanmu.`, 5],
  ['tukik', o => o.tukik, () => 'Sambarannya turun lalu naik lagi: parabola yang <b class="biru">terbuka ke atas</b>. Serang bayangannya di dekat titik terendahnya.', 2],
  ['platform', o => o.batu && o.batu.bawah > 0, () => 'Batu melayang menghalangi jalanmu. Lintasanmu harus lewat <b class="merah">di bawah garis putus-putus</b>, atau mendarat di atas batunya.', 4],
  ['bukit', o => o.batu && o.batu.bawah === 0, o => `Bukit itu setinggi ${tulis(o.batu.atas)}. Tinggimu harus <b class="merah">lebih dari itu</b> di ${x_} = ${tulis(o.batu.kiri)} dan di ${x_} = ${tulis(o.batu.kanan)}. Dengan katana, kamu juga boleh mendarat di puncaknya.`, 1],
  ['angin', o => o.id === 'gust', () => 'Angin itu tidak melukaimu, tetapi menghempaskanmu. Tempat berangkatmu berubah, jadi hitung lagi dari sana.', 1],
];
async function kenalkanGunung(o) { const k = KENAL_GUNUNG.find(([n, ada]) => !G.kenal.has(n) && ada(o)); if (!k) return; G.kenal.add(k[0]); await dialog(k[2](o), { potret: k[3], tombol: ['Mengerti'] }); }

/* ---------- Mountain Wyvern mengudara ---------- */
async function faseBadai() {
  const r = G.raja, y0 = permukaanG(r.x); G.jejak = jejakBaru(); pasangBatu(null); Object.assign(G, { naikFase: false, fase: 'badai', urut: 0, giliranLawan: 0, o: null }); r.y = y0; mode('gerak'); kata('<b class="kuning">Wyvern mengudara!</b> Tidak ada lagi daerah hijau di bawahnya.');
  for (const [p, d] of [['wyvern-kena', 420], ['wyvern-tegak', 700], ['wyvern-raung', 0]]) { pasang(p); if (p === 'wyvern-tegak') G.goyang = G.t + 600; await jeda(d); } await gerak(700, u => { pasang('wyvern-raung'); r.y = y0 + 1.6 * u; }); G.goyang = G.t + 300; await jeda(400);
}

/* ---------- Penutup: Staff of Vertex (aturan j: hanya untuk serangan terakhir) ---------- */
/* Pada permainan pertama staff belum terbuka, jadi HP wyvern terkunci di `sisa` sampai soal penutup selesai. */
const perluStaff = () => G.fase === 'badai' && !boleh().includes('staff');
function rajaHabis() { if (perluStaff() && G.nyawaRaja <= A.wyvern.sisa) { G.nyawaRaja = A.wyvern.sisa; return true; } return G.nyawaRaja <= 0; }
const isiPuncak = o => { const [xp, yp] = o.inti; G.E.xp = dari(xp); G.E.yp = dari(yp); G.buka = ['a']; G.pilih = 'a'; G.segar = true; };
async function penutupStaff() {
  const h = G.hero, r = G.raja, K = A.penutup; mode('gerak'); pasangBatu(null); Object.assign(G, { lihat: false, o: null, kurva: null, bidik: null, titik: [], selisih: null, crystal: null, main: false, simpan: 0, judul: null }); h.s = 'diam'; await ratakanTebing(); await rapikanKaki(); h.y = 0; $('rumus').innerHTML = ''; $('sederhana').innerHTML = '';
  kata('<b class="kuning">Wyvern hampir tumbang,</b> tetapi Vertex Crystal masih mengikatnya. Katana dan crossbow tidak bisa melepaskannya.'); { const y = r.y; await gerak(420, u => { pasang('wyvern-pental'); r.y = y * (1 - u); }); } G.goyang = G.t + 500; await jeda(1500);
  const x0 = Math.round(h.x), s0 = Math.sign(r.x - x0) || 1, muat = [[x0 - 2 * s0, s0], [x0 + 2 * s0, s0], [x0 - 2 * s0, -s0], [0, s0]].find(([x, s]) => Math.abs(x) <= A.dekatOrigin && situasi('penutup', x, s)) || [0, 1], [xt, s] = muat;
  G.tongkat = { x: xt }; G.fx.push({ s: 'bautBiru', f: [4, 5, 4, 5], d: 110, x: xt, y: 1.2, t0: G.t, skala: 1.4 }); kata('<b class="biru">Sebuah tongkat tua tertancap di antara batu.</b> Pendekar melesat meraihnya.'); await jeda(900); { const a = h.x; h.arah = Math.sign(xt - a) || 1; h.s = 'lompat'; h.f = 3; await gerak(420, u => { h.x = a + (xt - a) * u; h.y = 1.2 * 4 * u * (1 - u); }); }
  Object.assign(h, { x: xt, y: 0, s: 'rapal', f: 1, arah: s }); G.tongkat = null; G.fase = 'penutup'; G.senjata = 'staff'; G.orb = null; await jeda(300); h.f = 2; G.fx.push({ s: 'bautBiru', f: [8, 9, 10, 11], d: 90, x: xt + s * 0.5, y: 1.4, t0: G.t, skala: 1.8 }); G.goyang = G.t + 200; G.judul = 'Staff of Vertex'; bunyi('hadiah'); await jeda(900); h.s = 'diam';
  const o = situasi('penutup', xt, s); { const [xa, ya] = [r.x, r.y]; r.arah = Math.sign(o.bayangan.x - xa) || -s; await gerak(700, u => { pasang('wyvern-terbang'); r.x = xa + (o.bayangan.x - xa) * u; r.y = ya + (o.bayangan.y - ya) * u; }); r.arah = -s; pasang('wyvern-raung'); }
  G.judul = null; const [xo, yo] = [asal('staff', o), A.senjata.staff.tinggi];
  await dialog('Tongkat itu… Staff of Vertex! Ia dekat dengan crystal wyvern, jadi hanya tongkat itu yang bisa melepaskannya.', { potret: 4 });
  await dialog(`Bentuknya sama seperti yang kamu pakai di gunung ini. Bedanya, <b class="kuning">titik puncaknya sendiri</b> yang harus kena: meteornya meledak tepat di sana.`, { rumus: `${y_} = <i class="v">a</i>(${x_} − ${NAMA.xp})<sup>2</sup> + ${NAMA.yp}` });
  await dialog(`Kristalnya melayang di (${tulis(xo)}, ${yo}), dan lintasanmu harus melewatinya. Jadi hanya ada satu nilai ${NAMA.a} yang cocok.`, { potret: 2, tombol: ['Coba'] });
  G.bisaTanya = true; G.kosong = 0;
  for (let salah = 0; ;) {
    pasang('wyvern-raung'); Object.assign(r, { x: o.bayangan.x, y: o.bayangan.y, arah: -s }); G.nyawaRaja = A.wyvern.sisa; Object.assign(G, { o, main: false, kurva: null, vertex: null, titik: [], selisih: null, bidik: null, tuju: null, jenisBuka: 'semua', sisaLihat: A.grafik.lihat, terlihat: null, giliranLawan: 1, langkah: 1, asal: null, lihat: true }); h.s = 'diam'; h.arah = s;
    G.E = isianKosong(); G.buka = [...kunci()]; G.pilih = 'xp'; G.segar = true; if (salah >= K.bantu) isiPuncak(o);
    kataNenek(salah >= K.bantu ? `Titik puncaknya kuisikan. Masukkan kristal (${tulis(xo)}, ${yo}) untuk mencari ${NAMA.a}.` : salah ? `Taruh titik puncak di titik kuning, lalu hitung ${NAMA.a} dari kristal (${tulis(xo)}, ${yo}).` : `Taruh titik puncakmu di titik kuning (${tulis(o.inti[0])}, ${tulis(o.inti[1])}). Tidak ada batas waktu.`, 1);
    const hasil = await new Promise(res => { G.usaiSerang = res; mode('susun'); }); if (!hasil.kecil && (hasil.jenis === 'inti' || hasil.jenis === 'badan')) break; salah++; G.nyawaRaja = A.wyvern.sisa;
    await dialog(hasil.kecil ? `Lintasanmu tidak melewati kristal. Di ${x_} = ${tulis(xo)} tingginya ${tulis(Math.round(hasil.yk * 100) / 100)}, seharusnya ${yo}.` : `Titik puncakmu (${tulis(hasil.puncak[0])}, ${tulis(Math.round(hasil.puncak[1] * 100) / 100)}) belum mengenai wyvern.`, { potret: 2, tombol: ['Coba lagi'] });
  }
  G.bisaTanya = false; G.usaiSerang = null; G.lihat = false; G.o = null; G.vertex = null; G.kurva = null; G.titik = []; G.nyawaRaja = 0; mode('gerak'); $('rumus').innerHTML = ''; $('sederhana').innerHTML = ''; { const y = r.y; await gerak(600, u => { pasang('wyvern-jatuh'); r.y = y * (1 - u * u); }); } r.y = 0; pasang('wyvern-kalah'); G.goyang = G.t + 400; for (const i of [-1, 1]) G.fx.push({ s: 'debu', f: [8, 9, 10, 11], d: 90, x: r.x + i, y: 0, t0: G.t, skala: 1.5 });
  kata('<b class="hijau">Vertex Crystal terlepas.</b> Retakan di tubuh wyvern padam, dan ia tenang kembali.'); G.lepas = { x: r.x, y: 1, t0: G.t }; await jeda(1500); G.lepas = null; G.isi.clear(); tampilCombo(); G.judul = 'Staff of Vertex didapat'; await dialog('Dari persamaan tongkat itu, <b class="kuning">titik puncaknya langsung terbaca</b>. Kamu memakainya dengan tepat.', { potret: 3 }); G.judul = null; await cerita('wyvern', 'sesudah'); usai(true);
}
/* Petunjuk untuk bentuk puncak; tidak menyebut jawabannya */
function tanyaPuncak() {
  const o = G.o, [ix, iy] = o.inti, [a, p, q] = isian(), k = Number.isFinite, xo = asal('staff', o), yo = A.senjata.staff.tinggi; G.REKAP.tanya = (G.REKAP.tanya || 0) + 1;
  if (!k(p) || !k(q)) return kataNenek(`(${NAMA.xp}, ${NAMA.yp}) adalah titik tertinggi lintasanmu. Baca letak titik kuning, lalu isikan.`, 1); if (Math.abs(p - ix) > 0.05 || Math.abs(q - iy) > 0.05) return kataNenek(`Titik puncakmu (${tulis(p)}, ${tulis(q)}), sedangkan titik kuningnya (${tulis(ix)}, ${tulis(iy)}).`, 2);
  const v = (xo - p) ** 2; kataNenek(`Masukkan kristal (${tulis(xo)}, ${yo}): ${yo} = ${NAMA.a}(${tulis(xo)} − ${par(p)})<sup>2</sup> + ${tulis(q)}, jadi ${yo} = ${v === 1 ? '' : tulis(v)}${NAMA.a} + ${tulis(q)}. Berapa ${NAMA.a}?`, 1);
}
function gambarLepas() { const l = G.lepas; if (!l) return; const u = Math.min(1, (G.t - l.t0) / 1200), z = S / U * 2, X = SX(l.x), Y = SY(l.y + 2 * u); g.save(); const q = g.createRadialGradient(X, Y, 0, X, Y, S); q.addColorStop(0, '#ffffffb0'); q.addColorStop(1, '#ffffff00'); g.fillStyle = q; g.fillRect(X - S, Y - S, 2 * S, 2 * S); g.translate(X, Y); g.scale(z, z); g.imageSmoothingEnabled = false; g.drawImage(IMG.crystal, 32, 0, 16, 24, -8, -12, 16, 24); g.restore(); }

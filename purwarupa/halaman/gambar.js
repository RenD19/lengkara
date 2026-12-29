/* Gambar arena: sprite, grid, bayangan, daerah bahaya, lintasan, efek. Alurnya di duel.js. */
'use strict';
const U = 52, $ = id => document.getElementById(id), cv = $('cv'), g = cv.getContext('2d');   // 52 piksel gambar = 1 satuan
const raja320 = f => ({ f, w: 320, h: 190, ax: 150, ay: 186 }), hero192 = f => ({ f, w: 192, h: 120, ax: 80, ay: 114 }), kiri = (f, w, h, ax, ay) => ({ f, w, h, ax, ay, balik: true }), efek = (f, ax, ay, tukar) => ({ f, w: 96, h: 85, ax, ay, tukar });
const ST = {
  xbow: { f: 'raja-crossbow', w: 245, h: 153, ax: 96, ay: 150 }, siaga: raja320('cakar-siaga'), terjang: raja320('cakar-terjang'), darat: { ...raja320('cakar-mendarat'), axf: { 2: 164, 3: 164 } }, cakar1: raja320('cakar-1'), hantam: raja320('cakar-hantam'), kena: raja320('cakar-kena'), mundur: raja320('cakar-mundur'), tumbang: raja320('cakar-tumbang'),
  diam: hero192('diam'), lompat: hero192('lompat-tebas'), elak: hero192('dash-mundur'), charge: { ...hero192('lompat-tanpa-serang'), ayf: { 2: 108, 3: 85, 4: 67, 5: 89 } }, hempas: hero192('terhempas'), panah: { f: 'pendekar-crossbow', w: 128, h: 96, ax: 64, ay: 90 }, staff: { f: 'h-staff', w: 69, h: 65, ax: 29, ay: 64 }, rapal: { f: 'pendekar-staff', w: 128, h: 96, ax: 64, ay: 90 },
  wolf: { f: 'dire-wolf', w: 192, h: 128, ax: 92, ay: 116, ayf: { 2: 95, 3: 117, 5: 105 } }, guard: { f: 'moon-guard', w: 192, h: 128, ax: 87, ay: 118, ayf: { 1: 119 } },
  baut: efek('efek-crossbow', 48, 40), cakar: efek('efek-cakar', 48, 45), tebas: efek('efek-cakar', 48, 45, 'putih'), debu: efek('efek-cakar', 48, 65), bautBiru: efek('efek-crossbow', 48, 40, 'biru'), bola: { f: 'bola-crimson', w: 96, h: 128, ax: 62, ay: 65 }, bolaPutih: { f: 'bola-crimson', w: 96, h: 128, ax: 62, ay: 65, tukar: 'putih' }, kristal: { f: 'kristal', w: 22, h: 20, ax: 10, ay: 18 },
  // Level 1. Musuhnya digambar menghadap kiri di lembarnya (balik)
  boneka: { f: 'halaman-boneka', w: 76, h: 62, ax: 34, ay: 60 }, archer: kiri('archer-siaga', 144, 88, 72, 87), archerTembak: kiri('archer-tembak', 144, 88, 72, 87), archerMasuk: kiri('archer-masuk', 144, 88, 72, 87), archerKena: kiri('archer-kena', 144, 88, 72, 87), archerTumbang: kiri('archer-tumbang', 144, 88, 72, 87),
  goblin: kiri('goblin-siaga', 112, 88, 67, 87), goblinTumbang: kiri('goblin-tumbang', 112, 88, 67, 87), goblinCharge: kiri('goblin-charge', 144, 88, 99, 87), goblinBacok: kiri('goblin-bacok', 144, 88, 99, 87),
  shaman: kiri('shaman-siaga', 176, 128, 92, 123), shamanTebas: kiri('shaman-tebas', 176, 128, 92, 123), shamanRapal: kiri('shaman-rapal', 176, 128, 92, 123), ...Object.fromEntries(['Lepas', 'Kena', 'Mundur', 'Murka', 'Terbang', 'Jatuh'].map(n => ['shaman' + n, kiri('shaman-' + n.toLowerCase(), 208, 128, 108, 123)])), shamanTumbang: kiri('shaman-tumbang', 208, 140, 108, 123),
  santai: { f: 'pendekar-santai', w: 128, h: 96, ax: 64, ay: 90 }, item: { f: 'pendekar-item', w: 128, h: 96, ax: 64, ay: 90 }, arwah: { f: 'efek-bola-arwah', w: 96, h: 128, ax: 62, ay: 65 }, gelombangTanah: { f: 'shockwave', w: 96, h: 85, ax: 48, ay: 70 }, gelombangArwah: { f: 'shockwave', w: 96, h: 85, ax: 48, ay: 70, tukar: 'ungu' }, panahArcher: { f: 'archer-panah', w: 34, h: 7, ax: 17, ay: 3, balik: true },
  // Level 3. Pose terbang juga memakai titik di lantai sebagai acuan: ay = titik tubuhnya + jarak ke kaki
  hawk: { f: 'hawk', w: 192, h: 128, ax: 103, ay: 107, axf: { 2: 82, 6: 96, 7: 96 }, ayf: { 6: 93, 7: 104 } },
  griffin: { f: 'griffin', w: 192, h: 128, ax: 94, ay: 116, axf: { 2: 100, 3: 100, 4: 100, 5: 106, 6: 97, 7: 90, 8: 90, 9: 100, 10: 93, 11: 89, 14: 100, 15: 100 }, ayf: { 5: 118, 6: 114, 7: 113, 8: 106, 10: 110, 11: 108, 12: 115, 13: 115 } },
  wyvern: { f: 'wyvern', w: 192, h: 256, ax: 112, ay: 196, axf: { 0: 120, 5: 120, 6: 96, 7: 128, 8: 96, 9: 118, 10: 102 }, ayf: { 0: 230, 5: 229, 6: 230, 7: 224, 8: 225, 9: 230, 10: 230 } },
  // Level 4. Ren punya tiga wujud; sayap belakang berserk digambar dari lembar yang sama
  renKsatria: kiri('ren-ksatria', 250, 184, 132, 180), renNaga: kiri('ren-naga', 236, 200, 104, 166), renBerserk: { f: 'ren-berserk', w: 392, h: 258, ax: 194, ay: 248, skala: 0.9 }, renManusia: kiri('ren-manusia', 100, 90, 42, 86),
  angin: { f: 'gunung-efek-angin', w: 96, h: 80, ax: 48, ay: 40 }, batuJatuh: { f: 'gunung-efek-batu', w: 96, h: 80, ax: 48, ay: 40 }, bulu: { f: 'gunung-efek-bulu', w: 96, h: 80, ax: 48, ay: 40 }, crystalCerita: { f: 'crystal', w: 16, h: 24, ax: 8, ay: 12 }, xRebah: { f: 'crossbow-tergeletak', w: 100, h: 80, ax: 46, ay: 77 }, xMurni: { f: 'crossbow-murni', w: 92, h: 60, ax: 40, ay: 29 }, pemurnian: { f: 'efek-pemurnian', w: 40, h: 36, ax: 20, ay: 18 }, duri: { f: 'gunung-naik', w: 96, h: 72, ax: 48, ay: 71 },
};
const IMG = {}, tunggu_ = []; const muat = f => IMG[f] || (IMG[f] = (() => { const i = new Image(); tunggu_.push(new Promise(r => { i.onload = i.onerror = r; })); i.src = 'sprite/' + f + '.png'; return i; })());
for (const k in ST) ST[k].img = muat(ST[k].f);
for (const n of ['gear', 'crystal', 'lair-langit', 'lair-jauh', 'lair-pilar', 'lair-panji', 'lair-takhta', 'lair-lantai', 'lair-bulan', 'lair-bulan-merah', 'lair-dinding-jendela', 'lair-pilar-patah', 'lair-tembok-rendah', 'lair-awan-1', 'origin-stone', 'potret-nenek', 'halaman-nenek-duduk', 'halaman-rumah', 'halaman-pagar', 'halaman-rumput', 'halaman-sasaran', 'halaman-rak', 'halaman-level-1-mendatar', 'halaman-langit', 'efek-teleport',
  ...['jauh', 'tanah', 'pangkal', 'batang', 'pos', 'totem', 'panji', 'gubuk', 'pagar', 'peti', 'batu-jamur', 'tunggul', 'tajuk', 'jebakan', 'jebakan-kena', 'jaring', 'tali', 'obor', 'trapper'].map(n => 'hutan-' + n),
  ...['langit', 'jauh', 'lantai', 'awan-1', 'awan-2', 'awan-3', 'apung-1', 'apung-2', 'apung-3', 'dinding-tebing', 'batu-salju', 'gapura-batu', 'pinus', 'menara-batu', 'tumpukan-batu', 'sarang', 'bukit-S', 'bukit-L', 'platform-M-a', 'platform-L-a', 'naik', 'runtuh', 'tongkat'].map(n => 'gunung-' + n), ...['S', 'M', 'besar', 'dalam', 'jauh', 'lava', 'dinding-kiri', 'dinding-kanan'].map(n => 'kawah-' + n)]) muat(n);
/* Warna gema Ren: terang gelap gambarnya dipetakan ke bara (urutan: terang asal, merah, hijau, biru) */
const BARA = [[0, 43, 4, 7], [32, 85, 22, 19], [58, 120, 35, 26], [78, 151, 43, 25], [120, 202, 101, 46], [170, 221, 150, 46], [190, 242, 164, 77], [255, 255, 232, 190]], peta = Array.from({ length: 256 }, (_, v) => { const i = Math.max(1, BARA.findIndex(b => b[0] >= v)), [p, q] = [BARA[i - 1], BARA[i]], u = (v - p[0]) / (q[0] - p[0]); return [1, 2, 3].map(k => p[k] + (q[k] - p[k]) * u); });
function warnai(img, cara) {   // salinan gambar dengan warna lain
  const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; const b = c.getContext('2d'); b.drawImage(img, 0, 0);
  if (cara[0] === '#') { b.globalCompositeOperation = 'source-in'; b.fillStyle = cara; b.fillRect(0, 0, c.width, c.height); return c; }
  const d = b.getImageData(0, 0, c.width, c.height), p = d.data; for (let i = 0; i < p.length; i += 4) { const [r, h, l] = [p[i], p[i + 1], p[i + 2]]; if (cara === 'gema') [p[i], p[i + 1], p[i + 2]] = peta[Math.round(0.3 * r + 0.59 * h + 0.11 * l)]; else if (cara === 'abu') { const v = 0.3 * r + 0.59 * h + 0.11 * l; p[i] = v * 0.62 + 20; p[i + 1] = v * 0.44 + 10; p[i + 2] = v * 0.46 + 16; } else if (cara === 'ungu') { const v = (r + h + l) / 3; p[i] = v * 0.85; p[i + 1] = v * 0.5; p[i + 2] = Math.min(255, v * 1.25); } else if (cara === 'biru') { p[i] = l; p[i + 1] = Math.min(255, h + r * 0.35); p[i + 2] = r; } else { const v = Math.max(r, h, l); p[i] = v * 0.8 + h * 0.2; p[i + 1] = v * 0.72 + h * 0.28; p[i + 2] = v; } }
  b.putImageData(d, 0, 0); return c;
}
const siluet = {}; const berwarna = (s, w) => siluet[s.f + w] || (siluet[s.f + w] = warnai(s.img, w));
const siap = Promise.all(tunggu_).then(() => { for (const k in ST) if (ST[k].tukar) ST[k].img = warnai(ST[k].img, ST[k].tukar); });

/* ---------- Keadaan yang digambar ---------- */
const G = { t: 0, hero: { x: -2, y: 0, dasar: 0, arah: 1, s: 'diam', f: 0 }, raja: { x: 3, y: 0, arah: -1, s: 'xbow', f: 0 }, nyawa: 100, nyawaRaja: ATURAN.raja.nyawa, o: null, lihat: false, senjata: 'katana', kurva: null, bidik: null, titik: [], tempat: 'lair', gridA: 1, tebing: [], jebak: null, asap: null, peluru: null, fx: [], angka: [], goyang: 0, simpan: 0, isi: new Map(), judul: null, fase: 1, merah: 0, kam: 0 };   // kam = x di tengah layar
let W = 0, H = 0, S = 40, dpr = 1, OX = 0, OY = 0;   // S = px kanvas per satuan
function ukur() { const r = cv.getBoundingClientRect(); if (r.width < 10) return; dpr = Math.min(3, devicePixelRatio || 1); W = cv.width = Math.round(r.width * dpr); H = cv.height = Math.round(r.height * dpr); const jr = G.tebing.length > 0, b = Math.max(G.bawah || 0.95, jr ? 1.5 : 0); G.ukurJurang = jr; S = Math.min(W / 12.9, H / (6.75 + b)); OX = W / 2 - G.kam * S; OY = H - Math.max(S * b, Math.min(S * (jr ? 2.6 : 1.6), (H - S * 6.7) * 0.6)); }
addEventListener('resize', ukur); new ResizeObserver(ukur).observe(cv);
/* Kamera: tetap di Origin Stone selama pertarungannya muat di layar, lalu bergeser secukupnya. Tidak melewati tepi arena. */
let tKam = 0; function kamera() {
  const h = G.hero, r = G.raja, o = G.o, x = G.main && Number.isFinite(G.tuju) ? G.tuju : h.x, L = [...(r.hilang ? [] : [r.x - 1.4, r.x + 1.4]), h.x - 1.4, h.x + 1.4, x - 3.2, x + 3.2]; if (o) { L.push(o.inti[0]); if (G.lihat || G.main) L.push(o.dari - 1, o.dari + 1, o.ke - 1, o.ke + 1); }   // 3,2 kotak di kedua sisi pendekar, supaya tempat mendarat di belakangnya ikut terlihat
  const B = ATURAN.arena + 0.6, w = W / S / 2, a = Math.max(-B, Math.min(...L)), b = Math.min(B, Math.max(...L)), maks = Math.max(0, B - w); let k = b - a > 2 * w ? x + Math.sign(r.x - x) * (w - 2) : a < -w ? a + w : b > w ? b - w : 0; k = Math.max(-maks, Math.min(maks, k));
  const u = G.t - tKam > 400 || G.t < tKam ? 1 : 1 - Math.exp((tKam - G.t) / 260); tKam = G.t; G.kam += (k - G.kam) * u; if (Math.abs(k - G.kam) < 0.004) G.kam = k; OX = Math.round(W / 2 - G.kam * S);
}
const tepiL = () => Math.ceil((0 - OX) / S), tepiR = () => Math.floor((W - OX) / S);   // x bulat paling kiri dan kanan yang terlihat
const SX = x => OX + x * S, SY = y => OY - y * S, px = n => n * dpr;
const LAWAN_ST = new Set(['xbow', 'siaga', 'terjang', 'darat', 'cakar1', 'hantam', 'kena', 'mundur', 'tumbang', 'wyvern', ...Object.keys(ST).filter(k => /^shaman/.test(k))]);
function tempel(k, f, x, y, o = {}) {
  const s = ST[k], z = S / U * (o.skala || 1) * (s.skala || 1), ax = s.axf && s.axf[f] || s.ax, ay = s.ayf && s.ayf[f] || s.ay, im = o.warna ? berwarna(s, o.warna) : G.fase in GEMA && LAWAN_ST.has(k) ? berwarna(s, 'gema') : s.img; if (!(im.naturalWidth || im.width)) return;
  g.save(); g.translate(SX(x), SY(y)); if ((o.arah < 0) !== !!s.balik) g.scale(-1, 1); if (o.putar) g.rotate(o.putar); g.scale(z, z); if (o.alpha !== undefined) g.globalAlpha *= o.alpha; g.imageSmoothingEnabled = z < 1; g.drawImage(im, f * s.w, 0, s.w, s.h, -ax, -ay, s.w, s.h); g.restore();
}
const huruf = (n, tebal = 700) => `${tebal} ${px(n)}px "Atkinson Hyperlegible",sans-serif`;
function teks(t, x, y, w = '#f7eee0', n = 13, rata = 'center', dasar = 'middle') { g.font = huruf(n); g.textAlign = rata; g.textBaseline = dasar; g.lineJoin = 'round'; g.lineWidth = px(3.5); g.strokeStyle = '#150b1be0'; g.strokeText(t, x, y); g.fillStyle = w; g.fillText(t, x, y); }
const bilangan = v => { const t = Math.abs(v), b = Math.floor(t + 1e-6), p = { 0: '', 0.25: '¼', 0.5: '½', 0.75: '¾' }[+(t - b).toFixed(2)]; return (v < -1e-6 ? '−' : '') + (p === undefined ? String(Math.round(t * 100) / 100).replace('.', ',') : (b || !p ? b : '') + p); };

const LATAR = [['dinding-jendela', -8.6], ['pilar', -6.9], ['panji', -5.8], ['tembok-rendah', -4.3], ['pilar-patah', -2.6], ['dinding-jendela', 1.6], ['pilar', 3.6], ['takhta', 5.4], ['panji', 7.2], ['pilar', 8.6], ['tembok-rendah', 10.6], ['pilar-patah', -10.8]];
function latar() {
  if (G.tempat === 'halaman') return latarHalaman(); if (G.tempat === 'hutan') return latarHutan(); if (G.tempat === 'gunung') return latarGunung(); if (G.tempat === 'kawah') return latarKawah();
  const z = S / U, L = n => IMG['lair-' + n]; g.imageSmoothingEnabled = z < 1; g.fillStyle = '#2e3557'; g.fillRect(0, 0, W, H);
  const s = L('langit'); if (s.naturalWidth) { const k = Math.max(W / s.naturalWidth, OY / s.naturalHeight); g.drawImage(s, 0, 0, s.naturalWidth * k, OY + 1); }
  const b = L(G.merah ? 'bulan-merah' : 'bulan'); g.drawImage(b, W * 0.36, Math.max(OY * 0.2, px(92)), b.naturalWidth * z, b.naturalHeight * z);
  const a = L('awan-1'); g.globalAlpha = 0.6; g.drawImage(a, W * 0.62, OY * 0.17, a.naturalWidth * z, a.naturalHeight * z); g.globalAlpha = 1;
  const ubin = (n, y, laju = 1) => { const i = L(n), w = i.naturalWidth * z, h = i.naturalHeight * z, o = W / 2 - G.kam * S * laju; if (w) for (let x = (o % w) - w; x < W; x += w) g.drawImage(i, x, y === null ? OY - h : y, w + 1, h); };
  ubin('jauh', null, 0.45); for (const [n, x0] of LATAR) for (const x of [x0 - 22, x0, x0 + 22]) { const i = L(n); if (SX(x) < -4 * S || SX(x) > W + 4 * S) continue; g.drawImage(i, SX(x) - i.naturalWidth * z / 2, OY - i.naturalHeight * z + 1, i.naturalWidth * z, i.naturalHeight * z); }
  g.fillStyle = '#1e265459'; g.fillRect(0, 0, W, OY); g.fillStyle = '#0f0e1c'; g.fillRect(0, OY, W, H - OY); ubin('lantai', OY - 6 * z);
}
function grid() {
  if (!G.gridA) return; g.globalAlpha = G.gridA;
  g.lineWidth = px(1); g.strokeStyle = '#ffffff24'; g.beginPath(); for (let x = tepiL(); x <= tepiR(); x++) { g.moveTo(SX(x), 0); g.lineTo(SX(x), H); } for (let y = 1; SY(y) > 0; y++) { g.moveTo(0, SY(y)); g.lineTo(W, SY(y)); } g.stroke();
  g.strokeStyle = '#ffffffa0'; g.lineWidth = px(1.5); g.beginPath(); { const { x, y } = sumbu(); g.moveTo(SX(x), 0); g.lineTo(SX(x), H); g.moveTo(0, SY(y)); g.lineTo(W, SY(y)); } g.stroke(); g.globalAlpha = 1;
}
function angkaSumbu() { if (G.gridA < 0.5) return; const Xy = Math.max(px(18), Math.min(W - px(6), SX(sumbu().x) - px(5))), N = Math.floor(ATURAN.arena); for (let x = Math.max(-N, tepiL()); x <= Math.min(N, tepiR()); x++) { const k = skalaDi(x), n = rapi((x - k.ox) * k.sx); if (lebarAngka(k.sx) > S && x % 2) continue; teks(bilangan(n), SX(x) + (n ? 0 : px(8)), OY + px(5), k !== G.skala ? '#ffd23c' : '#f7eee0', 13, 'center', 'top'); }
  const k = skalaDi(sumbu().x); for (let y = G.skala.oy ? 0 : 1; SY(y) > px(40); y++) if (y !== k.oy) teks(bilangan(rapi((y - k.oy) * k.sy)), Xy, SY(y), '#f7eee0', 12, 'right'); }
const lebarAngka = sx => { g.font = huruf(13); return g.measureText('−' + 12 * sx).width + px(6); };
function kotak(k, w, l = 2, isi = '') { const a = [SX(k[0]), SY(k[3]), (k[2] - k[0]) * S, (k[3] - k[1]) * S]; if (isi) { g.fillStyle = isi; g.fillRect(...a); } g.strokeStyle = '#150b1bcc'; g.lineWidth = px(l + 2); g.strokeRect(...a); g.strokeStyle = w; g.lineWidth = px(l); g.strokeRect(...a); }
/* Daerah di lantai dipotong menurut tinggi pijakannya: [dari, ke, tinggi] */
function ruas([p, q]) { if (G.tebing.length) return medanG().map(b => [Math.max(p, b.kiri), Math.min(q, b.kanan), b.atas]).filter(([p, q]) => q - p > 0.05); const T = [p, q]; for (const b of [G.pijak, G.batu]) if (b) for (const x of [b.kiri, b.kanan]) if (x > p && x < q) T.push(x); T.sort((a, b) => a - b); return T.slice(1).map((x, i) => [T[i], x, permukaanG((T[i] + x) / 2)]).flatMap(r => PULAU.includes(G.fase) ? G.pulau.map(b => [Math.max(r[0], b.kiri), Math.min(r[1], b.kanan), r[2]]).filter(([p, q]) => q - p > 0.05) : [r]); }   // di atas lava hanya pulaunya yang diberi tanda
function bahaya(o) {
  const pulsa = 0.75 + 0.25 * Math.sin(G.t / 260);
  for (const [p, q, yb] of bahayaUntuk(o, zona()).flatMap(ruas)) { const OY = SY(yb), a = SX(p), b = SX(q), tb = px(yb ? 5 : 9), h = S * (o.sapu ? ATURAN.sapu.tinggi : 0.95), gr = g.createLinearGradient(0, OY - h, 0, OY); gr.addColorStop(0, '#ff3a2e00'); gr.addColorStop(1, `rgba(255,58,46,${0.5 * pulsa})`); g.fillStyle = gr; g.fillRect(a, OY - h, b - a, h);
    g.save(); g.beginPath(); g.rect(a, OY, b - a, tb); g.clip(); g.fillStyle = '#c92a20'; g.fillRect(a, OY, b - a, tb); g.strokeStyle = '#ffb09f'; g.lineWidth = px(3); g.beginPath(); for (let x = a - px(10); x < b + px(10); x += px(10)) { g.moveTo(x, OY + px(10)); g.lineTo(x + px(10), OY); } g.stroke(); g.restore(); }
  /* daerah hijau digambar di atas merah: di sana katana selalu mendapat QTE tebas. Raja yang diam tidak mendarat, jadi hijaunya sampai ke bawah raja */
  const pinggir = zona() === 'katana' && !o.terbang && ATURAN.tebas; if (pinggir) for (const [p, q, yb] of (o.gerak ? [[o.ke - pinggir.dekat, o.ke - pinggir.daerah], [o.ke + pinggir.daerah, o.ke + pinggir.dekat]] : [[o.ke - pinggir.dekat, o.ke + pinggir.dekat]]).flatMap(ruas)) { if (Math.abs(yb - o.yKe) > 0.6) continue; const OY = SY(yb), a = SX(p), w = SX(q) - a, h = S * 0.5, gr = g.createLinearGradient(0, OY - h, 0, OY); gr.addColorStop(0, '#62f08c00'); gr.addColorStop(1, `rgba(98,240,140,${0.6 * pulsa})`); g.fillStyle = gr; g.fillRect(a, OY - h, w, h); g.fillStyle = '#62f08c'; g.fillRect(a, OY, w, px(yb ? 5 : 9)); }
}
function garis(f, a, b, w, putus) { for (const [l, c] of [[6, '#150b1bc0'], [3, w]]) { g.strokeStyle = c; g.lineWidth = px(l); g.setLineDash(putus ? [px(7), px(6)] : []); g.beginPath(); for (let i = 0; i <= 90; i++) { const x = a + (b - a) * i / 90; g.lineTo(SX(x), SY(f(x))); } g.stroke(); } g.setLineDash([]); }
function rencana(o) {   // bayangan di titik kontak + jalur raja
  const P = POSE[o.bayangan.pose], tk = ATURAN.tingkat[G.tingkat];
  if (o.S.jatuh) tempel(P.s, P.f, o.bayangan.x, o.bayangan.y, { arah: -o.s, alpha: 0.55 + 0.15 * Math.sin(G.t / 300) });   // Skyfall: Ren terlihat melayang di titik yang harus dilewati
  if (o.gerak) {
    const L = o.ke - o.dari, f = x => o.tinggi((x - o.dari) / L); g.globalAlpha = 0.75; garis(f, o.dari, o.ke, '#8fdcff', true); g.globalAlpha = 1;
    const d = Math.sign(L), X = SX(o.ke), Y = SY(o.tinggi(1)) - px(3); g.fillStyle = '#8fdcff'; g.beginPath(); g.moveTo(X, Y); g.lineTo(X - d * px(4) - px(7), Y - px(12)); g.lineTo(X - d * px(4) + px(7), Y - px(12)); g.fill();
    const a = 0.6 + 0.14 * Math.sin(G.t / 300), d1 = px(2) / S; for (const [i, j] of [[d1, 0], [-d1, 0], [0, d1], [0, -d1]]) tempel(P.s, P.f, o.bayangan.x + i, o.bayangan.y + j, { arah: -o.s, warna: '#d6f3ff' }); tempel(P.s, P.f, o.bayangan.x, o.bayangan.y, { arah: -o.s, warna: '#2f6fae' }); tempel(P.s, P.f, o.bayangan.x, o.bayangan.y, { arah: -o.s, warna: '#57b8f0', alpha: a }); tempel(P.s, P.f, o.bayangan.x, o.bayangan.y, { arah: -o.s, alpha: 0.3 });
  }
  batasJebakan(o); batasBatu(o); if (tk.kotak && !G.tanpaKotak) for (const k of o.badan) kotak(k, '#62f08c', 1.5);
  if (!G.tanpaKotak) for (const k of o.kebal) kotak(k, '#8fdcff', 2, '#8fdcff30');   // perisai
  kotak(o.kotakInti, '#ffd23c', 2.5, '#ffd23c40');
  const [x, y] = o.inti; g.fillStyle = '#ffd23c'; g.beginPath(); g.arc(SX(x), SY(y), px(3.5), 0, 7); g.fill(); teks(`(${bilangan(dX(x))}, ${bilangan(dY(y))})`, SX(x), SY(y + ATURAN.inti) - px(12), '#ffd23c', 15);
}
function tanda(x, t, w, y = 0, polos) {   // polos = hanya tulisannya (kristal staff sudah digambar di titik itu)
  if (polos) return teks(t, SX(x), SY(y) + Math.max(px(22), S * 0.74), w, 13);
  if (y) { g.fillStyle = '#150b1b'; g.beginPath(); g.arc(SX(x), SY(y), px(8), 0, 7); g.fill(); g.strokeStyle = w; g.lineWidth = px(2.5); g.beginPath(); g.arc(SX(x), SY(y), px(5.5), 0, 7); g.stroke(); if (t) teks(t, SX(x), SY(y) + (G.pijak?.bawah > 0 && y > 1.5 ? Math.max(px(19), S * 1.02) : px(19)), w, 13); return; }
  g.fillStyle = '#150b1b'; g.beginPath(); g.arc(SX(x), OY, px(7), 0, 7); g.fill(); g.fillStyle = w; g.beginPath(); g.arc(SX(x), OY, px(4.5), 0, 7); g.fill(); if (t) teks(t, SX(x), OY + px(28), w, 14); }
/* Crystal di Busur Parabola: satu setelah tiap level. Di Level 1 busurnya masih padam (lore). */
const punyaCrystal = () => senjataBoleh(G.fase, G.tingkat, G.ulang, G.tamat).length === 3 ? 3 : levelFase(G.fase) - 1 + (G.hadiah || 0);
function gear() {   // Busur Parabola melayang di belakang pendekar
  if (G.fase === 'latihan' && !G.hadiahBusur || G.mode === 'buka') return; const n = punyaCrystal(), padam = n ? 48 : 0;
  const h = G.hero, z = S / U, X = SX(h.x) - h.arah * 50 * z, Y = SY(h.y) - (80 + Math.sin(G.t / 420) * 1.5) * z, i = IMG.gear, c = IMG.crystal; g.save(); g.imageSmoothingEnabled = z < 1; g.translate(X - 24 * z, Y); g.scale(z, z); g.drawImage(i, padam, 0, 48, 48, 0, 0, 48, 48);
  ['katana', 'crossbow', 'staff'].slice(0, n).forEach((w, k) => { g.globalAlpha = k < G.isi.size ? 1 : 0.45; const [x, y] = [[10, 36], [38, 36], [24, 9]][k]; g.drawImage(c, k * 16, 0, 16, 24, x - 8, y - 23, 16, 24); }); g.globalAlpha = 1; g.drawImage(i, 288 + padam, 0, 48, 48, 0, 0, 48, 48); g.restore();
}
function bar(x, y, w, h, u, warna) { g.fillStyle = '#150b1b'; g.fillRect(x - px(2), y - px(2), w + px(4), h + px(4)); g.fillStyle = '#4a2a3a'; g.fillRect(x, y, w, h); g.fillStyle = warna; g.fillRect(x, y, w * Math.max(0, u), h); }
/* Panah penanda crossbow: batang, mata panah, bulu, dan jejaknya; setelah tiba ia bergetar sebentar lalu tetap menancap */
function gambarPenanda() {
  const p = G.penanda; if (!p || !G.main || p.o !== G.o) return; const u = p.tiba ? G.t - p.tiba : -1, n = Math.max(S * 0.95, px(26)), jejak = u < 0 ? 0.8 : Math.max(0.3, 0.8 - u / 500); g.save(); g.lineCap = 'round'; g.globalAlpha = jejak; g.strokeStyle = '#bfe6ff'; g.lineWidth = px(1.5); g.setLineDash([px(5), px(5)]); g.beginPath(); g.moveTo(SX(p.x0), SY(p.y0)); g.lineTo(SX(p.x), SY(p.y)); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
  g.translate(SX(p.x), SY(p.y)); g.rotate(p.putar + (u >= 0 && u < 260 ? 0.12 * Math.sin(u / 14) * (1 - u / 260) : 0)); const m = px(8);
  for (const [l, b, k, h] of [[px(6.5), '#150b1b', '#150b1b', px(4)], [px(2.5), '#f3e3c0', '#8fdcff', 0]]) { g.lineWidth = l; g.strokeStyle = b; g.beginPath(); g.moveTo(-n, 0); g.lineTo(-m, 0); g.stroke(); g.strokeStyle = k; g.lineWidth = l * 0.9; g.beginPath(); for (const d of [0, px(5)]) for (const s of [-1, 1]) { g.moveTo(-n + d + px(4), 0); g.lineTo(-n + d - px(2), s * px(5)); } g.stroke(); g.fillStyle = k; g.lineWidth = h; g.beginPath(); g.moveTo(0, 0); g.lineTo(-m * 1.3, -m * 0.75); g.lineTo(-m * 1.3, m * 0.75); g.closePath(); g.fill(); if (h) g.stroke(); }
  g.restore();
}
/* Proyektil Staff of Vertex (proyektil-vertex.js). G.vertex diisi duel.js:
   { L, f, x0, y0, h, k, x2, laju, tSiap, x (letak meteor, null bila tidak terbang), tLedak, jenis } */
/* ORB (aturan j): selalu 1 kotak di depan dan 1 kotak di atas kaki pendekar, kristal staff melayang di sana dan cahayanya terlihat bila ada tenaga Charge tersimpan. Ia menyusul pendekar dengan halus. */
function letakOrb() { const h = G.hero, K = ATURAN.senjata.staff, x = h.x + h.arah * K.asal, y = h.y + K.tinggi, q = G.orb, u = q && G.t - q.t < 200 ? 1 - Math.exp((q.t - G.t) / 70) : 1; return G.orb = { x: q ? q.x + (x - q.x) * u : x, y: q ? q.y + (y - q.y) * u : y, t: G.t }; }
function gambarKristalOrb(q) { const z = Math.max(S / U * 2, px(1.5)), c = IMG.crystal; g.save(); g.imageSmoothingEnabled = z < 1; g.translate(SX(q.x), SY(q.y) + Math.sin(G.t / 300) * 1.5 * z); g.scale(z, z); g.drawImage(c, 32, 0, 16, 24, -8, -16, 16, 24); g.restore(); }
function gambarVertex() {
  const P = ProyektilVertex, m = G.vertex, s = {}, orb = G.senjata === 'staff' || G.simpan ? letakOrb() : null;
  if (m) {
    const um = G.t - m.tSiap, S0 = P.LAMA.siap; if (um < S0) { const u = um / S0; s.kumpul = { x: m.x0, y: m.y0, L: m.L, u }; }   // tenaga berkumpul di ORB
    if (m.x !== null && m.tLedak === null) s.terbang = { f: m.f, x0: m.x0, x: m.x, d: Math.sign(m.x2 - m.x0), L: m.L };
    if (m.tLedak !== null) { const umur = G.t - m.tLedak; s.ledak = { x: m.h, y: m.k, L: m.L, jenis: m.jenis, umur }; s.debris = { f: m.f, h: m.h, x2: m.x2, L: m.L, jenis: m.jenis, umur, laju: m.laju, ...m.debris }; }
  } else if (G.simpan) s.simpanan = { x: orb.x, y: orb.y, L: P.tingkatDuel(G.simpan) };
  P.gambar(g, { W, H, S, OX, OY }, G.t, s); if (orb && G.senjata === 'staff') gambarKristalOrb(orb);   // kristal staff melayang di tempat ORB (aturan j)
}
/* Origin Stone di (0, 0) + penunjuk kecil ke arahnya selama pendekar jauh */
function batuOrigin() { if (G.fase === 'berserk' && !G.telan) return; const i = IMG['origin-stone'], z = S / U, { x, y } = G.telan || sumbu(); if (!i.naturalWidth || SX(x) < -S || SX(x) > W + S) return; g.save(); g.imageSmoothingEnabled = z < 1; g.drawImage(i, G.gridA ? 64 * (1 + Math.floor(G.t / 900) % 2) : 0, 0, 64, 64, SX(x) - 32 * z, SY(y) - 24 * z, 64 * z, 64 * z); g.restore(); }
function tepiArena() { for (const s of [-1, 1]) { const x = SX(s * (ATURAN.arena + 0.1)); if (s < 0 ? x < 0 : x > W) continue; g.fillStyle = '#0f0e1cb0'; g.fillRect(s < 0 ? 0 : x, 0, s < 0 ? x : W - x, H); g.fillStyle = '#8f7bb0'; g.fillRect(x - px(1.5), 0, px(3), H); } }
function penunjukOrigin() { const h = G.hero; if (Math.abs(h.x) <= ATURAN.dekatOrigin || !G.gridA || G.judul || G.mode === 'buka' || L4()) return; const s = Math.sign(h.x), Y = px(112), X = s > 0 ? px(12) : W - px(12); g.fillStyle = '#96f0ff'; g.strokeStyle = '#150b1b'; g.lineWidth = px(3); g.beginPath(); g.moveTo(X, Y); g.lineTo(X + s * px(11), Y - px(8)); g.lineTo(X + s * px(11), Y + px(8)); g.closePath(); g.stroke(); g.fill(); teks('Origin Stone', X + s * px(18), Y, '#96f0ff', 13, s > 0 ? 'left' : 'right'); }
const gambarUrut = r => r.urut.f[Math.min(r.urut.f.length - 1, Math.max(0, Math.floor((G.t - r.urut.t0) / r.urut.d)))];
/* Garis tepi terang di sekeliling musuh, khusus hutan Level 1 yang warnanya mirip goblin */
function tepiMusuh(r) { if (G.tempat !== 'hutan' || r.hilang) return; const e = ATURAN.tepiMusuh.tebal * S / U / S; for (const [a, b] of [[e, 0], [-e, 0], [0, e], [0, -e]]) tempel(r.s, r.f, r.x + a, r.y + b, { arah: r.arah, warna: '#fff4e8', alpha: ATURAN.tepiMusuh.alpha }); }
function gambar() {
  if (!W) return; if (G.raja.urut && G.raja.urut.s === G.raja.s) G.raja.f = gambarUrut(G.raja); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.save(); if (G.goyang > G.t) g.translate((Math.random() - 0.5) * px(7), (Math.random() - 0.5) * px(5));
  if (G.ukurJurang !== G.tebing.length > 0) ukur(); aturBawah(); kamera(); latar(); gambarTanah(); gambarPulau(); if (G.tempat === 'hutan') { gambarJebakan(); gambarTajuk(); } gambarBatu(); tepiArena(); batuOrigin(); grid(); gridBawah(); gambarGelombang(); const o = G.o, r = G.raja, h = G.hero;
  if (o && G.lihat) bahaya(o); gear(); angkaSumbu(); angkaBawah();
  if (o && o.sapu && G.lihat && !G.main) {   // sapuan lantai: garis setinggi lompatan yang diperlukan
    const Y = SY(o.k + ATURAN.sapu.tinggi), [p, q] = o.bahaya[0]; g.strokeStyle = '#ff7a68'; g.lineWidth = px(2.5); g.setLineDash([px(9), px(6)]); g.beginPath(); g.moveTo(SX(p), Y); g.lineTo(SX(q), Y); g.stroke(); g.setLineDash([]); teks('Lompati!', SX(h.x), SY(h.y + 2.45) - px(8), '#ff9d8f', 17);
  }
  gambarSasaran();
  if (o && G.main && G.jejakBayangan) { const P = POSE[o.bayangan.pose]; tempel(P.s, P.f, o.bayangan.x, o.bayangan.y, { arah: -o.s, warna: '#57b8f0', alpha: 0.45 }); }
  tepiMusuh(r); if (!r.hilang) tempel(r.s, r.f, r.x, r.y, { arah: r.arah, alpha: G.lihat && o && o.gerak && !G.main ? 0.92 : 1 }); gambarAsap(); if (r.putih > G.t) tempel(r.s, r.f, r.x, r.y, { arah: r.arah, warna: '#fff4e8', alpha: 0.85 });
  if (o && G.lihat && !G.main) rencana(o);
  gambarTempo();
  if (G.bidikAsal) garis(G.bidikAsal.f, G.bidikAsal.a, G.bidikAsal.b, '#8fdcff', true); if (G.bidik) garis(G.bidik.f, G.bidik.a, G.bidik.b, '#ffffff', true); if (G.kurva) garis(G.kurva.f, G.kurva.a, G.kurva.b, G.kurva.w);
  if (G.crystal !== null && G.crystal !== undefined) tempel('kristal', 0, G.crystal, G.o?.k || 0);
  const s = h.s === 'diam' ? G.tangan ? ['santai', Math.floor(G.t / 450) % 4] : { katana: ['diam', Math.floor(G.t / 220) % 4], crossbow: ['panah', 0], staff: ['staff', 0] }[G.senjata] : [h.s, h.f]; tempel(s[0], s[1], h.x, h.y, { arah: h.arah }); if (h.putih > G.t) tempel(s[0], s[1], h.x, h.y, { arah: h.arah, warna: '#ffffff', alpha: 0.8 });
  for (const t of G.titik) tanda(t.x, t.t, t.w, t.y, t.polos);
  if (G.selisih) { const { x, y, ke } = G.selisih, Y = Math.max(px(60), Math.min(H - px(8), SY(ke))); g.strokeStyle = '#ff7a68'; g.lineWidth = px(3); g.setLineDash([px(6), px(5)]); g.beginPath(); g.moveTo(SX(x), SY(y)); g.lineTo(SX(x), Y); g.stroke(); g.setLineDash([]); g.fillStyle = '#ff7a68'; g.beginPath(); g.arc(SX(x), Y, px(5), 0, 7); g.fill(); }   // lintasannya lewat di titik merah, bukan di tempat berangkat
  const m = G.sapuan; if (m && Math.abs(m.x) < 16) tempel(m.s, m.f[Math.floor(G.t / 70) % 4], m.x, m.y, { arah: m.arah, skala: m.skala });
  gambarLembah(); gambarVertex();
  gambarMarah(); gambarLepas(); gambarBenda();
  gambarPenanda(); const p = G.peluru; if (p) tempel(p.s, Math.floor(G.t / 80) % 4, p.x, p.y, { putar: p.putar, skala: p.skala || 1 });
  for (const e of G.fx) { const i = Math.floor((G.t - e.t0) / e.d); if (i < 0) continue; if (e.ke !== undefined) { const u = Math.min(1, (G.t - e.t0) / e.ms); tempel(e.s, e.f[i % e.f.length], e.x + (e.ke - e.x) * u, e.y + ((e.yk ?? e.y) - e.y) * u, { arah: e.arah, putar: e.putar, skala: e.skala }); } else if (i < e.f.length) tempel(e.s, e.f[i], e.x, e.y, { arah: e.arah, skala: e.skala }); }
  G.fx = G.fx.filter(e => G.t - e.t0 < (e.ms || e.d * e.f.length));
  if (G.fase !== 'latihan') { const w = S * 1.25, X = SX(h.x) - w / 2, Y = SY(h.y + 1.62); bar(X, Y, w, px(7), G.nyawa / ATURAN.pendekar.nyawa, '#62f08c'); teks(String(Math.max(0, G.nyawa)), X + w / 2, Y - px(9), '#f7eee0', 14); if (G.simpan) teks('+' + G.simpan, X + w + px(6), Y + px(3), '#cfd8ff', 14, 'left'); }
  for (const a of G.angka) { const u = (G.t - a.t0) / 1100; if (u >= 0 && u < 1) { g.globalAlpha = Math.min(1, (1 - u) * 3); teks(a.n, SX(a.x), SY(a.y) - u * px(34), a.w, a.b || 24); g.globalAlpha = 1; } } G.angka = G.angka.filter(a => G.t - a.t0 < 1100);
  if (G.fase !== 'latihan') { const w = Math.min(W * 0.72, px(620)), X = (W - w) / 2, Y = px(24); bar(X, Y, w, px(10), G.nyawaRaja / angkaLawan(G.fase).nyawa, '#e8402f'); for (const b of angkaLawan(G.fase).cekPoin || []) { const m = X + w * b / angkaLawan(G.fase).nyawa, lewat = G.cek && G.cek.g.nyawaRaja <= b; g.fillStyle = lewat ? '#ffd23c' : '#f7eee0'; g.fillRect(m - px(1), Y - px(2), px(2), px(14)); g.beginPath(); g.moveTo(m, Y + px(12)); g.lineTo(m + px(5), Y + px(17)); g.lineTo(m, Y + px(22)); g.lineTo(m - px(5), Y + px(17)); g.closePath(); g.strokeStyle = '#150b1b'; g.lineWidth = px(3); g.stroke(); g.fill(); } teks(lawan().nama, X, px(11), '#f7eee0', 14, 'left'); teks(String(Math.max(0, G.nyawaRaja)), X + w, px(11), '#f7eee0', 14, 'right'); }
  penunjukOrigin(); if (G.judul) teks(G.judul, W / 2, G.fase === 'latihan' ? px(24) : px(W < px(560) ? 100 : 68), '#ffd23c', 20); g.restore(); if (G.gelap) { g.fillStyle = `rgba(16,8,20,${G.gelap})`; g.fillRect(0, 0, W, H); }
}

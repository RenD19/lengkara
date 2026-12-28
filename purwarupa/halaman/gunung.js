/* LEVEL 3, Vertex Mount: arena gunung, batu yang menghalangi lintasan, fase terbang Mountain Wyvern, dan soal penutup dengan Staff of Vertex. Angka dan bentuk serangannya di aturan.js.
   G.batu = batu yang sedang berdiri { kiri, kanan, bawah, atas, t0, runtuh (jam mulai runtuh), kena }. G.tongkat = Staff of Vertex yang tertancap { x }. */
'use strict';
/* ---------- Latar ---------- */
const SUSUN_GUNUNG = [['dinding-tebing', -9.5], ['batu-salju', -7.5], ['gapura-batu', -5.5], ['pinus', -3.5], ['menara-batu', -2.5], ['tumpukan-batu', -0.5], ['pinus', 1.5], ['batu-salju', 3.5], ['dinding-tebing', 5.5], ['menara-batu', 7.5], ['sarang', 9.5], ['gapura-batu', 11.5], ['pinus', 13.5]];
function latarGunung() {
  const z = S / U, I = n => IMG['gunung-' + n]; g.imageSmoothingEnabled = z < 1; g.fillStyle = '#2a365c'; g.fillRect(0, 0, W, H); const s = I('langit'); if (s.naturalWidth) g.drawImage(s, 0, 0, W, OY + 1);
  g.globalAlpha = 0.59; for (const [n, u, v, laju] of [['awan-1', 0.42, 0.14, 1.2], ['awan-3', 0.02, 0.27, 0.7], ['awan-2', 0.8, 0.38, 1]]) { const a = I(n), w = a.naturalWidth * z, p = W + w; g.drawImage(a, (((W * u - G.kam * 0.08 * S - G.t * laju * 0.002 * z) % p) + p) % p - w, OY * v, w, a.naturalHeight * z); }
  g.globalAlpha = 1; strip1('gunung-jauh', null, 0.3);
  g.globalAlpha = 0.5; [['apung-1', -4.2, 4.9], ['apung-2', 4.9, 5.6], ['apung-3', 0.2, 4.4], ['apung-3', 8.3, 4.7]].forEach(([n, x, y], i) => { const a = I(n); g.drawImage(a, W / 2 + (x - G.kam * 0.6) * S - a.naturalWidth * z / 2, OY - y * S + 3 * z * Math.sin(G.t / 700 + i * 2), a.naturalWidth * z, a.naturalHeight * z); }); g.globalAlpha = 1;   // batu melayang di latar dipudarkan dan bergeser lebih lambat, supaya tidak dikira penghalang
  for (const [n, x] of SUSUN_GUNUNG) benda('gunung-' + n, x, 1); g.fillStyle = 'rgba(38,60,112,.3)'; g.fillRect(0, 0, W, OY); g.fillStyle = '#28324f'; g.fillRect(0, OY, W, H - OY); strip1('gunung-lantai', OY - 6 * z, 1); if (G.bawah) { const y = OY + 34 * z; g.fillStyle = '#28324f'; g.fillRect(0, y, W, H - y); }
}

/* ---------- Batu ---------- */
const LAMA_BATU = 620;
/* Mengganti batu yang berdiri. null = runtuh. Batu yang letaknya sama tidak runtuh dulu. */
function pasangBatu(B) {
  const b = G.batu; if (b && !b.runtuh && B && ['kiri', 'kanan', 'bawah', 'atas'].every(k => Math.abs(b[k] - B[k]) < 0.01)) return false;
  if (b && !b.runtuh) { b.runtuh = G.t; G.batuLama = b; if (b.bawah === 0) G.goyang = G.t + 200; } G.batu = B ? { ...B, t0: G.t } : null; if (B && B.bawah === 0) G.goyang = G.t + 500; return !!B;
}
function satuBatu(b) {
  const u = b.runtuh ? 1 : Math.min(1, (G.t - b.t0) / LAMA_BATU), r = b.runtuh ? (G.t - b.runtuh) / 480 : 0; if (r >= 1) return; const n = u * (2 - u), tengah = (b.kiri + b.kanan) / 2, goyang = b.kena && G.t - b.kena < 400 ? Math.sin(G.t / 18) * px(2) : 0; g.save();
  if (b.bawah === 0) { const i = IMG['gunung-bukit-S'], z = (b.kanan - b.kiri + 0.3) * S / i.naturalWidth, y = SY(b.atas * n * (1 - r * r)); g.beginPath(); g.rect(0, 0, W, OY + 1); g.clip(); g.globalAlpha = 1 - r * 0.6; g.imageSmoothingEnabled = z < 1; g.drawImage(i, SX(tengah) - i.naturalWidth * z / 2 + goyang, y, i.naturalWidth * z, i.naturalHeight * z); }
  else { const i = IMG['gunung-platform-M-a'], w = (b.kanan - b.kiri) * S, h = (b.atas - b.bawah) * S; g.globalAlpha = (1 - r) * n; g.imageSmoothingEnabled = w < i.naturalWidth; g.drawImage(i, SX(b.kiri) + goyang, SY(b.atas) - (1 - n) * S + r * r * S * 2 + (b.runtuh ? 0 : Math.sin(G.t / 600) * px(1)), w, h * 1.08); }
  g.restore(); const f = r ? Math.floor(r * 4) : u < 1 && b.bawah === 0 ? Math.floor(u * 4) : -1; if (f >= 0) { const i = IMG[r ? 'gunung-runtuh' : 'gunung-naik'], z = S / U * 1.2; g.imageSmoothingEnabled = z < 1; g.drawImage(i, f * 96, 0, 96, i.naturalHeight, SX(tengah) - 48 * z, (b.bawah ? SY(b.bawah) + r * S : OY) - i.naturalHeight * z + 2, 96 * z, i.naturalHeight * z); }
}
function gambarBatu() { if (G.tempat !== 'gunung') return; for (const b of [G.batuLama, G.batu]) if (b) satuBatu(b); if (G.batuLama && G.t - G.batuLama.runtuh > 480) G.batuLama = null; if (G.tongkat) { const i = IMG['gunung-tongkat'], z = S / U * 1.15; g.imageSmoothingEnabled = z < 1; g.drawImage(i, 48 * (Math.floor(G.t / 400) % 2), 0, 48, 72, SX(G.tongkat.x) - 24 * z, OY - 70 * z, 48 * z, 72 * z); } }
/* Kotak batu + batas yang berlaku untuk senjata yang dipegang: bukit dilewati di atasnya, platform di bawahnya */
function batasBatu(o) {
  const B = o.batu; if (!B) return; const bukit = B.bawah === 0, t = bukit ? B.atas : B.bawah - (G.senjata === 'katana' ? ATURAN.tubuhJebakan : 0), X = SX(B.kiri), w = (B.kanan - B.kiri) * S; kotak([B.kiri, B.bawah, B.kanan, B.atas], '#ff7a68', 1.5, '#ff3a2e20');
  if (!bukit && t < B.bawah) { g.fillStyle = '#ff3a2e26'; g.fillRect(X, SY(B.bawah), w, (B.bawah - t) * S); } g.strokeStyle = '#150b1bcc'; g.lineWidth = px(5); g.beginPath(); g.moveTo(X - px(6), SY(t)); g.lineTo(X + w + px(6), SY(t)); g.stroke(); g.strokeStyle = '#ff7a68'; g.lineWidth = px(2.5); g.setLineDash([px(8), px(5)]); g.stroke(); g.setLineDash([]);
  teks(`${bukit ? 'di atas' : 'di bawah'} ${bilangan(t)}`, X + w / 2, SY(t) + (bukit || t < B.bawah ? -px(12) : px(13)), '#ff9d8f', 14);
}
/* Kalimat saat lintasan terhalang: jebakan goblin atau batu */
function kataHalang(r, o) {
  const x = tulis(Math.round(r.x * 2) / 2), J = o.jebakan, B = o.batu; if (!B) return `<b class="merah">Menabrak jebakan</b> di sekitar ${x_} = ${x}.` + (r.lembah ? '' : ` Lintasanmu di sana lebih tinggi dari batas ${tulis(r.lompat ? J.batas : J.bawah)}.`);
  const bukit = B.bawah === 0; return `<b class="merah">Menabrak ${bukit ? 'bukit batu' : 'batu melayang'}</b> di sekitar ${x_} = ${x}. Tinggimu di sana ${tulis(Math.max(0, Math.round(r.y * 4) / 4))}, ${bukit ? `puncak bukitnya ${tulis(B.atas)}` : `batasnya ${tulis(B.bawah - (r.lompat ? A.tubuhJebakan : 0))}`}.`;
}

/* ---------- Penjelasan sekali per hal baru, dan percakapan antar lawan ---------- */
const KENAL_GUNUNG = [
  ['crossbow', () => boleh().includes('crossbow') && !G.ulang && G.tingkat !== 'sulit', () => `<b class="kuning">Crossbow</b> itu sekarang milikmu. Buka lewat ikon gear. Crystalnya berangkat 1 kotak di depan kakimu, jadi <b>akarnya di sana</b>, bukan di kakimu.`, 5],
  ['tukik', o => o.tukik, () => 'Sambarannya turun lalu naik lagi: parabola yang <b class="biru">terbuka ke atas</b>. Serang bayangannya di dekat titik terendahnya.', 2],
  ['platform', o => o.batu && o.batu.bawah > 0, () => 'Batu melayang menghalangi jalanmu. Lintasanmu harus lewat <b class="merah">di bawah garis putus-putus</b>, atau di atas batunya.', 4],
  ['bukit', o => o.batu && o.batu.bawah === 0, o => `Bukit itu setinggi ${tulis(o.batu.atas)}. Tinggimu harus <b class="merah">lebih dari itu</b> di ${x_} = ${tulis(o.batu.kiri)} dan di ${x_} = ${tulis(o.batu.kanan)}.`, 1],
  ['angin', o => o.id === 'gust', () => 'Angin itu tidak melukaimu, tetapi menghempaskanmu. Tempat berangkatmu berubah, jadi akarnya juga berubah.', 1],
];
async function kenalkanGunung(o) { const k = KENAL_GUNUNG.find(([n, ada]) => !G.kenal.has(n) && ada(o)); if (!k) return; G.kenal.add(k[0]); await dialog(k[2](o), { potret: k[3], tombol: ['Mengerti'] }); }
const ANTAR_GUNUNG = { hawk: ['Batunya menjadi liar karena Vertex Crystal ada di puncak. Teruslah naik. Griffin sudah menunggumu.', 0], griffin: ['Dulu Mountain Wyvern menggendong murid-muridku ke puncak ini. Retakannya menyala, ia sedang kesakitan. Tolong tenangkan dia.', 4] };

/* ---------- Mountain Wyvern mengudara ---------- */
async function faseBadai() {
  const r = G.raja; G.jejak = jejakBaru(); pasangBatu(null); Object.assign(G, { naikFase: false, fase: 'badai', urut: 0, giliranLawan: 0, o: null }); r.y = 0; mode('gerak'); kata('<b class="kuning">Wyvern mengudara!</b> Tidak ada lagi daerah hijau di bawahnya.');
  for (const [p, d] of [['wyvern-kena', 420], ['wyvern-tegak', 700], ['wyvern-raung', 0]]) { pasang(p); if (p === 'wyvern-tegak') G.goyang = G.t + 600; await jeda(d); } await gerak(700, u => { pasang('wyvern-raung'); r.y = 1.6 * u; }); G.goyang = G.t + 300; await jeda(400);
}

/* ---------- Penutup: Staff of Vertex (aturan j: hanya untuk serangan terakhir) ---------- */
/* Pada permainan pertama staff belum terbuka, jadi HP wyvern terkunci di `sisa` sampai soal penutup selesai. */
const perluStaff = () => G.fase === 'badai' && !boleh().includes('staff');
function rajaHabis() { if (perluStaff() && G.nyawaRaja <= A.wyvern.sisa) { G.nyawaRaja = A.wyvern.sisa; return true; } return G.nyawaRaja <= 0; }
const isiPuncak = o => { const [xp, yp] = o.inti; G.E.xp = dari(xp); G.E.yp = dari(yp); G.buka = ['a']; G.pilih = 'a'; G.segar = true; };
async function penutupStaff() {
  const h = G.hero, r = G.raja, K = A.penutup; mode('gerak'); pasangBatu(null); Object.assign(G, { lihat: false, o: null, kurva: null, bidik: null, titik: [], selisih: null, crystal: null, main: false, simpan: 0, judul: null }); h.s = 'diam'; h.y = 0; $('rumus').innerHTML = ''; $('sederhana').innerHTML = '';
  kata('<b class="kuning">Wyvern hampir tumbang,</b> tetapi Vertex Crystal masih mengikatnya. Katana dan crossbow tidak bisa melepaskannya.'); { const y = r.y; await gerak(420, u => { pasang('wyvern-pental'); r.y = y * (1 - u); }); } G.goyang = G.t + 500; await jeda(1500);
  const x0 = Math.round(h.x), s0 = Math.sign(r.x - x0) || 1, muat = [[x0 - 2 * s0, s0], [x0 + 2 * s0, s0], [x0 - 2 * s0, -s0], [0, s0]].find(([x, s]) => Math.abs(x) <= A.dekatOrigin && situasi('penutup', x, s)) || [0, 1], [xt, s] = muat;
  G.tongkat = { x: xt }; G.fx.push({ s: 'bautBiru', f: [4, 5, 4, 5], d: 110, x: xt, y: 1.2, t0: G.t, skala: 1.4 }); kata('<b class="biru">Sebuah tongkat tua tertancap di antara batu.</b> Pendekar melesat meraihnya.'); await jeda(900); { const a = h.x; h.arah = Math.sign(xt - a) || 1; h.s = 'lompat'; h.f = 3; await gerak(420, u => { h.x = a + (xt - a) * u; h.y = 1.2 * 4 * u * (1 - u); }); }
  Object.assign(h, { x: xt, y: 0, s: 'rapal', f: 1, arah: s }); G.tongkat = null; G.fase = 'penutup'; G.senjata = 'staff'; G.orb = null; await jeda(300); h.f = 2; G.fx.push({ s: 'bautBiru', f: [8, 9, 10, 11], d: 90, x: xt + s * 0.5, y: 1.4, t0: G.t, skala: 1.8 }); G.goyang = G.t + 200; G.judul = 'Staff of Vertex'; await jeda(900); h.s = 'diam';
  const o = situasi('penutup', xt, s); { const [xa, ya] = [r.x, r.y]; r.arah = Math.sign(o.bayangan.x - xa) || -s; await gerak(700, u => { pasang('wyvern-terbang'); r.x = xa + (o.bayangan.x - xa) * u; r.y = ya + (o.bayangan.y - ya) * u; }); r.arah = -s; pasang('wyvern-raung'); }
  G.judul = null; const [xo, yo] = [asal('staff', o), A.senjata.staff.tinggi];
  await dialog('Itu tongkat lamaku, Staff of Vertex. Ia dekat dengan crystal wyvern, jadi hanya tongkat itu yang bisa melepaskannya.', { potret: 4 });
  await dialog(`Persamaannya memakai <b class="kuning">titik puncak</b>: ${NAMA.xp} dan ${NAMA.yp}. Meteornya meledak tepat di sana.`, { rumus: `${y_} = <i class="v">a</i>(${x_} − ${NAMA.xp})<sup>2</sup> + ${NAMA.yp}` });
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
  kata('<b class="hijau">Vertex Crystal terlepas.</b> Retakan di tubuh wyvern padam, dan ia tenang kembali.'); G.lepas = { x: r.x, y: 1, t0: G.t }; await jeda(1500); G.lepas = null; G.isi.clear(); tampilCombo(); G.judul = 'Staff of Vertex didapat'; await dialog('Tongkat itu milikmu sekarang. Dari persamaannya, <b class="kuning">titik puncaknya langsung terbaca</b>. Kita jemput Ren.', { potret: 3, tombol: ['Selesai'] }); G.judul = null; usai(true);
}
/* Petunjuk untuk bentuk puncak; tidak menyebut jawabannya */
function tanyaPuncak() {
  const o = G.o, [ix, iy] = o.inti, [a, p, q] = isian(), k = Number.isFinite, xo = asal('staff', o), yo = A.senjata.staff.tinggi; G.REKAP.tanya = (G.REKAP.tanya || 0) + 1;
  if (!k(p) || !k(q)) return kataNenek(`(${NAMA.xp}, ${NAMA.yp}) adalah titik tertinggi lintasanmu. Baca letak titik kuning, lalu isikan.`, 1); if (Math.abs(p - ix) > 0.05 || Math.abs(q - iy) > 0.05) return kataNenek(`Titik puncakmu (${tulis(p)}, ${tulis(q)}), sedangkan titik kuningnya (${tulis(ix)}, ${tulis(iy)}).`, 2);
  const v = (xo - p) ** 2; kataNenek(`Masukkan kristal (${tulis(xo)}, ${yo}): ${yo} = ${NAMA.a}(${tulis(xo)} − ${par(p)})<sup>2</sup> + ${tulis(q)}, jadi ${yo} = ${v === 1 ? '' : tulis(v)}${NAMA.a} + ${tulis(q)}. Berapa ${NAMA.a}?`, 1);
}
function gambarLepas() { const l = G.lepas; if (!l) return; const u = Math.min(1, (G.t - l.t0) / 1200), z = S / U * 2, X = SX(l.x), Y = SY(l.y + 2 * u); g.save(); const q = g.createRadialGradient(X, Y, 0, X, Y, S); q.addColorStop(0, '#ffffffb0'); q.addColorStop(1, '#ffffff00'); g.fillStyle = q; g.fillRect(X - S, Y - S, 2 * S, 2 * S); g.translate(X, Y); g.scale(z, z); g.imageSmoothingEnabled = false; g.drawImage(IMG.crystal, 32, 0, 16, 24, -8, -12, 16, 24); g.restore(); }

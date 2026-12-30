/* LATIHAN NENEK PARABELA + bantuan Nenek selama Level 1. Satu hal baru per tahap:
     1 lantai angka   2 dua akar   3 nilai a dari satu titik   4 serangan utuh dengan katana
   Semua jawaban diketik, memakai papan angka yang sama dengan pertarungan. Tidak ada damage dan tidak ada batas waktu. */
'use strict';
const POTRET = { tenang: 0, jelas: 1, petunjuk: 2, bangga: 3, khawatir: 4, ayo: 5 }, pilihAcak = L => L[Math.floor(Math.random() * L.length)];
function kataNenek(teks, potret = 1) { G.nenekPose = potret === 3 ? 4 : potret === 1 ? 3 : 0; $('kata').innerHTML = `<div class="nenek"><i style="--p:${potret}" role="img" aria-label="Nenek Parabela"></i><span>${teks}</span></div>`; }
function dialog(teks, { potret = 1, tombol = ['Lanjut'], rumus = '' } = {}) {   // Nenek berbicara; permainan menunggu tombol. true = tombol pertama
  G.khusus = null; G.tombolDialog = tombol; G.mode = 'dialog'; $('duel').dataset.mode = 'dialog'; $('rumus').className = ''; $('rumus').innerHTML = rumus && `<span>${rumus}</span>`; $('sederhana').innerHTML = ''; kataNenek(teks, potret); tampilAksi();
  return new Promise(r => { G.jawabDialog = i => { G.jawabDialog = null; mode('gerak'); r(i === 0); }; });
}
const rumusAkar = (a, p, q) => `${y_} = ${tulis(a, false)}(${x_} − ${par(p)})(${x_} − ${par(q)})`;

/* ---------- Bantuan selama pertarungan Level 1 ---------- */
/* Tiap hal baru dijelaskan sekali, saat pertama kali muncul. */
const KENAL = [
  ['tunda', o => tempoSerang(o) === 'tunda', () => `<b class="kuning">Jam pasir</b> berarti musuhmu menahan gerakannya. Saat kamu tiba, ia masih di dekat tempat berdirinya, jadi <b class="biru">bayangannya</b> juga di sana.`, 1],
  ['cepat', o => tempoSerang(o) === 'cepat', () => `<b class="kuning">Dua panah</b> berarti musuhmu melaju kencang. Saat kamu tiba, ia sudah hampir sampai, jadi <b class="biru">bayangannya</b> dekat sekali denganmu.`, 1],
  ['jebakan', o => o.jebakan, () => 'Goblin menggantung jebakan berduri. Lintasanmu harus lewat <b class="merah">di bawah garis putus-putus</b>, jadi a tidak boleh terlalu curam.', 4],
  ['terbang', o => o.terbang, () => 'Ia terbang, jadi tidak ada daerah hijau di bawahnya. Incar <b class="kuning">permata mahkotanya</b>.', 4],
  ['sapu', o => o.sapu, () => 'Serangan ini menyusuri lantai. Lompatan <b>setinggi 1 kotak atau lebih</b> akan melewatinya.', 1],
  ['gerak', o => o.gerak, o => `Garis biru adalah jalur ${sebut()}. Serang <b class="biru">bayangannya</b>, karena di sanalah ia berada saat kamu tiba.`, 1],
  ['merah', o => o.bahaya.length, () => 'Daerah <b class="merah">merah</b> akan diserang. Mendaratlah di luarnya. Mengenai <b class="kuning">titik lemah</b> menghentikan serangannya.', 1],
];
async function kenalkan(o) { const k = KENAL.find(([n, ada]) => ada(o) && !G.kenal.has(n)); if (!k || boleh().length > 1) return; G.kenal.add(k[0]); await dialog(k[2](o), { potret: k[3], tombol: ['Mengerti'] }); }
/* Tombol "Tanya Nenek": langkah berikutnya untuk mengenai titik lemah, dari nilai yang sudah diisi. Tidak pernah menyebut jawabannya. */
function tanyaNenek() {
  if (G.mode !== 'susun' || !G.o) return; if (G.fase === 'penutup') return tanyaPuncak(); if (G.fase === 'skyfall') return tanyaSkyfall(); if (tanyaUmum()) return; const o = G.o, [ix, iy] = o.inti, h = o.h, [a, p, q] = isian(), k = Number.isFinite, S_ = `(${tulis(ix)}, ${tulis(iy)})`, kali = v => `(${tulis(ix)} − ${v === null ? NAMA.x2 : par(v)})`; G.REKAP.tanya = (G.REKAP.tanya || 0) + 1;
  if (k(p) && k(q) && Math.abs(p - h) > 0.05 && Math.abs(q - h) > 0.05 || k(p) && !k(q) && Math.abs(p - h) > 0.05) return kataNenek(`Salah satu akar harus tempatmu berdiri, ${x_} = ${tulis(h)}.`, 2);
  if (!k(p) && !k(q)) return kataNenek(`Mulai dari akar. ${NAMA.x1} adalah tempatmu berdiri, dan ${NAMA.x2} tempatmu mendarat.`, 1);
  const lain = k(p) && Math.abs(p - h) <= 0.05 ? q : p;
  if (!k(lain)) return kataNenek(G.buka.length === 1 ? `Lintasanmu harus lewat ${S_}. Jadi ${tulis(iy)} = ${tulis(a, false)}${kali(h)}${kali(null)}.` : `Titik lemahnya di ${S_}. Pilih tempat mendarat yang membuat ${x_} = ${tulis(ix)} berada di antara kedua akarmu.`, 1);
  if ((ix - h) * (ix - lain) >= 0) return kataNenek(`${x_} = ${tulis(ix)} belum berada di antara ${tulis(h)} dan ${tulis(lain)}. Mendaratlah lebih jauh dari titik lemahnya.`, 2);
  const v = (ix - h) * (ix - lain); kataNenek(`Masukkan titik ${S_}: ${tulis(iy)} = ${NAMA.a}${kali(h)}${kali(lain)}, jadi ${tulis(iy)} = ${v === -1 ? '−' : tulis(v, false)}${NAMA.a}. Berapa ${NAMA.a}?`, 1);
}

/* ---------- Jebakan dan asap ---------- */
function pasangJebakan(J) {   // Goblin Trapper mengangkat, menggeser, lalu menurunkan jebakan
  const j = G.jebak, tuju = J && { x: (J.kiri + J.kanan) / 2, y: J.bawah }; if (!j && !tuju) return; const a = j || { x: tuju.x, y: 9 }, b = tuju || { x: a.x, y: 9 }; if (Math.abs(a.x - b.x) + Math.abs(a.y - b.y) < 0.01) return;
  const k = G.jebak = { ...a, naik: true, kena: undefined }, atas = Math.max(a.y, Math.min(9, b.y + 0.5)), p = u => u * u * (3 - 2 * u);
  gerak(900, u => { if (u < 0.3) k.y = a.y + (atas - a.y) * p(u / 0.3); else if (u < 0.65) { k.y = atas; k.x = a.x + (b.x - a.x) * p((u - 0.3) / 0.35); } else { k.x = b.x; k.y = atas + (b.y - atas) * p((u - 0.65) / 0.35); } if (u >= 1) { k.naik = false; if (!tuju) G.jebak = null; } });
}
async function asap(keluar) { const r = G.raja; G.asap = { x: r.x, y: r.y, t0: G.t, ms: 520, keluar }; await jeda(260); r.hilang = keluar; await jeda(260); }
async function faseMurka() {
  G.jejak = jejakBaru();
  const r = G.raja; Object.assign(G, { naikFase: false, fase: 'murka', urut: 0, giliranLawan: 0, o: null }); pasangJebakan(null); r.y = 0; mode('gerak'); kata('<b class="kuning">Shaman murka!</b> Ia menancapkan goloknya dan terbang.');
  for (const [f, d] of [[0, 350], [1, 450], [2, 350], [3, 900]]) { r.s = 'shamanMurka'; r.f = f; if (f >= 2) G.goyang = G.t + (f === 3 ? 600 : 200); await jeda(d); } const y0 = r.y; await gerak(600, u => { pasang('shaman-terbang'); r.y = y0 + 1.5 * u; }); await jeda(300);
}

/* ---------- Alat latihan ---------- */
const judulLat = n => { G.judul = `Latihan ${n} dari 4`; };
const kirim = tombol => new Promise(r => { G.tombolKirim = tombol; G.kirim = () => { const L = isian(), k = kunci().find((_, i) => !Number.isFinite(L[i])); if (k) { G.pilih = k; G.segar = false; tampilRumus(); return kataNenek(k === 'n' ? 'Ketik dulu jawabanmu.' : `${NAMA[k]} belum diisi.`, 2); } G.kirim = null; mode('gerak'); r(L); }; mode('susun'); });
function siapkanBoneka(h, x, iy = 1) { G.raja.x = x; G.raja.y = 0; G.raja.hilang = false; G.hero.arah = Math.sign(x - h) || 1; G.raja.arah = -G.hero.arah; pasang('boneka'); G.o = situasi('boneka', h, Math.sign(x - h), 0, [Math.abs(x - h), iy]); G.lihat = false; Object.assign(G, { kurva: null, titik: [], bidik: null, selisih: null }); }
async function loncatKe(x) {   // lompatan kecil tanpa persamaan, kembali ke tempat latihan
  const h = G.hero, x0 = h.x, d = Math.abs(x - x0); if (d > 0.05) { h.arah = Math.sign(x - x0); h.s = G.tangan ? 'item' : 'lompat'; h.f = G.tangan ? 2 : 3; await gerak(240 + d * 60, u => { h.x = x0 + (x - x0) * u; h.y = (0.4 + d * 0.08) * Math.sin(Math.PI * u); }); } h.x = x; h.y = 0; h.s = 'diam'; h.arah = Math.sign(G.raja.x - x) || 1; }
async function lompatLatihan(a, p, q, sasaran) {   // mendarat di akar yang lain, mengikuti lintasan siswa
  const h = G.hero, x0 = h.x, x1 = Math.abs(p - x0) < 0.05 ? q : p, f = x => a * (x - p) * (x - q), d = x1 - x0; G.titik = [{ x: x0, w: '#8fdcff' }]; G.bidik = null; h.arah = Math.sign(d); h.s = 'item'; h.f = 0; await jeda(180); let kena = false;
  await gerak(650 + 90 * Math.abs(d), u => { h.x = x0 + d * u; h.y = Math.max(0, f(h.x)); h.f = 2; G.kurva = { f, a: x0, b: h.x, w: '#ffffff' }; if (sasaran && !kena && (h.x - sasaran.x) * d >= 0) { kena = true; if (Math.abs(f(sasaran.x) - sasaran.y) < 0.05) { sasaran.kena = G.t; bunyi('titik_lemah'); G.fx.push({ s: 'bautBiru', f: [8, 9, 10, 11], d: 80, x: sasaran.x, y: sasaran.y, t0: G.t }); } } });
  h.x = x1; h.y = 0; h.f = 0; bunyi('mendarat'); G.fx.push({ s: 'debu', f: [8, 9, 10, 11], d: 85, x: x1, y: 0, t0: G.t }); if (Math.abs(x1 - G.raja.x) < 0.05) { pasang('boneka-kena'); G.goyang = G.t + 80; } await jeda(320); h.s = 'diam';
}
async function tanyaAngka(pre, benar, teks, salah) {   // satu jawaban yang diketik; salah(v, n) = petunjuk
  G.khusus = { pre, benar }; G.E = isianKosong(); G.buka = ['n']; G.pilih = 'n'; G.segar = true; kataNenek(teks, 1); let n = 0;
  for (;;) { const [v] = await kirim('Jawab'); if (Math.abs(v - benar) < 1e-6) break; kataNenek(salah(v, ++n), 2); G.segar = true; } G.khusus = null; return n;
}
const ucap = async (teks, ms = 1500) => { kataNenek(teks, 3); await jeda(ms); };
const isiSoal = (v, buka) => { G.khusus = null; G.E = isianKosong(); for (const k in v) G.E[k] = dari(v[k]); G.buka = buka; G.pilih = buka[0]; G.segar = true; };

/* ---------- Empat tahap ---------- */
async function lat1() {
  judulLat(1); const h = -2, x = pilihAcak([2, 3]); siapkanBoneka(h, x); G.gridA = 0; await dialog('Batu di dekatmu itu Origin Stone. Sentuhlah, dan lantai ini akan punya angka.', { tombol: ['Bangunkan'] });
  await loncatKe(-0.6); G.hero.arah = 1; G.hero.s = 'item'; G.hero.f = 0; await jeda(400); G.goyang = G.t + 120; bunyi('origin'); await gerak(700, u => { G.gridA = u; }); await ucap('Batu ini tepat di (0, 0). Semua angka dihitung darinya.', 2200); await loncatKe(h);
  const kiri = (v, b) => v === -b ? (b < 0 ? 'Kakimu di sebelah kiri 0, jadi angkanya negatif. Pakai tombol ±.' : 'Boneka di sebelah kanan 0, jadi angkanya positif.') : `Bukan ${tulis(v)}. Lihat angka di lantai tepat di bawah kakinya.`;
  await tanyaAngka(`${x_} = `, h, 'Di angka berapa pendekar berdiri? Tombol ± mengganti tanda.', v => kiri(v, h)); await ucap(`Betul, kakimu di (${tulis(h)}, 0).`);
  await tanyaAngka(`${x_} = `, x, 'Sekarang, di angka berapa boneka jerami berdiri?', v => kiri(v, x)); await ucap(`Betul, boneka di (${x}, 0).`);
}
const A_AKAR = { 2: -2, 3: -1, 4: -1 / 2, 5: -1 / 3, 6: -1 / 4 };   // tinggi lompatan sekitar 2 kotak
async function lat2() {
  judulLat(2); await loncatKe(-2); siapkanBoneka(-2, 2); await dialog('Lompatan dari −2 ke 2 ditulis seperti ini. Lihat di mana lintasannya menyentuh lantai.', { tombol: ['Lompat'], rumus: rumusAkar(-1 / 2, -2, 2) });
  await lompatLatihan(-1 / 2, -2, 2); G.titik = [{ x: -2, t: 'x₁', w: '#ffffff' }, { x: 2, t: 'x₂', w: '#ffffff' }]; await dialog(`Lantai disentuh di −2 dan 2. Keduanya disebut <b class="kuning">akar</b>: ${NAMA.x1} tempat berangkat, ${NAMA.x2} tempat mendarat.`, { rumus: rumusAkar(-1 / 2, -2, 2) });
  let lama = '2'; for (let n = 0, beruntun = 0; n < 5 && beruntun < A.mahir; n++) {
    let h, x; do { h = pilihAcak([-3, -2, -1, 1]); x = h + pilihAcak([3, 4, 5]); } while (x > 4 || !x || `${h},${x}` === lama); lama = `${h},${x}`; const a = A_AKAR[x - h]; pasang('boneka'); await loncatKe(h); siapkanBoneka(h, x); isiSoal(n ? { a } : { a, x1: h }, n ? ['x1', 'x2'] : ['x2']);
    kataNenek(n ? `Isi kedua akarnya: ${NAMA.x1} tempatmu berdiri dan ${NAMA.x2} tempat boneka.` : `${NAMA.x1} sudah terisi. Isi ${NAMA.x2} supaya kamu mendarat di kaki boneka.`, 1); let salah = 0;
    for (;;) {
      const [, p, q] = await kirim('Lompat'), r = nilai([a, p, q], 'katana', G.o), tujuan = r.gagal ? null : Math.round(r.x2 * 100) / 100;
      if (r.gagal) { salah++; kataNenek(r.gagal === 'asal' ? `Salah satu akar harus tempatmu berdiri. Kakimu di ${tulis(h)}.` : r.gagal === 'nol' ? 'Kedua akarnya sama, jadi tidak ada lompatan.' : `${tulis(r.x2 ?? 0)} terlalu jauh, di luar halaman.`, 2); continue; }
      await lompatLatihan(a, p, q); if (Math.abs(tujuan - x) < 0.05) break; salah++; kataNenek(tujuan === -x ? `Kamu mendarat di ${tulis(tujuan)}. Tandanya terbalik, boneka di ${tulis(x)}.` : `Kamu mendarat di ${tulis(tujuan)}, padahal boneka di ${tulis(x)}.`, 2); await jeda(1100); await loncatKe(h); G.kurva = null; G.segar = true; }
    beruntun = salah || !n ? 0 : beruntun + 1; await ucap(h < 0 && n < 3 ? `Tepat! (${x_} − ${par(h)}) sama dengan (${x_} + ${-h}).` : 'Tepat di kaki boneka!', 1900);
  }
}
/* Soal nilai a yang jawabannya sederhana: { p, q, xs, ys, a } */
const SOAL_A = (() => { const L = []; for (const p of [-3, -2, -1]) for (const D of [3, 4, 5, 6]) for (let k = 1; k < D; k++) for (const ys of [1, 2, 3, 4]) { const a = -ys / (k * (D - k)), t = -a * D * D / 4; if (t <= 5 && t >= 1.4 && p + D <= 4 && [1, 2, 3, 4].some(n => Math.abs(a * n - Math.round(a * n)) < 1e-9) && a !== -1 / 2) L.push({ p, q: p + D, xs: p + k, ys, a }); } return L; })();
async function hitungA(s, ringkas) {   // langkah demi langkah: masukkan titik, kalikan, bagi
  const u = s.xs - s.p, v = s.xs - s.q, n = u * v; if (!ringkas) await dialog(`Lompatanmu harus melewati (${tulis(s.xs)}, ${tulis(s.ys)}). Ganti ${x_} dengan ${tulis(s.xs)} dan ${y_} dengan ${tulis(s.ys)}.`, { rumus: `${tulis(s.ys)} = ${NAMA.a}(${tulis(s.xs)} − ${par(s.p)})(${tulis(s.xs)} − ${par(s.q)})` });
  await tanyaAngka(`${u} · ${par(v)} = `, n, `Kedua kurung itu bernilai ${u} dan ${tulis(v)}. Kalikan keduanya.`, w => w === -n ? 'Positif dikali negatif hasilnya negatif.' : w === u + v ? 'Dikalikan, bukan dijumlahkan.' : `Coba lagi: ${u} · ${par(v)}.`);
  await tanyaAngka(`${NAMA.a} = `, s.a, `Jadi ${tulis(s.ys)} = ${tulis(n)}${NAMA.a}. Bagi ${tulis(s.ys)} dengan ${tulis(n)}.${Number.isInteger(s.a) ? '' : ' Untuk pecahan: ketik pembilang, tombol pecahan, lalu penyebut.'}`, w => Math.abs(w - n / s.ys) < 1e-6 ? `Itu terbalik. Yang dibagi adalah ${tulis(s.ys)}.` : w === -s.a ? 'Angkanya betul, tandanya belum. Positif dibagi negatif hasilnya negatif.' : `Periksa: ${tulis(n)} · ${par2(w)} = ${tulis(n * w)}, bukan ${tulis(s.ys)}.`);
}
const par2 = v => v < 0 ? `(${tulis(v, false)})` : tulis(v, false);
async function lat3() {
  judulLat(3); const contoh = { p: -1, q: 3, xs: 1, ys: 2, a: -1 / 2 }, lain = pilihAcak(SOAL_A.filter(s => s.a === -1 / 3 || s.a === -1 / 4 || s.a === -2 / 3 || s.a === -3 / 4)), utuh = pilihAcak(SOAL_A.filter(s => s.a === -1));
  for (const [n, s] of [contoh, utuh, lain].entries()) {
    pasang('boneka'); await loncatKe(s.p); siapkanBoneka(s.p, s.q); G.sasaran = { x: s.xs, y: s.ys };
    if (!n) { await dialog(`Akar menentukan tempat mendarat, dan <b class="kuning">nilai a</b> menentukan tingginya. Kamu tidak perlu menebaknya.`, { tombol: ['Tunjukkan'] }); await hitungA(s); isiSoal({ a: s.a, x1: s.p, x2: s.q }, []); $('rumus').innerHTML = ''; await dialog('Itu nilai a yang kamu cari. Buktikan!', { potret: 5, tombol: ['Lompat'], rumus: rumusAkar(s.a, s.p, s.q) }); await lompatLatihan(s.a, s.p, s.q, G.sasaran); await ucap('Kena! Satu titik sudah cukup untuk menghitung a.', 2000); continue; }
    isiSoal({ x1: s.p, x2: s.q }, ['a']); G.bisaTanya = true; G.o = situasi('boneka', s.p, 1, 0, [s.q - s.p, 1]); G.o.inti = [s.xs, s.ys]; kataNenek(`Sekarang kerjakan sendiri. Lewati sasaran di (${tulis(s.xs)}, ${tulis(s.ys)}).`, 5);
    for (let salah = 0; ;) { const [a] = await kirim('Lompat'); if (a >= 0) { salah++; kataNenek(a ? `${NAMA.a} positif membuka ke atas, jadi kamu tidak terangkat.` : `Bila ${NAMA.a} = 0, lintasannya datar.`, 2); continue; }
      await lompatLatihan(a, s.p, s.q, G.sasaran); const y = a * (s.xs - s.p) * (s.xs - s.q); if (Math.abs(y - s.ys) < 0.05) break; salah++;
      kataNenek(`Di ${x_} = ${tulis(s.xs)} tinggimu ${tulis(Math.round(y * 100) / 100)}, sasarannya ${tulis(s.ys)}. ${y > s.ys ? 'Terlalu tinggi.' : 'Terlalu rendah.'}`, 2); await jeda(1500); await loncatKe(s.p); G.kurva = null; pasang('boneka');
      if (salah === 2) { G.bisaTanya = false; await hitungA(s, true); isiSoal({ a: s.a, x1: s.p, x2: s.q }, ['a']); G.bisaTanya = true; kataNenek('Nilai a hasil hitunganmu sudah terisi. Lompatlah.', 5); } }
    G.bisaTanya = false; await ucap(`Kena! ${NAMA.a} = ${tulis(s.a, false)}.`, 1700);
  }
  G.sasaran = null; G.kurva = null; await dialog('Makin jauh nilai a dari 0, makin tinggi lompatanmu. Kedua akarnya tetap sama.', { potret: 3 });
}
async function lat4() {
  judulLat(4); pasang('boneka'); G.rak = { x: 0.7, isi: true }; await loncatKe(-2); siapkanBoneka(-2, 3); await dialog('Sekarang ambil katanamu di rak. Kita gabungkan semuanya.', { potret: 5, tombol: ['Ambil katana'] });
  await loncatKe(0.7); G.hero.s = 'item'; G.hero.f = 1; await jeda(400); G.rak.isi = false; G.tangan = false; await jeda(400); let n = 0, kosong = 0;
  while (n < 2) {
    const h = n ? pilihAcak([-3, -1]) : -2, D = n ? pilihAcak([3, 4]) : 4; await loncatKe(h); G.rak = null; siapkanBoneka(h, h + D); G.nyawaRaja = A.latihan.nyawa; G.lihat = true; const buka = !n || kosong > 1; isiSoal(buka ? { x1: h, x2: h + D + 1 } : {}, buka ? ['a'] : ['a', 'x1', 'x2']); G.bisaTanya = true;
    kataNenek(!n && !kosong ? `Titik kuning adalah <b class="kuning">titik lemah</b> di (${tulis(h + D)}, 1). Cari ${NAMA.a} supaya lintasanmu melewatinya.` : buka ? `Akarnya kuisikan. Cari ${NAMA.a} untuk titik (${tulis(h + D)}, 1).` : `Isi semuanya sendiri. Mendaratlah sedikit melewati boneka, lalu hitung ${NAMA.a}.`, 1);
    const r = await new Promise(res => { G.usaiSerang = res; mode('susun'); }), kena = ['inti', 'badan', 'tebas'].includes(r.jenis); G.bisaTanya = false; pasang('boneka');
    if (r.jenis === 'inti') { n++; kosong = 0; if (n === 1) await dialog(`Titik lemah! Mendarat di daerah <b class="hijau">hijau</b> membuka tiga tebasan, satu untuk tiap hitungan yang benar.`, { potret: 3 }); else await ucap('Tepat di titik lemahnya!', 1500); }
    else { kosong++; await dialog(kena ? 'Itu sudah kena, tetapi belum di titik lemahnya. Hitung a dari titik kuning itu.' : 'Belum kena. Pakai titik kuning untuk menghitung a, seperti di latihan 3.', { potret: 2, tombol: ['Coba lagi'] }); }
    G.kurva = null; }
  G.lihat = false; G.o = null;
}
/* ---------- Mulai dan selesai ---------- */
async function mulaiLatihan() {
  gerakan = []; jam = null; Object.assign(G, { hadiahBusur: false, benda: null, hadiah: 0, murni: false }); Object.assign(G, { fase: 'latihan', tempat: 'halaman', senjata: 'katana', nyawa: A.pendekar.nyawa, nyawaRaja: A.latihan.nyawa, giliran: 0, giliranLawan: 0, urut: 0, sisi: 1, kosong: 0, simpan: 0, isi: new Map(), naikFase: false, merah: 0, REKAP: rekapBaru(), fx: [], angka: [], judul: null, cek: null, diperingatkan: false, main: false, tangan: true, bisaTanya: false, sasaran: null, rak: null, jebak: null, asap: null, gelap: 0, gridA: 0, vertex: null, crystal: null, peluru: null, khusus: null, kirim: null, menu: false }); Object.assign(G.hero, { x: -2, y: 0, arah: 1, s: 'diam' }); siapkanBoneka(-2, 3);
  await dialog('Sebelum berangkat, berlatihlah sebentar dengan boneka jerami di halamanku.', { potret: 0, tombol: ['Mulai latihan'] });
  for (;;) { await lat1(); await lat2(); await lat3(); await lat4(); G.judul = 'Latihan selesai'; if (await dialog('Kamu siap mencoba lawan sungguhan. Menurutku Goblin Archer di balik pagar cocok untukmu.', { potret: 5, tombol: ['Lawan Goblin Archer', 'Ulangi latihan'] })) break; G.tangan = true; }
  selesaiLatihan();
}
function selesaiLatihan() { Object.assign(G, { gridA: 1, tangan: false, sasaran: null, rak: null, khusus: null, kirim: null, bisaTanya: false, usaiSerang: null, jawabDialog: null, lihat: false, main: false, kurva: null, titik: [], bidik: null, judul: null }); G.hero.y = 0; G.hero.s = 'diam'; G.REKAP = rekapBaru(); if (adaCerita()) G.hadiahBusur = true; cerita('busur', 'sesudah').then(() => musuhBaru('archer')).catch(e => { console.error(e); usai(false, true); }); }
function lewatiLatihan() { gerakan = []; jam = null; G.hero.x = Math.max(-3, Math.min(3, Math.round(G.hero.x))); selesaiLatihan(); }

/* LEVEL 4, Kawah Mahkota: arena lava, pulau melayang, skala Origin Stone yang diubah lawan, pergantian wujud Ren, dan penutup Skyfall. Angka dan aturannya di aturan.js.
   G.skala = skala yang berlaku { sx, sy, ox, oy } (SKALA1 di luar Level 4), G.sisaSkala = berapa giliran lagi skala itu dipakai, G.gel = gelombang pergantian skala yang sedang digambar { t0, ms, x, lama, gaya }.
   G.pulau = pulau yang tampak [{ kiri, kanan, a, b (letak sebelum bergerak), t0 }]. */
'use strict';
Object.assign(G, { skala: SKALA1, sisaSkala: 0, gel: null, pulau: [], lava: null });
const L4 = () => levelFase(G.fase) === 4;
/* ---------- Kotak ke satuan, untuk semua tulisan dan angka sumbu ---------- */
const dX = v => rapi((v - G.skala.ox) * G.skala.sx), dY = v => rapi((v - G.skala.oy) * G.skala.sy), r2 = v => Math.round(v * 100) / 100, uX = v => tulis(dX(v)), uY = v => tulis(dY(v)), uX2 = v => tulis(r2(dX(v))), uY2 = v => tulis(r2(dY(v)));
const bentukIsian = () => isiUmum() ? 'umum' : puncakKah() ? 'puncak' : 'akar', keK = L => keKotak(L, bentukIsian(), G.skala), asalK = () => keKotak(G.asal, puncakKah() ? 'puncak' : 'akar', G.skala);
/* Letak titik asal yang tampak: bergeser halus saat Axis Lift atau saat Ren menelan Origin Stone */
function sumbu() { const k = G.skala, q = G.gel; if (!q) return { x: k.ox, y: k.oy }; const u = Math.min(1, (G.t - q.t0) / q.ms), n = u * u * (3 - 2 * u); return { x: q.lama.ox + (k.ox - q.lama.ox) * n, y: q.lama.oy + (k.oy - q.lama.oy) * n }; }

/* ---------- Skala ---------- */
const GAYA_SKALA = { gshaman: 'sedot', gmurka: 'sedot', gxbow: 'raung', gcakar: 'raung', gwyvern: 'hentak', gbadai: 'hentak', ksatria: 'raung', naga: 'hentak', berserk: 'sedot' }, WARNA_SKALA = { sedot: '#ffb648', raung: '#ff7a68', hentak: '#ffd9a0' };
/* Bentuk serangan untuk giliran ini beserta skalanya. ATURAN.skala.tiap = berapa giliran satu skala dipakai (1 = diacak tiap giliran, keputusan j). */
function pilihKawah(id, k, s, blh) {
  const V = SERANGAN[id].inti.map((_, v) => situasi(id, G.hero.x, s, v, null, k)).filter(Boolean), ambil = (L, K, oy, baru) => { const v = pilihBentuk(id, L.map(o => o.v), blh, G.jejak), o = L.find(o => o.v === v); return { o, K: { sx: K.sx, sy: K.sy, ...titikAsal4(o, oy) }, baru }; };
  if (G.sisaSkala > 0) { const T = V.filter(o => muatSkala(o, blh, { ...G.skala, ...titikAsal4(o, G.skala.oy) }, G.senjata)); if (T.length) return ambil(T, G.skala, G.skala.oy, false); }
  const P = pilihSkala(V, blh, G.skala, G.senjata); return P && ambil(P.muat, P.K, P.naik, true);
}
async function gantiSkala(K, baru) {
  const l = G.skala, sama = l.sx === K.sx && l.sy === K.sy && l.ox === K.ox && l.oy === K.oy; if (sama) return; const r = G.raja, P = POSE_MARAH[G.fase], gaya = GAYA_SKALA[G.fase] || 'raung', naik = l.oy !== K.oy;
  G.skala = K; G.gel = { t0: G.t, ms: baru ? G.REKAP.skala > 2 ? 650 : 900 : 450, x: r.x, lama: l, gaya: baru ? gaya : null }; if (!baru) { await jeda(480); G.gel = null; return; }
  const satu = `<b class="kuning">1 kotak = ${K.sx} satuan</b> mendatar, <b class="kuning">${K.sy} satuan</b> tegak.`; G.REKAP.skala = (G.REKAP.skala || 0) + 1; G.judul = G.fase === 'naga' && naik ? 'Axis Lift!' : 'Skala berubah!';
  kata(`${G.fase === 'naga' && naik ? 'Ren mengangkat titik asal, jadi lantai bukan lagi y = 0.' : `${Sebut()} mengubah skala Origin Stone.`}`.replace(' y ', ` ${y_} `), satu); G.goyang = G.t + 700; const s0 = r.s, f0 = r.f;
  await gerak(G.gel.ms, () => { if (P) { r.s = P.s; r.f = P.f[Math.floor(G.t / 110) % P.f.length]; } }); r.s = s0; r.f = f0; await jeda(G.REKAP.skala <= 2 ? 1500 : 250); G.gel = null; G.judul = null;
}
/* Skala yang berlaku di kotak x: gelombangnya melewati angka satu per satu */
function skalaDi(x) { const q = G.gel; if (!q) return G.skala; const u = (G.t - q.t0) / q.ms, d = Math.abs(x - q.x); return (q.gaya === 'sedot' ? 14 * (1 - u) < d : 14 * u > d) || u >= 1 ? G.skala : q.lama; }
function gambarGelombang() {
  const q = G.gel; if (!q || !q.gaya) return; const w = WARNA_SKALA[q.gaya], X = SX(q.x), Y = SY(1.5); g.save(); g.lineCap = 'round';
  for (let i = 0; i < 3; i++) { let u = (G.t - q.t0) / q.ms - i * 0.12; if (u <= 0 || u >= 1) continue; if (q.gaya === 'sedot') u = 1 - u; const R = 14 * u * S; g.globalAlpha = 0.85 - 0.2 * i; for (const [l, c] of [[8, '#150b1b'], [3.5, w]]) { g.strokeStyle = c; g.lineWidth = px(l); g.beginPath(); if (q.gaya === 'hentak') for (const d of [-1, 1]) { g.moveTo(X + d * R, 0); g.lineTo(X + d * R, H); } else g.arc(X, Y, R, 0, 7); g.stroke(); } } g.restore();
}

/* ---------- Pulau ---------- */
/* Pulau untuk giliran ini. Tiap pulau bergeser dari pulau lama terdekat; pulau di bawah kaki pendekar ikut. */
function aturPulau(L) { const lama = G.pulau; G.pulau = (L || []).map(([p, q]) => { const m = (p + q) / 2, d = lama.reduce((a, b) => !a || Math.abs((b.kiri + b.kanan) / 2 - m) < Math.abs((a.kiri + a.kanan) / 2 - m) ? b : a, null); return { kiri: p, kanan: q, a: d ? d.kiri : p, b: d ? d.kanan : q, t0: G.t }; }); }
/* Pulau kecil muncul di bawah pendekar atau musuh yang terlempar ke atas lava */
function pulauDi(x) { if (PULAU.includes(G.fase) && !G.pulau.some(p => x > p.kiri && x < p.kanan)) G.pulau.push({ kiri: x - 1.25, kanan: x + 1.25, a: x - 1.25, b: x + 1.25, t0: G.t, baru: true }); }
function gambarPulau() {
  if (G.tempat !== 'kawah') return; const z = S / U, B = A.arena + 0.4; g.imageSmoothingEnabled = z < 1;
  if (G.tebing.length) return; if (!PULAU.includes(G.fase)) { const i = IMG['kawah-besar'], h = 42 * z, y = OY - 3 * z, t = 40, x0 = SX(-B), x1 = SX(B); g.drawImage(i, 0, 0, t, 42, x0, y, t * z, h); g.drawImage(i, i.naturalWidth - t, 0, t, 42, x1 - t * z, y, t * z, h); for (let x = x0 + t * z; x < x1 - t * z; x += 804 * z) { const w = Math.min(804 * z, x1 - t * z - x); if (x < W && x + w > 0) g.drawImage(i, t, 0, w / z, 42, x, y, w + 1, h); } return; }
  for (const p of G.pulau) { const u = Math.min(1, (G.t - p.t0) / 650), n = u * u * (3 - 2 * u), a = p.a + (p.kiri - p.a) * n, b = p.b + (p.kanan - p.b) * n, i = IMG[b - a > 1.9 ? 'kawah-M' : 'kawah-S'], w = (b - a) * S; g.drawImage(i, SX(a), OY - 3 * z + (p.baru ? (1 - n) * S : 0), w, i.naturalHeight * z); }
}
async function jatuhLava(r) {   // akar kedua di antara dua pulau, atau lintasan yang berakhir di jurang
  const T = G.tebing.length > 0, gunung = G.tempat === 'gunung', yl = T ? Math.max(-2.6, (OY - H) / S - 0.4) : -0.5;
  const h = G.hero, x = r.x2; G.REKAP.lava = (G.REKAP.lava || 0) + 1; h.s = 'hempas'; h.f = 1; await gerak(T ? 420 : 180, u => { h.x = x; h.y = yl * (T ? u * u : u); }); G.goyang = G.t + 220; bunyi('terkena'); if (gunung) for (const i of [-0.4, 0.4]) G.fx.push({ s: 'debu', f: [8, 9, 10, 11], d: 90, x: x + i, y: -0.6, t0: G.t, skala: 1.3 }); else for (const i of [-0.3, 0.3]) G.fx.push({ s: 'bola', f: [0, 1, 2, 3], d: 90, x: x + i, y: -0.4, ke: x + i * 3, yk: 1.6, ms: 360, t0: G.t, skala: 0.6 });
  if (!tanpaBahaya()) { const n = Math.round((T ? A.tebing : A.lava).damage * A.tingkat[G.tingkat].damageRaja); kurangi(n); angkaDi(x, 1.6, String(n), '#ff7a68', 28); h.putih = G.t + 130; }
  kata(T ? `<b class="merah">Jatuh ke jurang.</b> Lintasanmu berakhir di ${x_} = ${uX2(x)}, di antara dua tebing.` : `<b class="merah">Mendarat di lava.</b> Kamu turun di ${x_} = ${uX2(x)}, di luar pulau.`, T ? 'Pilih lintasan yang berakhir di puncak tebing.' : 'Pilih tempat mendarat yang berada di pulau.'); const yk = r.k || 0; const x0 = r.x0, y1 = h.y; await jeda(250); await gerak(650, u => { h.x = x + (x0 - x) * u; h.y = y1 + (yk - y1) * u + 3 * 4 * u * (1 - u); }); Object.assign(h, { x: x0, y: yk, dasar: yk }); await jeda(900);
}

/* ---------- Latar ---------- */
function latarKawah() {
  const z = S / U; g.imageSmoothingEnabled = z < 1; const q = g.createLinearGradient(0, 0, 0, OY); q.addColorStop(0, '#24101c'); q.addColorStop(1, '#541a1f'); g.fillStyle = q; g.fillRect(0, 0, W, H); strip1('kawah-jauh', null, 0.3, 20);
  g.globalAlpha = 0.8; for (const [n, x] of [['kiri', -11.5], ['kanan', 11.5]]) benda('kawah-dinding-' + n, x, 30, 0, 0, 1.6); g.globalAlpha = 1; g.fillStyle = '#1c0c1855'; g.fillRect(0, 0, W, OY + 20 * z);
  const y = OY + 20 * z; g.fillStyle = '#3a0f14'; g.fillRect(0, y, W, H - y); for (let k = y + 36 * z, i = 0; k < H && i < 3; k += 250 * z, i++) strip1('kawah-dalam', k, 1); strip1('kawah-lava', y, 1);
}

/* ---------- Penjelasan sekali per hal baru ---------- */
const KENAL_KAWAH = [
  ['umum', () => true, () => `Di sini semua lintasan ditulis dalam <b class="kuning">bentuk umum</b> ${y_} = ${NAMA.a}${x2_} + ${NAMA.b}${x_} + ${NAMA.c}. ${bertahap() ? 'Tulis bentuk yang kamu kenal dulu, lalu jabarkan.' : 'Susun dari akar atau titik puncak di kertas, lalu jabarkan.'}`, 1],
  ['skala', () => G.sisaSkala === 0 && G.REKAP.skala > 1, () => `Skalanya berganti tiap ${A.skala.tiap > 1 ? A.skala.tiap + ' ' : ''}giliran. Pakai <b class="kuning">angka di sumbu</b>, bukan banyaknya kotak.`, 2],
  ['jurang', o => o.tebing && G.giliranLawan > 1, () => 'Di antara tebing ada <b class="merah">jurang lava</b>. Dengan katana, lintasanmu harus berakhir <b class="hijau">di puncak tebing</b>. Letaknya berubah tiap 2 giliran.', 4],
  ['pulau', o => o.pulau && !o.tebing && G.giliranLawan > 1, () => `Lantainya lava. Dengan katana, akar keduamu harus <b class="hijau">jatuh di pulau</b>.`, 4],
  ['angkat', o => G.fase === 'naga', o => `Kakimu di (${uX(o.h)}, ${uY(0)}), jadi bukan akar lagi. Pakai <b class="kuning">titik puncak</b>, lalu masukkan letak kakimu.`, 2],
  ['telan', o => G.fase === 'berserk', o => `Ren menelan Origin Stone: sekarang <b class="kuning">ia sendiri titik (0, 0)</b>. Badannya kebal, jadi incar retakan di sayapnya.`, 4],
];
async function kenalkanKawah(o) { const k = KENAL_KAWAH.find(([n, ada]) => !G.kenal.has('k-' + n) && ada(o)); if (!k || G.ulang && k[0] === 'umum') return; G.kenal.add('k-' + k[0]); await dialog(k[2](o), { potret: k[3], tombol: ['Mengerti'] }); }

/* ---------- Bantuan: persamaan yang diisikan ---------- */
function panduKawah() {   // J 'a' = tinggal satu nilai, 'x2' = tinggal dua nilai (di Mudah: satu nilai dari bentuk asalnya)
  const j = jawabanBulat(G.o, G.senjata, G.skala)[0], satu = G.jenisBuka === 'a'; if (!j) return; const isiE = (K, V, kosong) => { K.forEach((k, i) => { if (!kosong.includes(k)) G.E[k] = dari(V[i]); }); G.buka = kosong; }, um = isiUmum();
  if ((um ? j.U : j.asal).some(v => !dari(v))) return; if (um) isiE(BENTUK.umum, j.U, satu ? ['c'] : ['b', 'c']); else if (puncakKah()) isiE(BENTUK.puncak, j.asal, [satu ? 'a' : 'yp']); else isiE(BENTUK.akar, j.asal, [satu ? 'a' : 'x2']);
}

/* ---------- Pergantian wujud Ren ---------- */
async function gantiWujud(f, isi) { const r = G.raja; G.jejak = jejakBaru(); Object.assign(G, { naikFase: false, urut: 0, giliranLawan: 0, o: null, sisaSkala: 0 }); r.y = permukaanG(r.x); mode('gerak'); await isi(r); G.fase = f; }
const gemaTerbang = () => gantiWujud('gmurka', async r => { kata('<b class="kuning">Gema itu terbang,</b> sama seperti Shaman dulu.'); for (const [f, d] of [[0, 300], [1, 350], [2, 300], [3, 700]]) { r.s = 'shamanMurka'; r.f = f; if (f === 3) G.goyang = G.t + 500; await jeda(d); } await gerak(500, u => { pasang('shaman-terbang'); r.y = 1.5 * u; }); });
const gemaCakar = () => gantiWujud('gcakar', async r => { kata('<b class="kuning">Gema itu membuang crossbow.</b> Titik lemahnya pindah ke cakar.'); for (const [f, d] of [[15, 320], [17, 320], [18, 320], [19, 420]]) { r.s = 'xbow'; r.f = f; await jeda(d); } pasang('siaga'); await jeda(600); });
const gemaBadai = () => gantiWujud('gbadai', async r => { const y0 = r.y; pasangBatu(null); kata('<b class="kuning">Gema itu mengudara,</b> sama seperti Wyvern dulu.'); pasang('wyvern-tegak'); G.goyang = G.t + 500; await jeda(600); await gerak(700, u => { pasang('wyvern-raung'); r.y = y0 + 1.6 * u; }); await jeda(300); });
const wujudNaga = () => gantiWujud('naga', async r => {
  kata('<b class="kuning">Ren berubah menjadi naga!</b> Platformnya pecah menjadi pulau-pulau.'); pasang('ren-rapal'); G.goyang = G.t + 1300; for (let i = 0; i < 5; i++) { r.putih = G.t + 90; G.fx.push({ s: 'bola', f: [0, 1, 2, 3], d: 80, x: r.x + (i - 2) * 0.5, y: 0.3, ke: r.x + (i - 2) * 0.9, yk: 3.4, ms: 480, t0: G.t, skala: 0.8 }); await jeda(230); }
  r.putih = G.t + 220; G.fase = 'naga'; const x = Math.round(G.hero.x); G.pulau = [{ kiri: x - 1.5, kanan: x + 1.5, a: -A.arena, b: A.arena, t0: G.t }]; await gerak(700, u => { pasang('naga-tegak'); r.y = 1.5 * u; }); await jeda(400); });
const wujudBerserk = () => gantiWujud('berserk', async r => {
  kata('<b class="merah">Ren menelan Origin Stone!</b>', 'Origin Stone sekarang ada di dadanya.'); await gerak(500, u => { pasang('naga-tegak'); r.y = 1.5 * u; }); const p = sumbu(); G.telan = { x: p.x, y: p.y }; await gerak(700, u => { G.telan = { x: p.x + (r.x - p.x) * u, y: p.y + (r.y + 1.6 - p.y) * u + 2 * u * (1 - u) }; pasang('naga-tegak'); });
  G.telan = null; G.fase = 'berserk'; G.goyang = G.t + 1200; r.putih = G.t + 260; r.x = Math.round(r.x); r.y = 0; const h = G.hero; if (Math.abs(r.x - h.x) < 5) { const s = Math.sign(r.x - h.x) || 1, x = h.x + s * 6; r.x = Math.abs(x) <= 9 ? x : h.x - s * 6; } r.arah = Math.sign(h.x - r.x) || 1; pasang('berserk-raung'); G.skala = { ...G.skala, ox: r.x, oy: 2 }; await jeda(1500); });
const GANTI_KAWAH = { gshaman: gemaTerbang, gxbow: gemaCakar, gwyvern: gemaBadai, ksatria: wujudNaga, naga: wujudBerserk };

/* ---------- Penutup: Skyfall ("selamatkan ren", j) ---------- */
/* Skala kembali 1 kotak = 1 satuan. Akar pertama = kaki, akar kedua = pulau seberang, satu titik = Ren yang jatuh: lalu dijabarkan ke bentuk umum. Tanpa damage dan tanpa batas waktu. */
const mendarat = o => o.inti[0] + 2 * o.s, contohSkyfall = o => { const [ix, iy] = o.inti, q = mendarat(o); return [iy / ((ix - o.h) * (ix - q)), o.h, q]; };
async function skyfall() {
  const h = G.hero, r = G.raja, K = A.skyfall; mode('gerak'); Object.assign(G, { lihat: false, peluru: null, vertex: null, kurva: null, titik: [], bidik: null, selisih: null, o: null, judul: null, main: false, simpan: 0, crystal: null, naikFase: false }); $('rumus').innerHTML = ''; $('sederhana').innerHTML = '';
  pasang('berserk-tarik'); G.goyang = G.t + 1400; kata('<b class="kuning">Origin Stone lepas dari dada Ren.</b> Wujud naganya runtuh, dan ia terlempar ke langit.'); for (let i = 0; i < 4; i++) { r.putih = G.t + 120; await jeda(330); }
  const l = G.skala; G.fase = 'skyfall'; G.senjata = 'katana'; G.skala = SKALA1; G.gel = { t0: G.t, ms: 900, x: r.x, lama: l, gaya: 'raung' }; const x1 = r.x; await gerak(900, u => { pasang('naga-kena'); r.x = x1; r.y = 9 * u * u; }); G.gel = null; r.hilang = true; h.s = 'diam'; h.y = h.dasar = 0; await rapikanKaki();
  const x = Math.max(-5, Math.min(5, Math.round(h.x))), s = x > 0 ? -1 : 1, o = situasi('skyfall', x, s); if (x !== h.x) await loncatKe(x); aturPulau(o.pulau); h.arah = s; await jeda(700);
  await dialog('Ren jatuh ke arah lava, dan ia terlalu lelah untuk terbang. Hanya lompatanmu yang bisa menangkapnya!', { potret: 4 });
  await dialog(`Kakimu di ${x_} = ${tulis(x)}, dan pulau seberang di sekitar ${x_} = ${tulis(mendarat(o))}. Itu <b class="kuning">kedua akarnya</b>. Lewati Ren di (${tulis(o.inti[0])}, ${tulis(o.inti[1])}), lalu jabarkan.`, { potret: 5, tombol: ['Selamatkan Ren'] });
  G.bisaTanya = true; G.kosong = 0; for (let salah = 0; ;) {
    Object.assign(G, { o, main: false, kurva: null, titik: [], selisih: null, bidik: null, tuju: null, jenisBuka: 'semua', sisaLihat: A.grafik.lihat, terlihat: null, giliranLawan: 1, langkah: 1, asal: null, lihat: true, nyawaRaja: 1 }); Object.assign(r, { x: o.bayangan.x, y: 9, hilang: false, arah: -s }); pasang('naga-jatuh'); Object.assign(h, { x, y: 0, dasar: 0, s: 'diam', arah: s });
    G.E = isianKosong(); G.buka = [...kunci()]; if (salah >= K.bantu) { const L = contohSkyfall(o); if (bertahap()) { ['a', 'x1', 'x2'].forEach((k, i) => { G.E[k] = dari(L[i]); }); G.buka = ['a']; G.E.a = kosongE(); } else { const U = keUmum(L, 'katana', o); G.E.a = dari(U[0]); G.E.b = dari(U[1]); G.buka = ['c']; } } G.pilih = G.buka[0]; G.segar = true;
    kataNenek(salah ? `Ren masih melayang di angin panas. Coba lagi: lewati (${tulis(o.inti[0])}, ${tulis(o.inti[1])}) dan mendarat di pulau.` : `Tangkap Ren di (${tulis(o.inti[0])}, ${tulis(o.inti[1])}), lalu mendarat di pulau seberang. Tidak ada batas waktu.`, salah ? 2 : 5);
    const hasil = await new Promise(res => { G.usaiSerang = res; mode('susun'); }); if (['inti', 'badan'].includes(hasil.jenis) && !hasil.lava && !hasil.lembah) break; salah++; r.hilang = true;
    await dialog(hasil.lava ? `Kamu mengenai jalurnya, tetapi mendarat di ${x_} = ${uX2(hasil.x2)}, di atas lava.` : `Di ${x_} = ${tulis(o.inti[0])} tinggimu ${tulis(r2(hasil.f(o.inti[0])))}, sedangkan Ren di ketinggian ${tulis(o.inti[1])}.`, { potret: 2, tombol: ['Coba lagi'] });
  }
  G.bisaTanya = false; G.usaiSerang = null; Object.assign(G, { lihat: false, o: null, kurva: null, titik: [], nyawaRaja: 0 }); mode('gerak'); $('rumus').innerHTML = ''; $('sederhana').innerHTML = ''; r.y = 0; h.x -= o.s * 0.8; r.x = h.x + o.s * 1.4; pasang('naga-baring'); kata('<b class="hijau">Tertangkap!</b> Kamu mendarat bersama Ren di pulau.'); await jeda(1300);
  r.putih = G.t + 260; G.fx.push({ s: 'pemurnian', f: [0, 1, 2, 3, 8, 9, 10, 11], d: 110, x: r.x, y: 0.8, t0: G.t, skala: 3 }); await jeda(260); pasang('manusia-lutut'); h.arah = Math.sign(r.x - h.x) || 1; r.arah = -h.arah; await jeda(1000); G.isi.clear(); tampilCombo(); G.judul = 'Ren selamat'; await cerita('ren', 'sesudah'); pasang('manusia-ajar'); await jeda(900); G.judul = null; usai(true);
}
function tanyaSkyfall() {
  const o = G.o, [ix, iy] = o.inti, q = mendarat(o), [a, p, z] = isian(), k = Number.isFinite, v = (ix - o.h) * (ix - q); G.REKAP.tanya = (G.REKAP.tanya || 0) + 1;
  if (bertahap() && G.langkah === 2) { const e = lengkap() && keliruJabar([a, p, z]); return kataNenek(e || `Kalikan ${faktor(o.h)}${faktor(q)} dulu, lalu kalikan setiap sukunya dengan ${NAMA.a}.`, 1); }
  if (menulisAsal() && (!k(p) || !k(z))) return kataNenek(`Dua akar: tempatmu berdiri, ${x_} = ${tulis(o.h)}, dan tempatmu mendarat di pulau seberang.`, 1);
  kataNenek(`Masukkan titik Ren: ${tulis(iy)} = ${NAMA.a}(${tulis(ix)} − ${par(o.h)})(${tulis(ix)} − ${par(q)}), jadi ${tulis(iy)} = ${tulis(v)}${NAMA.a}. ${menulisAsal() ? `Berapa ${NAMA.a}?` : `Hitung ${NAMA.a}, lalu jabarkan.`}`, 1);
}

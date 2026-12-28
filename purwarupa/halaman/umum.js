/* MODE BENTUK UMUM y = ax² + bx + c (permintaan j), untuk ketiga senjata. Aturan menilainya di aturan.js (nilaiUmum, keUmum).
   Mudah: langkah 1 menulis bentuk asalnya (akar untuk katana dan crossbow, puncak untuk staff), langkah 2 menjabarkannya. Normal dan Sulit langsung a, b, c.
   Isian di G.E tetap satu tempat; persamaan() mengubahnya ke bentuk senjata, jadi serangan, combo, dan damage memakai aturan yang sama dengan mode rumus. */
'use strict';
const modeUmum = () => G.bentukSoal === 'umum' && G.fase !== 'latihan' && G.fase !== 'penutup' && !G.khusus, bertahap = () => modeUmum() && G.tingkat === 'mudah';
const isiUmum = () => modeUmum() && (!bertahap() || G.langkah === 2), menulisAsal = () => bertahap() && G.langkah !== 2;   // yang sedang diisi: a, b, c atau bentuk asalnya
const staffKah = () => G.senjata === 'staff', x2_ = '<i class="v">x</i><sup>2</sup>';
/* Isian sekarang sebagai [a, p, q] bentuk senjata; tanpa akar nyata p dan q tidak ada */
function persamaan() { const L = isian(); if (!isiUmum() || !L.every(Number.isFinite) || !L[0]) return L; const [a, b, c] = L; if (staffKah()) return [a, -b / 2 / a, c - b * b / 4 / a]; const D = b * b - 4 * a * c, r = Math.sqrt(D); return D < 0 ? [a, NaN, NaN] : [a, (-b - r) / 2 / a, (-b + r) / 2 / a]; }
const nilaiIsian = aksi => (isiUmum() ? nilaiUmum : nilai)(isian(), G.senjata, G.o, aksi);

/* ---------- Tulisan ---------- */
const suku = (v, x) => !v ? '' : ` ${v < 0 ? '−' : '+'} ${x && Math.abs(v) === 1 ? '' : tulis(Math.abs(v), false, 99)}${x}`;
const tulisUmum = ([a, b, c]) => `${y_} = ${a === 1 ? '' : a === -1 ? '−' : tulis(a, false, 99)}${x2_}${suku(b, x_)}${suku(c, '')}`;
const tulisAsal = ([a, p, q]) => `${y_} = ${a === 1 ? '' : a === -1 ? '−' : tulis(a, false, 99)}${staffKah() ? (Math.abs(p) < 1e-9 ? x_ : faktor(p)) + '<sup>2</sup>' + suku(q, '') : Math.abs(q) < 1e-9 && p ? faktor(q) + faktor(p) : faktor(p) + faktor(q)}`;
const rumusUmum = t => `<span>${y_} = </span>${t('a')}<span>${x2_} + </span>${t('b')}<span>${x_} + </span>${t('c')}`;
const tombolAsal = () => `<button type="button" id="ubah" aria-label="Ubah bentuk asalnya" ${G.mode === 'susun' ? '' : 'disabled'}>${tulisAsal(G.asal)} ✎</button>`;

/* ---------- Langkah menjabarkan (Mudah) ---------- */
function jabarkan() {   // dari langkah 1 ke langkah 2, hanya bila bentuk asalnya bisa berangkat
  const L = isian(), r = nilai(L, G.senjata, G.o); if (L[0] > 0 && !cukupLembah()) return cobaLembah({ ...r, lembah: true }, 'serang');
  if (r.gagal && (!staffKah() || nilai(L, 'staff', G.o, 'charge').gagal)) return gagalBerangkat(r, 'serang', L);
  if (`${G.asal}` !== `${L}`) for (const k of BENTUK.umum) G.E[k] = kosongE(); G.asal = L; G.bukaAsal = G.buka; G.langkah = 2; G.buka = [...BENTUK.umum]; G.pilih = 'a'; G.segar = true; tampilRumus(); tampilAksi();
  kata(`<b class="biru">Sekarang jabarkan</b> menjadi ${NAMA.a}${x2_} + ${NAMA.b}${x_} + ${NAMA.c}.`, staffKah() ? `Kuadratkan kurungnya, kalikan dengan ${NAMA.a}, lalu tambahkan ${NAMA.yp}.` : `Kalikan kedua kurungnya, lalu kalikan dengan ${NAMA.a}.`);
}
function kembaliKeAsal() { if (G.mode !== 'susun' || G.langkah !== 2) return; G.langkah = 1; G.buka = G.bukaAsal; G.pilih = G.buka[0]; G.segar = true; tampilRumus(); tampilAksi(); jelaskan(); }
/* Kekeliruan menjabarkan: jenisnya disebut, jawabannya tidak */
function keliruJabar([a, b, c]) {
  const [A_, p, q] = G.asal, [, B, C] = keUmum(G.asal, G.senjata), sama = (u, v) => Math.abs(u - v) < 1e-6, st = staffKah();
  if (!sama(a, A_)) return `Nilai ${NAMA.a} tidak berubah saat dijabarkan.`;
  if (!sama(b, B)) { if (sama(b, -B)) return `Tanda ${NAMA.b} terbalik.`; if (sama(b, B / A_)) return `${NAMA.b} belum dikalikan dengan ${NAMA.a}.`; if (st && !b) return `Kuadrat dari kurung itu punya tiga suku. Suku tengahnya belum ada.`; if (st && sama(b, B / 2)) return 'Suku tengah dari kurung kuadrat muncul dua kali.'; return st ? `${NAMA.b} belum cocok. Suku tengahnya 2 kali ${x_} kali bilangan di kurung, lalu dikalikan ${NAMA.a}.` : `${NAMA.b} belum cocok. Jumlahkan kedua suku ${x_} dari perkalian kurung, lalu kalikan dengan ${NAMA.a}.`; }
  if (!sama(c, C)) { if (sama(c, -C)) return `Tanda ${NAMA.c} terbalik.`; if (st && sama(c, C - q)) return `${NAMA.yp} belum ditambahkan ke ${NAMA.c}.`; if (st && sama(c, q)) return `Kuadrat bilangan di kurung belum dikalikan ${NAMA.a} dan dijumlahkan ke ${NAMA.c}.`; if (st && sama(c, p * p + q)) return `Kuadrat bilangan di kurung belum dikalikan dengan ${NAMA.a}.`; if (!st && sama(c, p * q)) return `${NAMA.c} belum dikalikan dengan ${NAMA.a}.`; return st ? `${NAMA.c} belum cocok. Kuadratkan bilangan di kurung, kalikan ${NAMA.a}, lalu tambahkan ${NAMA.yp}.` : `${NAMA.c} belum cocok. Kalikan kedua bilangan di kurung, lalu kalikan dengan ${NAMA.a}.`; }
  return null;
}
/* Dipanggil coba(). true = sudah ditangani dan belum menyerang. */
function cobaUmum() {
  if (menulisAsal()) { jabarkan(); return true; } if (!bertahap()) return false; const k = keliruJabar(isian()); if (!k) return false;
  G.REKAP.jabar = (G.REKAP.jabar || 0) + 1; kata(`<b class="merah">Penjabaranmu belum sama.</b> ${k}`, 'Giliranmu belum terpakai.'); return true;
}

/* ---------- Bidikan ---------- */
function bidikanUmum(terbuka) {   // hanya grafik dan tempat berangkat; akar tidak ditandai, karena itu yang harus dihitung siswa
  const o = G.o, x0 = asal(G.senjata, o), st = staffKah(), yo = A.senjata.staff.tinggi, [a, b, c] = isian(); G.selisih = null; G.bidik = null; G.crystal = G.senjata === 'crossbow' ? x0 : null;
  G.titik = [{ x: st ? o.h : x0, t: `(${bilangan(st ? o.h : x0)}, 0)`, w: '#8fdcff' }]; if (st) G.titik.push({ x: x0, y: yo, t: `(${bilangan(x0)}, ${yo})`, w: '#8fdcff', polos: true });
  if (terbuka || !grafikTampil() || !lengkap() || !a) return; const f = x => a * x * x + b * x + c, xp = -b / 2 / a, yp = f(xp), l = yp * a < 0 ? Math.sqrt(-yp / a) : 3; G.bidik = { f, a: Math.max(G.kam - 14, xp - l), b: Math.min(G.kam + 14, xp + l) };
}

/* ---------- Bantuan ---------- */
/* Satu persamaan utuh yang mengenai titik lemah, untuk mengisikan sebagian nilai */
function contohUtuh(o, w) {
  const p = pandu(o, w, 'x2'); if (!p) return null; if (w === 'staff') return [-p.A[0] / p.A[1], p.xp, p.yp]; const x0 = asal(w, o), a = -p.A[0] / p.A[1]; let best = null;
  for (let q = o.h - 9; q <= o.h + 9; q++) { const j = nilai([a, x0, q], w, o).jenis, n = (j === 'inti' ? 100 : j === 'badan' ? 50 : 0) - Math.abs(q - x0); if (n > 30 && (!best || n > best.n)) best = { n, q }; } return best && [a, x0, best.q];
}
function panduUmum() {   // Normal dan Sulit: giliran pertama hanya c, giliran bantuan berikutnya b dan c
  const L = contohUtuh(G.o, G.senjata); if (!L) return; const U = keUmum(L, G.senjata), satu = G.giliranLawan === 1 || G.kosong >= A.bantuanSetelah + 2, V = U.map(dari); if (V.some(v => !v || v.num.length > 3)) return;
  G.E.a = V[0]; if (satu) G.E.b = V[1]; G.buka = satu ? ['c'] : ['b', 'c'];
}
function jelaskanUmum() { const st = staffKah(), t = st ? 'kristal' : G.senjata === 'crossbow' ? 'crystal' : 'kakimu'; return G.buka.length === 1 ? `${tempat()} Cari ${NAMA.c} supaya lintasannya lewat ${t}.` : G.buka.length === 2 ? `${tempat()} Cari ${NAMA.b} dan ${NAMA.c}: lintasannya lewat ${t}, lalu titik kuning.` : `${tempat()} ${st ? 'Pilih titik puncak yang mengenai musuh, lalu jabarkan.' : 'Susun dari akarnya, lalu jabarkan.'}`; }
/* Tanya Nenek di Level 1 (katana) saat mengisi a, b, c. true = sudah dijawab. */
function tanyaUmum() {
  if (!isiUmum()) return false; const o = G.o, [ix, iy] = o.inti, L = isian(); G.REKAP.tanya = (G.REKAP.tanya || 0) + 1;
  if (bertahap()) { const [, p, q] = G.asal, k = lengkap() && keliruJabar(L); kataNenek(k ? k : `${faktor(p)}${faktor(q)} = ${x2_} − (${tulis(p, false)} + ${par(q)})${x_} + (${tulis(p, false)} · ${par(q)}). Hitung, lalu kalikan semuanya dengan ${NAMA.a}.`, k ? 2 : 1); return true; }
  if (lengkap()) { const f = x => tulis(Math.round((L[0] * x * x + L[1] * x + L[2]) * 100) / 100); kataNenek(`Periksa dua titik. Di ${x_} = ${tulis(o.h)} nilainya ${f(o.h)}, seharusnya 0. Di ${x_} = ${tulis(ix)} nilainya ${f(ix)}, titik lemahnya ${tulis(iy)}.`, 2); return true; }
  kataNenek(`Tulis dulu ${y_} = ${NAMA.a}${faktor(o.h)}(${x_} − ${NAMA.x2}) di kertas. Pilih tempat mendarat, hitung ${NAMA.a} dari (${tulis(ix)}, ${tulis(iy)}), lalu jabarkan.`, 1); return true;
}
$('sederhana').onclick = e => { if (e.target.closest('#ubah')) kembaliKeAsal(); };

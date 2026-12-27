/* HITBOX WEREWOLF KING, DIRE WOLF, DAN MOON GUARD, satu baris per pose. RANCANGAN, belum dipakai game (menunggu izin khusus j).
   Satuan = kotak grid. (0, 0) = tengah telapak raja. x positif = ARAH HADAP raja, jadi kotak ikut berbalik bersamanya.
   badan = [[belakang, bawah, depan, atas], ...]  kena, damage biasa
   inti  = [x, y]  pusat titik lemah: wajah selama memegang crossbow, permata di cakar sesudahnya. Lebarnya diatur ATURAN.inti.
   kebal = perisai Moon Guard: serangan yang menyentuhnya lebih dulu tertahan tanpa damage
   anim  = gambar yang diputar bergantian selama pose itu
   Jubah, crossbow, rambut, dan cakar kecil sengaja tidak punya kotak. */
'use strict';
const POSE = {
  // fase crossbow (sprite raja-crossbow)
  'xbow-siaga':    { nama: 'Siaga', s: 'xbow', f: 0, badan: [[-0.75, 0, 0.75, 2.5]], inti: [0.5, 2] },
  'xbow-bidik':    { nama: 'Membidik', s: 'xbow', f: 2, badan: [[-0.75, 0, 0.75, 2.5]], inti: [0.5, 2] },
  'xbow-hentak':   { nama: 'Hentakan tembakan', s: 'xbow', f: 5, badan: [[-1, 0, 0.75, 2.5]], inti: [0.35, 2] },
  'xbow-jongkok':  { nama: 'Ancang-ancang lompat', s: 'xbow', f: 11, badan: [[-0.75, 0, 1, 2.25]], inti: [0.75, 1.5] },
  'xbow-lompat':   { nama: 'Melompat', s: 'xbow', f: 12, badan: [[-0.75, 0.25, 1.25, 2], [1, 0.75, 2.25, 2]], inti: [1.75, 1.25] },
  'xbow-kena':     { nama: 'Kena serangan', s: 'xbow', f: 13, badan: [[-1.25, 0, 0.75, 2.5]], inti: [-0.5, 2] },
  // fase cakar
  'siaga':     { nama: 'Siaga', s: 'siaga', f: 0, badan: [[-0.75, 0, 1, 2.5], [-1.5, 0.25, -0.5, 1.75]], inti: [-1.1, 1.15] },
  'terjang-0': { nama: 'Terjang: ancang', s: 'terjang', f: 0, badan: [[-0.75, 0, 1, 1.75], [0.75, 0.5, 1.75, 1.75], [-1, 1.25, 0, 2.25]], inti: [-0.4, 1.9] },
  'terjang-1': { nama: 'Terjang: tolakan', s: 'terjang', f: 1, badan: [[-0.75, 0.25, 1.25, 2], [1, 0.75, 2, 2]], inti: [-0.45, 1.7] },
  'terjang-2': { nama: 'Terjang: melayang', s: 'terjang', f: 2, badan: [[-0.75, 0.75, 1.25, 2.25], [1, 1, 2, 2.25]], inti: [-0.25, 2] },
  'terjang-3': { nama: 'Terjang: menyambar', s: 'terjang', f: 3, badan: [[-0.5, 0.5, 1.75, 2.25], [1.25, 0, 2.5, 1.25]], inti: [1.75, 0.9] },
  'darat-0':   { nama: 'Mendarat: menapak', s: 'darat', f: 0, badan: [[-0.75, 0, 1.25, 2.25], [-1.75, 0, -0.5, 1.25]], inti: [-1.1, 0.95] },
  'darat-1':   { nama: 'Mendarat: mengerem', s: 'darat', f: 1, badan: [[-1.5, 0, 0.5, 2.5], [-2.25, 0, -1.25, 1.25], [0.25, 0, 1.25, 0.75]], inti: [-1.75, 0.9] },
  'darat-2':   { nama: 'Mendarat: berbalik', s: 'darat', f: 2, badan: [[-1, 0, 1, 2.5], [0.75, 0, 1.75, 1.25]], inti: [1.4, 0.9] },
  'darat-3':   { nama: 'Mendarat: siap lagi', s: 'darat', f: 3, badan: [[-1, 0, 1, 2.5], [0.75, 0.25, 1.5, 1.75]], inti: [1.15, 1.25] },
  'cakar-0':   { nama: 'Cakar: mengangkat', s: 'cakar1', f: 0, badan: [[-1, 0, 0.75, 2.75], [-1.75, 0, -0.75, 1.75]], inti: [-1.2, 1.15] },
  'cakar-1':   { nama: 'Cakar: menarik', s: 'cakar1', f: 1, badan: [[-0.75, 0, 1, 2.5], [0.5, 1.25, 1.5, 2.25], [-1.25, 0.5, -0.5, 2]], inti: [-0.7, 1.5] },
  'cakar-2':   { nama: 'Cakar: menyabet', s: 'cakar1', f: 2, badan: [[-1, 0, 1, 2.25], [0.75, 0.75, 1.75, 2], [-1.25, 1, -0.5, 2.25]], inti: [-0.5, 1.6] },
  'cakar-3':   { nama: 'Cakar: selesai', s: 'cakar1', f: 3, badan: [[-1, 0, 1, 2.25], [0.75, 0.75, 1.75, 2]], inti: [-0.45, 1.6] },
  'hantam-0':  { nama: 'Hantam: angkat permata', s: 'hantam', f: 0, badan: [[-1, 0, 0.75, 2.5], [-1.75, 1.5, -0.75, 3]], inti: [-1.45, 2.25] },
  'hantam-1':  { nama: 'Hantam: permata di atas', s: 'hantam', f: 1, badan: [[-0.75, 0, 1, 2.5], [0.5, 1.25, 1.5, 2.25], [0.5, 2, 2.25, 3]], inti: [1.5, 2.65] },
  'hantam-2':  { nama: 'Hantam: menghantam', s: 'hantam', f: 2, badan: [[-1, 0, 1, 2.25], [0.75, 1, 1.75, 2.25], [1, 0, 2.5, 1]], inti: [1.75, 0.7] },
  'hantam-3':  { nama: 'Hantam: menarik tangan', s: 'hantam', f: 3, badan: [[-1, 0, 1.25, 2.5]], inti: [-0.3, 1.3] },
  'kena-0':    { nama: 'Kena: tersentak', s: 'kena', f: 0, badan: [[-1.25, 0, 0.75, 2.5], [-1.75, 0, -1, 1.5]], inti: [-1.3, 1.15] },
  'kena-1':    { nama: 'Kena: terdorong', s: 'kena', f: 1, badan: [[-1.75, 0, 0, 2.75], [-2.25, 0, -1.5, 1.5]], inti: [-1.6, 1.15] },
  'kena-2':    { nama: 'Kena: membungkuk', s: 'kena', f: 2, badan: [[-0.75, 0, 1.25, 2.25], [-1.5, 0, -0.5, 1.5]], inti: [-0.85, 0.95] },
  'kena-3':    { nama: 'Kena: bangkit', s: 'kena', f: 3, badan: [[-0.75, 0, 1, 2.5], [-1.5, 0.25, -0.5, 1.75]], inti: [-1.1, 1.2] },
  'mundur-0':  { nama: 'Mundur: ancang', s: 'mundur', f: 0, badan: [[-1, 0, 0.75, 2], [-1.75, 0, -0.75, 1.5]], inti: [-1.2, 1.05] },
  'mundur-1':  { nama: 'Mundur: melompat', s: 'mundur', f: 1, badan: [[-1.5, 0.25, 0, 2.5], [-2.5, 0, -1.25, 1.5]], inti: [-2, 1.05] },
  'mundur-2':  { nama: 'Mundur: melayang', s: 'mundur', f: 2, badan: [[-1.25, 0, 0.25, 2.25], [-2.25, 0.25, -1, 1.75]], inti: [-1.6, 1.15] },
  'mundur-3':  { nama: 'Mundur: mendarat', s: 'mundur', f: 3, badan: [[-0.75, 0, 1, 2.25], [-1.75, 0, -0.5, 1.25]], inti: [-1.05, 0.9] },
  'tumbang-0': { nama: 'Tumbang: limbung', s: 'tumbang', f: 0, badan: [[-1, 0, 0.5, 2.5], [-2, 0, -0.75, 1.5]], inti: [-1.35, 0.95] },
  'tumbang-1': { nama: 'Tumbang: berlutut', s: 'tumbang', f: 1, badan: [[-1, 0, 0.5, 2.25], [-2, 0, -0.75, 1.25]], inti: [-1.3, 0.8] },
  'tumbang-2': { nama: 'Tumbang: jatuh', s: 'tumbang', f: 2, badan: [[-1, 0, 0.75, 2], [-2, 0, -0.75, 1.25]], inti: [-1.5, 0.75] },
  'tumbang-3': { nama: 'Tumbang: tergeletak', s: 'tumbang', f: 3, badan: [[-1.75, 0, 0.75, 1.25]], inti: [-1.15, 0.75] },
  // Dire Wolf (sprite dire-wolf): titik lemahnya kalung
  'wolf-siaga':  { nama: 'Dire Wolf: siaga', s: 'wolf', f: 0, badan: [[-0.9, 0, 0.9, 1], [0.1, 0.75, 1.1, 1.5]], inti: [0.75, 0.75] },
  'wolf-ancang': { nama: 'Dire Wolf: ancang-ancang', s: 'wolf', f: 1, badan: [[-1, 0, 1.1, 0.9]], inti: [0.55, 0.3] },
  'wolf-lompat': { nama: 'Dire Wolf: menerkam', s: 'wolf', f: 2, badan: [[-0.9, 0.25, 0.5, 1.05], [0.1, 0.3, 1.25, 1.25]], inti: [0.65, 0.6] },
  'wolf-darat':  { nama: 'Dire Wolf: mendarat', s: 'wolf', f: 4, badan: [[-1, 0, 0.5, 1.1], [0.1, 0, 1.25, 0.9]], inti: [0.6, 0.25] },
  'wolf-lari':   { nama: 'Dire Wolf: berlari', s: 'wolf', f: 10, anim: [8, 9, 10, 11], badan: [[-0.9, 0.25, 1, 1.1], [0.25, 0.75, 1.15, 1.45]], inti: [0.65, 0.75] },
  'wolf-lolong': { nama: 'Dire Wolf: melolong', s: 'wolf', f: 7, badan: [[-0.9, 0, 0.9, 1.1], [0.1, 0.9, 1, 1.7]], inti: [0.7, 0.75] },
  'wolf-udara':  { nama: 'Dire Wolf: kena di udara', s: 'wolf', f: 5, badan: [[-0.75, 0.25, 0.6, 1.5]], inti: [0.5, 0.95] },
  'wolf-dorong': { nama: 'Dire Wolf: terdorong', s: 'wolf', f: 6, badan: [[-0.9, 0, 0.9, 1.1]], inti: [0.3, 0.5] },
  'wolf-kalah':  { nama: 'Dire Wolf: menyerah', s: 'wolf', f: 3, badan: [[-0.6, 0, 0.6, 1.3]], inti: [0.3, 0.55] },
  // Moon Guard (sprite moon-guard): perisai di depan, titik lemahnya pelindung bahu belakang
  'guard-siaga':  { nama: 'Moon Guard: berjaga', s: 'guard', f: 0, badan: [[-0.6, 0, 0.5, 1.9]], kebal: [[0.25, 0.35, 1, 1.5]], inti: [-0.3, 1.25] },
  'guard-jalan':  { nama: 'Moon Guard: berjalan', s: 'guard', f: 4, anim: [0, 4, 0, 5], badan: [[-0.6, 0, 0.5, 1.9]], kebal: [[0.25, 0.35, 1, 1.5]], inti: [-0.3, 1.25] },
  'guard-tancap': { nama: 'Moon Guard: perisai ditancap', s: 'guard', f: 1, badan: [[-0.65, 0, 0.4, 1.6]], kebal: [[0.25, 0, 1.05, 1.25]], inti: [-0.3, 1.1] },
  'guard-dorong': { nama: 'Moon Guard: mendorong perisai', s: 'guard', f: 2, badan: [[-0.75, 0, 0.75, 1.8]], kebal: [[0.75, 0.4, 1.5, 1.65]], inti: [-0.25, 1.25] },
  'guard-kena':   { nama: 'Moon Guard: kena serangan', s: 'guard', f: 3, badan: [[-0.75, 0, 0.6, 1.6]], kebal: [[0.25, 0, 1.1, 1.05]], inti: [-0.1, 1.2] },
  'guard-kalah':  { nama: 'Moon Guard: menyerah', s: 'guard', f: 7, badan: [[-0.6, 0, 0.5, 1.6]], kebal: [[0.3, 0, 1, 1.2]], inti: [-0.35, 1] },
};
if (typeof module !== 'undefined') module.exports = { POSE };

/* RANCANGAN hitbox setiap musuh. Belum dipakai game (menunggu izin khusus j).
   Satuan = kotak grid. (0, 0) = titik acuan musuh: tengah telapak bila berdiri, titik sasaran di badan bila terbang.
   Setiap kotak [kiri, bawah, kanan, atas] ditulis untuk musuh yang menghadap KIRI (ke pendekar); dicerminkan bila ia menghadap kanan.
   badan = kena, damage biasa. inti = titik lemah, damage lebih besar. kebal = serangan berhenti tanpa damage.
   Senjata, sayap yang tidak retak, ekor, dan jubah sengaja tidak punya kotak. */
'use strict';
const HITBOX = {
  aturan: { tolAwal: 0.05, jangkauanKatana: 0.75, intiKali: 1.5, langkah: 0.01 },
  boneka:            { nama: 'Boneka jerami',              level: 1, badan: [[-0.5, 0, 0.5, 1.25]], inti: [-0.25, 0.75, 0.25, 1.25], titikLemah: 'kepala' },
  archer:            { nama: 'Goblin Archer',              level: 1, badan: [[-0.5, 0, 0.5, 1.25]], inti: [-0.25, 0.75, 0.25, 1.25], titikLemah: 'kepala' },
  petarung:          { nama: 'Goblin Petarung',            level: 1, badan: [[-0.5, 0, 0.5, 1]], inti: [-0.5, 0.5, 0, 1], titikLemah: 'wajah' },
  'shaman-darat':    { nama: 'Goblin Shaman',              level: 1, badan: [[-0.75, 0, 0.75, 1.75]], inti: [-0.5, 1.25, 0.25, 1.75], titikLemah: 'permata mahkota' },
  'shaman-terbang':  { nama: 'Goblin Shaman, terbang',     level: 1, udara: true, badan: [[-0.75, 0.25, 0.75, 2]], inti: [-0.5, 1.25, 0.25, 1.75], titikLemah: 'permata mahkota' },
  'shaman-jatuh':    { nama: 'Goblin Shaman, tergeletak',  level: 1, badan: [[-0.75, 0, 0.75, 1.25]], inti: [-0.5, 0.75, 0.25, 1.25], titikLemah: 'permata mahkota' },
  direwolf:          { nama: 'Dire Wolf',                  level: 2, badan: [[-0.75, 0, 0.75, 1], [-1, 0.75, -0.25, 1.5]], inti: [-0.75, 0.75, -0.25, 1.25], titikLemah: 'kalung' },
  moonguard:         { nama: 'Moon Guard',                 level: 2, badan: [[-0.5, 0, 0.5, 1.75]], kebal: [[-1, 0.25, -0.25, 1.5]], inti: [0, 1, 0.5, 1.5], titikLemah: 'bahu belakang' },
  'raja-crossbow':   { nama: 'Werewolf King, crossbow',    level: 2, badan: [[-0.75, 0, 0.75, 2.5]], inti: [-0.75, 1.75, -0.25, 2.25], titikLemah: 'wajah' },
  'raja-cakar':      { nama: 'Werewolf King, cakar',       level: 2, badan: [[-0.75, 0, 0.75, 2.25], [0.5, 0.25, 1.5, 1.5]], inti: [0.75, 0.75, 1.25, 1.25], titikLemah: 'permata cakar' },
  hawk:              { nama: 'Mountain Hawk',              level: 3, udara: true, badan: [[-0.5, -0.5, 0.5, 0.5]], inti: [-0.25, -0.25, 0.25, 0.25], titikLemah: 'dada' },
  'griffin-darat':   { nama: 'Griffin',                    level: 3, badan: [[-1, 0, 1, 1.25], [-1, 1, -0.25, 1.75]], inti: [-0.75, 0.75, -0.25, 1.25], titikLemah: 'dada' },
  'griffin-terbang': { nama: 'Griffin, terbang',           level: 3, udara: true, badan: [[-0.75, -0.5, 1, 0.5], [-1, 0.25, -0.25, 0.75]], inti: [-0.5, -0.25, 0, 0.25], titikLemah: 'dada' },
  'wyvern-darat':    { nama: 'Mountain Wyvern',            level: 3, badan: [[-0.75, 0, 1, 1.75], [-1.25, 1.5, 0, 2.25]], inti: [-0.25, 1, 0.25, 1.5], titikLemah: 'retakan bahu' },
  'wyvern-terbang':  { nama: 'Mountain Wyvern, terbang',   level: 3, udara: true, badan: [[-0.75, -0.75, 0.75, 0.5], [-1.25, 0.5, 0, 1.25]], inti: [-0.25, -0.25, 0.25, 0.25], titikLemah: 'retakan bahu' },
  'ren-ksatria':     { nama: 'Ren, ksatria naga',          level: 4, badan: [[-0.75, 0, 0.5, 2.5]], inti: [-0.5, 1.25, 0, 1.75], titikLemah: 'bros jubah' },
  'ren-naga':        { nama: 'Ren, naga',                  level: 4, udara: true, badan: [[-1.25, -0.5, 0.5, 0.25], [-1.5, 0.25, -0.5, 1]], inti: [-1.25, -0.25, -0.75, 0.25], titikLemah: 'bros jubah' },
  'ren-berserk':     { nama: 'Ren, naga berserk',          level: 4, udara: true, badan: [[-3, 0.75, -1.75, 2], [1.75, 0.75, 3, 2]], kebal: [[-1.5, -2, 1.5, 1.75]], inti: [-2.5, 0.75, -2, 1.25], inti2: [2, 0.75, 2.5, 1.25], titikLemah: 'retakan sayap' },
};
/* Kotak satu musuh di arena. arah: -1 menghadap kiri, 1 menghadap kanan. */
function kotakMusuh(id, x, y, arah = -1) {
  const H = HITBOX[id], c = k => arah < 0 ? [x + k[0], y + k[1], x + k[2], y + k[3]] : [x - k[2], y + k[1], x - k[0], y + k[3]];
  return { badan: H.badan.map(c), kebal: (H.kebal || []).map(c), inti: [H.inti, H.inti2].filter(Boolean).map(c) };
}
const EPS = 1e-6, didalam = (k, x, y, l = 0) => x >= k[0] - l - EPS && x <= k[2] + l + EPS && y >= k[1] - EPS && y <= k[3] + EPS;
/* Periksa satu serangan. f = fungsi siswa, awal = titik lepas [x, y] (pijakan, crystal, atau ujung tongkat), K = kotakMusuh(...).
   lantai(x) = tinggi tanah atau batu di x. rintangan = [[kiri, bawah, kanan, atas]].
   Hasil: { jenis: 'inti' | 'badan' | 'kebal' | 'tanah' | 'rintangan' | 'lewat' | 'awal', x, y } */
function periksa(f, awal, K, { senjata = 'crossbow', puncak = null, rintangan = [], lantai = () => 0 } = {}) {
  const A = HITBOX.aturan, [x0, y0] = awal;
  if (Math.abs(f(x0) - y0) > A.tolAwal) return { jenis: 'awal', x: x0, y: f(x0) };
  const tengah = K.badan.reduce((s, k) => s + k[0] + k[2], 0) / K.badan.length / 2, s = tengah >= x0 ? 1 : -1, l = senjata === 'katana' ? A.jangkauanKatana : 0;
  let kena = null;
  for (let i = 1; i < 2400; i++) {
    const x = x0 + s * i * A.langkah, y = f(x), h = (jenis) => ({ jenis, x, y });
    if (senjata === 'staff' && (x - puncak[0]) * s > EPS) return kena || { jenis: 'lewat', x: puncak[0], y: puncak[1] };
    if (y < lantai(x) - EPS) return kena || { jenis: 'tanah', x: x - s * A.langkah, y: lantai(x) };
    if (!kena) { if (rintangan.some(k => didalam(k, x, y))) return h('rintangan'); if (K.kebal.some(k => didalam(k, x, y))) return h('kebal'); }
    if (senjata === 'staff') { if (Math.abs(x - puncak[0]) < A.langkah * 0.6) return h(K.inti.some(k => didalam(k, ...puncak)) ? 'inti' : K.badan.some(k => didalam(k, ...puncak)) ? 'badan' : 'lewat'); continue; }
    if (K.inti.some(k => didalam(k, x, y))) return h('inti');
    if (K.badan.some(k => didalam(k, x, y, l))) kena = kena || h('badan'); else if (kena) { if (!K.badan.some(k => (k[2] - x) * s > 0 && (k[0] - x) * s > 0)) return kena; }
    if (y > 60) break;
  }
  return kena || { jenis: 'lewat', x: x0 + s * 24, y: 0 };
}
if (typeof module !== 'undefined') module.exports = { HITBOX, kotakMusuh, periksa };

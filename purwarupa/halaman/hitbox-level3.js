/* HITBOX LEVEL 3: Mountain Hawk, Griffin, Mountain Wyvern. Satuan dan cara membacanya sama dengan hitbox-raja.js.
   inti = titik lemah (rancangan hitbox-musuh): dada hawk, dada griffin, retakan bahu wyvern. Bulu sayap, ekor, dan tanduk tidak punya kotak.
   Musuh yang terbang juga memakai "kaki" sebagai titik acuan (ayf di gambar.js), jadi y = 0 berarti ia melayang tepat di atas lantai. */
'use strict';
{
const P = typeof module !== 'undefined' ? require('./hitbox-raja.js').POSE : POSE;
Object.assign(P, {
  'hawk-terbang': { nama: 'Mountain Hawk: melayang', s: 'hawk', f: 0, anim: [0, 4, 1, 5], lambat: 2, badan: [[-0.5, 0.25, 0.6, 1.25]], inti: [0.2, 0.75] },
  'hawk-bulu':    { nama: 'Mountain Hawk: melempar bulu', s: 'hawk', f: 8, badan: [[-0.4, 0.1, 0.6, 1.3]], inti: [0.25, 0.75] },
  'hawk-lepas':   { nama: 'Mountain Hawk: bulu dilepas', s: 'hawk', f: 9, badan: [[-0.6, 0.1, 0.4, 1.3]], inti: [0, 0.75] },
  'hawk-turun':   { nama: 'Mountain Hawk: menukik', s: 'hawk', f: 3, badan: [[-0.6, 0.25, 0.5, 1.1]], inti: [0.1, 0.5] },
  'hawk-tukik':   { nama: 'Mountain Hawk: titik terendah tukikan', s: 'hawk', f: 10, badan: [[-0.6, 0.3, 0.7, 1.25]], inti: [0.3, 0.75] },
  'hawk-naik':    { nama: 'Mountain Hawk: naik lagi', s: 'hawk', f: 11, badan: [[-0.4, 0.4, 0.5, 1.7]], inti: [0.15, 1.2] },
  'hawk-kena':    { nama: 'Mountain Hawk: kena serangan', s: 'hawk', f: 6, badan: [[-0.5, 0.2, 0.3, 1.3]], inti: [0, 0.75] },
  'hawk-kalah':   { nama: 'Mountain Hawk: menyerah', s: 'hawk', f: 7, badan: [[-1, 0, 1, 0.9]], inti: [0.25, 0.4] },
  'griffin-siaga': { nama: 'Griffin: siaga', s: 'griffin', f: 0, badan: [[-0.9, 0, 0.95, 1.2], [0.1, 1.2, 1, 1.75]], inti: [0.55, 1] },
  'griffin-ancam': { nama: 'Griffin: mengancam', s: 'griffin', f: 1, badan: [[-0.9, 0, 0.95, 1.2], [0.1, 1.2, 1, 1.75]], inti: [0.55, 1] },
  'griffin-ancang': { nama: 'Griffin: ancang-ancang', s: 'griffin', f: 8, badan: [[-0.7, 0, 1.1, 1.05]], inti: [0.6, 0.6] },
  'griffin-lari': { nama: 'Griffin: berlari', s: 'griffin', f: 9, badan: [[-0.9, 0.3, 1.25, 1.2]], inti: [0.75, 0.75] },
  'griffin-angin': { nama: 'Griffin: membuka sayap', s: 'griffin', f: 12, badan: [[-0.9, 0, 1.1, 1.25]], inti: [0.5, 0.75] },
  'griffin-hembus': { nama: 'Griffin: mengepakkan angin', s: 'griffin', f: 13, badan: [[-0.9, 0, 1, 1.25]], inti: [0.5, 0.75] },
  'griffin-naik': { nama: 'Griffin: melompat', s: 'griffin', f: 14, badan: [[-0.6, 0.5, 0.9, 2]], inti: [0.5, 1.4] },
  'griffin-terkam': { nama: 'Griffin: menerkam', s: 'griffin', f: 15, badan: [[-0.8, 0.25, 1, 1.4]], inti: [0.5, 1] },
  'griffin-darat': { nama: 'Griffin: cakar turun', s: 'griffin', f: 11, badan: [[-0.9, 0, 1.25, 1.4]], inti: [0.6, 0.8] },
  'griffin-kena': { nama: 'Griffin: kena serangan', s: 'griffin', f: 6, badan: [[-0.9, 0, 0.7, 1.6]], inti: [0.25, 0.9] },
  'griffin-pental': { nama: 'Griffin: kena di udara', s: 'griffin', f: 5, badan: [[-0.6, 0.2, 0.5, 1.8]], inti: [0.15, 1] },
  'griffin-kalah': { nama: 'Griffin: menyerah', s: 'griffin', f: 7, badan: [[-0.9, 0, 1.4, 1]], inti: [0.7, 0.5] },
  'wyvern-siaga': { nama: 'Mountain Wyvern: siaga', s: 'wyvern', f: 0, badan: [[-1.1, 0, 0.9, 1.75], [0.25, 1.75, 1.1, 2.3]], inti: [0, 1.5] },
  'wyvern-tegak': { nama: 'Mountain Wyvern: berdiri tegak', s: 'wyvern', f: 7, badan: [[-0.9, 0, 0.4, 2.25], [-0.4, 2.25, 0.35, 2.75]], inti: [-0.4, 2] },
  'wyvern-hantam': { nama: 'Mountain Wyvern: menghantam lantai', s: 'wyvern', f: 8, badan: [[-1.1, 0, 0.75, 1.5], [0.75, 0.6, 1.5, 1.4]], inti: [0.1, 1.25] },
  'wyvern-lempar': { nama: 'Mountain Wyvern: melempar batu', s: 'wyvern', f: 1, badan: [[-0.9, 0.25, 0.8, 2], [0.4, 1.5, 1.3, 2.4]], inti: [0.1, 1.5] },
  'wyvern-terbang': { nama: 'Mountain Wyvern: mengudara', s: 'wyvern', f: 2, anim: [2, 3, 4, 3], lambat: 2, badan: [[-0.9, 0.25, 0.8, 2], [0.4, 1.5, 1.3, 2.4]], inti: [0.1, 1.5] },
  'wyvern-raung': { nama: 'Mountain Wyvern: meraung di udara', s: 'wyvern', f: 1, badan: [[-0.9, 0.25, 0.8, 2], [0.4, 1.5, 1.3, 2.4]], inti: [0.1, 1.5] },
  'wyvern-turun': { nama: 'Mountain Wyvern: menukik', s: 'wyvern', f: 11, badan: [[-0.9, 0.2, 1.2, 1.4]], inti: [0.15, 1] },
  'wyvern-tukik': { nama: 'Mountain Wyvern: titik terendah tukikan', s: 'wyvern', f: 12, badan: [[-0.8, 0.2, 1.3, 1.5]], inti: [0, 1.25] },
  'wyvern-kena':  { nama: 'Mountain Wyvern: kena serangan', s: 'wyvern', f: 5, badan: [[-1.1, 0, 0.4, 2.5]], inti: [-0.35, 1.5] },
  'wyvern-pental': { nama: 'Mountain Wyvern: kena di udara', s: 'wyvern', f: 13, badan: [[-0.9, 0.2, 0.5, 2.6]], inti: [-0.45, 1.6] },
  'wyvern-jatuh': { nama: 'Mountain Wyvern: jatuh', s: 'wyvern', f: 14, badan: [[-0.9, 0.2, 0.5, 2.6]], inti: [-0.5, 1.4] },
  'wyvern-kalah': { nama: 'Mountain Wyvern: menyerah', s: 'wyvern', f: 6, badan: [[-1.1, 0, 1.75, 1.25]], inti: [0, 1] },
});
}

/* HITBOX LEVEL 1: boneka jerami, Goblin Archer, Goblin Petarung, Goblin Shaman. Satuan dan cara membacanya sama dengan hitbox-raja.js.
   inti = titik lemah: kepala boneka dan archer, wajah petarung, permata mahkota shaman. Busur, golok, tongkat, dan jubah tidak punya kotak. */
'use strict';
{
const P = typeof module !== 'undefined' ? require('./hitbox-raja.js').POSE : POSE;
Object.assign(P, {
  'boneka':        { nama: 'Boneka jerami', s: 'boneka', f: 0, badan: [[-0.4, 0, 0.4, 1.15]], inti: [0, 1] },
  'boneka-kena':   { nama: 'Boneka jerami: kena', s: 'boneka', f: 1, badan: [[-0.4, 0, 0.4, 1.15]], inti: [0, 1] },
  'archer-siaga':  { nama: 'Goblin Archer: siaga', s: 'archer', f: 0, anim: [0, 1, 2, 3], lambat: 3, badan: [[-0.4, 0, 0.4, 1.15]], inti: [-0.05, 0.9] },
  'archer-bidik':  { nama: 'Goblin Archer: membidik', s: 'archerTembak', f: 1, badan: [[-0.4, 0, 0.4, 1.25]], inti: [0, 1] },
  'archer-lepas':  { nama: 'Goblin Archer: melepas panah', s: 'archerTembak', f: 2, badan: [[-0.4, 0, 0.4, 1.25]], inti: [0, 1] },
  'archer-lompat': { nama: 'Goblin Archer: melompat', s: 'archerMasuk', f: 1, badan: [[-0.45, 0.1, 0.4, 1.25]], inti: [-0.1, 1] },
  'archer-darat':  { nama: 'Goblin Archer: mendarat', s: 'archerMasuk', f: 2, badan: [[-0.4, 0, 0.45, 1]], inti: [0.1, 0.75] },
  'archer-kena':   { nama: 'Goblin Archer: kena serangan', s: 'archerKena', f: 0, urut: [0, 1], tiap: 150, badan: [[-0.8, 0, 0.2, 1.15]], inti: [-0.5, 0.95] },
  'archer-kalah':  { nama: 'Goblin Archer: menyerah', s: 'archerTumbang', f: 2, urut: [0, 1, 2], tiap: 130, badan: [[-0.8, 0, 0.6, 0.6]], inti: [0.25, 0.5] },
  'goblin-siaga':  { nama: 'Goblin Petarung: siaga', s: 'goblin', f: 0, anim: [0, 1, 2, 3], lambat: 3, badan: [[-0.45, 0, 0.45, 1.1]], inti: [0.1, 0.7] },
  'goblin-tarik':  { nama: 'Goblin Petarung: menyeret golok', s: 'goblinCharge', f: 2, badan: [[-0.4, 0, 0.75, 0.95]], inti: [0.45, 0.5] },
  'goblin-lompat': { nama: 'Goblin Petarung: melompat', s: 'goblinBacok', f: 1, badan: [[-0.4, 0.1, 0.45, 1.25]], inti: [0, 1] },
  'goblin-bacok':  { nama: 'Goblin Petarung: membacok', s: 'goblinBacok', f: 2, badan: [[-0.4, 0, 0.75, 1.05]], inti: [0.35, 0.65] },
  'goblin-kena':   { nama: 'Goblin Petarung: kena serangan', s: 'goblinTumbang', f: 3, urut: [2, 3, 4], tiap: 80, badan: [[-0.6, 0, 0.3, 1.15]], inti: [-0.25, 0.9] },
  'goblin-kalah':  { nama: 'Goblin Petarung: menyerah', s: 'goblinTumbang', f: 8, urut: [4, 5, 6, 7, 8], tiap: 90, badan: [[-0.6, 0, 0.5, 1]], inti: [-0.2, 0.4] },
  'shaman-siaga':  { nama: 'Goblin Shaman: siaga', s: 'shaman', f: 0, anim: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], lambat: 2, badan: [[-0.65, 0, 0.7, 1.75]], inti: [0.15, 1.5] },
  'shaman-angkat': { nama: 'Goblin Shaman: mengangkat golok', s: 'shamanTebas', f: 1, badan: [[-0.65, 0, 0.7, 1.85]], inti: [0.1, 1.6] },
  'shaman-hantam': { nama: 'Goblin Shaman: menghantam', s: 'shamanTebas', f: 3, badan: [[-0.65, 0, 0.85, 1.6]], inti: [0.35, 1.35] },
  'shaman-rapal':  { nama: 'Goblin Shaman: merapal', s: 'shamanRapal', f: 1, badan: [[-0.65, 0, 0.7, 1.85]], inti: [0.15, 1.6] },
  'shaman-lepas':  { nama: 'Goblin Shaman: melepas sihir', s: 'shamanLepas', f: 1, urut: [0, 1, 2], tiap: 100, badan: [[-0.65, 0, 0.7, 1.75]], inti: [0.15, 1.5] },
  'shaman-lompat': { nama: 'Goblin Shaman: melompat', s: 'shamanMundur', f: 1, badan: [[-0.65, 0.5, 0.65, 2.1]], inti: [0.25, 1.8] },
  'shaman-kena':   { nama: 'Goblin Shaman: kena serangan', s: 'shamanKena', f: 0, urut: [0, 1, 2], tiap: 120, badan: [[-0.75, 0, 0.45, 1.75]], inti: [-0.15, 1.65] },
  'shaman-terbang': { nama: 'Goblin Shaman: melayang', s: 'shamanTerbang', f: 0, anim: [0, 1], lambat: 4, badan: [[-0.6, 0.3, 0.6, 1.75]], inti: [0.15, 1.45] },
  'shaman-ancang': { nama: 'Goblin Shaman: ancang lempar', s: 'shamanTerbang', f: 2, badan: [[-0.6, 0.3, 0.7, 1.85]], inti: [0.2, 1.6] },
  'shaman-tukik':  { nama: 'Goblin Shaman: menukik', s: 'shamanTerbang', f: 3, badan: [[-0.6, 0.5, 0.8, 1.9]], inti: [0.2, 1.7] },
  'shaman-jatuh':  { nama: 'Goblin Shaman: jatuh', s: 'shamanJatuh', f: 1, badan: [[-0.5, 0.2, 0.5, 1.8]], inti: [0.2, 1.65] },
  'shaman-pusing': { nama: 'Goblin Shaman: terhantam', s: 'shamanJatuh', f: 2, badan: [[-0.9, 0, 0.8, 1.2]], inti: [0.4, 0.9] },
  'shaman-kalah-0': { nama: 'Goblin Shaman: berlutut', s: 'shamanTumbang', f: 1, urut: [0, 1], tiap: 200, badan: [[-0.7, 0, 0.7, 1.35]], inti: [0.45, 0.8] },
  'shaman-kalah-1': { nama: 'Goblin Shaman: menyerah', s: 'shamanTumbang', f: 3, urut: [2, 3], tiap: 200, badan: [[-1, 0, 1.3, 0.9]], inti: [0.8, 0.2] },
});
}

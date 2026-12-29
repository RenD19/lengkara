/* HITBOX LEVEL 4: Ren sebagai ksatria, naga, dan naga berserk. Satuan dan cara membacanya sama dengan hitbox-raja.js.
   inti = titik lemah (rancangan hitbox-musuh): bros jubah ksatria dan naga, retakan sayap berserk. Pedang, jubah, sayap naga, dan ekor tidak punya kotak.
   Ketiga gema memakai pose dan hitbox boss aslinya. Naga berserk menggambar Origin Stone di dadanya tepat di (0, 2); badannya kebal, hanya kedua sayapnya yang bisa dilukai. */
'use strict';
{
const P = typeof module !== 'undefined' ? require('./hitbox-raja.js').POSE : POSE, sayap = [[1.6, 2.4, 2.8, 3.8], [-2.8, 2.4, -1.6, 3.8]], perut = [[-1.2, 0.3, 1.2, 3.2]];
Object.assign(P, {
  'ren-siaga':  { nama: 'Ren: siaga', s: 'renKsatria', f: 0, badan: [[-0.75, 0, 0.6, 2.4]], inti: [0.1, 1.75] },
  'ren-ancang': { nama: 'Ren: mengangkat pedang', s: 'renKsatria', f: 1, badan: [[-0.8, 0, 0.8, 2.2]], inti: [0, 1.75] },
  'ren-tebas':  { nama: 'Ren: menebas lantai', s: 'renKsatria', f: 2, badan: [[-0.8, 0, 0.9, 2]], inti: [0.55, 1.5] },
  'ren-darat':  { nama: 'Ren: mendarat', s: 'renKsatria', f: 3, badan: [[-0.8, 0, 1, 1.75]], inti: [0.35, 1] },
  'ren-lompat': { nama: 'Ren: menghunjam dari udara', s: 'renKsatria', f: 4, badan: [[-0.5, 0.75, 0.75, 3]], inti: [0.25, 2.25] },
  'ren-rapal':  { nama: 'Ren: mengumpulkan api', s: 'renKsatria', f: 5, badan: [[-0.8, 0, 0.75, 2.6]], inti: [0, 2] },
  'ren-api':    { nama: 'Ren: melempar api', s: 'renKsatria', f: 6, badan: [[-0.9, 0, 0.8, 2.6]], inti: [0.5, 1.75] },
  'ren-kena':   { nama: 'Ren: kena serangan', s: 'renKsatria', f: 1, badan: [[-0.8, 0, 0.8, 2.2]], inti: [0, 1.75] },
  'naga-terbang': { nama: 'Ren, naga: melayang', s: 'renNaga', f: 0, badan: [[-0.9, 0.3, 1, 1.9], [0.3, 1.7, 1.3, 2.4]], inti: [0.75, 1.25] },
  'naga-terjang': { nama: 'Ren, naga: menerjang', s: 'renNaga', f: 1, badan: [[-1, 0.4, 1.7, 1.3]], inti: [0.85, 0.65] },
  'naga-ancang':  { nama: 'Ren, naga: mengangkat sumbu', s: 'renNaga', f: 2, badan: [[-0.9, 0.2, 1.1, 1.6]], inti: [0.75, 1] },
  'naga-tegak':   { nama: 'Ren, naga: membubung', s: 'renNaga', f: 3, badan: [[-0.7, 0.2, 0.8, 2.5]], inti: [0.55, 1.75] },
  'naga-ekor':    { nama: 'Ren, naga: mengibaskan ekor', s: 'renNaga', f: 4, badan: [[-1.1, 0.3, 1.2, 1.9]], inti: [0.6, 1.1] },
  'naga-serbu':   { nama: 'Ren, naga: menyerbu', s: 'renNaga', f: 5, badan: [[-1, 0.2, 1.2, 2]], inti: [0.7, 1.25] },
  'naga-kena':    { nama: 'Ren, naga: kena serangan', s: 'renNaga', f: 6, badan: [[-0.8, 0.2, 0.9, 2.4]], inti: [0.6, 1.8] },
  'naga-jatuh':   { nama: 'Ren, naga: jatuh', s: 'renNaga', f: 7, badan: [[-1.2, 0, 1.4, 1.2]], inti: [0.4, 0.5] },
  'naga-baring':  { nama: 'Ren, naga: terbaring', s: 'renNaga', f: 8, badan: [[-1.4, 0, 1.5, 0.9]], inti: [0.8, 0.25] },
  'berserk-siaga':  { nama: 'Ren berserk: siaga', s: 'renBerserk', f: 0, badan: sayap, kebal: perut, inti: [2, 3] },
  'berserk-raung':  { nama: 'Ren berserk: meraung', s: 'renBerserk', f: 1, badan: sayap, kebal: perut, inti: [2, 3] },
  'berserk-sembur': { nama: 'Ren berserk: menyembur api', s: 'renBerserk', f: 3, badan: sayap, kebal: perut, inti: [2, 3] },
  'berserk-cakar':  { nama: 'Ren berserk: mengangkat cakar', s: 'renBerserk', f: 4, badan: sayap, kebal: perut, inti: [2, 3] },
  'berserk-sabet':  { nama: 'Ren berserk: menyabet', s: 'renBerserk', f: 5, badan: sayap, kebal: perut, inti: [2, 3] },
  'berserk-tarik':  { nama: 'Ren berserk: kena serangan', s: 'renBerserk', f: 2, badan: sayap, kebal: perut, inti: [2, 3] },
  'manusia-lutut':  { nama: 'Ren: berlutut', s: 'renManusia', f: 0, badan: [[-0.4, 0, 0.4, 1.2]], inti: [0, 0.75] },
  'manusia-bangun': { nama: 'Ren: bangun', s: 'renManusia', f: 1, badan: [[-0.4, 0, 0.4, 1.2]], inti: [0, 0.75] },
  'manusia-terima': { nama: 'Ren: menerima', s: 'renManusia', f: 2, badan: [[-0.4, 0, 0.4, 1.2]], inti: [0, 0.75] },
  'manusia-ajar':   { nama: 'Ren: mengajar', s: 'renManusia', f: 3, badan: [[-0.4, 0, 0.4, 1.4]], inti: [0, 0.75] },
});
}

/* ATURAN + ANGKA pertarungan bebas. Level 1: latihan Nenek, Goblin Archer, Goblin Petarung, Goblin Shaman. Level 2: Dire Wolf, Moon Guard, lalu Werewolf King. Level 3: Mountain Hawk, Griffin, lalu Mountain Wyvern. Level 4: tiga Gema (Shaman, Werewolf King, Wyvern), lalu Ren. Semua angka combat ada di sini. RANCANGAN, terpisah dari game.
   Tidak ada soal, pilihan, atau pengecoh yang ditulis: cukup tempat raja, bayangan, daerah bahaya, dan hitboxnya. */
'use strict';
const _P = typeof module !== 'undefined' ? (require('./hitbox-level1.js'), require('./hitbox-level3.js'), require('./hitbox-level4.js'), require('./hitbox-raja.js').POSE) : POSE;
const ATURAN = {
  arena: 12.75, dekatOrigin: 5,          // dekatOrigin = sejauh ini dari Origin Stone angkanya masih kecil: di luar itu muncul peringatan, dan serangan musuh tidak melempar pendekar lebih jauh lagi
  puncakMaks: 6,            // batas |x| untuk mendarat; lompatan lebih tinggi dari ini kena damage jatuh
  tolAwal: 0.05, inti: 0.25,              // ketepatan titik berangkat; setengah lebar titik lemah
  tingkat: {
    mudah:  { nama: 'Mudah',  damageRaja: 0.6, waktu: 1.5,  kurva: true,  akar: true,  kotak: true },
    normal: { nama: 'Normal', damageRaja: 1,   waktu: 1,    kurva: false, akar: true,  kotak: true },
    sulit:  { nama: 'Sulit',  damageRaja: 1.3, waktu: 0.75, kurva: false, akar: false, kotak: false },
  },
  pendekar: { nyawa: 100 },
  raja: { nyawa: 280, ganti: 140, cekPoin: [210, 140, 70] },// ganti = nyawa saat crossbow dibuang dan fase cakar dimulai; cekPoin = batas nyawa raja yang menyimpan cek poin (nyawa pendekar disimpan apa adanya)
  /* musuh kecil sebelum raja; pertarungannya memakai aturan yang sama. balas = pengganti balasKatana, karena serangan mereka lebih ringan */
  serigala: { nyawa: 90, balas: 15 }, penjaga: { nyawa: 100, balas: 20 },
  /* LEVEL 1. minHp = HP pendekar tidak turun di bawah ini (archer masih bagian latihan); senjata yang tersedia diatur senjataBoleh() */
  latihan: { nyawa: 999, balas: 0 }, archer: { nyawa: 100, balas: 5, minHp: 1 }, petarung: { nyawa: 120, balas: 10 },
  shaman: { nyawa: 200, ganti: 100, cekPoin: [100], balas: 15 },   // ganti = nyawa saat ia mulai terbang (fase 'murka')
  /* LEVEL 3. wyvern: ganti = nyawa saat ia mengudara (fase 'badai'); sisa = nyawa yang terkunci pada permainan pertama sampai pendekar memakai Staff of Vertex (staff hanya untuk serangan terakhir, aturan j) */
  hawk: { nyawa: 100, balas: 15 }, griffin: { nyawa: 130, balas: 20 },
  wyvern: { nyawa: 260, ganti: 130, cekPoin: [195, 130, 65], balas: 25, sisa: 12 },
  /* LEVEL 4. Tiap gema mewarisi serangan boss aslinya (GEMA di bawah) dengan HP lebih kecil. ren: naga, berserk = nyawa saat ia berganti wujud */
  gshaman: { nyawa: 120, ganti: 60, cekPoin: [60], balas: 15 }, gxbow: { nyawa: 150, ganti: 75, cekPoin: [75], balas: 25 }, gwyvern: { nyawa: 140, ganti: 70, cekPoin: [70], balas: 20 },
  ren: { nyawa: 270, naga: 190, berserk: 80, cekPoin: [190, 135, 80], balas: 25 },
  lava: { damage: 10 },                  // katana atau Charge yang mendarat di antara dua pulau: damage, lalu kembali ke pulau tempat berangkat
  /* Skala Origin Stone di Level 4 (aturan j: berganti tiap 1 siklus = 2 giliran). 1 kotak = sx satuan mendatar dan sy satuan tegak. Hanya skala yang memberi katana dan crossbow jawaban a, b, c bulat (staff: penyebut sampai 4) yang dipakai; maks = batas |a|, |b|, |c| jawaban itu.
     sy paling besar 12: kekeliruan 1 satuan pada c tetap lebih besar daripada tolAwal. naik = pilihan tinggi titik asal di atas lantai pada wujud naga (Axis Lift) */
  skala: { tiap: 1, sx: [1, 2, 3, 4, 5], sy: [1, 2, 3, 4, 5], maks: [12, 120, 400], naik: [1, 2],   /* sx, sy = satuan tiap kotak, diacak tiap giliran (keputusan j) */
    penyebut: { a: 9, katana: 2, crossbow: 2, staff: 4 }, cukup: 2 },
  pulau: { kaki: 1.5, depan: 1.25, belakang: 2.5 },   // pulau pendekar, dan pulau musuh diukur dari titik lemahnya
  skyfall: { bantu: 2 },                 // penutup Level 4: setelah sekian kali meleset hanya c yang belum terisi
  /* Pijakan bertingkat (aturan j, mulai Level 3). lebar = dari kaki pendekar ke tepinya; tebal = tebal platform melayang; tiap = paling lama sekian giliran di ketinggian yang sama; awal = ketinggian pertama; bukit = fase yang pijakannya bukit buatan Mountain Wyvern (yang lain platform batu melayang).
     Ketinggian yang boleh dipakai tiap serangan ada di SERANGAN[..].kaki */
  pijakan: { lebar: 1.25, tebal: 0.7, tiap: 2, awal: 1, bukit: ['wyvern', 'badai'] },
  /* Tebing dan jurang (aturan j, Level 3 dan Gema Wyvern): tata letak tebing bertahan paling lama `tiap` giliran. tinggi = ketinggian puncak tebing dalam kotak; lebar, jurang = lebar tebing dan jarak antar tebing [paling kecil, paling besar];
     atas = titik lemah tertinggi; damage = jatuh ke jurang (di Gema Wyvern dasarnya lava), lalu kembali ke tebing tempat berangkat; cukup = paling sedikit sekian senjata, termasuk yang dipegang, punya jawaban aman; pijak = tebing yang diinjak tidak bergeser saat tata letak berganti (dipilih j), kecuali lebih lebar dari ini */
  tebing: { tiap: 2, tinggi: [0, 1, 2, 3], lebar: [2, 3.75], pijak: 6, jurang: [1, 2.25], atas: 5.25, damage: 10, cukup: 2 },
  penutup: { bantu: 2 },   // soal penutup (letaknya di SERANGAN.penutup): setelah `bantu` kali meleset titik puncaknya diisikan dan siswa hanya mencari a
  /* Senjata didapat setelah menyelesaikan level sekian (aturan j); katana selalu ada. Saat main ulang dan di Sulit, senjata yang sudah terbuka bisa dipakai di semua level.
     tamat = banyak level yang sudah selesai (kemajuan.js, dari lobby). Tanpa lobby nilainya 4: "Main ulang" dan Sulit dianggap semua senjatanya sudah terbuka. */
  buka: { crossbow: 2, staff: 3, ultimate: 1 },   // ultimate: aturan j, combo ada sejak awal, ULTIMATE setelah Level 1 (Curve Crystal)
  /* Nilai yang dibuka di giliran-giliran pertama melawan tiap musuh Level 1; sesudahnya semua nilai bebas */
  panduan: { archer: ['x2', 'a'], petarung: ['a'], shaman: [] },
  tubuhJebakan: 1.25,                    // tinggi pendekar di atas lintasan kakinya: jebakan gantung dipasang setinggi ini di atas batas lintasan
  mahir: 2,                              // latihan dua akar selesai setelah sekian jawaban benar berturut-turut
  senjata: {                             // damage: inti = titik lemah, badan = tubuh (staff: titik puncaknya di tubuh), lintas = lintasan staff menyentuh tubuh di luar puncak; jangkau = kelonggaran di badan; asal = jarak titik berangkat di depan kaki
    katana:   { nama: 'Katana',   badan: 14, inti: 32, jangkau: 0,   asal: 0, tempo: 1 },
    crossbow: { nama: 'Crossbow', badan: 14, inti: 30, jangkau: 0,    asal: 1, tempo: 0.8 },
    staff:    { nama: 'Staff',    badan: 28, inti: 44, lintas: 12, jangkau: 0.5,  asal: 1, tinggi: 1, orbMeleset: 0.3, tempo: 1.1 },   // asal + tinggi = letak ORB terhadap kaki (aturan j): 1 kotak ke depan, 1 kotak ke atas; orbMeleset = pengali seluruh damage bila lintasannya tidak melewati ORB (aturan j: signifikan lebih kecil)
  },
  balasKatana: 30,                       // katana yang hanya mengenai tubuh langsung dibalas raja: nyawa pendekar berkurang sebesar ini (dikali damageRaja)
  tebas: { soal: 3, damage: 10, combo: 1, daerah: 1.25, dekat: 2.25, tertimpa: 20 },   // mendarat dengan katana: kurang dari `daerah` kotak dari tempat raja mendarat = tertimpa (damage langsung); sampai `dekat` kotak = QTE tebas
  pental: 3,                             // serangan raja yang mengenai tempat pendekar melemparnya sejauh ini (kotak), menjauhi raja; di tepi arena ia terlempar melewati raja
  sapu: { tinggi: 1 },                   // serangan yang menyapu lantai: lompatan (katana atau Charge) setinggi ini lolos; yang menembak dari lantai pasti terkena damage dan terpental (aturan j)
  penanda: 6,                            // damage panah penanda crossbow: lurus ke titik lemah di bayangan, ditembakkan sebelum raja bergerak, menembus tubuh dan medan
  ultimateBatal: true,                   // KEPUTUSAN j: ULTIMATE yang kena (titik lemah atau tubuh) membatalkan serangan musuh, tanpa balasan dan tanpa sapuan
  tebasTempo: { maju: 60, tebas: 100, tahan: 70, mundur: 80, jejak: 55, tembus: 150, balik: 110 },   // ms; hanya animasi tebasan QTE (tebas.js)
  tepiMusuh: { tebal: 1.5, alpha: 0.5 },   // garis tepi musuh di hutan Level 1; tebal dalam piksel sprite
  ultimateTempo: { charge: 460, terjang: 60, tebas: 90, tahan: 260, puncak: 100, kena: [90, 90, 110], isi: 400, naik: 420, turun: 200, kembar: 680 },   // ms; hanya animasi
  charge: 20, chargeMaks: 40, ultimate: 30, damageJatuh: 6, waktuHitung: 9,
  combo: 3,                              // banyak slot combo (aturan j): sebanyak ini bentuk lintasan berbeda yang mengenai titik lemah membuka ULTIMATE
  /* Serangan lewat bawah tanah, dipakai bila a > 0 (permintaan j). slot = isi combo yang dipakai (aturan j); tambah = damage di atas nilai titik lemah / tubuh senjatanya, untuk semua senjata (sepertiga ULTIMATE, jadi satu slot sama nilainya di keduanya);
     titik terendahnya tidak dibatasi (aturan j); lihat = pilihan kedalaman arena yang terlihat, dan di bawah pilihan terakhir perjalanannya dipersingkat menjadi paling lama `terpendam` kotak; atas = setinggi ini serangannya menghilang; cepat = ms per kotak lintasan;
     penuh = a terbesar yang masih memberi damage penuh (permintaan j: interval damage penuh, lalu mengecil saat a makin besar), per senjata; staff lebih lebar karena a-nya ditentukan puncak dan kristal (disetujui j). Di atasnya seluruh damage dikali penuh / a, paling kecil `sisa` */
  lembah: { slot: 1, tambah: 10, penuh: { katana: 1, crossbow: 1, staff: 4 }, sisa: 0.3, lihat: [3.8, 6.8, 10.8], terpendam: 6, atas: 7, cepat: 85, nama: { katana: 'Rising Slash', crossbow: 'Burrow Shot', staff: 'Buried Meteor' } },
  /* Reaksi marah boss setelah titik lemahnya kena (permintaan j): pendekar bergeser, selalu bilangan bulat dan tanpa damage, sebelum siswa menulis persamaan berikutnya. Kunci = fase boss; musuh kecil tidak punya.
     arah: 'jauh' = menjauhi boss, 'dekat' = tertarik ke boss, 'acak' = kiri atau kanan. satuan = [paling dekat, paling jauh]. jarak = tempat boss muncul bila harus pindah sisi dulu; ingat = banyak persamaan terakhir yang akarnya dihindari */
  marah: { jarak: 4.5, ingat: 3, lempar: 5, sela: 2,   // di medan tebing (dipilih j): pendekar dilempar ke tebing lain, paling jauh `lempar` kotak dan tidak jatuh lebih dekat dari `sela` ke boss
   
    shaman: { nama: 'Soul Pull',   arah: 'dekat', satuan: [1, 2] }, murka: { nama: 'Spirit Gale', arah: 'acak', satuan: [1, 3] },
    1:      { nama: 'Royal Roar',  arah: 'jauh',  satuan: [1, 3] }, 2:     { nama: 'Royal Roar',  arah: 'jauh', satuan: [1, 3] },
    /* dua = dua hembusan berurutan yang dijumlahkan; satuan = jumlahnya, tiap = paling jauh satu hembusan */
    wyvern: { nama: 'Twin Gust',   arah: 'acak',  satuan: [1, 3], dua: true, tiap: 3 }, badai: { nama: 'Twin Gust', arah: 'acak', satuan: [1, 3], dua: true, tiap: 3 },
    tiru: ['shaman', 'murka', 1, 'wyvern'] },   // Ren "Echo": meniru salah satu reaksi boss sebelumnya; namanya tampil lebih dulu
  grafik: { langsung: 2, lihat: 2 },     // tingkat dengan kurva: true (dipilih j): grafik tampil saat diketik di sekian giliran pertama tiap musuh dan setelah bantuanSetelah giliran tanpa kena; selain itu lewat tombol Lihat lintasan, sekian kali per giliran
  /* Tempo gerakan musuh (permintaan j). 'tunda' = ia menahan serangannya, jadi saat bertemu baru bergerak sedikit dan bayangannya hampir di tempat awalnya; 'cepat' = saat bertemu ia sudah sangat dekat dengan pendekar.
     lama = pengali lama gerakan; geser = paling jauh bayangan 'tunda' dari tempat awalnya (kotak); dekat = paling jauh titik lemah 'cepat' dari kaki pendekar. Dua yang terakhir diperiksa skrip/uji-tempo.js */
  tempo: { tunda: { lama: 1, geser: 0.9 }, cepat: { lama: 0.6, dekat: 2 } },
  bantuanSetelah: 2,                     // sekian giliran beruntun tanpa kena, satu atau dua nilai diisikan
};
/* SERANGAN RAJA. Jarak ditulis dari kaki pendekar (h), positif ke arah raja.
   inti   = pilihan letak titik lemah [jarak, tinggi, dari, ke]. Letaknya dicari skrip/cari-letak.js supaya tidak ada satu lintasan yang kena titik lemah di banyak serangan; letak bayangan dihitung dari sini
   dari   = tempat raja mulai, ke = tempat ia mendarat (tanpa "ke": raja diam di tempat, tidak perlu bayangan)
   bahaya = daerah lantai yang terkena; damage = sekali kena; pendekar lalu terpental, jadi satu serangan hanya bisa mengenai sekali */
const SERANGAN = {
  mark:     { nama: "Hunter's Mark",  fase: 1, pose: 'xbow-bidik',  inti: [[3, 2], [4, 2], [5, 2], [6, 2]], bahaya: [[-20, 'inti']], damage: 12, sapu: true,
              kata: 'Raja menembak rendah ke arahmu, menyusuri lantai. Lompati!' },
  leap:     { nama: 'Moonlit Leap',   fase: 1, pose: 'xbow-lompat', inti: [[2, 2, 5.5, -0.5], [4, 4, 7.5, -0.5], [2, 3, 5.5, -0.5], [2, 4, 6.5, -0.5], [5, 2, 7.5, -0.5, { tempo: 'tunda' }]], dari: 5.5, ke: -0.5, bahaya: [[-2, 1]], damage: 16,
              kata: 'Raja melompat ke tempatmu berdiri.' },
  volley:   { nama: 'Crimson Volley', fase: 1, pose: 'xbow-hentak', inti: [[3, 3, 2.5, 5.5], [4, 3, 3.5, 4.5], [3, 4, 2.5, 4.5], [5, 4, 2.5, 6.5, { bahaya: [[-1, 1], [5.25, 7.75]] }], [5, 3, 5, 6.5, { tempo: 'tunda', bahaya: [[-1, 1], [5.25, 7.75]] }]], dari: 2.5, ke: 4.5, bahaya: [[-1, 1], [3.75, 7.5]], damage: 16,
              kata: 'Raja melompat mundur. Bola jatuh di tempatmu dan di sekitar tempatnya mendarat.' },
  lunge:    { nama: 'Savage Lunge',   fase: 2, pose: 'terjang-2',   inti: [[3, 2, 5.5, -0.5], [4, 3, 2.5, 5.5, { tipu: 5.5, kata: 'Raja pura-pura menerjang, lalu melompat mundur sambil menyabet tempatmu.' }], [5, 2, 5.5, 0.5], [5, 4, 5.5, 0.5], [2, 2, 6.5, 0.5, { tempo: 'cepat' }]], dari: 5.5, ke: 0.5, bahaya: [[-1.5, 2.5]], damage: 18,
              kata: 'Raja menerjang tempatmu berdiri.' },
  crusher:  { nama: 'Gem Crusher',    fase: 2, pose: 'hantam-1',    inti: [[3, 4, 5, 3], [4, 4, 6.5, 4.5], [2, 3, 5, 3], [2, 4, 5, 3], [5, 3, 7, 3, { tempo: 'tunda' }]], dari: 5, ke: 3, bahaya: [[-1, 'ke']], damage: 18,
              kata: 'Raja menghantam lantai di depanmu. Getarannya sampai ke tempatmu.' },
  crescent: { nama: 'Crescent Claw',  fase: 2, pose: 'cakar-1',     inti: [[3, 1.5], [4, 1.5], [5, 1.5], [6, 1.5]], bahaya: [[-20, 'inti']], damage: 14, sapu: true,
              kata: 'Gelombang cakar menyapu lantai di depan raja. Lompati!' },
};
Object.assign(SERANGAN, {
  pounce:   { nama: 'Moonlit Pounce', fase: 'serigala', pose: 'wolf-lompat', inti: [[4, 3, 6.5, -0.5], [2, 1.5, 6.5, 0.5, { tempo: 'cepat' }], [2, 2, 6.5, 0.5, { tempo: 'cepat' }], [2, 3, 5, -0.5]], dari: 5, ke: -0.5, bahaya: [[-1.5, 1]], damage: 10,
              kata: 'Serigala menerkam tempatmu berdiri.' },
  dash:     { nama: 'Wild Dash',      fase: 'serigala', pose: 'wolf-lari',   inti: [[3, 0.75, 6.5, -2], [4, 0.75, 6.5, -2], [2, 0.75, 6.5, -2, { tempo: 'cepat', kata: 'Saat bertemu, serigala sudah di dekatmu. Lompati!' }]], dari: 5, ke: -2, bahaya: [[-20, 'inti']], damage: 10, sapu: true,
              kata: 'Serigala berlari melewatimu, menyusuri lantai. Lompati!' },
  howl:     { nama: 'Moon Howl',      fase: 'serigala', pose: 'wolf-lolong', inti: [[3, 0.75], [2, 0.75], [5, 0.75]], bahaya: [[-1, 1]], damage: 10,
              kata: 'Serigala melolong. Cahaya bulan jatuh di tempatmu.' },
  bash:     { nama: 'Shield Bash',    fase: 'penjaga',  pose: 'guard-dorong', inti: [[4, 2, 6, 0.5], [4, 1.25, 5, 0.5], [5, 2, 7, 0.5], [6, 2, 6.5, 0.5, { tempo: 'tunda' }]], dari: 5, ke: 0.5, bahaya: [[-1.5, 2]], damage: 14,
              kata: 'Penjaga mendorong perisainya ke tempatmu. Lewat di atas perisai!' },
  halfmoon: { nama: 'Half-Moon Wave', fase: 'penjaga',  pose: 'guard-tancap', inti: [[3, 1], [5, 1], [6, 1]], bahaya: [[-20, 'inti']], damage: 12, sapu: true,
              kata: 'Perisai menghantam lantai, gelombangnya menyapu ke arahmu. Lompati!' },
  moonfall: { nama: 'Moonfall',       fase: 'penjaga',  pose: 'guard-dorong', inti: [[4, 2, 5, 0.5], [3, 3, 5, 0.5], [5, 4, 6.5, 0.5], [5, 3, 5.5, 0.5, { tempo: 'tunda' }]], dari: 5, ke: 0.5, bahaya: [[-1.5, 2]], damage: 14,
              kata: 'Penjaga melompat dan jatuh di tempatmu berdiri.' },
});
/* LEVEL 1. jebakan = [dari, ke, batas]: papan berduri yang digantung goblin; lintasan katana di sana tidak boleh lebih tinggi dari batas.
   terbang = musuh melayang, jadi tidak ada daerah hijau di bawahnya. */
Object.assign(SERANGAN, {
  boneka:   { nama: 'Boneka jerami',  fase: 'latihan',  pose: 'boneka',        inti: [[4, 1]], bahaya: [], damage: 0, kata: '' },
  rain:     { nama: 'Arrow Rain',     fase: 'archer',   pose: 'archer-bidik',  inti: [[2, 1], [5, 1], [6, 1]], bahaya: [[-1, 1]], damage: 5,
              kata: 'Panah akan jatuh di tempatmu berdiri.' },
  step:     { nama: 'Back Step',      fase: 'archer',   pose: 'archer-lompat', inti: [[3, 3, 2.5, 4.5], [4, 3, 2, 5.5], [5, 3, 2, 6.5], [5, 2, 4.5, 6.5, { tempo: 'tunda' }]], dari: 2.5, ke: 5.5, bahaya: [[-1, 1]], damage: 5,
              kata: 'Archer melompat mundur sambil memanah tempatmu.' },
  low:      { nama: 'Low Shot',       fase: 'archer',   pose: 'archer-bidik',  inti: [[3, 1], [4, 1], [5, 1]], bahaya: [[-20, 'inti']], damage: 5, sapu: true,
              kata: 'Panahnya melesat rendah ke arahmu. Lompati!' },
  sweep:    { nama: 'Charge Sweep',   fase: 'petarung', pose: 'goblin-tarik',  inti: [[3, 0.5], [2, 0.5], [6, 0.5]], bahaya: [[-20, 'inti']], damage: 10, sapu: true,
              kata: 'Goloknya menyapu lantai ke arahmu. Lompati!' },
  ambush:   { nama: 'Ambush Leap',    fase: 'petarung', pose: 'goblin-lompat', inti: [[4, 2, 6.5, -0.5], [3, 3, 6.5, 0.5, { jebakan: null }], [4, 3, 5.5, -0.5, { jebakan: null }], [5, 2, 5.5, -0.5, { tempo: 'tunda', jebakan: null }]], dari: 5.5, ke: 0.5, bahaya: [[-1.5, 1.75]], damage: 10, jebakan: [0.75, 2.5, 2.5],
              kata: 'Goblin melompat ke tempatmu berdiri.' },
  rush:     { nama: 'Cleaver Rush',   fase: 'petarung', pose: 'goblin-lompat', inti: [[3, 1.5, 5.5, 0], [3, 1, 5.5, 1], [2, 1.5, 6.5, 1, { tempo: 'cepat', jebakan: null }], [1, 1.5, 6.5, 0.5, { tempo: 'cepat', jebakan: null }]], dari: 5.5, ke: 1, bahaya: [[-1, 2.25]], damage: 10, jebakan: [1, 2.75, 2],
              kata: 'Goblin menyerbu sambil mengangkat golok.' },
  wave:     { nama: 'Soul Wave',      fase: 'shaman',   pose: 'shaman-angkat', inti: [[3, 1.5], [4, 1.5], [6, 1.5]], bahaya: [[-20, 'inti']], damage: 12, sapu: true,
              kata: 'Gelombang arwah menyapu lantai ke arahmu. Lompati!' },
  orb:      { nama: 'Spirit Orb',     fase: 'shaman',   pose: 'shaman-rapal',  inti: [[3, 1.5], [4, 1.5], [5, 1.5]], bahaya: [[-1.25, 1.25]], damage: 12, jebakan: [0.75, 2.5, 2.5],
              kata: 'Bola arwah akan jatuh di tempatmu.' },
  grave:    { nama: 'Grave Leap',     fase: 'shaman',   pose: 'shaman-lompat', inti: [[3, 4, 5.5, 1], [4, 4, 6.5, -0.5], [2, 3, 6.5, -0.5], [5, 3, 6, -0.5, { tempo: 'tunda' }]], dari: 5.5, ke: -0.5, bahaya: [[-2, 1]], damage: 14,
              kata: 'Shaman melompat ke tempatmu berdiri.' },
  diving:   { nama: 'Diving Orb',     fase: 'murka',    pose: 'shaman-ancang', inti: [[3, 3], [4, 3], [2, 4, undefined, undefined, { jebakan: null }]], bahaya: [[-1.25, 1.25]], damage: 12, terbang: true, jebakan: [0.5, 2.25, 3.5],
              kata: 'Dari udara, shaman melempar bola ke tempatmu.' },
  storm:    { nama: 'Soul Storm',     fase: 'murka',    pose: 'shaman-terbang', inti: [[4, 2], [6, 3], [6, 4]], bahaya: [[-2.5, 2.5]], damage: 14, terbang: true,
              kata: 'Badai arwah menutup lantai di sekitarmu.' },
  swoop:    { nama: 'Spirit Swoop',   fase: 'murka',    pose: 'shaman-tukik',  inti: [[3, 2, 7, 1], [3, 4, 5.5, 0.5], [4, 4, 5.5, 0.5], [2, 2, 7, 1, { tempo: 'cepat' }], [1, 2, 7, 0.5, { tempo: 'cepat' }]], dari: 5.5, ke: 0.5, bahaya: [[-1.5, 1.75]], damage: 14,
              kata: 'Shaman menukik ke tempatmu berdiri.' },
});
/* LEVEL 3. Pendekar berdiri di pijakan, jadi kakinya bukan akar dan semua senjata memakai bentuk puncak. kaki = ketinggian pijakan yang boleh (0 = lantai).
   batu = [dari, ke, bawah, atas]: bukit (bawah = 0, lintasan harus lewat di atasnya; katana juga boleh mendarat di puncaknya) atau platform batu melayang (lewat di bawahnya); batu menghalangi semua senjata, kecuali serangan yang masih di bawah tanah.
   ikut = tinggi titik lemahnya bertambah sebanyak ketinggian pijakan. tukik = setinggi ini di atas kaki pendekar musuh mulai dan berhenti; di antaranya ia menempuh parabola terbuka ke atas. laju = [pose sebelum, pose sesudah] bertemu; mulai, usai = pose di kedua ujungnya. */
Object.assign(SERANGAN, {
  feather:  { nama: 'Feather Volley', kaki: [1, 2], fase: 'hawk',    pose: 'hawk-bulu',     inti: [[3, 3], [4, 4], [5, 3], [2, 4]], bahaya: [[-1.25, 1.25]], damage: 12, terbang: true,
              kata: 'Bulu setajam pisau akan jatuh di tempatmu berdiri.' },
  strike:   { nama: 'Dive Strike', kaki: [1, 2],    fase: 'hawk',    pose: 'hawk-tukik',    inti: [[4, 2, 8, -2], [3, 2, 8, -2], [5, 3, 8, -1], [2, 2, 7.5, -3, { tempo: 'cepat' }], [6, 3, 7, -2, { tempo: 'tunda', ikut: true }]], dari: 8, ke: -2, bahaya: [[-1.5, 1.5]], damage: 14, terbang: true, tukik: 3,
              mulai: 'hawk-terbang', usai: 'hawk-terbang', laju: ['hawk-turun', 'hawk-naik'], kata: 'Hawk menukik ke tempatmu, lalu naik lagi. Jalurnya parabola yang terbuka ke atas.' },
  shelter:  { nama: 'Rock Shelter', kaki: [0, 1, 2],   fase: 'hawk',    pose: 'hawk-terbang',  inti: [[4, 1.5], [5, 1.5, , , { batu: [2.5, 4, 3, 3.5] }], [3, 2, , , { batu: [1.5, 3, 3.75, 4.25] }]], bahaya: [[-1, 1]], damage: 12, terbang: true, batu: [2, 3.5, 3, 3.5],
              kata: 'Hawk berlindung di balik batu melayang. Serang lewat bawah batu itu.' },
  talon:    { nama: 'Talon Rush', kaki: [0],     fase: 'griffin', pose: 'griffin-lari',  inti: [[4, 0.75, 7, -2], [3, 0.75, 6.5, -2], [5, 0.75, 8, -2], [2, 0.75, 6.5, -2, { tempo: 'cepat', kata: 'Saat bertemu, Griffin sudah di dekatmu. Lompati!' }]], dari: 7, ke: -2, bahaya: [[-20, 'inti']], damage: 14, sapu: true,
              mulai: 'griffin-ancang', usai: 'griffin-siaga', kata: 'Griffin berlari melewatimu dengan cakar terbuka. Lompati!' },
  gust:     { nama: 'Wing Gust', kaki: [0, 1, 2],      fase: 'griffin', pose: 'griffin-angin', inti: [[3, 0.75], [5, 0.75], [6, 0.75], [4, 0.75]], bahaya: [[-20, 'inti']], damage: 0, sapu: true,
              kata: 'Angin sayapnya tidak melukai, tetapi menghempaskanmu menjauh. Lompati!' },
  sky:      { nama: 'Sky Pounce', kaki: [1, 2],     fase: 'griffin', pose: 'griffin-terkam', inti: [[4, 3, 6.5, -0.5], [3, 4, 6, -0.5], [5, 4, 7.5, 0.5], [2, 2, 7, 0.5, { tempo: 'cepat' }], [5, 2, 6.25, -0.5, { tempo: 'tunda' }]], dari: 6.5, ke: -0.5, bahaya: [[-1.75, 1.5]], damage: 16,
              mulai: 'griffin-ancang', usai: 'griffin-darat', laju: ['griffin-naik', 'griffin-terkam'], kata: 'Griffin melompat tinggi dan menerkam tempatmu berdiri.' },
  boulder:  { nama: 'Boulder Toss', kaki: [1, 2],   fase: 'wyvern',  pose: 'wyvern-lempar', inti: [[4, 3, 3, 6], [5, 4, 3.5, 7], [4, 4, 3, 5.5], [5, 3, 4.5, 7.5, { tempo: 'tunda' }]], dari: 3, ke: 6, bahaya: [[-1.25, 1.25]], damage: 16,
              mulai: 'wyvern-siaga', usai: 'wyvern-siaga', kata: 'Wyvern melompat mundur sambil melempar batu ke tempatmu.' },
  peak:     { nama: 'Rising Peak', kaki: [0, 1],    fase: 'wyvern',  pose: 'wyvern-tegak',  inti: [[5, 2], [6, 2], [6, 2, , , { batu: [3, 4.25, 0, 2.5] }], [5, 2, , , { batu: [2, 3.25, 0, 1.5] }]], bahaya: [[-1, 1]], damage: 14, batu: [2.25, 3.5, 0, 2],
              kata: 'Wyvern menumbuhkan bukit di antara kalian. Lewati puncaknya.' },
  tremor:   { nama: 'Summit Tremor', kaki: [0, 1, 2],  fase: 'wyvern',  pose: 'wyvern-hantam', inti: [[3, 1.25], [5, 1.25], [6, 1.25], [4, 1.25]], bahaya: [[-20, 'inti']], damage: 14, sapu: true,
              kata: 'Wyvern menghantam lantai, getarannya menyapu ke arahmu. Lompati!' },
  summit:   { nama: 'Summit Dive', kaki: [1, 2],    fase: 'badai',   pose: 'wyvern-tukik',  inti: [[4, 2, 9, -3], [6, 3, 9, -2], [3, 3, 9, -2], [2, 2, 8, -3, { tempo: 'cepat' }], [5, 3, 5.9, -2, { tempo: 'tunda', tukik: 2.75, ikut: true }]], dari: 9, ke: -3, bahaya: [[-1.75, 2.25]], damage: 18, terbang: true, tukik: 3,
              mulai: 'wyvern-terbang', usai: 'wyvern-terbang', laju: ['wyvern-turun', 'wyvern-terbang'], kata: 'Wyvern menukik ke tempatmu, lalu naik lagi. Jalurnya parabola yang terbuka ke atas.' },
  barrier:  { nama: 'Stone Barrier', kaki: [1, 2],  fase: 'badai',   pose: 'wyvern-terbang', inti: [[5, 4], [6, 4, , , { batu: [2.75, 4, 0, 3] }], [6, 3], [5, 3]], bahaya: [[-1.25, 1.25]], damage: 14, terbang: true, batu: [2.25, 3.5, 0, 2.25],
              kata: 'Wyvern bersembunyi di balik bukit tinggi. Lewati puncaknya.' },
  rockstorm: { nama: 'Rock Storm', kaki: [1, 2],    fase: 'badai',   pose: 'wyvern-raung',  inti: [[4, 2], [4, 4], [6, 3], [3, 3]], bahaya: [[-2.5, 2.5]], damage: 16, terbang: true,
              kata: 'Hujan batu menutup lantai di sekitarmu.' },
  /* Soal penutup: wyvern sudah kehabisan tenaga, tidak ada daerah bahaya */
  penutup:  { nama: 'Puncak terakhir', fase: 'penutup', pose: 'wyvern-raung', inti: [[3, 3]], bahaya: [], damage: 0, terbang: true, kata: '' },
});
/* Tiap fase: urutan serangan dan musuhnya. nyawa musuh = ATURAN[musuh].nyawa */
const URUTAN = { latihan: ['boneka', 'boneka', 'boneka'], archer: ['rain', 'step', 'low'], petarung: ['ambush', 'sweep', 'rush'], shaman: ['wave', 'orb', 'grave'], murka: ['diving', 'storm', 'swoop'],
  serigala: ['pounce', 'howl', 'dash'], penjaga: ['bash', 'halfmoon', 'moonfall'], hawk: ['feather', 'strike', 'shelter'], griffin: ['sky', 'gust', 'talon'], wyvern: ['boulder', 'peak', 'tremor'], badai: ['summit', 'barrier', 'rockstorm'],
  1: ['mark', 'leap', 'volley'], 2: ['lunge', 'crusher', 'crescent'] };

/* LEVEL 4. Gema = ingatan boss di dalam crystal: serangan, pose, dan reaksi marahnya sama dengan aslinya. Semua senjata menulis bentuk umum.
   asli = id serangan yang ditiru (gambar, efek, dan lama geraknya sama). Jebakan gantung tidak ikut: di sini pulau yang membatasi tempat mendarat. */
const GEMA = { gshaman: 'shaman', gmurka: 'murka', gxbow: 1, gcakar: 2, gwyvern: 'wyvern', gbadai: 'badai' }, faseAsli = f => GEMA[f] ?? f;
const keGema = t => t && t.replace(/^(Raja|Shaman|Wyvern)\b/, 'Gema').replace(/\b(raja|shaman|wyvern)\b/gi, 'gema');
for (const f in GEMA) URUTAN[f] = URUTAN[GEMA[f]].map(id => { const { jebakan, ...S } = SERANGAN[id]; SERANGAN['g_' + id] = { ...S, fase: f, asli: id, kata: keGema(S.kata), inti: S.inti.map(([x, y, a, b, { jebakan: _, ...X } = {}]) => [x, y, a, b, X.kata ? { ...X, kata: keGema(X.kata) } : X]) }; return 'g_' + id; });
/* Ren. pose di bentuk serangan mengganti pose serangannya. teguh = badannya tetap menahan serangan yang sudah menyentuh sayap depan. */
Object.assign(SERANGAN, {
  ember:    { nama: 'Ember Slash',    fase: 'ksatria', pose: 'ren-tebas',  inti: [[3, 1.5], [4, 1.5], [5, 1.5]], bahaya: [[-20, 'inti']], damage: 16, sapu: true,
              kata: 'Tebasan apinya menyapu lantai ke arahmu. Lompati!' },
  crater:   { nama: 'Crater Leap',    fase: 'ksatria', pose: 'ren-lompat', inti: [[4, 3, 6.5, -0.5], [3, 3, 5.5, -0.5], [3, 4, 6, 0.5], [2, 3, 6.5, 0.5, { tempo: 'cepat' }], [5, 3, 6, -0.5, { tempo: 'tunda' }]], dari: 6, ke: -0.5, bahaya: [[-1.75, 1.5]], damage: 18,
              mulai: 'ren-darat', usai: 'ren-darat', kata: 'Ren melompat dan menghunjamkan pedang ke tempatmu berdiri.' },
  burst:    { nama: 'Flame Burst',    fase: 'ksatria', pose: 'ren-rapal',  inti: [[3, 2], [4, 2], [5, 2], [6, 2]], bahaya: [[-1.5, 1.5]], damage: 16,
              kata: 'Api akan meledak dari lantai di tempatmu berdiri.' },
  dragon:   { nama: 'Dragon Rush',    fase: 'naga', pose: 'naga-terjang',  inti: [[4, 2, 9, -3], [3, 2, 8, -2], [5, 3, 9, -2], [2, 2, 8, -3, { tempo: 'cepat' }]], dari: 9, ke: -3, bahaya: [[-1.75, 1.75]], damage: 20, terbang: true, tukik: 3,
              mulai: 'naga-serbu', usai: 'naga-terbang', laju: ['naga-serbu', 'naga-terbang'], kata: 'Ren menerjang ke tempatmu, lalu naik lagi.' },
  embers:   { nama: 'Ember Rain',     fase: 'naga', pose: 'naga-tegak',    inti: [[3, 3], [4, 3], [5, 4], [4, 2]], bahaya: [[-2, 2]], damage: 18, terbang: true,
              kata: 'Hujan bara menutup seluruh pulaumu.' },
  lash:     { nama: 'Tail Lash',      fase: 'naga', pose: 'naga-ekor',     inti: [[4, 2, 6.5, 1.5], [3, 2, 6, 1], [5, 3, 7, 2.5], [5, 2, 6, 1, { tempo: 'tunda' }]], dari: 6.5, ke: 1.5, bahaya: [[-1.5, 2.5]], damage: 18, terbang: true,
              mulai: 'naga-terbang', usai: 'naga-ekor', kata: 'Ren mendekat dan mengibaskan ekornya ke tempatmu.' },
  breath:   { nama: 'Dragon Breath',  fase: 'berserk', pose: 'berserk-sembur', inti: [[3, 3], [4, 3], [5, 3]], bahaya: [[-20, 'inti']], damage: 20, sapu: true, terbang: true, teguh: true,
              kata: 'Semburan apinya menyapu permukaan ke arahmu. Lompati!' },
  claw:     { nama: 'Crater Claw',    fase: 'berserk', pose: 'berserk-cakar', inti: [[3, 3], [4, 3], [5, 3]], bahaya: [[-1.75, 1.75]], damage: 20, terbang: true, teguh: true,
              kata: 'Cakarnya akan menghantam tempatmu berdiri.' },
  eruption: { nama: 'Eruption',       fase: 'berserk', pose: 'berserk-raung', inti: [[4, 3], [3, 3], [5, 3]], bahaya: [[-2, 2]], damage: 20, terbang: true, teguh: true,
              kata: 'Raungannya memanggil lava ke tempatmu berdiri.' },
  /* Penutup: Ren jatuh, tidak ada daerah bahaya. Lompatannya melewati Ren lalu mendarat di pulau seberang */
  skyfall:  { nama: 'Skyfall', fase: 'skyfall', pose: 'naga-jatuh', inti: [[3, 3]], bahaya: [], damage: 0, terbang: true, jatuh: 5, kata: '' },
});
Object.assign(URUTAN, { ksatria: ['ember', 'crater', 'burst'], naga: ['dragon', 'embers', 'lash'], berserk: ['claw', 'breath', 'eruption'] });
for (const f in GEMA) ATURAN.marah[f] = ATURAN.marah[GEMA[f]];

const LEVEL4 = [...Object.keys(GEMA), 'ksatria', 'naga', 'berserk', 'skyfall'], PULAU = ['gshaman', 'gmurka', 'naga', 'berserk', 'skyfall'];   // PULAU = fase yang lantainya lava dengan pulau melayang
const LEVEL1 = ['latihan', 'archer', 'petarung', 'shaman', 'murka'], LEVEL3 = ['hawk', 'griffin', 'wyvern', 'badai', 'penutup'];
/* Senjata yang bisa dipakai, menurut ATURAN.buka. ulang = main ulang. Latihan Nenek selalu katana. */
const levelFase = fase => LEVEL1.includes(fase) ? 1 : LEVEL3.includes(fase) ? 3 : LEVEL4.includes(fase) ? 4 : 2, senjataBoleh = (fase, tingkat, ulang = false, tamat = 4) => Object.keys(ATURAN.senjata).filter(w => fase === 'penutup' ? w === 'staff' : fase === 'skyfall' ? w === 'katana' : w === 'katana' || fase !== 'latihan' && ((ulang || tingkat === 'sulit') && tamat >= ATURAN.buka[w] || levelFase(fase) > ATURAN.buka[w]));
/* bertingkat = pijakannya naik turun; asalPuncak = kaki pendekar bukan akar, jadi bentuk asalnya bentuk puncak (di wujud naga dan berserk titik asalnya yang tidak di lantai) */
const bertingkat = f => LEVEL3.includes(f) || f === 'gwyvern' || f === 'gbadai', asalPuncak = f => bertingkat(f) || f === 'naga' || f === 'berserk';
const ultimateBoleh = (fase, tingkat, ulang = false, tamat = 4) => (ulang || tingkat === 'sulit') && tamat >= ATURAN.buka.ultimate || levelFase(fase) > ATURAN.buka.ultimate;

/* Susun satu situasi. h = kaki pendekar, s = sisi raja (1 kanan, -1 kiri), v = varian letak titik lemah. null bila tidak muat di arena. */
function situasi(id, h, s, v = 0, letak = null, k = 0, T = null) {   // letak = pengganti S.inti (dipakai latihan); k = ketinggian pijakan pendekar; T = daftar tebing [{ kiri, kanan, atas }], ketinggian pendekar dan musuh dibaca dari sana
  const S = SERANGAN[id], b = Math.round(h), [ix, iy0, dr = S.dari, kt = S.ke, X = {}] = letak || S.inti[v % S.inti.length], pose = X.pose || S.pose, P = _P[pose], E = T ? dasarTebing(S, P, T, b, s, [ix, dr, kt]) : { k, e: X.ikut ? k : 0 }; if (!E) return null; k = E.k; const iy = iy0 + E.e, jbk = X.jebakan === undefined ? S.jebakan : X.jebakan, bt0 = X.batu === undefined ? S.batu : X.batu, bt = bt0 && E.e ? [bt0[0], bt0[1], bt0[2] && bt0[2] + E.e, bt0[3] + E.e] : bt0; if (T && iy > ATURAN.tebing.atas) return null;
  const inti = [b + s * ix, iy], bx = inti[0] + s * P.inti[0], by = iy - P.inti[1];     // raja menghadap pendekar: arah hadap = -s
  const o = { id, s, h, S, inti, bayangan: { x: bx, y: Math.max(0, by), pose }, gerak: S.ke !== undefined, bentuk: X, v, k, puncakan: asalPuncak(S.fase), medan: null, tebing: T };
  if (o.puncakan) { const K = ATURAN.pijakan; o.medan = []; if (T) { for (const t of T) if (t.atas) o.medan.push({ ...t, bawah: 0, pijak: b > t.kiri && b < t.kanan }); } else if (k) o.medan.push({ kiri: b - K.lebar, kanan: b + K.lebar, bawah: K.bukit.includes(faseAsli(S.fase)) ? 0 : k - K.tebal, atas: k, pijak: true }); if (bt) o.medan.push({ kiri: s > 0 ? b + bt[0] : b - bt[1], kanan: s > 0 ? b + bt[1] : b - bt[0], bawah: bt[2], atas: bt[3] }); }
  o.dari = o.gerak ? b + s * dr : bx; o.ke = o.gerak ? b + s * kt : bx; if (S.sapu && o.gerak) o.ke = Math.max(0.5 - ATURAN.arena, Math.min(ATURAN.arena - 0.5, o.ke));   // musuh yang berlari melewati pendekar berhenti di tepi arena
  if (Math.max(Math.abs(o.dari), Math.abs(o.ke), Math.abs(bx)) > ATURAN.arena - 0.15) return null;
  if (o.gerak) { const u = (bx - o.dari) / (o.ke - o.dari); if (u <= 0.05 || u >= 0.95) return null; o.uc = u; const yD = T && !S.tukik ? diTebing(T, o.dari)?.atas ?? E.e : 0; o.yKe = S.tukik ? 0 : permukaan(o.medan, o.ke, T ? 99 : k); if (T && !S.tukik && !diTebing(T, o.ke, 0.3)) return null; o.puncak = (o.bayangan.y - yD * (1 - u) - o.yKe * u) / (4 * u * (1 - u)); if (o.puncak < -E6) return null;
    if (S.tukik) { const t = (X.tukik || S.tukik) + (T ? E.e + Math.min(k, 2) : k), dalam = (t - o.bayangan.y) / (4 * u * (1 - u)); if (t - dalam < 0 || dalam <= 0) return null; o.tinggi = v => t - dalam * 4 * v * (1 - v); o.tukik = t; } else o.tinggi = v => yD * (1 - v) + o.yKe * v + o.puncak * 4 * v * (1 - v); } else o.yKe = T && !S.terbang ? E.e : 0;
  if (T && !lewatTebing(o, T)) return null;
  o.bahaya = (X.bahaya || S.bahaya).map(([p, q]) => [p, q === 'inti' ? ix : q === 'ke' ? kt + 1.5 : q]).map(([p, q]) => s > 0 ? [b + p, b + q] : [b - q, b - p]).map(([p, q]) => [Math.max(-0.65 - ATURAN.arena, p), Math.min(ATURAN.arena + 0.65, q)]);
  o.daerahRaja = o.gerak ? [o.ke - ATURAN.tebas.daerah, o.ke + ATURAN.tebas.daerah] : null;   // daerah mendarat yang kecil, khusus katana
  o.bahayaKatana = o.gerak ? [...o.bahaya.filter(([p, q]) => o.ke < p || o.ke > q), o.daerahRaja] : o.bahaya;
  if (jbk) { const [p, q, t] = jbk, L = s > 0 ? [b + p, b + q] : [b - q, b - p]; o.jebakan = { kiri: L[0], kanan: L[1], batas: t, bawah: t + ATURAN.tubuhJebakan }; }
  if (bt) { const [p, q, t0, t1] = bt; o.batu = { kiri: s > 0 ? b + p : b - q, kanan: s > 0 ? b + q : b - p, bawah: t0, atas: t1 }; }
  o.terbang = !!S.terbang; if (o.tukik) { o.daerahRaja = null; o.bahayaKatana = o.bahaya; } o.sapu = !!S.sapu; if (o.sapu) { o.daerahRaja = null; o.bahayaKatana = o.bahaya; }
  if (T) o.pulau = T.filter(t => !t.atas).map(t => [t.kiri, t.kanan]);   // tebing setinggi lantai; mendarat di antaranya = jatuh ke jurang
  o.teguh = !!S.teguh; if (PULAU.includes(S.fase)) { const K = ATURAN.pulau, L = S.jatuh ? [[-K.kaki, K.kaki], [ix + 2 - K.depan, ix + 2 + K.depan]] : [[-K.kaki, K.kaki], [ix - K.depan, ix + K.belakang], ...(o.gerak && !o.terbang ? [[dr - 1.25, dr + 1.25]] : [])].sort((a, b) => a[0] - b[0]), Z = []; for (const [p, q] of L) { const e = Z[Z.length - 1]; if (e && p - e[1] < 0.75) e[1] = Math.max(e[1], q); else Z.push([p, q]); } o.pulau = Z.map(([p, q]) => s > 0 ? [b + p, b + q] : [b - q, b - p]); }
  const c = k => [bx - (s > 0 ? k[2] : -k[0]), o.bayangan.y + k[1], bx - (s > 0 ? k[0] : -k[2]), o.bayangan.y + k[3]], r = ATURAN.inti;
  o.kebal = (P.kebal || []).map(c); o.badan = P.badan.map(c); o.kotakInti = [inti[0] - r, iy - r, inti[0] + r, iy + r];
  return o;
}
/* Tebing di x, paling sedikit m kotak dari tepinya */
const diTebing = (T, x, m = 0) => T.find(t => x > t.kiri + m - 1e-6 && x < t.kanan - m + 1e-6) || null;
/* k = tinggi tebing pendekar, e = tinggi dasar serangan musuh. Musuh yang berdiri memakai tebingnya sendiri; musuh yang terbang menyesuaikan dengan pendekar. null = tidak muat */
function dasarTebing(S, P, T, b, s, [ix, dr, kt]) {
  const p = diTebing(T, b, 0.2); if (!p) return null; const k = p.atas, maks = Math.max(...S.kaki), min = Math.max(0, k - maks); if (S.terbang) return { k, e: min }; if (S.sapu && S.ke !== undefined) return { k, e: k };
  const t = S.ke === undefined ? diTebing(T, b + s * ix + s * P.inti[0], 0.6) : diTebing(T, b + s * dr, 0.6); if (!t) return null; const n = k - t.atas; if (S.ke !== undefined) return { k, e: Math.max(min, Math.min(k + 1, t.atas)) }; return n > maks || n < (S.sapu ? 0 : -1) ? null : { k, e: t.atas };
}
/* Tubuh musuh, jalur terbangnya, dan batu melayangnya tidak menembus tebing */
function lewatTebing(o, T) {
  const naik = (x, y, l) => T.every(t => x + l < t.kiri || x - l > t.kanan || y > t.atas - 0.2); if (!naik(o.bayangan.x, o.bayangan.y, 0.6)) return false;
  if (o.gerak) for (let v = 0; v <= 1.001; v += 0.05) if (!naik(o.dari + (o.ke - o.dari) * v, o.tinggi(v), 0.2)) return false;
  const B = o.medan[o.medan.length - 1]; if (o.bentuk.batu || o.S.batu && o.bentuk.batu !== null) return T.every(t => t.kanan < B.kiri || t.kiri > B.kanan || (B.bawah ? t.atas < B.bawah - 1.3 : t.atas < B.atas)); return true;
}
/* Tinggi pijakan di x: permukaan teratas yang tidak lebih tinggi dari maks */
const permukaan = (medan, x, maks = 99) => (medan || []).reduce((t, m) => x > m.kiri - 1e-6 && x < m.kanan + 1e-6 && m.atas <= maks + 1e-6 && m.atas > t ? m.atas : t, 0);
/* Senjata itu ditulis dalam bentuk puncak: staff selalu, dan semua senjata di Level 3 */
const pakaiPuncak = (w, o) => w === 'staff' || !!o && o.puncakan;
/* Ketinggian tempat berangkat: kaki pendekar, atau kristal staff di atasnya */
const tinggiAsal = (w, o) => (o.k || 0) + (ATURAN.senjata[w].tinggi || 0);
const asal = (w, o) => ATURAN.senjata[w].asal ? Math.round(o.h) + o.s * ATURAN.senjata[w].asal : o.h;
const E6 = 1e-6, dlm = (k, x, y, l = 0) => x >= k[0] - l - E6 && x <= k[2] + l + E6 && y >= k[1] - E6 && y <= k[3] + E6;
/* Jebakan gantung: pendekar menabrak dengan kepalanya, jadi batas lintasan kakinya lebih rendah dari duri; panah dan meteor hanya satu titik. */
const kenaJebakan = (o, x, y, lompat) => !!o.jebakan && x > o.jebakan.kiri - 0.01 && x < o.jebakan.kanan + 0.01 && y > (lompat ? o.jebakan.batas : o.jebakan.bawah) + E6 || kenaBatu(o, x, y, lompat);
/* Batu punya atas dan bawah. Kepala pendekar menabrak sisi bawah platform, kakinya menabrak puncaknya. */
const diBatu = (b, x, y, lompat) => x > b.kiri - 0.005 && x < b.kanan + 0.005 && y < b.atas - E6 && y > (b.bawah ? b.bawah - (lompat ? ATURAN.tubuhJebakan : 0) : -E6) + E6;
const kenaBatu = (o, x, y, lompat) => (o.medan || []).some(b => diBatu(b, x, y, lompat));
/* Akhir lintasan di medan bertingkat, dari x0 menuju x2 di lantai: { x, y (tempat berdiri), henti: tinggi saat menabrak sisi batu atau null }. Pendekar yang datang dari atas mendarat di puncak batu; panah dan meteor berhenti di sana. */
function pendaratan(medan, f, x0, d, x2, lompat) {
  for (let i = 1, x = x0, y = f(x0); ; i++) { const u = x0 + d * i * 0.01, habis = (u - x2) * d >= 0, X = habis ? x2 : u, Y = f(X), b = medan.find(b => diBatu(b, X, Y, lompat));
    if (b && y >= b.atas - 1e-3 && b.atas - Y < 0.6) return { x: X, y: b.atas, henti: lompat ? null : b.atas }; if (b) return { x, y: permukaan(medan, x, y), henti: y }; if (habis) return { x: x2, y: 0, henti: null }; x = X; y = Y; }
}
const bahayaUntuk = (o, w) => w === 'katana' ? o.bahayaKatana : o.bahaya;
/* Combo: bentuk lintasan = nilai a dan jarak kedua akarnya. Digeser, dibalik arahnya, atau memakai senjata lain tetap bentuk yang sama. */
const kunciBentuk = r => `${r.a.toFixed(3)}|${r.lebar.toFixed(1)}`;
/* Akibat satu serangan yang kena pada slot combo (Map: kunci -> { a, lebar }): 'pakai' | 'baru' | 'sama' | null. Hanya titik lemah yang mengisi; tubuh, tebasan, dan meleset tidak mengubah apa pun. */
function isiCombo(isi, r, ultimate) {
  if (ultimate) return pakaiCombo(isi, ATURAN.combo); if (r.jenis !== 'inti' || isi.size >= ATURAN.combo) return null;
  const k = kunciBentuk(r); if (isi.has(k)) return 'sama'; isi.set(k, { a: r.a, lebar: r.lebar }); return 'baru';
}
/* Hadiah QTE tebas (aturan j 2026-12-29): semua tebasan benar menambah ATURAN.tebas.combo slot, tidak melewati batas. kunci = pengenal unik QTE itu. Mengembalikan banyak slot yang bertambah. */
function hadiahCombo(isi, kunci) { let n = 0; while (n < ATURAN.tebas.combo && isi.size < ATURAN.combo) isi.set(`tebas|${kunci}|${n++}`, { tebas: true }); return n; }
/* Memakai n slot, yang paling lama terisi lebih dulu; null bila isinya kurang. ULTIMATE memakai semuanya. */
function pakaiCombo(isi, n) { if (isi.size < n) return null; for (const k of [...isi.keys()].slice(0, n)) isi.delete(k); return 'pakai'; }
const dalamBahaya = (o, x, w) => bahayaUntuk(o, w).some(([p, q]) => x > p - 0.05 && x < q + 0.05);

/* Sapuan lantai: lolos hanya dengan melompat cukup tinggi, di mana pun pendekar mendarat. Titik lemah tidak menghentikannya karena gelombangnya sudah dilepas. */
const BUNTU = ['penghalang', 'perisai', 'tersangkut'];   // lompatan yang berhenti di tengah jalan: pendekar kembali ke tempat berangkat
const kenaSapu = (o, r) => !!o.sapu && !(r.lompat && !BUNTU.includes(r.jenis) && r.puncak[1] >= (r.k || 0) + ATURAN.sapu.tinggi - 1e-6);
/* Tempat jatuh setelah terpental: menjauhi raja (xr). Bila itu membawanya menjauh dari Origin Stone melewati dekatOrigin, ia terlempar melewati raja dan jatuh 2 kotak di belakangnya. Selalu bilangan bulat.
   Jadi hanya lompatan pendekar sendiri yang bisa membawanya jauh. */
function tempatPental(x, xr, s) { const d = Math.sign(x - xr) || -s, t = Math.round(x) + d * ATURAN.pental; const B = Math.floor(ATURAN.arena); return Math.abs(t) <= ATURAN.dekatOrigin || Math.abs(t) < Math.abs(x) ? t : Math.max(-B, Math.min(B, Math.round(x - d * Math.max(ATURAN.pental, Math.abs(x - xr) + 2)))); }
/* Tujuan dorongan (j): mencegah persamaan dengan akar yang sama dipakai berulang kali. jejakAkar = yang perlu diingat dari satu persamaan: kedua akarnya, dan tempat ia setinggi ORB (tempat berangkat staff). */
function jejakAkar(r) { const [p, q] = r.puncak, di = y => { const v = (y - q) / r.a; return v >= 0 ? [p - Math.sqrt(v), p + Math.sqrt(v)] : []; }; return { akar: di(0), orb: di(ATURAN.senjata.staff.tinggi), apq: [r.a, p, q] }; }
/* Persamaan lama itu masih bisa berangkat bila pendekar berdiri di t, ke arah mana pun ia menghadap */
const bisaDiulang = (e, t, boleh, k = null) => k !== null ? boleh.some(w => { const [a, p, q] = e.apq, W = ATURAN.senjata[w]; return [1, -1].some(d => Math.abs(a * (t + d * W.asal - p) ** 2 + q - k - (W.tinggi || 0)) <= ATURAN.tolAwal + E6); }) : boleh.some(w => { const n = ATURAN.senjata[w].asal; return (w === 'staff' ? e.orb : e.akar).some(x => Math.abs(Math.abs(x - t) - n) <= ATURAN.tolAwal + E6); });
/* Persamaan lama e (jejakAkar) ditulis lagi tanpa diubah: masih mengenai titik lemah di situasi o? Hanya untuk medan bertingkat, tempat semua senjata memakai bentuk puncak. */
const masihKena = (e, o, boleh) => boleh.some(w => { const r = nilai(e.apq, w, o); return !r.gagal && r.jenis === 'inti'; });
/* Ketinggian pijakan yang dicoba untuk serangan ini, urut dari yang paling baik. k = ketinggian sekarang (null bila pendekar tidak di atas pijakan), umur = sudah berapa giliran di situ, lama = jejakAkar() serangan sebelumnya.
   Ketinggian yang membuat persamaan lama bisa dipakai lagi diletakkan paling belakang. */
function pilihKaki(id, k, umur, x, lama, boleh, acak = Math.random) {
  const L = SERANGAN[id].kaki || [0]; return L.map(n => ({ n, nilai: lama.reduce((v, e, i) => v + (bisaDiulang(e, x, boleh, n) ? 10 - i : 0), 0) + (n === k ? umur < ATURAN.pijakan.tiap ? -1 : 3 : 0) + acak() * 0.5 })).sort((a, b) => a.nilai - b.nilai).map(l => l.n);
}
/* Reaksi marah boss di fase itu: { n: banyak satuan, d: arah (-1 kiri, 1 kanan), ke: tempat baru pendekar, boss: tempat boss saat marah, pindah: boss berpindah sisi dulu }; null bila musuh ini tidak punya.
   lama = jejakAkar() serangan yang mengenai titik lemah, terbaru di depan. Tempat yang membuat persamaan terbaru bisa dipakai lagi dihindari, lalu yang membuat persamaan sebelumnya bisa dipakai lagi.
   Seperti terpental, dorongannya tidak membawa pendekar menjauh melewati dekatOrigin. Bila arah biasanya tidak punya tempat yang baik, boss berpindah ke sisi lain dulu. */
function dorongMarah(fase, x, xr, s, lama = [], boleh = Object.keys(ATURAN.senjata), acak = Math.random, tiru = fase, tinggi = null, T = null) {   // tiru = fase boss yang reaksinya ditiru (Echo)
  const K = ATURAN.marah, M = K[tiru]; if (!M) return null; const semua = bertingkat(fase) ? [...new Set(URUTAN[fase].flatMap(id => SERANGAN[id].kaki))] : [null];   // ketinggian yang mungkin di giliran berikutnya; null = berdiri di akar
  const jauh = Math.sign(x - xr) || -s, B = Math.floor(ATURAN.arena), biasa = M.arah === 'jauh' ? jauh : -jauh, L = [];
  const asal_ = T && diTebing(T, x), maks = T ? Math.max(M.satuan[1], K.lempar) : M.satuan[1];
  for (const d of [-1, 1]) for (let n = M.satuan[0]; n <= maks; n++) { const t = x + d * n; if (tinggi && tinggi(t) === null || Math.abs(t) > B || Math.abs(t) > ATURAN.dekatOrigin && Math.abs(t) >= Math.abs(x)) continue; const tetap = T && diTebing(T, t) === asal_; if (tetap && n > M.satuan[1]) continue;
    const pindah = M.arah !== 'acak' && (d !== biasa || M.arah === 'dekat' && n > Math.abs(x - xr) - 1);   // yang tertarik berhenti sebelum menyentuh boss
    L.push({ d, n, pindah, nilai: lama.reduce((v, e, i, _, kaki = tinggi ? [tinggi(t)] : semua) => v + kaki.filter(k => bisaDiulang(e, t, boleh, k)).length / kaki.length * (i ? 1 : 100), 0) + (pindah ? 10 : 0) + (tetap ? 1000 : 0) + (T && Math.abs(t - xr) < K.sela ? 500 : 0) }); }
  if (!L.length) return null; const min = Math.min(...L.map(l => l.nilai)), C = L.filter(l => l.nilai === min), { d, n, pindah } = C[Math.min(C.length - 1, Math.floor(acak() * C.length))];
  /* Twin Gust: jumlah kedua hembusan = d * n; keduanya bilangan bulat, tidak nol, dan tidak melewati tepi arena */
  let dua = null; if (M.dua) { const A = []; for (let i = -M.tiap; i <= M.tiap; i++) { const j = d * n - i; if (i && j && Math.abs(j) <= M.tiap && Math.abs(x + i) <= B) A.push([i, j]); } dua = A[Math.min(A.length - 1, Math.floor(acak() * A.length))]; }
  return { nama: M.nama, n, d, dua, ke: x + d * n, pindah, lain: !!T && diTebing(T, x + d * n) !== asal_, boss: pindah ? Math.max(-B, Math.min(B, x + (M.arah === 'dekat' ? d : -d) * K.jarak)) : xr };
}
const tertimpa = (o, x) => !!o.daerahRaja && x > o.daerahRaja[0] - E6 && x < o.daerahRaja[1] + E6, dekatRaja = (o, x) => !o.terbang && !tertimpa(o, x) && Math.abs(x - o.ke) <= ATURAN.tebas.dekat + E6;
/* Garis panah penanda: tempat ia menembus tubuh raja sebelum raja bergerak, atau null bila tidak melewatinya. */
function penanda(o) {
  const z = letakRaja(o, -1), B = kotakRaja(o, z), x0 = o.h, y0 = (o.k || 0) + 1, [x1, y1] = o.inti;
  for (let u = 0; u <= 1; u += 0.005) { const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u; if (B.some(b => dlm(b, x, y))) return { u, x, y }; } return null;
}
const kotakRaja = (o, z, bagian = 'badan') => (_P[z.pose][bagian] || []).map(b => [z.x + (o.s > 0 ? -b[2] : b[0]), z.y + b[1], z.x + (o.s > 0 ? -b[0] : b[2]), z.y + b[3]]);
/* Nilai satu serangan. Katana dan crossbow: [a, p, q] berarti y = a(x - p)(x - q), salah satu akarnya tempat berangkat.
   Staff: [a, p, q] berarti y = a(x - p)^2 + q, dan lintasannya sebaiknya melewati ORB; bila tidak, ORB dibuat di akar persamaannya, di sisi pendekar (kecil = damage kecil, aturan j). aksi 'charge' = pendekar melompat dari kakinya memakai persamaan staff tanpa menyerang.
   gagal: 'nol' | 'asal' | 'lembah' | 'arena'  -> tidak berangkat, giliran tidak terpakai
   jenis: 'inti' | 'badan' | 'lintas' (staff, di luar puncak) | 'tebas' (katana mendarat di dekat raja) | 'penghalang' | 'perisai' (tertahan sebelum menyentuh tubuh) | 'lewat' | 'charge' | 'tersangkut' */
const diPulau = (o, x) => o.pulau.some(([p, q]) => x > p - 0.01 && x < q + 0.01);
function nilai([a, p, q], w, o, aksi = 'serang') {
  const st = w === 'staff', bp = pakaiPuncak(w, o), k = o.k || 0; let x0 = aksi === 'charge' ? o.h : asal(w, o); const yAwal = aksi === 'charge' ? k : tinggiAsal(w, o), f = bp ? x => a * (x - p) ** 2 + q : x => a * (x - p) * (x - q), T = ATURAN.tolAwal, W = ATURAN.senjata[w];
  if (!a) return { gagal: 'nol', x0 }; if (a > 0 && aksi === 'serang') return nilaiLembah([a, p, q], w, o);
  const diP = Math.abs(p - x0) <= T, diQ = Math.abs(q - x0) <= T;
  if (bp && !st && Math.abs(f(x0) - yAwal) > T) return { gagal: 'asal', x0, y0: f(x0), yAwal };
  if (bp && (!st || aksi === 'charge') && diP) return { gagal: 'nol', x0 };   // puncak tepat di atas tempat berangkat: tidak ada parabola yang memuat keduanya
  const kecil = st && aksi !== 'charge' && (diP || Math.abs(f(x0) - yAwal) > T), xk = x0;
  if (kecil) { if (a > 0) return { gagal: 'lembah', x0 }; if (q <= 0.05) return { gagal: 'akar', x0 }; x0 = p - (diP ? o.s : Math.sign(p - x0)) * Math.sqrt(-q / a); }   // ORB pindah ke akar yang lebih dulu dilewati
  else if (bp ? Math.abs(f(x0) - yAwal) > T : !diP && !diQ) return { gagal: 'asal', x0, y0: f(x0), yAwal };
  let x2 = bp ? p + Math.sign(p - x0) * Math.sqrt(Math.max(0, -q / a)) : diP ? q : p; if (a > 0) return { gagal: 'lembah', x0, x2 }; if (Math.abs(x2 - x0) < 0.25) return { gagal: 'nol', x0, x2 };
  const lompat = w === 'katana' || aksi === 'charge'; if (lompat && Math.abs(x2) > ATURAN.arena) return { gagal: 'arena', x0, x2 };
  const d = x2 > x0 ? 1 : -1, lebar = o.puncakan ? 2 * Math.abs(p - x0) : Math.abs(x2 - (st ? 2 * p - x2 : x0)), M = o.puncakan ? pendaratan(kecil ? o.medan.filter(m => !m.pijak) : o.medan, f, x0, d, x2, lompat) : null; if (M) x2 = M.x; const pun = bp ? [p, q] : [(x0 + x2) / 2, f((x0 + x2) / 2)], akhir = x2;
  const hasil = { a, lebar, x0, y0: kecil ? 0 : yAwal, y2: M ? M.y : 0, k, kecil, xk, yk: f(xk), x2, d, f, puncak: pun, lompat, akhir, jenis: 'lewat', x: akhir, y: f(akhir) }, N = Math.ceil(Math.abs(akhir - x0) / 0.01);
  hasil.hijau = w === 'katana' && lompat && aksi !== 'charge' && dekatRaja(o, x2) && Math.abs(hasil.y2 - o.yKe) < 0.6;   // mendarat di daerah hijau selalu membuka QTE tebas, juga setelah kena di udara
  if (lompat && o.pulau && !hasil.y2 && !diPulau(o, x2)) { hasil.lava = true; hasil.hijau = false; }   // akar keduanya di antara dua pulau
  const badan = l => (x, y) => o.badan.some(k => dlm(k, x, y, l));
  const puncakKena = w !== 'staff' || aksi === 'charge' ? null : dlm(o.kotakInti, ...pun) ? 'inti' : o.badan.some(k => dlm([k[0], k[1] - W.jangkau, k[2], k[3] + W.jangkau], ...pun, W.jangkau)) ? 'badan' : null;
  for (let i = 1, kena = null; i <= N; i++) {
    const x = i === N ? akhir : x0 + d * i * 0.01, y = f(x), h = j => Object.assign(hasil, { jenis: j, x, y });
    if (!kena && (o.medan ? i === N && M.henti !== null : kenaJebakan(o, x, y, lompat))) return Object.assign(h('penghalang'), { akhir: x });
    if (kena && o.teguh && o.kebal.some(k => dlm(k, x, y))) return Object.assign(hasil, { jenis: 'badan', x: kena[0], y: kena[1] });
    if (!kena && o.kebal.some(k => dlm(k, x, y))) return Object.assign(h(aksi === 'charge' ? 'tersangkut' : 'perisai'), { akhir: x });
    if (aksi === 'charge') { if (badan(0)(x, y)) return Object.assign(h('tersangkut'), { akhir: x }); if (i === N) return h('charge'); continue; }
    if (w === 'staff') {   // puncak di raja: bola meledak di puncaknya; bila tidak, ia meledak saat menyentuh tubuh
      if (puncakKena && (x - pun[0]) * d >= -E6) return Object.assign(hasil, { jenis: puncakKena, x: pun[0], y: pun[1], akhir: pun[0] });
      if (!puncakKena && badan(0)(x, y)) return Object.assign(h('lintas'), { akhir: x }); continue; }
    if (dlm(o.kotakInti, x, y)) return h('inti');
    if (!kena && badan(W.jangkau)(x, y)) kena = [x, y];
    if (i === N && kena) return Object.assign(hasil, { jenis: 'badan', x: kena[0], y: kena[1] });
  }
  if (hasil.hijau) hasil.jenis = 'tebas';
  return hasil;
}
/* BENTUK UMUM [a, b, c] = ax^2 + bx + c (permintaan j, ketiga senjata). keUmum menjabarkan bentuk senjata; nilaiUmum mengembalikannya ke bentuk senjata lalu menilainya dengan nilai(), jadi tidak ada aturan kena yang berbeda. */
const keUmum = ([a, p, q], w, o) => (pakaiPuncak(w, o) ? [a, -2 * a * p, a * p * p + q] : [a, -a * (p + q), a * p * q]).map(v => Math.round(v * 1e9) / 1e9 + 0);
function nilaiUmum([a, b, c], w, o, aksi = 'serang') {
  if (!a) return { gagal: 'nol', x0: aksi === 'charge' ? o.h : asal(w, o) }; if (pakaiPuncak(w, o)) return nilai([a, -b / 2 / a, c - b * b / 4 / a], w, o, aksi);
  const x0 = asal(w, o), y0 = a * x0 * x0 + b * x0 + c; return Math.abs(y0) > ATURAN.tolAwal ? { gagal: 'asal', x0, y0, yAwal: 0, a, lembah: a > 0 && aksi === 'serang' } : nilai([a, x0, -b / a - x0], w, o, aksi);
}
/* Lama serangan (ms) mengikuti tinggi puncak seperti benda jatuh; mendatar bergerak dengan laju tetap. waktuKontak = saat menyentuh bayangan. */
function waktu(r, w) {
  const L = Math.abs(r.x2 - r.x0) || 1e-6, D = (420 + 480 * Math.sqrt(Math.min(9, r.puncak[1]))) * ATURAN.senjata[w].tempo;
  return { total: D, di: x => D * Math.abs(x - r.x0) / L };
}
/* Letak raja t ms setelah ia mulai bergerak. Di waktu kontaknya ia tepat berada di bayangan. */
const LAMA = { boneka: 300, rain: 500, step: 800, low: 500, sweep: 500, ambush: 1100, rush: 950, wave: 500, orb: 500, grave: 1150, diving: 500, storm: 500, swoop: 1050,
   feather: 500, strike: 1350, shelter: 500, talon: 1250, gust: 500, sky: 1150, boulder: 950, peak: 500, tremor: 500, summit: 1450, barrier: 500, rockstorm: 500, penutup: 500,
   pounce: 1050, dash: 1250, howl: 500, bash: 1100, halfmoon: 500, moonfall: 1100, leap: 1150, volley: 760, lunge: 980, crusher: 820, mark: 500, crescent: 500 };
Object.assign(LAMA, { ember: 500, crater: 1150, burst: 500, dragon: 1350, embers: 500, lash: 1000, breath: 500, claw: 500, eruption: 500, skyfall: 1500 }); for (const id in SERANGAN) if (SERANGAN[id].asli) LAMA[id] = LAMA[SERANGAN[id].asli];
const lamaGerak = o => LAMA[o.id] * (ATURAN.tempo[o.bentuk.tempo]?.lama || 1), waktuRaja = o => o.gerak ? lamaGerak(o) * o.uc : LAMA[o.id];
function letakRaja(o, t) {
  const B = o.bayangan, id = o.S.asli || o.id; if (o.S.jatuh) { const u = Math.max(0, Math.min(1, t / LAMA[id])); return { x: B.x, y: B.y + o.S.jatuh * (1 - u * u), pose: B.pose }; }   // jatuh lurus, tiba di bayangannya saat kontak
  if (!o.gerak) return { x: B.x, y: B.y, pose: B.pose };   // raja yang diam sudah memakai pose kontaknya, jadi kotaknya cocok sejak awal
  const u = Math.max(0, Math.min(1, t / lamaGerak(o))), x = o.dari + (o.ke - o.dari) * u, y = o.tinggi(u), d = Math.abs(u - o.uc) * lamaGerak(o);
  const mulai = { step: 'archer-darat', ambush: 'goblin-siaga', rush: 'goblin-siaga', grave: 'shaman-siaga', swoop: 'shaman-terbang',  pounce: 'wolf-ancang', dash: 'wolf-ancang', bash: 'guard-siaga', moonfall: 'guard-tancap', leap: 'xbow-jongkok', volley: 'xbow-siaga', lunge: 'terjang-0', crusher: 'hantam-0' }[id] || o.S.mulai, usai = { step: 'archer-darat', ambush: 'goblin-bacok', rush: 'goblin-bacok', grave: 'shaman-hantam', swoop: 'shaman-siaga',  pounce: 'wolf-darat', dash: 'wolf-siaga', bash: 'guard-dorong', moonfall: 'guard-tancap', leap: 'xbow-siaga', volley: 'xbow-siaga', lunge: 'terjang-3', crusher: 'hantam-2' }[id] || o.S.usai;
  if (t <= 0) return { x, y: o.tinggi(0), pose: mulai }; if (u >= 1) return { x, y: o.tinggi(1), pose: usai === 'terjang-3' ? 'darat-0' : usai };
  if (id === 'lunge') return { x, y, pose: d < 150 ? 'terjang-2' : u < o.uc ? 'terjang-1' : 'terjang-3' };
  if (o.S.laju) return { x, y, pose: d < 150 ? B.pose : o.S.laju[+(u > o.uc)] };
  return { x, y, pose: B.pose };
}
/* Selaraskan serangan dengan gerakan raja: keduanya diberangkatkan supaya bertemu di bayangan pada saat yang sama (kontak).
   Lintasan yang meleset dari bayangan tetapi menyentuh raja yang sedang bergerak dihitung kena tubuh (serempet), supaya yang terlihat = yang dinilai. */
function jadwal(r, w, o) {
  if (r.jenis === 'tebas') return jadwalTebas(r, w, o);
  const c = waktu(r, w), kena = ['inti', 'badan', 'lintas'].includes(r.jenis), lewat = (o.inti[0] - r.x0) * r.d > 0 && (r.akhir - o.inti[0]) * r.d > 0;
  if (r.jenis === 'perisai') r.hijau = false;
  const xs = kena ? r.x : lewat ? o.inti[0] : r.akhir, tk = c.di(xs), tr = waktuRaja(o), kontak = Math.max(tk, tr), j = { mulai: kontak - tk, raja: kontak - tr, kontak, lama: c.total, sampai: kontak - tk + c.di(r.akhir) };
  if (r.jenis === 'lewat' && w !== 'staff') for (let t = 0; t < c.di(r.akhir); t += 8) {
    const x = r.x0 + r.d * Math.abs(r.x2 - r.x0) * t / c.total, y = r.f(x), z = letakRaja(o, j.mulai + t - j.raja), s = o.s;
    if (kotakRaja(o, z, 'kebal').some(k => dlm(k, x, y))) { Object.assign(r, { jenis: 'perisai', hijau: false, x, y, akhir: x }); j.kontak = j.mulai + t; break; }
    if (_P[z.pose].badan.some(b => dlm([z.x + (s > 0 ? -b[2] : b[0]) + 0.15, z.y + b[1] + 0.15, z.x + (s > 0 ? -b[0] : b[2]) - 0.15, z.y + b[3] - 0.15], x, y))) { Object.assign(r, { jenis: 'badan', serempet: true, x, y }); j.kontak = j.mulai + t; break; }
  }
  return j;
}
/* Tebas: pendekar dan raja mendarat hampir bersamaan. Selisihnya dipilih supaya keduanya tidak bersentuhan di udara; bila tidak ada, serangan dihitung kena tubuh. */
function jadwalTebas(r, w, o) {
  const c = waktu(r, w), tr = o.gerak ? lamaGerak(o) : 0; let awal = null;
  for (const g of o.gerak ? [80, 0, 160, -100, 240, -200, 350, -300, 500, -450, 700] : [0]) {   // g = pendekar mendarat sekian ms setelah raja
    const m = Math.max(0, tr + g - c.total), raja = Math.max(0, c.total - tr - g), j = { mulai: m, raja, sampai: m + c.total, lama: c.total }; j.kontak = Math.max(j.sampai, raja + tr); let sentuh = null;
    for (let t = 0; t < c.total && o.gerak; t += 12) { const x = r.x0 + r.d * Math.abs(r.x2 - r.x0) * t / c.total, y = r.f(x), z = letakRaja(o, m + t - raja); if (kotakRaja(o, z, 'kebal').some(k => dlm(k, x, y))) { sentuh = { t: m + t, x, y, perisai: true }; break; } if (kotakRaja(o, z).some(b => dlm([b[0] + 0.15, b[1] + 0.15, b[2] - 0.15, b[3] - 0.15], x, y))) { sentuh = { t: m + t, x, y }; break; } }
    if (!sentuh) return j; awal ||= [j, sentuh];
  }
  const [j, k] = awal; Object.assign(r, k.perisai ? { jenis: 'perisai', hijau: false, x: k.x, y: k.y, akhir: k.x } : { jenis: 'badan', serempet: true, x: k.x, y: k.y }); j.kontak = k.t; return j;
}
/* Nilai a yang wajar untuk siswa; dipakai uji dan saat game mengisikan nilai. */
const NILAI_A = [[1, 12], [1, 8], [1, 6], [1, 5], [1, 4], [1, 3], [2, 5], [1, 2], [3, 5], [2, 3], [3, 4], [1, 1], [4, 3], [3, 2], [2, 1], [3, 1]];
/* Soal terpandu: buka 'a' (dua akar diberikan) atau 'x2' (a diberikan). Dicari sendiri dari situasinya, jadi tidak ada soal yang ditulis tangan. */
function pandu(o, w, buka, jauh = 4) {
  if (pakaiPuncak(w, o)) return panduPuncak(o, w); const x0 = asal(w, o), J = jauh, B = Math.floor(ATURAN.arena), L = []; for (let x = Math.max(-B, o.h - J - 2); x <= Math.min(B, o.h + J + 2); x++) if (Math.abs(x - x0) >= 2) L.push(x);
  const calon = buka === 'a' ? L.map(q => ({ q, n: NILAI_A.map(([m, n]) => nilai([-m / n, x0, q], w, o)) })) : NILAI_A.filter(([m, n]) => n < 5).map(A => ({ A, n: L.map(q => nilai([-A[0] / A[1], x0, q], w, o)) }));
  let best = null; for (const c of calon) { const k = c.n.filter(r => r.jenis === 'inti').length, b = c.n.filter(r => r.jenis === 'badan').length, n = c.n.length; if (!(k + b)) continue;
    const skor = (k ? 2 : 0) - Math.abs((k + b) / n - 0.35) * 3 - (c.A ? (c.A[1] > 1 ? 0 : 0.2) + c.A[0] * 0.15 : 0); if (!best || skor > best.skor) best = { ...c, skor, k, b }; }
  return best && best.k || jauh >= 5 ? best : pandu(o, w, buka, 5) || best;
}
/* Nilai a yang membuat titik puncak (xp, yp) melewati (x0, y0), sebagai [pembilang, penyebut] paling sederhana; null bila tidak muat di isian dua angka. */
function aPuncak(xp, yp, x0, y0) { const v = (yp - y0) / (xp - x0) ** 2; if (!(v > 0 && v < 99)) return null; for (let n = 1; n <= 99; n++) if (Math.abs(v * n - Math.round(v * n)) < 1e-7) return Math.round(v * n) < 100 ? [Math.round(v * n), n] : null; return null; }
const NILAI_YP = [1, 1.25, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6];
/* Tinggi puncak yang wajar dicoba dari ketinggian y0 */
const pilihanYp = y0 => y0 ? [y0 + 0.25, ...NILAI_YP.filter(y => y > y0 + 0.3), ...(y0 > 1 ? [y0 + 5] : [])] : NILAI_YP;
/* Soal terpandu bentuk puncak: satu titik puncak yang kena (titik lemah bila bisa) dengan nilai a yang sederhana. */
function panduPuncak(o, w) {
  const x0 = asal(w, o), y0 = tinggiAsal(w, o); let best = null;
  for (let xp = o.h - 7; xp <= o.h + 7; xp++) for (const yp of o.puncakan ? pilihanYp(y0) : NILAI_YP) { const A = xp === x0 ? null : aPuncak(xp, yp, x0, y0); if (!A || o.puncakan && A[1] > 50) continue; const { jenis: j, lava } = nilai([-A[0] / A[1], xp, yp], w, o); if (lava && o.tebing || j !== 'inti' && j !== 'badan') continue;
    const k = +(j === 'inti'), skor = k * 100 - (xp === o.inti[0] && yp === o.inti[1] ? 0 : 10) - A[1] - A[0] * 0.5 - (Number.isInteger(yp) ? 0 : 2) - Math.abs(xp - o.inti[0]) * 3; if (!best || skor > best.skor) best = { xp, yp, A, skor, k, b: 1 - k }; }
  return best;
}
/* Situasi adil: ketiga senjata punya jawaban sederhana yang mengenai titik lemah. Situasi lain tidak dipakai. */
const adil = (o, boleh = ['katana', 'crossbow', 'staff']) => !!o && boleh.every(w => { const p = pandu(o, w, 'x2'); return p?.k > 0 || w === 'staff' && (o.kebal.length > 0 || !!o.batu && !o.batu.bawah || o.inti[1] <= tinggiAsal('staff', o)) && p?.b > 0; });   // titik lemah di balik perisai, di balik bukit, atau tidak lebih tinggi dari ORB: titik puncak staff cukup mengenai tubuh
/* VARIASI BENTUK SERANGAN. inti[v] = [jarak, tinggi, dari, ke, { jebakan, bahaya: pengganti milik serangannya, tipu: jarak tempat raja berpura-pura, tempo: 'tunda' | 'cepat', kata: penjelasan }].
   Bentuk berikutnya diutamakan yang tidak bisa dikenai lintasan yang mengenai bentuk sebelumnya; hanya bergantung pada musuhnya, bukan pada jawaban siswa. */
const LINTASAN = {}; function lintasanInti(id, v, boleh) {   // semua lintasan wajar (relatif terhadap pendekar) yang mengenai titik lemah bentuk ini
  const k = [id, v, boleh].join('|'); if (LINTASAN[k]) return LINTASAN[k]; const kk = SERANGAN[id].kaki, o = situasi(id, 0, 1, v, null, kk ? kk.includes(1) ? 1 : kk[0] : 0), K = new Set(); if (!o) return LINTASAN[k] = K;
  for (const w of boleh) { const x0 = asal(w, o); const y0 = tinggiAsal(w, o); for (let d = 1; d <= 10; d += 0.5) if (pakaiPuncak(w, o)) for (const yp of NILAI_YP) { if (yp > y0 && nilai([-(yp - y0) / (d * d), x0 + d, yp], w, o).jenis === 'inti') K.add([w, yp, d].join()); }
    else for (const [m, n] of NILAI_A) if (nilai([-m / n, x0, x0 + d], w, o).jenis === 'inti') K.add([w, m, n, d].join()); }
  return LINTASAN[k] = K; }
const SAMA = {}; function samaBanyak(a, b, boleh) { const k = [a, b, boleh].join('|'); if (k in SAMA) return SAMA[k]; const K = lintasanInti(...b, boleh); let n = 0; for (const l of lintasanInti(...a, boleh)) if (K.has(l)) n++; return SAMA[k] = n; }
/* jejak = { lalu: [bentuk terakhir, bentuk sebelumnya], pakai: { 'id/v': berapa kali muncul } }; kosongkan tiap lawan atau fase baru.
   Bentuk yang berbagi banyak lintasan dengan dua bentuk terakhir, atau yang sudah sering muncul, lebih jarang terpilih. Tetap acak supaya urutannya tidak bisa dihafal. */
const jejakBaru = () => ({ lalu: [], pakai: {} });
function pilihBentuk(id, daftar, boleh, jejak, acak = Math.random) {   // daftar = nomor bentuk yang muat; mengembalikan salah satunya
  const [a, b] = jejak.lalu, n = v => jejak.pakai[id + '/' + v] || 0, W = daftar.map(v => 1 / (1 + (a ? samaBanyak(a, [id, v], boleh) : 0) + (b ? samaBanyak(b, [id, v], boleh) : 0) / 2) ** 1.5 / (1 + n(v)));
  let r = acak() * W.reduce((x, y) => x + y, 0), i = 0; while (i < W.length - 1 && (r -= W[i]) > 0) i++; const v = daftar[i]; jejak.pakai[id + '/' + v] = n(v) + 1; jejak.lalu = [[id, v], ...(a ? [a] : [])]; return v; }
/* SKALA ORIGIN STONE (Level 4). Semua aturan kena dihitung dalam KOTAK; siswa membaca dan menulis dalam SATUAN: X = sx(x - ox), Y = sy(y - oy). Level lain memakai SKALA1, jadi tidak berubah.
   Persamaan selalu tiga angka: bentuk 'umum' [a, b, c], 'puncak' [a, xp, yp], atau 'akar' [a, x1, x2]. */
const SKALA1 = { sx: 1, sy: 1, ox: 0, oy: 0 }, rapi = v => Math.round(v * 1e9) / 1e9 + 0;
function keKotak([a, p, q], bentuk, K) { if (K === SKALA1) return [a, p, q]; const { sx, sy, ox, oy } = K, A = a * sx * sx / sy; return (bentuk === 'umum' ? [A, -2 * A * ox + p * sx / sy, oy + A * ox * ox - p * sx * ox / sy + q / sy] : bentuk === 'puncak' ? [A, p / sx + ox, q / sy + oy] : [A, p / sx + ox, q / sx + ox]).map(rapi); }
function keSatuan([A, p, q], bentuk, K) { if (K === SKALA1) return [A, p, q]; const { sx, sy, ox, oy } = K, a = A * sy / sx / sx; return (bentuk === 'umum' ? [a, (2 * A * ox + p) * sy / sx, (A * ox * ox + p * ox + q - oy) * sy] : bentuk === 'puncak' ? [a, (p - ox) * sx, (q - oy) * sy] : [a, (p - ox) * sx, (q - ox) * sx]).map(rapi); }
/* Persamaan wajar (dalam kotak, bentuk asal senjatanya) yang mengenai titik lemah dan mendarat di pulau; untuk staff yang tidak bisa berpuncak di titik lemah: di tubuh. Dihitung sekali per bentuk serangan, relatif terhadap kaki pendekar. */
const YP4 = [...new Set([...Array(26)].flatMap((_, i) => [(i + 1) / 4, (i + 1) / 3]).filter(v => v <= 6.5))], JAWAB = {};
function jawaban(o, w) {
  const b = Math.round(o.h), T = o.tebing && o.tebing.map(t => o.s > 0 ? { kiri: rapi(t.kiri - b), kanan: rapi(t.kanan - b), atas: t.atas } : { kiri: rapi(b - t.kanan), kanan: rapi(b - t.kiri), atas: t.atas }), kunci = [o.id, o.v, o.k, w, T ? T.map(t => [t.kiri, t.kanan, t.atas]).join() : ''].join('|'), geser = ([a, p, q]) => pakaiPuncak(w, o) ? [a, b + o.s * p, q] : [a, b + o.s * p, b + o.s * q];
  if (!JAWAB[kunci]) { const z = situasi(o.id, 0, 1, o.v, null, o.k, T); if (!z) return JAWAB[kunci] = []; const x0 = asal(w, z), y0 = tinggiAsal(w, z), [ix, iy] = z.inti, L = [], kena = P => { if (!pakaiPuncak(w, z)) return true; const [a, p, q] = P, f = x => a * (x - p) ** 2 + q, [u, t, U, t1] = z.kotakInti; if (w === 'staff') return p > u - E6 && p < U + E6 && q > t - E6 && q < t1 + E6; const F = [f(u), f(U), ...(p > u && p < U ? [q] : [])]; return Math.max(...F) > t - 0.01 && Math.min(...F) < t1 + 0.01; }, uji = P => { const r = nilai(P, w, z); if (!r.gagal && !r.lava && !r.kecil && (r.jenis === 'inti' || w === 'staff' && r.jenis === 'badan')) L.push([P, r.jenis]); };
    if (pakaiPuncak(w, z)) for (const cepat of w === 'staff' ? [true, false] : [true]) { if (!cepat && L.length) break; for (let xp = -9; xp <= 9; xp++) if (xp !== x0) for (const yp of YP4) if (yp > y0 + 0.2) { const P = [-(yp - y0) / (xp - x0) ** 2, xp, yp]; if (!cepat || kena(P)) uji(P); } }
    else for (let q = x0 + 2; q <= x0 + 10; q++) { const v = (ix - x0) * (q - ix), A = new Set(NILAI_A.map(([m, n]) => m / n)); if (v > 0) A.add(iy / v); for (const a of A) uji([-a, x0, q]); }
    JAWAB[kunci] = L.some(l => l[1] === 'inti') ? L.filter(l => l[1] === 'inti') : L; }
  return JAWAB[kunci].map(([P]) => geser(P));
}
/* Bentuk umum yang wajar ditulis: a berpenyebut paling besar penyebut.a, sedangkan b dan c sampai penyebut senjatanya */
const penyebut = (v, m) => { for (let n = 1; n <= m; n++) if (Math.abs(v * n - Math.round(v * n)) < 1e-6) return n; return 0; };
/* Jawaban yang bentuk umumnya wajar pada skala K, paling sederhana di depan (pecahan dihitung lebih berat) */
function jawabanBulat(o, w, K) {
  const Z = ATURAN.skala, B = pakaiPuncak(w, o) ? 'puncak' : 'akar', L = []; for (const P of jawaban(o, w)) { const U = keSatuan(keUmum(P, w, o), 'umum', K), n = U.map((v, i) => Math.abs(v) <= Z.maks[i] ? penyebut(v, i ? Z.penyebut[w] : Z.penyebut.a) : 0); if (n.every(Boolean)) L.push({ P, U: U.map((v, i) => Math.round(v * n[i]) / n[i]), asal: keSatuan(P, B, K), berat: Math.abs(U[0]) * 4 + Math.abs(U[1]) + Math.abs(U[2]) / 4 + (n[0] > 1 ? 20 : 0) + 6 * n.filter((x, i) => i && x > 1).length + n[0] }); }
  return L.sort((a, b) => a.berat - b.berat).filter((l, i) => i > 5 || !['lava', 'gagal'].some(k => nilai(l.P, w, o)[k]));
}
/* Letak titik asal: di wujud naga sumbu x naik (Axis Lift), di wujud berserk Origin Stone ada di dada Ren */
const titikAsal4 = (o, oy) => o.S.fase === 'naga' ? { ox: 0, oy } : o.S.fase === 'berserk' ? { ox: Math.round(o.bayangan.x), oy: 2 } : { ox: 0, oy: 0 };
/* Skala K bisa dipakai bila senjata yang dipegang punya jawaban wajar, dan paling sedikit `cukup` senjata punya. Senjata sisanya boleh lebih sulit (aturan j). */
const muatSkala = (o, boleh, K, pegang) => (!pegang || !!jawabanBulat(o, pegang, K)[0]) && boleh.filter(w => jawabanBulat(o, w, K)[0]).length >= Math.min(boleh.length, ATURAN.skala.cukup);
/* Skala acak untuk giliran ini. daftar = bentuk serangan yang mungkin. Tiap nilai sx yang bisa dipakai berpeluang sama, lalu tiap sy; skala yang persis sama tidak muncul dua kali beruntun.
   Hasilnya { K, muat } dengan muat = bentuk serangan yang cocok, atau null. */
function pilihSkala(daftar, boleh, lama, pegang = null, acak = Math.random) {
  const Z = ATURAN.skala, ac = L => L[Math.min(L.length - 1, Math.floor(acak() * L.length))], kocok = L => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = Math.min(i, Math.floor(acak() * (i + 1))); [L[i], L[j]] = [L[j], L[i]]; } return L; };
  const naik = daftar[0]?.S.fase === 'naga' ? ac(Z.naik.filter(n => n !== lama?.oy)) : 0;
  for (const sx of kocok(Z.sx)) for (const sy of kocok(Z.sy)) { if (sx === lama?.sx && sy === lama?.sy) continue; const muat = daftar.filter(o => muatSkala(o, boleh, { sx, sy, ...titikAsal4(o, naik) }, pegang)); if (muat.length) return { K: { sx, sy }, naik, muat }; } return null;
}
/* SERANGAN LEWAT BAWAH TANAH (a > 0). Hanya bagian di atas lantai yang bisa mengenai musuh.
   katana   = tebasan masuk ke tanah di kaki (akar pertama), keluar di akar kedua, lalu melanjutkan grafiknya ke atas dalam bentuk tebasan (aturan j)
   crossbow = crystal berangkat 1 kotak di depan kaki, menempuh parabola di bawah tanah, keluar di akar kedua, lalu terus naik
   staff    = meteor berangkat dari ORB, meledak di titik terendah, lalu debrisnya naik mengikuti parabola. Tanpa lewat ORB: berangkat dari akar terdekat, damage kecil
   gagal: 'nol' | 'asal' | 'dalam' | 'arena' | 'akar'. Hasilnya memuat jalur = [[x, y, jarak tempuh], ...] dan sKena = jarak tempuh saat kena. Pendekar tidak berpindah. */
function nilaiLembah([a, p, q], w, o) {
  const K = ATURAN.lembah, st = w === 'staff', bp = pakaiPuncak(w, o), T = ATURAN.tolAwal, x0 = asal(w, o), yo = tinggiAsal(w, o), f = bp ? x => a * (x - p) ** 2 + q : x => a * (x - p) * (x - q), h = { x0, xk: x0, yAwal: yo, lembah: true, a };
  const bawah = bp ? [p, q] : [(p + q) / 2, f((p + q) / 2)], diP = Math.abs(p - x0) <= T, diQ = Math.abs(q - x0) <= T; let xa = x0, kecil = false;
  if (st ? false : bp ? Math.abs(f(x0) - yo) > T : !diP && !diQ) return { ...h, gagal: 'asal', y0: f(x0) }; if (bp && !st && diP) return { ...h, gagal: 'nol' };
  if (st && (diP || Math.abs(f(x0) - yo) > T)) { if (q >= -0.05) return { ...h, gagal: 'akar', y0: f(x0) }; kecil = true; xa = p - (diP ? o.s : Math.sign(p - x0)) * Math.sqrt(-q / a); }
  const x2 = bp ? 2 * p - xa : diP ? q : p, d = x2 > xa ? 1 : -1; if (Math.abs(x2 - xa) < 0.25) return { ...h, gagal: 'nol' };
  const muncul = !bp ? x2 : q < 0 ? p + d * Math.sqrt(-q / a) : p; if (Math.abs(muncul) > ATURAN.arena) return { ...h, gagal: 'arena', x2: muncul };
  /* jalur: titik-titik [x, y, jarak tempuh] berjarak kurang lebih 0,02 kotak. Bagian di bawah layar dihitung lebih pendek (kali `rapat`), supaya lintasan sedalam apa pun tidak lama */
  const batas = K.lihat[K.lihat.length - 1], lebih = -bawah[1] - batas, rapat = lebih > 0 ? Math.min(1, K.terpendam / (2 * lebih)) : 1, tepi = lebih > 0 ? Math.sqrt(lebih / a) : 0;
  const J = [[xa, f(xa), 0]]; let s = 0, x = xa, y = f(xa), pk = null, mk = null; const tambah = (u, v, k = 1) => { s += Math.hypot(u - x, v - y) * k; x = u; y = v; J.push([x, y, s]); };
  const sampai = b => { while ((b - x) * d > E6) { const m = bp ? 2 * a * (x - p) : a * (2 * x - p - q), u = x + d * 0.02 / Math.hypot(1, m), v = (b - u) * d <= 0 ? b : u; tambah(v, f(v)); } };
  const terpendam = b => { const l = 0.02 / rapat; while ((b - x) * d > E6) { const u = x + d * Math.min(l / Math.hypot(1, 2 * a * (x - bawah[0])), Math.sqrt(l / a)), v = (b - u) * d <= 0 ? b : u; tambah(v, f(v), rapat); } };
  if (tepi) { sampai(bawah[0] - d * tepi); terpendam(bawah[0]); } else if (bp) sampai(p);
  if (st) pk = s; if (tepi) terpendam(bawah[0] + d * tepi); if (!bp || q < 0) sampai(muncul); mk = s;
  while (y < K.atas && Math.abs(x) < ATURAN.arena) { const m = bp ? 2 * a * (x - p) : a * (2 * x - p - q), u = x + d * 0.02 / Math.hypot(1, m); tambah(u, f(u)); }
  const r = { ...h, x0: xa, y0: f(xa), yk: f(x0), kecil, x2: muncul, d, f, puncak: bawah, jalur: J, sPuncak: pk, sMuncul: mk, lompat: false, hijau: false, jenis: 'lewat', akhir: x }, badan = (x, y) => o.badan.some(k => dlm(k, x, y));
  Object.assign(r, { x, y, sKena: s, sAkhir: s }); const kena = (j, t) => Object.assign(r, { jenis: j, x: t[0], y: t[1], sKena: t[2] });
  /* staff yang titik terendahnya masih di atas lantai: ledakannya sendiri bisa kena */
  if (st && q >= 0) { const L = ATURAN.senjata.staff.jangkau, t = J.find(t => t[2] >= pk); if (dlm(o.kotakInti, p, q)) return kena('inti', t); if (o.badan.some(k => dlm([k[0], k[1] - L, k[2], k[3] + L], p, q, L))) { kena('badan', t); r.diPuncak = true; } }
  for (const t of J) { if (t[2] < (pk ?? mk) || t[1] < 0) continue; const [u, v] = t;
    if (r.jenis === 'lewat' && kenaJebakan(o, u, v, false)) { kena('penghalang', t); r.sAkhir = t[2]; break; } if (r.jenis === 'lewat' && o.kebal.some(k => dlm(k, u, v))) { kena('perisai', t); r.sAkhir = t[2]; break; }
    if (dlm(o.kotakInti, u, v)) { r.diPuncak = false; return kena('inti', t); } if (r.jenis === 'lewat' && badan(u, v)) kena('badan', t); }
  return r;
}
/* Pengali damage serangan a > 0: 1 di dalam interval 0 < a <= penuh. kecil = lintasan staff tidak melewati ORB; yang berlaku pengali yang lebih kecil, tidak dikalikan dua kali */
function pengaliLembah(a, w, kecil) { const K = ATURAN.lembah, b = K.penuh[w]; return Math.min(a > b + E6 ? Math.max(K.sisa, b / a) : 1, kecil ? ATURAN.senjata.staff.orbMeleset : 1); }
/* Letak kepala serangan setelah menempuh jarak s */
function letakLembah(r, s) { const J = r.jalur; let a = 0, b = J.length - 1; while (a < b) { const m = (a + b) >> 1; if (J[m][2] < s) a = m + 1; else b = m; } return J[a]; }
/* Sama seperti jadwal(): serangan dan musuh bertemu di bayangan pada saat yang sama; lintasan yang meleset dari bayangan tetapi menyentuh musuh yang bergerak dihitung kena tubuh. */
function jadwalLembah(r, w, o) {
  const c = ATURAN.lembah.cepat * ATURAN.senjata[w].tempo, tr = waktuRaja(o), tk = (r.jenis === 'lewat' ? r.sMuncul : r.sKena) * c, kontak = Math.max(tk, tr), j = { cepat: c, mulai: kontak - tk, raja: kontak - tr, kontak };
  if (r.jenis === 'lewat') for (const [x, y, s] of r.jalur) { if (s < r.sMuncul || y < 0) continue; const z = letakRaja(o, j.mulai + s * c - j.raja);
    if (kotakRaja(o, z, 'kebal').some(k => dlm(k, x, y))) { Object.assign(r, { jenis: 'perisai', x, y, sKena: s, sAkhir: s }); break; }
    if (kotakRaja(o, z).some(b => dlm([b[0] + 0.15, b[1] + 0.15, b[2] - 0.15, b[3] - 0.15], x, y))) { Object.assign(r, { jenis: 'badan', serempet: true, x, y, sKena: s }); break; } }
  j.kontak = Math.max(j.mulai + (r.jenis === 'lewat' ? r.sAkhir : r.sKena) * c, r.jenis === 'lewat' ? kontak : 0); j.sampai = j.mulai + r.sAkhir * c; return j;
}
/* Senjata yang dipegang, dan paling sedikit `cukup` senjata, punya jawaban ke titik lemah yang tidak berakhir di jurang */
const amanTebing = (o, boleh, pegang) => { const ada = w => jawaban(o, w).some(P => { const r = nilai(P, w, o); return !r.gagal && !r.lava; }); return ada(pegang) && boleh.filter(ada).length >= Math.min(boleh.length, ATURAN.tebing.cukup); };
/* ---------- Tata letak tebing (aturan j: berubah tiap 2 giliran) ---------- */
/* Satu tata letak acak dengan pendekar di x setinggi k, dan tebing setinggi e di tiap tempat yang dibutuhkan musuh (perlu = [[x, e], ...]). null bila tidak muat */
function buatTebing(x, k, perlu, acak = Math.random, tetap = null) {
  const K = ATURAN.tebing, B = ATURAN.arena + 0.5, r = ([a, b]) => Math.round((a + (b - a) * acak()) * 4) / 4, T = [], j0 = 0.75;
  const taruh = (x, atas) => { const ada = T.find(t => x > t.kiri - 1 && x < t.kanan + 1); if (ada) { if (ada.atas !== atas) return false; ada.kiri = Math.min(ada.kiri, x - 1); ada.kanan = Math.max(ada.kanan, x + 1); return true; } const l = r(K.lebar), g = 1 + (l - 2) * acak(), t = { kiri: Math.round((x - g) * 4) / 4, kanan: Math.round((x - g + l) * 4) / 4, atas };
    for (const o of T) { if (o.kiri > x) t.kanan = Math.min(t.kanan, o.kiri - j0); else t.kiri = Math.max(t.kiri, o.kanan + j0); } if (x - t.kiri < 0.75 || t.kanan - x < 0.75) return false; T.push(t); return true; };
  if (tetap) T.push({ kiri: tetap.kiri, kanan: tetap.kanan, atas: k }); else if (!taruh(x, k)) return null; for (const [xm, e] of perlu) if (Math.abs(xm) < B && !taruh(xm, e)) return null;
  const isi = (a, b) => { for (let y = a + r(K.jurang); ;) { const l = Math.min(r(K.lebar), b - 1 - y); if (l < K.lebar[0]) break; T.push({ kiri: Math.round(y * 4) / 4, kanan: Math.round((y + l) * 4) / 4, atas: K.tinggi[Math.floor(acak() * K.tinggi.length)] }); y += l + r(K.jurang); } };
  if (tetap && (T[0].kiri !== tetap.kiri || T[0].kanan !== tetap.kanan)) return null; T.sort((a, b) => a.kiri - b.kiri); if (T.some((t, i) => i && t.kiri - T[i - 1].kanan < j0)) return null; const S = [...T]; isi(-B - 3, S[0].kiri); S.forEach((t, i) => isi(t.kanan, S[i + 1]?.kiri ?? B + 3)); return T.sort((a, b) => a.kiri - b.kiri);
}
/* Serangan dan tata letak untuk giliran ini. ids = serangan yang dicoba berurutan; lama = { T, umur } tata letak yang masih berdiri; uji(daftar situasi) = pilihan yang boleh dipakai (kosong bila tidak ada).
   Selama umurnya belum `tiap` giliran, tata letak lama dipakai lagi bila masih ada serangan yang muat. Hasilnya { id, T, baru, hasil: keluaran uji } */
function pilihTebing(ids, x, dasar, sisi, lama, uji, nilaiKaki = () => 0, acak = Math.random) {
  const K = ATURAN.tebing, V = (id, s, T) => SERANGAN[id].inti.map((_, v) => situasi(id, x, s, v, null, 0, T)).filter(Boolean), coba = (id, s, T) => { const L = V(id, s, T); return L.length ? uji(L) : null; };
  if (lama && lama.umur < K.tiap && diTebing(lama.T, x, 0.2)?.atas === dasar) for (const id of ids) for (const s of [sisi, -sisi]) { const hasil = coba(id, s, lama.T); if (hasil) return { id, T: lama.T, baru: false, hasil }; }
  const J = lama && diTebing(lama.T, x, 0.2), pijak = J && J.kanan - J.kiri <= K.pijak ? J : null, kunci = pijak && lama.pindah && pijak.atas === dasar;   // tebing yang diinjak tidak bergeser; tingginya juga tetap bila pendekar baru berpindah ke sana
  for (const tetap of pijak ? [pijak, null] : [null]) for (const id of ids) { const S = SERANGAN[id], maks = Math.max(...S.kaki); for (let n = 0; n < 60; n++) {
    const s = n % 4 < 3 ? sisi : -sisi, k = tetap && kunci ? dasar : K.tinggi.map(t => ({ t, n: nilaiKaki(t) + (t === dasar ? 1.5 : 0) + acak() * 3 })).sort((a, b) => a.n - b.n)[0].t, v = Math.floor(acak() * S.inti.length), [ix, , dr = S.dari, kt = S.ke, X = {}] = S.inti[v], P = _P[X.pose || S.pose], ac = L => L[Math.floor(acak() * L.length)], E = K.tinggi.filter(e => k - e <= maks && k - e >= (S.sapu ? 0 : -1)), e = E.length ? ac(E) : k;
    const perlu = S.terbang ? [] : S.ke === undefined ? [[x + s * (ix + P.inti[0]), e]] : [[x + s * kt, S.sapu ? k : Math.abs(kt) < 1 ? k : e], ...(S.sapu ? [] : [[x + s * dr, e]])], T = buatTebing(x, k, perlu, acak, tetap); if (!T) continue; const hasil = coba(id, s, T); if (hasil) return { id, T, baru: true, hasil }; } }
  return null;
}
if (typeof module !== 'undefined') module.exports = { amanTebing, diTebing, buatTebing, pilihTebing, GEMA, LEVEL4, PULAU, faseAsli, bertingkat, asalPuncak, SKALA1, keKotak, keSatuan, jawaban, penyebut, jawabanBulat, muatSkala, pilihSkala, titikAsal4, diPulau, pilihBentuk, jejakBaru, samaBanyak, lintasanInti, pengaliLembah, nilaiLembah, letakLembah, jadwalLembah, kunciBentuk, isiCombo, hadiahCombo, pakaiCombo, ATURAN, SERANGAN, URUTAN, LEVEL1, LEVEL3, levelFase, ultimateBoleh, kenaBatu, senjataBoleh, kenaJebakan, situasi, asal, nilai, keUmum, nilaiUmum, waktu, jadwal, letakRaja, waktuRaja, lamaGerak, dalamBahaya, bahayaUntuk, tertimpa, kenaSapu, BUNTU, tempatPental, dorongMarah, masihKena, jejakAkar, bisaDiulang, pilihKaki, permukaan, pakaiPuncak, tinggiAsal, pilihanYp, dekatRaja, penanda, LAMA, NILAI_A, NILAI_YP, aPuncak, pandu, adil, dlm, POSE: _P };

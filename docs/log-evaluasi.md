# Log evaluasi belajar

Prediksi dan hasil tiap perubahan rancangan, disalin apa adanya dari catatan kerja sampai 2026-12-27. "Hasil" berasal dari simulasi komputer, bukan dari siswa. Bagian yang lebih bawah di dalam satu catatan bisa sudah mengganti angka di atasnya; angka yang berlaku ada di `purwarupa/halaman/aturan.js`.

# Catatan evaluasi belajar: pertarungan bebas Werewolf King (purwarupa, 2026-12-26)

Belum dimasukkan ke docs/evaluasi-belajar.md karena repo tidak disentuh. Pindahkan ke log bila rancangan ini masuk game.

| Dimensi | Prediksi (briefing) | Hasil | Status |
|---|---|---|---|
| Ide kunci | Menguat; a ikut teruji lewat titik lemah | Titik lemah hanya kena 0–8% dari semua persamaan wajar per serangan, jadi a harus dihitung | ⏳ siswa |
| Beban kognitif | Naik; giliran awal cukup satu nilai | Giliran 1 hanya a, giliran 2 hanya x₂, bantuan kembali setelah 2 kali meleset | ⏳ siswa |
| Risiko tebakan | Tebakan asal sering kena | 22% kena, butuh 61 giliran dan 9 kali tumbang | ✅ |
| Satu persamaan selalu menang | Mungkin | Terbukti ada: katana a = −1/3 dengan jarak akar 6 selalu kena. Ditahan dengan aturan raja mengingat 3 bentuk (14 giliran, bukan 8) | ⚠️ |
| Perangkat | Tombol angka besar | Muat di 360×670 tanpa gulir; belum di vivo Y21 dan Smartboard asli | ⏳ |

## Perubahan 2026-12-27: katana dibalas bila hanya mengenai tubuh

Permintaan j: "Biar saja damagenya tetap tapi terkena damage ketika tidak mengenai titik lemah". Potongan damage untuk bentuk berulang dihapus. Balasan 18 damage (`balasKatana` di aturan.js).

| Hal | Hasil (simulasi 200 pertarungan per gaya) | Status |
|---|---|---|
| Titik lemah jadi sasaran utama katana | Sering kena titik lemah: 8 giliran, hampir tanpa tumbang | ⏳ siswa |
| Siswa sedang tidak terjebak | 13 giliran, 0,36 kali tumbang | ✅ simulasi |
| Satu lintasan terus-menerus | Versi pertama: a = −3/4 dengan jarak akar 4,5 kena titik lemah di 82 dari 102 situasi. Letak titik lemah diubah: kini rata-rata 44% per serangan. Masih menang 9 giliran, tetapi tumbang 1 kali | ⚠️ |
| Tebakan asal | 64 giliran, 11 kali tumbang | ✅ |

## Perubahan 2026-12-27 (2): balasan 30 dan cek poin

Permintaan j: naikkan balasan; cek poin berdasarkan HP boss; HP pemain kembali ke sisa saat masuk. Cek poin di HP raja 210, 140 (awal fase cakar), 70. j menegaskan: HP cek poin yang sedikit adalah risiko yang memang harus dihindari siswa, jadi tidak ada lantai HP.

| Prediksi (briefing) | Hasil (simulasi 200 pertarungan per gaya) | Status |
|---|---|---|
| Siswa kuat hampir tidak terpengaruh | 8 giliran, 0,15 kali tumbang | ✅ simulasi |
| Mengulang satu lintasan kehilangan kemajuan | Tidak pernah menang dalam 120 giliran (sebelumnya 9 giliran) | ✅ simulasi |
| Siswa lemah bisa terjebak di cek poin | Siswa sedang: 17 giliran, 2,2 kali tumbang, 20% tumbang 3 kali atau lebih di cek poin sama, semuanya tetap menang. Tebakan asal: tidak selesai | ✅ terbukti, disengaja j |
| Titik lemah jadi sasaran utama, a dihitung | Belum terukur | ⏳ siswa |

## Cek keseimbangan tiga senjata, 2026-12-27 (usulan j, belum dipasang)

Aturan j: katana = lompat ke titik lemah, atau mendarat dekat tempat raja mendarat lalu QTE tebas. Crossbow = panah penanda lurus ke titik sasaran sebelum raja melompat (damage kecil, menembus), lalu tembakan kristal. Staff = Charge, bonus bila titik puncak mengenai raja. QTE crossbow dan staff hanya untuk menghindar.
Tafsir hitungan: "dekat" = paling jauh 2 kotak tanpa menyentuh tubuh; 3 soal tebas; titik sasaran penanda = titik lemah di bayangan; balasan 30 tetap. Skrip: skrip/seimbang.js, 1000 pertarungan per baris. Giliran sampai menang (tumbang), hanya satu senjata dipakai:

| Aturan | Siswa | Katana | Crossbow | Staff | Pilihan bila bebas (k/x/s %) |
|---|---|---|---|---|---|
| Halaman sekarang | sedang | 12,7 (0,87) | 10,1 (0) | 11,6 (0,03) | 14/74/11 |
| | lemah | 40,4 (7,5) | 14,8 (0,9) | 20,2 (2,4) | 14/54/32 |
| Ide j, angka awal (tebas 8, penanda 6) | sedang | 13,2 (0,85) | 11,0 (0) | 14,1 (0,02) | 7/79/13 |
| | lemah | 39,9 (6,6) | 15,5 (1,1) | 21,1 (2,7) | 10/60/31 |
| Ide j + saran | kuat | 8,9 (0) | 10,3 (0) | 9,7 (0) | 60/15/25 |
| | sedang | 11,8 (0,03) | 11,6 (0) | 11,5 (0,03) | 33/49/18 |
| | lemah | 18,5 (0,56) | 15,8 (1,2) | 16,8 (1,4) | 34/41/25 |

Saran: katana titik lemah 38, tebas 3 x 12, QTE tebas menahan serangan raja (tanpa ini siswa lemah tetap 31 giliran, 8,5 tumbang); crossbow penanda 6, tubuh 14, titik lemah 30; staff lewat tubuh 12, puncak 28, titik lemah 44, Charge +20.
Temuan: garis penanda hanya melewati raja di 3 dari 6 serangan (Hunter's Mark, Crimson Volley, Crescent Claw). Mendarat dekat raja: di Moonlit Leap dan Savage Lunge semua nilai a boleh, jadi hanya x2 yang teruji; siswa sedang memilih tebas di 65% giliran.

## Dipasang 2026-12-27: daerah mendarat kecil untuk katana + peran baru tiga senjata

Permintaan j: "Buat daerah tempat mendarat raja lebih kecil untuk serangan melee. Pendekar harus mendarat di luar daerah itu jika tidak ingin terkena damage." Menggantikan saran "tebas menahan serangan raja". Angka: katana 38, tebas 3 x 12, daerah 1,25 kotak, jangkauan tebas 2,25 kotak, tertimpa 20, balasan 30; crossbow 6 + 14/30; staff 12/28/44.

| Prediksi (briefing) | Hasil (simulasi 1000 pertarungan) | Status |
|---|---|---|
| Ada tempat aman untuk menebas | 128 dari 132 situasi (dulu 3 dari 6 serangan sering tidak aman); semua tempat tebas yang bisa dicapai aman | ✅ |
| Siswa lemah lebih jarang tumbang dengan katana | 6,6 menjadi 2,2 kali; 40 menjadi 23 giliran. Crossbow 15, staff 17: katana masih sedikit tertinggal | ⚠️ |
| Siswa sedang dan kuat setara | Sedang 12,2 / 11,6 / 11,5; kuat 8,8 / 10,3 / 9,7 | ✅ simulasi |
| Tebas melewatkan latihan nilai a | Terbukti: Moonlit Leap dan Savage Lunge menerima semua nilai a, misalnya lompatan 1 kotak; empat serangan lain 58-68% | ⚠️ |

Tebas 13 dengan titik lemah 36 lebih setara untuk siswa lemah, tetapi siswa kuat lalu menebas di 83% giliran dan meninggalkan titik lemah, jadi tidak dipakai.

## Gambar medan per senjata, 2026-12-27 (rancangan, belum dipasang)

Satu situasi yang sama (Gem Crusher, kaki di −2, titik lemah (2, 4)); hanya medannya yang berubah. Angka = banyak persamaan yang berhasil (16 nilai a, x2 bulat). Katana dihitung titik lemah + tebas, crossbow titik lemah + tubuh, staff titik puncak.

| Medan | Katana | Crossbow | Staff |
|---|---|---|---|
| Tanah datar | 23 | 56 | 22 |
| Dinding menggantung + batu kecil | 10 | 18 | 5 |
| Tembok di depan kaki + jurang | 4 | 56 | 10 |
| Pilar di depan crystal + jurang | 4 | 12 | 14 |

Siswa sedang (nilai harapan per giliran: damage dikurangi 1,2 x HP hilang) memberi urutan unggul yang sama. Skrip: medan.js, gambar-medan.js.

## Skema medan Level 1 sampai 4 untuk tingkat Sulit (2026-12-27)

Permintaan j: di tingkat Sulit ketiga senjata bisa dipakai di level mana pun; hasil kajian dalam gambar. Hanya rancangan, game tidak diubah. Gambar: `medan-level/`, skrip: `skrip/skema-level.js`, `skrip/gambar-skema.js`.

Satu benda cukup, letaknya yang menentukan: rendah tepat di depan crystal + musuh di tanah = katana; di antara kaki dan crystal = crossbow; tinggi di depan crystal + musuh di udara = staff. Jurang dan dinding menggantung tidak diperlukan (dinding menggantung hanya memberi katana selisih kecil bila tidak menimpa tubuh musuh).

Batas: musuh diam di satu titik kontak per gambar; yang menabrak hanya titik lintasan, bukan kepala pendekar (jebakan Level 1 sekarang menghitung kepala). Staff hampir tidak punya sasaran bila musuh di tanah (1 sampai 7 persamaan di tanah datar), jadi di sana ia lebih cocok untuk Charge. Prediksi yang perlu diuji pada siswa: siswa mengganti senjata setelah melihat letak benda, bukan setelah gagal.

## Medan tetap Level 1 sampai 4 (2026-12-27)

Arah j: posisi pendekar tidak diatur; pemain mencari tempat optimal dengan lompatan katana; tiap level punya tempat optimal untuk paling tidak 2 dari 3 senjata. Hanya gambar. Skrip: `skrip/medan-tetap.js`, `skrip/uji-tetap.js`, `skrip/gambar-tetap.js`; gambar: `medan-tetap/`.

- Diuji: semua tempat berdiri x semua serangan. Level 2 memakai 6 serangan raja di purwarupa; Level 1, 3, 4 memakai titik kontak ANDAIAN. Benda hanya mengurangi pilihan, jadi tanah kosong selalu bagus untuk crossbow; susunan dipilih supaya tempat crossbow yang bagus sedikit.
- Semua medan punya tempat unggul katana dan crossbow. Staff: Level 2 (−1 dan 2) dan pulau Level 4 (−4). Tidak ada situasi buntu. Tempat unggul terbaik dicapai paling banyak 2 lompatan.
- Menetap dengan crossbow sama cepat (9,5 sampai 10,5 giliran; berpindah 9,8 sampai 10,6) dan lebih aman (luka 12 sampai 19; berpindah 24 sampai 30). Bila pendekar terdorong 2 kotak setelah 2 giliran di tempat yang sama: menetap 10,0 sampai 11,3 giliran dan luka 28 sampai 33; berpindah 9,9 sampai 10,9 dan 26 sampai 31. Jadi medan saja belum menghilangkan monoton; dorongan perlu.
- Belum diuji: siswa, tingkat Sulit yang sebenarnya (simulasi memakai siswa sedang dan damage Normal), pulau yang bergerak.

## Boss mengincar pendekar, terpental, sapuan lantai, arena datar (2026-12-27, TERPASANG di halaman Level 2)

Permintaan j: boss selalu mengincar pemain dan bisa membuatnya terpental; tanpa penghalang tambahan, arena seperti versi lama; beberapa serangan harus dilompati; crossbow dan staff tetap bisa menembak saat itu tetapi harus terkena damage.

Aturan (angka = usulan Claude): terpental 3 kotak menjauhi raja, di tepi arena jatuh 2 kotak di belakang raja. Sapuan = Hunter's Mark (12) dan Crescent Claw (14), lolos dengan lompatan katana atau Charge setinggi 1 kotak; penembak kena walau mengenai titik lemah. Serangan lain 16 dan 18, sekali kena saja (dulu 2 x 12 dan 2 x 14). Semua angka di aturan.js.

| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| Diam dengan crossbow tidak lagi paling aman | Luka per giliran siswa sedang 4,9, berganti senjata 2,9; lama bertarung sama (11,8 dan 10,9 giliran) | ✅ simulasi 1500 pertarungan |
| Tempat berdiri sering berubah | Crossbow saja masih tidak berpindah di 55% giliran (sedang), dulu 71%; terpental 36% | ⚠️ sebagian |
| Siswa lemah berisiko bila hanya crossbow | Tumbang 5,7 kali; berganti senjata 0,5; katana saja 1,4; staff saja sekitar 4 | ⚠️ risiko nyata |
| Halaman berjalan | 150 situasi: 0 kontak tidak selaras; dimainkan otomatis di 1366x700, 360x670, 820x1080, 0 galat | ✅ |

Penyebab crossbow masih sering diam: titik lemah menghentikan 4 serangan yang bukan sapuan. Ukur pada siswa: apakah senjata diganti sebelum tumbang kedua; berapa kali memilih menembak saat ada tulisan "Lompati!".

### Arena lama Level 1, 3, 4 (hanya gambar)

Gambar: `arena-lama/`; skrip: `skrip/arena-lama.js`, `skrip/gambar-arena-lama.js`. Serangan musuh dan nilai damage ANDAIAN; jebakan Level 1 dianggap diam di x = 0 pada posisi terendah (ujung duri y = 3,3); pulau Level 4 satu contoh.

- Tempat optimal (nilai >= 85% dari terbaik) untuk katana dan crossbow ada di semua arena. Staff hanya di arena Mountain Hawk (0 dan 1), dan di sana pun bukan yang tertinggi.
- Arena datar (Level 4 platform utuh, dan Level 2) hampir sama di semua tempat, jadi di sana yang mendorong ganti senjata adalah serangan boss, bukan tempat berdiri.
- Pijakan Level 3 berada di atas y = 0, sehingga kaki pendekar bukan akar. Bentuk a(x - x1)(x - x2) saja tidak cukup; hitungan memakai tambahan tinggi pijakan.

## Efek Staff of Vertex terpasang (2026-12-27)

Dari `staff-vertex/kode/pasang.py`; briefing dan ukurannya di `staff-vertex/catatan.md`. Damage dan waktu tetap. Diuji ulang bersama sapuan dan terpental: dimainkan otomatis dengan tiga senjata dan dengan staff saja di 1366x700, 360x670, 820x1080, 0 galat. Damage 12 untuk sentuhan di luar puncak tetap (dipilih j).

## Setiap pendaratan katana di daerah hijau membuka QTE tebas (2026-12-27)

Permintaan j: "Jika katana mendarat di daerah hijau, lakukan QTE serang. Sesuaikan damagenya". Sebelumnya 2.658 dari 6.016 lintasan yang mendarat di hijau (44%) tidak membuka QTE, karena lompatannya sudah mengenai titik lemah atau tubuh. Kini selalu, kecuali raja tumbang, pendekar tumbang, atau raja berganti fase. Daerah hijau juga digambar di atas merah, dan di bawah raja yang diam. Damage: titik lemah 38 menjadi 32, tubuh 18 menjadi 14, tebas 12 menjadi 10. Balasan 30 tetap.

| Prediksi | Hasil (simulasi 1500 pertarungan) | Status |
|---|---|---|
| Tanpa penyesuaian katana terlalu kuat | Siswa sedang 9,4 giliran; crossbow 11,9, staff 12,5 | ✅ |
| Dengan angka baru setara | Sedang 11,2 / 11,4 / 12,6; kuat 8,0 / 10,2 / 10,8; lemah 21,6 / 20,7 / 22,0 | ⚠️ siswa kuat masih lebih cepat dengan katana |
| QTE muncul di semua cara mendarat | 14 dari 14 kombinasi serangan x cara kena; 3 ukuran layar, 0 galat | ✅ |
| Beban hitung cepat naik | Kuat 0,4 menjadi 1,5 soal per giliran; sedang 1,6 menjadi 2,3 (katana saja) | ⚠️ perlu dilihat di siswa |

Skrip: `skrip/uji-hijau.js`.

## Musuh kecil Level 2: Dire Wolf dan Moon Guard (2026-12-27)

Permintaan j: "Coba tambahkan musuh kecil di level 2". Dilawan berurutan sebelum Werewolf King; HP pendekar penuh di tiap lawan baru, crystal dan Charge terbawa. Tiga serangan per musuh, satu di antaranya sapuan lantai. Perisai Moon Guard menahan serangan yang menyentuhnya lebih dulu. HP 90 dan 100, balasan katana 15 dan 20 (semua usulan Claude).

| Prediksi | Hasil (simulasi 1500 pertarungan per musuh) | Status |
|---|---|---|
| Dire Wolf 2 sampai 5 giliran | Kuat 2,3 / 3,1 / 3,1; sedang 3,3 / 3,4 / 3,7; lemah 4,6 / 3,9 / 4,5 (katana / crossbow / staff); tumbang 0 | sesuai |
| Moon Guard 3 sampai 7 giliran, crossbow siswa lemah 10 | Kuat 3,2 / 4,4 / 4,5; sedang 4,3 / 6,0 / 6,7; lemah 6,9 / 10,2 / 7,2; tumbang paling banyak 0,29 | sesuai |
| Perisai memaksa memikirkan tinggi | Tertahan perisai 3% (kuat), 8 sampai 16% (sedang), 8 sampai 23% (lemah) dari serangan | perlu dilihat di siswa |
| Halaman berjalan | 292 situasi, 0 kontak tidak selaras; tiga ukuran layar dimainkan sampai menang, 0 galat | sesuai |

Terbatas: Shield Bash dan Moonfall hampir tidak bisa mengenai titik lemah dengan titik puncak staff (cukup tubuh). Belum: vivo Y21, Smartboard, siswa.

## Staff memakai bentuk puncak, kristal, dan ORB (2026-12-27)

Permintaan j:
- 16.36 WITA: "Sesuaikan agar soal staff menggunakan bentuk y=a(x-x_p) +y_p. Namun proyektil harus melalui 1 unit ke depan dan 1 unit ke atas (disitu adalah tempat ORB serangan staff). ORB terus mengikuti pemain disitu, visual akan terlihat jika sudah ada charge." Dibaca sebagai (x - xp)^2.
- 16.42: "Kristal melayang di tempat ORB. Jika lintasan tidak melalui ORB, pendekar membuat ORB ... namun damagenya signifikan lebih kecil"
- 16.43: "Jika tidak melewati kristal, ORB terbentuk di akar dari persamaan yang dibuat."

Pilihan Claude: akar di sisi pendekar; damage tinggal 30% (`orbMeleset`), termasuk tambahan Charge dan ULTIMATE; persamaan tanpa dua akar atau dengan a > 0 belum berangkat dan giliran tidak hilang; Charge melompat dari kaki (kaki, 0) dengan bentuk yang sama; debris berakhir di akar yang sebenarnya.

| Prediksi | Hasil | Status |
|---|---|---|
| a curam tidak menjadi jalan pintas | 292 situasi, a dari -1/20 sampai -99: damage terbaik lewat akar 10,5 sampai 13, lewat kristal 37,5; tidak pernah menyamai | sesuai |
| Staff seimbang | Raja, staff saja (simulasi 1500; separuh kekeliruan pada a): kuat 10,7 giliran, sedang 14,2, lemah 27,8 (tumbang 4,5); berganti senjata 7,6 / 9,5 / 13,8 | lebih lambat untuk siswa lemah yang hanya memakai staff |
| Kristal boleh diabaikan bila titik puncaknya tepat | Kena titik lemah tetap menghentikan serangan musuh, tetapi siswa kuat yang selalu mengabaikan kristal perlu 34,7 giliran | celah bertahan kecil, pantau |
| Titik lemah setinggi atau di bawah kristal | Tidak terjangkau puncak lewat kristal pada Wild Dash dan Moon Howl; pada Moon Guard soal terpandunya memakai tubuh | batasan |
| Halaman berjalan | 0 kontak tidak selaras; tiga ukuran layar sampai menang, 0 galat | sesuai |

Skrip: `skrip/uji-orb.js`. Belum: vivo Y21, Smartboard, siswa. Ukur: berapa kali kristal terlewati, dan apakah a dihitung dari titik kristal.

## Arena lebih luas dan saran bertarung di dekat Origin Stone (2026-12-27)

Permintaan j (17.27 WITA): "Atur agar arena bisa bergeser lebih jauh. Agar kebebasan bertambah, namun beri peringatan bahwa persamaan lebih mudah jika bertarung di sekitar origin stone". Arena x = -12 sampai 12 (dulu -5 sampai 5), kamera mengikuti, Origin Stone di (0, 0), peringatan sekali per permainan saat |x| > 5, lalu penunjuk kecil. Terpental tidak membawa pendekar menjauh melewati 5.

| Prediksi | Hasil (simulasi 1000 pertarungan) | Status |
|---|---|---|
| Siswa tidak terbawa jauh tanpa sengaja | Hanya crossbow: 0% giliran di luar 5 kotak. Katana melawan raja 25 sampai 35%, staff 45 sampai 60% (Charge). Simulasi tidak menganggap angka besar lebih sulit, jadi ini batas atas | sesuai, ukur di siswa |
| Keseimbangan tidak berubah | Raja, sedang: katana 11,0, crossbow 12,9, staff 14,4, berganti 9,6 giliran | sesuai |
| Siswa lemah | Berganti senjata 14,5 giliran, tumbang 0,2. Hanya crossbow 25,8 giliran, tumbang 8,8 (sebelumnya 4,8) | memburuk untuk crossbow saja |
| Halaman berjalan | 936 situasi, 0 kontak tidak selaras; tiga ukuran layar sampai menang, 0 galat | sesuai |


# Proyektil Staff of Vertex

Permintaan j: "Proyektil meledak di puncak dan meledak lebih dasyat jika kena target di puncak", lalu "Debris setelah meledak tetap melanjutkan perjalanan sesuai trajektori dan tetap berakhir di akar persamaan".


| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| Letupan biasa bisa terlihat kena padahal tidak | Cincinnya 0,5 kotak = jarak kena. Karena raja bergerak, puncak yang tidak dihitung masih berjarak < 0,5 kotak dari tubuhnya di 672 dari 48.300 lintasan (1,4%), dan menimpa tubuhnya di 86 (0,2%); kebanyakan Crimson Volley | ⚠️ |
| Ledakan besar menutupi grid dan angka | Angka damage digambar di atasnya, ledakan hilang dalam 1,4 detik | ✅ gambar |
| Efek besar memberatkan vivo Y21 | CPU diperlambat 6x di komputer, 360 x 670: 17,7 ms per frame saat bersiap, 27,5 ms rata-rata dan 38,4 ms tertinggi saat ledakan. HP asli belum dicoba | ⏳ |
| Siswa lemah dirugikan bila damage di luar puncak dihapus | Hampir tidak: 21,9 menjadi 22,1 giliran, tumbang 3,69 menjadi 3,73 (1000 simulasi, staff saja) | ❌ meleset |
| Siswa lebih memperhatikan titik puncak | Perlu siswa | ⏳ |

Sentuhan di luar puncak: 4.918 lintasan (1.694 sebelum puncak, 3.224 sesudahnya) dari 52.800 yang dicoba. Uji alur: 3 ukuran layar, semua jenis hasil muncul, tanpa galat dan tanpa macet.


# Catatan evaluasi belajar: hitbox setiap musuh (rancangan, 2026-12-26)

Belum dimasukkan ke docs/evaluasi-belajar.md karena repo tidak disentuh. Pindahkan ke log saat hitbox diizinkan masuk game.

| Dimensi | Prediksi (briefing) | Hasil | Status |
|---|---|---|---|
| Ide kunci | Menguatkan bila titik awal tetap wajib tepat | Akar tetap teruji. Nilai a tidak teruji pada crossbow ke musuh di tanah (selalu kena bila akarnya di kaki), kecuali lewat titik lemah atau rintangan | ⚠️ |
| Beban kognitif | Naik sedikit; tepi kotak di garis grid atau setengahnya | Tepi harus kelipatan ¼ supaya pas dengan gambar | ⏳ siswa |
| Risiko tebakan | Kotak terlalu besar membuat tebakan sering kena | Crossbow 9–39% per tembakan; Goblin Petarung dengan celah ±0,5: 5%; tanpa celah 42–47% | ⚠️ |
| Kebebasan | Banyak persamaan boleh benar | Goblin Petarung 1 → rata-rata 8 (minimal 4) | ✅ |
| Perangkat | Kotak kecil sulit dilihat di vivo Y21 | Tata letak halaman coba muat di lebar 360; belum dicoba di perangkat asli | ⏳ |

## Dipasang 2026-12-28: Level 1 dan latihan Nenek Parabela

Permintaan j: "Masukkan level 1 ke versi uji coba. Termasuk tutorial nenek". Hasil di bawah dari simulasi 600 pertarungan per baris dan permainan otomatis di peramban, bukan dari siswa.

| Dimensi | Prediksi (briefing) | Hasil | Status |
|---|---|---|---|
| Konsep | Menguat: akar dan a diajarkan satu per satu sebelum bertarung | Empat bagian latihan berjalan sampai selesai, juga bila tiap soal dijawab keliru dulu; tanggapan menyebut letak kelirunya | ⏳ siswa |
| Beban kognitif | Turun di awal, naik di hutan karena jebakan | Jebakan menahan 97 sampai 125 lintasan curam per situasi; siswa lemah tertahan jebakan di 5% giliran melawan Petarung | ⏳ siswa |
| Hitung cepat | Tidak menekan saat latihan | Tanpa batas waktu selama latihan | ⏳ siswa |
| Siswa lemah | Terbantu | Katana saja: 4, 6, lalu 16 giliran untuk ketiga lawan; tumbang rata-rata 0,25 kali, hanya melawan shaman | ✅ simulasi |
| Siswa kuat | Bisa melewati latihan | Katana saja: 2, 3, lalu 6 giliran; tombol Lewati latihan ada di tiap langkah | ✅ simulasi |
| Lintasan yang selalu menang | Mungkin | Terbukti ada, lihat usulan.md | ⚠️ |
| Perangkat | Layar awal perlu dicek di 360×670 | Muat tanpa gulir di 360×670, 820×1080, 1366×700; di 360×560 teks pembuka disembunyikan supaya tombol Mulai terlihat | ⏳ vivo Y21, Smartboard |

HP Archer mula-mula 60: siswa kuat menang dalam 1,2 giliran sehingga soal terpandu kedua tidak pernah muncul. Dinaikkan ke 100, dan Petarung dari 90 ke 120.

## Versi coba 2026-12-28: variasi bentuk serangan (belum terbit)

Permintaan j: "Bagaimana jika bentuk serangan dari musuh yang diberi variasi?", lalu "Rancang dan uji". Damage tidak diubah. Tiap serangan Level 1 dan 2 punya 3 atau 4 bentuk. Angka di bawah dari simulasi tingkat Normal, bukan dari siswa.

Siswa pengulang = selalu memakai satu lintasan terbaik melawan lawan itu, ditulis tanpa salah (500 pertarungan, katana). "Kena lagi" = setelah kena titik lemah, lintasan yang sama kena titik lemah lagi di giliran berikutnya.

| Lawan | Giliran, dulu | Giliran, variasi | Kena lagi, dulu | Kena lagi, variasi |
|---|---|---|---|---|
| Goblin Archer | 2,2 | 4,0 | 84% | 24% |
| Goblin Petarung | 4,6 | 6,0 | 50% | 0% |
| Goblin Shaman | 9,2 | 13,7 | 25% | 14% |
| Dire Wolf | 3,5 | 3,9 | 100% | 66% |
| Moon Guard | 3,0 | 5,9 | 100% | 2% |
| Werewolf King | 16,6 | 21,8 | 43% | 35% |

| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| Lintasan lama meleset, jadi persamaan perlu dihitung ulang | Berlaku di lima lawan; di Dire Wolf hanya sedikit, karena dua dari tiga serangannya rendah (y = 0,75) | ⚠️ simulasi |
| Siswa lemah 1 sampai 3 giliran lebih lama | Paling banyak 1,2 giliran lebih lama (katana saja melawan raja, 21,1 menjadi 22,3; 600 pertarungan). Melawan raja dengan berganti senjata, tumbang rata-rata 0,19 menjadi 0,36 kali; katana saja 1,42 menjadi 1,99 | ❌ giliran meleset (lebih ringan), ⚠️ tumbang naik |
| Siswa kuat hampir sama | Selisih paling banyak 0,3 giliran untuk katana dan berganti senjata | ✅ simulasi |
| Ada senjata yang jadi terlalu lemah | Siswa lemah yang hanya memakai crossbow melawan Moon Guard: 11,2 menjadi 12,8 giliran. Senjata lain hampir sama | ⚠️ |
| Bayangan jauh atau tinggi keluar layar | 78 bentuk muat di 1366×700, 820×1080, dan 360×670 saat pendekar di x = −2 | ✅ |
| Serangan dan musuh tetap bertemu di bayangan | 3.068 situasi, 0 tidak selaras; soal terpandu selalu ada | ✅ |
| Beban kognitif naik sedikit, motivasi naik | Perlu siswa | ⏳ |

Pelajaran: mengacak bentuk saja sudah menolong. Memilih bentuk dengan urutan tetap membuat pola yang bisa dimanfaatkan, jadi pilihannya tetap acak dan hanya diberatkan. Siswa dengan dua lintasan yang dipilih tepat masih cepat, dan itu wajar karena ia membaca letak titik lemahnya.

## Combo 4 slot dari bentuk lintasan berbeda (2026-12-28, versi coba terpisah)

j memilih memasangnya, termasuk di Level 1, lalu menyetujui 4 slot supaya serangan a > 0 bisa memakai setengahnya. Kajian awal memakai 3 slot dan ULTIMATE 30. Dengan 4 slot, ULTIMATE kembali 40 supaya lama Level 2 tidak berubah.

Giliran untuk tiga lawan, kuat / sedang / lemah (simulasi, 400 permainan; pengulang 100 sampai 200):

| Aturan | Level 1 | Level 2 |
|---|---|---|
| Tanpa combo | 12,0 / 17,5 / 26,6 | 13,0 / 17,1 / 25,4 |
| Syarat lama: 3 senjata, ULTIMATE 40 | 11,9 / 17,4 / 26,2 | 11,5 / 14,9 / 22,6 |
| 4 slot, ULTIMATE 40 (sempat terpasang, lihat 3 slot di bawah) | 10,9 / 15,5 / 23,6 | 11,8 / 15,1 / 22,6 |
| 4 slot, ULTIMATE 30 | 10,9 / 16,1 / 24,0 | 12,0 / 15,3 / 23,2 |

| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| Pengulang satu lintasan tidak mendapat hadiah | 0 ULTIMATE di kedua level; tetap menang dalam 23 dan 28 giliran | sesuai simulasi |
| Siswa lemah terbantu di Level 1 | 26,6 menjadi 23,6 giliran, 1,1 ULTIMATE per level | sesuai simulasi |
| Slot sempit di ponsel | Muat di 360x670, juga di 820x1080 dan 1366x700; menutupi angka 8 dan 9 di sumbu y ponsel | sesuai, vivo Y21 belum |
| Siswa mengerti kenapa slot tidak terisi | Pesan dan slot merah muncul; pemahaman belum terukur | menunggu siswa |
| Pemahaman konsep dan motivasi naik | Belum terukur | menunggu siswa |

Layar akhir kini menulis banyak bentuk berbeda dan ULTIMATE yang dipakai; giliran ULTIMATE pertama tersimpan di REKAP. Skrip: `skrip/combo.js`, `skrip/uji-combo.js`.

### Kembali ke 3 slot (2026-12-28)

j: "Ganti cost nya menjadi 1 charge combo saja. Combo tetap max 3". ULTIMATE menjadi 30, seperti di kartu yang dipilih j. Ini menggantikan 4 slot di atas; tampilan dan aturan pengisiannya sama. Simulasi (400 permainan): Level 1 10,1 / 15,2 / 23,0 giliran, Level 2 11,4 / 14,9 / 22,4 untuk siswa kuat / sedang / lemah. Pengulang satu lintasan tetap 0 ULTIMATE. Biaya 1 slot untuk serangan a > 0 belum ikut disimulasikan.

## Serangan lewat bawah tanah, a > 0 (2026-12-28, versi coba terpisah)

Giliran untuk tiga lawan, kuat / sedang / lemah (simulasi, 120 permainan, combo 3, ULTIMATE 30, +10, biaya 1 slot):

| Siswa memakai a > 0 | Level 1 | Level 2 |
|---|---|---|
| Tidak pernah | 10,1 / 14,9 / 22,4 | 11,4 / 15,1 / 22,3 |
| Bila lebih baik daripada menabung | 10,1 / 14,2 / 19,9 | 10,8 / 14,8 / 21,3 |
| Setiap kali lebih baik daripada serangan biasa | 10,5 / 13,9 / 20,6 | 11,1 / 15,1 / 21,7 |

| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| a besar selalu menang | Tidak: satu bentuk mengenai titik lemah di 26 sampai 56% situasi per kelompok lawan (dengan batas −6; lihat bagian berikut) | sesuai saat itu |
| Terlalu menguntungkan dibanding ULTIMATE | Selisihnya paling banyak 1 giliran untuk siswa kuat dan sedang, 2,5 untuk siswa lemah di Level 1 | sesuai simulasi |
| Siswa kuat lebih diuntungkan | Terbalik: siswa lemah Level 1 paling terbantu, karena 1 slot lebih mudah dicapai daripada 3 | meleset |
| Siswa lemah di Level 2 | Tumbang 0,31 menjadi 0,47 per permainan; kemungkinan karena pendekar tidak berpindah | pantau |
| Tiap situasi punya jawaban | Katana dan crossbow 1.590 dari 1.590; staff 1.352, dengan titik puncak di x bulat saja | batasan |
| Musuh dan serangan bertemu di bayangan | 0 kontak tidak selaras | sesuai |
| Ruang untuk y negatif | Muat di 1366x700, 360x670, 820x1080; sekitar 30 ms per frame dengan CPU 6x lebih lambat saat arena mengecil | vivo Y21 belum |
| a positif ditulis tanpa sengaja | Tombol berganti nama dan slot berwarna biru sebelum menyerang; belum terukur | menunggu siswa |
| Pemahaman konsep dan motivasi naik | Belum terukur | menunggu siswa |

### Batas titik terendah dihapus (2026-12-28)

j: "Titik terendah paling dalam tidak perlu diatur." Akibatnya a besar hampir tegak lurus: bila akar kedua tepat di bawah titik lemah (dibulatkan ke setengah), siswa tidak perlu menghitung a.

| Akar kedua di bawah titik lemah | Katana kena | Crossbow kena |
|---|---|---|
| a terbesar yang boleh dengan batas −6 | 56% | 81% |
| a = 4, tanpa batas | 92% | 73% |
| a = 10, tanpa batas | 100% | 98% |
| a = 99, tanpa batas | 100% | 100% |

Jadi prediksi "a besar tidak selalu menang" tidak berlaku lagi. Yang membatasi sekarang adalah biaya 1 slot, dan slot hanya terisi oleh bentuk lintasan a < 0 yang berbeda. Simulasi siswa yang selalu menulis a = 10 (120 permainan): Level 1 10,0 / 14,0 / 20,6 giliran dan Level 2 11,2 / 15,1 / 21,4, dibanding 10,1 / 13,9 / 20,3 dan 11,0 / 14,7 / 21,9 dengan a biasa. Lama pertarungan praktis sama, tetapi latihan menghitung a pada giliran itu hilang. Pantau pada siswa: berapa sering a yang ditulis 4 atau lebih.

1.912 situasi: 0 kontak tidak selaras. Halaman lolos di 1366x700, 360x670, dan 820x1080.

### Interval damage penuh (2026-12-28)

j: "Damagenya mengecil saat a makin besar.. Berikan interval untuk damage penuh". Terpasang: penuh bila 0 < a ≤ 1, di atasnya dikali 1/a, paling kecil 30% (`ATURAN.lembah.penuh`, `sisa`).

Persen dari 1.912 situasi yang punya jawaban titik lemah di dalam interval (akar kelipatan setengah; staff puncak x bulat), dan persen yang kena bila a = batas dan akar kedua hanya ditaruh di bawah titik lemah:

| Batas interval | Katana | Crossbow | Staff | Asal: katana | Asal: crossbow |
|---|---|---|---|---|---|
| 0,5 | 92% | 73% | 43% | 4% | 4% |
| 1 (dipilih) | 100% | 92% | 49% | 35% | 20% |
| 2 | 100% | 92% | 58% | 56% | 43% |
| 4 | 100% | 98% | 72% | 92% | 73% |

| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| Menghitung a kembali perlu | Siswa yang selalu menulis a = 10: Level 1 10,1 / 15,0 / 23,5 dan Level 2 11,5 / 15,2 / 22,1 giliran; dengan a yang dihitung 10,1 / 14,2 / 21,0 dan 11,5 / 14,9 / 21,5 (120 permainan) | sesuai simulasi |
| a besar di bawah serangan biasa | Katana a = 10 memberi 13 di titik lemah, serangan biasa 32 | sesuai |
| Ada situasi tanpa jawaban di dalam interval | Katana 0%, crossbow 8%, staff 51%, karena a staff ditentukan oleh puncak dan kristal | staff perlu dipantau |
| Tulisan terlalu penuh di ponsel | Muat di 360x670, 820x1080, dan 1366x700 | sesuai, vivo Y21 belum |

Interval staff lalu dilebarkan sampai a ≤ 4 (j: "Setuju"), jadi 72% situasi punya jawaban damage penuh. Level 2 (120 permainan, kuat / sedang / lemah): 10,8 / 15,0 / 21,7 giliran, tanpa a > 0 11,4 / 14,9 / 22,3. Siswa lemah tumbang 0,44, tanpa a > 0 0,41.

Skrip: `CURAM=10` di `skrip/combo.js`, `skrip/uji-lembah.js [id]`, `skrip/uji-lembah-halaman.js`, `skrip/combo.js` dengan `LEMBAH=1` atau `2`.

## Versi coba gabungan: variasi, combo, dan a > 0 (2026-12-28)

j: "Gabungkan". Simulasi giliran, siswa kuat / sedang / lemah, combo 3, a > 0 dipakai bila lebih baik daripada menabung (Level 1 200 permainan, raja 300):

| Lawan | Tanpa variasi | Dengan variasi |
|---|---|---|
| Level 1, tiga lawan | 10,2 / 14,2 / 20,6 | 10,5 / 14,3 / 21,5 |
| Werewolf King saja | 6,4 / 8,6 / 12,3 | 6,9 / 8,9 / 12,8 |
| Tumbang melawan Werewolf King | 0,00 / 0,02 / 0,29 | 0,00 / 0,07 / 0,36 |

| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| Siswa lemah lebih sering tumbang melawan raja | 0,29 menjadi 0,36 per permainan | sesuai simulasi, pantau |
| Lebih sering membaca titik lemah dan mengisi combo dengan bentuk baru | ULTIMATE melawan raja, siswa kuat 0,82 menjadi 1,13; siswa sedang dan lemah hampir sama | sebagian, menunggu siswa |

3.068 situasi: 0 kontak tidak selaras. Jawaban titik lemah di dalam interval damage penuh: katana 100%, crossbow 87% (tanpa variasi 92%), staff 69% (tanpa variasi 72%).

## Perubahan 2026-12-28: grafik terbatas di Mudah dan mode bentuk umum (versi coba terpisah)

Permintaan j ada di [keputusan.md](keputusan.md). Pilihan ganda dibatalkan sebelum dipasang.

| Prediksi (briefing) | Hasil (simulasi atau uji halaman) | Status |
|---|---|---|
| Menggeser angka tanpa menghitung tidak lagi menguntungkan | Siswa penggeser kena titik lemah 78% dalam 10 kali coba dengan grafik langsung, 31% dalam 2 kali lihat. Melawan Goblin Shaman (giliran sampai menang): grafik langsung 9,6, dibatasi 13,0, siswa yang menghitung (benar 60%) 10,5. Simulasi membatasi sejak giliran pertama | ✅ simulasi |
| Siswa lemah lebih sering meleset saat grafik dibatasi | Belum diukur. Simulasi hanya menunjukkan penggeser butuh lebih banyak giliran (baris di atas) | ⏳ siswa |
| Panel lebih tinggi di ponsel | Arena 360x670 turun dari 341 ke 308 px saat penjelasan tombol muncul; semua muat tanpa gulir | ✅ |
| Bentuk umum: angka staff bisa rumit | a, b, c bulat tersedia di 67% (katana, Level 1) dan 88% (katana, Level 2) situasi, tetapi hanya 21% untuk staff. Pada 24% situasi staff, penyebut terkecilnya lebih dari 9 | ⚠️ |
| Tiga pecahan sebaris di ponsel | Muat di 360x670 untuk ketiga senjata pada situasi yang diuji | ✅ |
| Penilaian tidak berubah | 36.200 persamaan dinilai sama lewat a, b, c dan lewat bentuk senjatanya | ✅ |
| Menjabarkan menguatkan pemahaman | Belum terukur | ⏳ siswa |

Belum diuji: siswa, vivo Y21, Smartboard.

## Perubahan 2026-12-28: boss marah setelah titik lemahnya kena (versi coba terpisah)

Permintaan dan tujuan j ada di [keputusan.md](keputusan.md): mencegah persamaan dengan akar yang sama dipakai berulang kali. Angkanya di `ATURAN.marah`, aturannya di `dorongMarah()`.

Persen serangan yang mengenai titik lemah dan akarnya masih bisa mengenai musuh lagi di giliran berikutnya, nilai a boleh diganti (`skrip/ulang-akar.js`, 1.740 giliran per sel):

| Boss, senjata | Tanpa dorongan | Dorongan acak murni | Dorongan yang menghindari akar lama (dipasang) |
|---|---|---|---|
| Goblin Shaman, katana | 88 | 0 | 0 |
| Goblin Shaman terbang, katana | 86 | 0,1 | 0 |
| Werewolf King fase crossbow, katana / crossbow / staff | 81 / 29 / 16 | 16 / 0,9 / 0,3 | 2,3 / 0 / 0 |
| Werewolf King fase cakar, katana / crossbow / staff | 91 / 67 / 53 | 26 / 6 / 2,5 | 1,8 / 0,5 / 0 |

Tanpa dorongan, katana selalu berdiri di akar kedua, jadi persamaan yang sama bisa dipakai untuk melompat balik. Dorongan acak murni kadang mengembalikan pendekar ke salah satu akarnya, atau ke 1 kotak dari sana sehingga crossbow bisa memakainya. Sisa sekitar 2% terjadi bila semua tempat yang muat bermasalah.

| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| Membantu crossbow dan staff; katana sudah berpindah tiap lompatan | Meleset untuk katana: justru katana yang paling mudah mengulang akar (81 sampai 91%) | ❌ meleset, manfaatnya lebih besar |
| Lama pertarungan dan tumbang hampir sama | Raja, siswa kuat / sedang / lemah yang berganti senjata: 7,4 / 9,7 / 14,7 menjadi 7,4 / 9,6 / 14,7 giliran. Hanya katana: 7,7 / 11,0 / 22,0 menjadi 7,7 / 11,0 / 21,7. Shaman berbeda paling banyak 0,2 giliran | ✅ simulasi |
| Pendekar makin jauh dari Origin Stone | Hanya katana, siswa kuat: giliran di luar 5 kotak 22% menjadi 39% (raja) dan 19% menjadi 30% (shaman). Siswa sedang dan lemah tetap | ⚠️ sebagian |
| Jeda animasi terasa lambat | 2,3 detik tiap boss marah | ⏳ siswa |
| Terasa seperti hukuman | Belum terukur | ⏳ siswa |
| Halaman berjalan | 145 kali marah di tiga ukuran layar: semua gesernya bilangan bulat sesuai aturan, HP pendekar tidak berubah, 0 galat | ✅ |

Celah yang tersisa:

- Persamaan yang lebih lama. Dengan katana melawan raja, salah satu dari 4 persamaan sebelumnya masih mengenai musuh persis sama di 44 sampai 46% giliran (tanpa dorongan 32 sampai 40%). Siswa perlu mengingat dan memilih yang cocok. Mengingat 5 persamaan, atau lebih sering memindahkan raja, tidak memperbaikinya.
- Bentuk yang sama (a dan jarak akar) tetap bisa digeser ke akar baru. Itu tugas variasi serangan dan combo.
- Jarak ke boss di giliran berikutnya ditentukan serangan berikutnya, bukan dorongan, jadi katana tidak dirugikan.

Pelajaran: periksa juga akar kedua. Tempat mendarat adalah tempat berangkat yang sah untuk persamaan yang sama.

Skrip: `skrip/ulang-akar.js`, `skrip/uji-marah.js`; `MARAH=0` pada `seimbang.js`, `combo.js`, dan `ulang-bentuk.js` mematikan dorongan. Belum diuji: siswa, vivo Y21, Smartboard.

## Perubahan 2026-12-28: serangan tertunda dan serangan cepat (versi coba terpisah)

Permintaan j ada di [keputusan.md](keputusan.md). Bentuknya di `SERANGAN.inti` (`tempo: 'tunda' | 'cepat'`), angkanya di `ATURAN.tempo`, tandanya di `halaman/tempo.js`.

- Tertunda, 8 bentuk: Back Step, Ambush Leap, Grave Leap, Shield Bash, Moonfall, Moonlit Leap, Crimson Volley, Gem Crusher. Bayangan paling jauh 0,75 kotak dari tempat awal musuh.
- Cepat, 8 bentuk: Cleaver Rush (2), Spirit Swoop (2), Moonlit Pounce (2), Wild Dash, Savage Lunge. Titik lemah 1 atau 2 kotak dari kaki pendekar. Jarak 1 hanya saat katana satu-satunya senjata, karena crossbow berangkat tepat di bawahnya dan staff tidak bisa berpuncak di sana.
- Kedua bentuk cepat Cleaver Rush tanpa jebakan, karena tulisan batasnya menutupi titik lemah.

| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| Bayangan sangat dekat berisiko untuk siswa lemah | Terbalik. Bila a bergeser satu langkah atau akar kedua meleset 1 kotak, katana masih kena titik lemah 48% pada bentuk cepat, 24% pada tertunda, 23% pada bentuk biasa. Crossbow 65%, 23%, 44% | ❌ meleset: yang lebih sulit adalah tertunda dengan crossbow |
| Selalu ada jawaban wajar | Bentuk senjata: paling sedikit 6 jawaban titik lemah untuk katana dan 5 untuk crossbow. Staff paling sedikit 4, termasuk puncak di tubuh, karena perisai Moon Guard menghalangi titik lemahnya | ✅ |
| Bentuk umum tetap bisa dikerjakan | Penyebut sampai 4: katana paling sedikit 5, crossbow 4. Staff 0 di sebagian situasi, untuk semua serangan tertunda Level 2 | ⚠️ staff di bentuk umum |
| Mengulang satu lintasan lebih sulit | Hanya katana, 300 pertarungan, lintasan terbaik (sebelum, sesudah): raja 22,6 dan 28,0 giliran, dua lintasan 11,8 dan 19,7. Moon Guard 5,8 dan 6,3. Dire Wolf tetap 3,9; Archer, Petarung, dan Shaman hampir sama | ✅ raja, sebagian kecil Moon Guard; ❌ lainnya |
| Lama pertarungan hampir sama | Siswa kuat, sedang, lemah yang berganti senjata melawan raja: 7,4 / 9,7 / 14,9 menjadi 7,4 / 9,5 / 14,9 giliran. Tumbang siswa lemah 0,34 menjadi 0,33; hanya katana 1,92 menjadi 1,72; Shaman hanya katana 0,18 menjadi 0,24 | ✅ simulasi (500 pertarungan) |
| Tanda terbaca di ponsel | 91 bentuk di 1366x700, 360x670, 820x1080: tidak ada yang keluar layar; permainan otomatis selesai 6 kali tanpa galat | ✅ halaman, ⏳ siswa |

3.522 situasi: 0 kontak tidak selaras pada serangan yang berubah. Belum diuji: siswa, vivo Y21, Smartboard. Pantau: apakah siswa membaca tanda Tertunda dan Cepat, atau hanya melihat titik kuning.

Skrip: `skrip/uji-tempo.js`.

## Perubahan 2026-12-28: senjata terbuka bertahap (versi coba terpisah)

Aturan j ada di [keputusan.md](keputusan.md). Datanya `ATURAN.buka`, aturannya `senjataBoleh()`. Briefing awal hanya membahas staff yang hilang dari Level 2; aturan crossbow datang saat perubahan sedang dikerjakan.

Simulasi 500 pertarungan, siswa kuat / sedang / lemah:

| Lawan | Permainan pertama, katana saja (giliran) | Main ulang, berganti senjata (giliran) | Tumbang siswa lemah |
|---|---|---|---|
| Dire Wolf | 2,2 / 3,1 / 4,6 | 2,3 / 3,1 / 4,3 | 0 dan 0 |
| Moon Guard | 3,2 / 4,3 / 6,9 | 3,2 / 4,2 / 6,3 | 0 dan 0 |
| Werewolf King | 7,7 / 10,9 / 20,9 | 7,4 / 9,6 / 14,6 | 1,65 dan 0,26 |

| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| Siswa lemah lebih sering tumbang melawan Werewolf King | 0,26 menjadi 1,65 kali per permainan, dan 43% lebih lama | ✅ simulasi, lebih berat dari dugaan |
| Beban kognitif turun: satu rumus | Isian Level 2 hanya bentuk akar; menu senjata hilang | ⏳ siswa |
| Layar ponsel lebih ringkas | Panel lebih ringkas, tetapi layar awal bertambah satu baris. Dua keterangan disembunyikan di layar selebar 400 px ke bawah supaya tombol Mulai terlihat di 360x670 | ✅ |

Pembanding, BELUM dipasang: balasan raja 30 menjadi 20 atau 15 saat katana hanya mengenai tubuh. Siswa lemah 20,9 menjadi 18,5 atau 17,0 giliran, tumbang 1,65 menjadi 1,43 atau 1,35. Jadi balasan bukan penyebab utamanya.

Simulasi tidak menghitung bantuan Tanya Nenek, yang sekarang ikut muncul di Level 2 selama hanya katana yang terbuka. Permainan otomatis Level 2 selesai 6 kali (permainan pertama dan main ulang, 3 ukuran layar) tanpa galat. Belum diuji: siswa, vivo Y21, Smartboard.

## Perubahan 2026-12-28: Level 3 (versi coba terpisah)

Permintaan j ada di [keputusan.md](keputusan.md), pilihan rancangannya di [usulan.md](usulan.md). Datanya di `aturan.js`, tampilannya di `halaman/gunung.js` dan `halaman/hitbox-level3.js`.

Simulasi permainan pertama, katana dan crossbow bergantian, 400 pertarungan, siswa kuat / sedang / lemah:

| Lawan | Giliran | Tumbang |
|---|---|---|
| Mountain Hawk | 3,3 / 4,2 / 5,8 | 0 / 0 / 0 |
| Griffin | 4,1 / 4,8 / 6,4 | 0 / 0 / 0 |
| Mountain Wyvern | 7,3 / 9,1 / 14,2 | 0 / 0,03 / 1,15 |

Pembanding: Werewolf King di permainan pertama, siswa lemah 20,9 giliran dan tumbang 1,65. Main ulang dengan tiga senjata melawan Mountain Wyvern (300 pertarungan): 7,3 / 9,1 / 13,5 giliran, siswa lemah tumbang 0,12.

| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| Konsep menguat: sasaran tinggi, batu memaksa memeriksa y di x kedua | Batu menahan paling banyak 5% serangan di simulasi (Hawk dan Wyvern; Griffin 0%). Apakah siswa sungguh menghitung y di sana belum diketahui | ⏳ siswa |
| Beban kognitif naik: crossbow baru dan batu datang bersamaan | Nenek mengenalkan crossbow, tukikan, platform, bukit, dan angin satu per satu saat pertama muncul | ⏳ siswa |
| Hitung cepat berkurang | Siswa sedang mendapat 1,3 soal cepat per giliran melawan Griffin dan 0,3 melawan Hawk (tiga senjata) | ⚠️ benar untuk Hawk, tidak untuk Griffin |
| Siswa lemah paling lama melawan Mountain Wyvern | 14,2 giliran dan tumbang 1,15, lebih ringan daripada Werewolf King karena sudah ada dua senjata. Dengan satu senjata saja: katana 29,3 giliran dan 2,9 tumbang; crossbow 19,7 dan 4,1 | ✅ simulasi |
| Batu bisa menutup semua jawaban wajar | Setiap bentuk serangan, untuk kaki pendekar x = −5 sampai 5, punya jawaban titik lemah untuk katana dan crossbow. 1.864 situasi, 0 kontak tidak selaras | ✅ |
| Satu lintasan bisa selalu kena | Katana a = −1/3 dengan jarak akar 6½ mengenai 85% situasi Mountain Wyvern. Mengulangnya kalah lama: Wyvern 26 giliran dan 3,9 tumbang, Griffin 6,3, Hawk 8,2 giliran | ⚠️ sering kena, tetapi tidak menguntungkan |
| Akar yang sama tidak bisa diulang | Mountain Wyvern katana 41% menjadi 1,3% dan crossbow 27% menjadi 0,1%; saat badai 44% menjadi 0% dan 32% menjadi 0,1% | ✅ simulasi |
| Mountain Wyvern memenuhi arena ponsel | 51 bentuk serangan dilihat di layar 360x670, 820x1080, dan 1366x700; permainan otomatis tidak keluar layar dan tanpa galat | ✅ halaman, ⏳ ponsel asli |
| Motivasi naik | Tidak bisa dinilai simulasi | ⏳ siswa |

Level 1 dan 2 tidak berubah: aturan lama dan baru memberi hasil sama pada 476.928 persamaan. Uji bentuk umum, tempo, kemarahan, dan bawah tanah lolos.

Pantau saat dicoba siswa: apakah batu dibaca sebagai penghalang, berapa kali serangan tertahan batu, dan apakah titik puncak di penutup dibaca dari titik kuning atau ditebak. Belum diuji: siswa, vivo Y21, Smartboard.

## Perubahan 2026-12-29: Level 3 dengan pijakan bertingkat (cabang dan versi coba tersendiri)

Pilihan j ada di [keputusan.md](keputusan.md). Kaki pendekar bukan lagi akar, jadi ketiga senjata memakai bentuk puncak di Level 3.

Simulasi permainan pertama, katana dan crossbow bergantian, 400 pertarungan, siswa kuat / sedang / lemah. Nilai a yang keliru ditolak tanpa memakai giliran, seperti di halaman, jadi separuh kekeliruan siswa tidak berakibat damage:

| Lawan | Giliran | Tumbang | Lantai datar, siswa lemah |
|---|---|---|---|
| Mountain Hawk | 3,1 / 3,5 / 4,5 | 0 / 0 / 0 | 5,8 |
| Griffin | 4,1 / 4,7 / 5,7 | 0 / 0 / 0 | 6,4 |
| Mountain Wyvern | 7,8 / 9,2 / 12,5 | 0 / 0 / 0,28 | 14,2, tumbang 1,15 |

Main ulang dengan tiga senjata melawan Mountain Wyvern (300 pertarungan): 7,6 / 9,7 / 12,4 giliran, tanpa tumbang.

| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| Konsep menguat: siswa memakai titik puncak dan satu titik lain untuk mencari a | Setiap giliran Level 3 sekarang membutuhkannya. Apakah siswa paham atau hanya mengikuti langkah belum diketahui | ⏳ siswa |
| Beban naik terutama di dua giliran pertama | Nenek menjelaskan pijakan di giliran pertama. Simulasi tidak mengukur beban | ⏳ siswa |
| Hitung cepat berkurang | Siswa sedang mendapat 0,6 soal cepat per giliran melawan Griffin (lantai datar 1,3 dengan tiga senjata) dan 0,1 melawan Hawk | ✅ simulasi |
| Siswa lemah selalu menaruh titik puncak di titik kuning | Bisa dilakukan di 80% giliran melawan Hawk, 85% melawan Wyvern, dan 39% melawan Griffin. Melawan Wyvern cara itu lebih lambat daripada memilih lintasan dengan cermat: 14,7 giliran dan tumbang 1,05 | ⚠️ sering bisa, tetapi bukan cara terbaik |
| Siswa lemah lebih sering tumbang | Tidak terjadi: 0,28 kali, lebih ringan daripada lantai datar. Simulasinya menganggap siswa mau menghitung ulang a yang ditolak | ❌ simulasi, ⏳ siswa |
| Nilai a menjadi pecahan yang rumit | Setiap serangan punya jawaban katana dan crossbow di titik lemah dengan a yang muat di isian dua angka. 1.408 situasi, 0 kontak tidak selaras | ✅ |
| Arena ponsel lebih penuh | 93 bentuk serangan dilihat di layar 360x670. Batu pijakan awalnya sulit terlihat, jadi warnanya diubah dan garis bahayanya ditipiskan | ✅ halaman, ⏳ ponsel asli |
| Persamaan lama tidak bisa diulang | Setelah boss marah, persamaan yang sama kena lagi di 0% sampai 0,2% giliran berikutnya | ✅ simulasi |
| Motivasi naik | Tidak bisa dinilai simulasi | ⏳ siswa |

Ditemukan dan diperbaiki saat menguji: di main ulang, Wing Gust dan Summit Tremor tidak pernah muncul karena titik puncak staff dari pijakan tinggi tidak bisa mengenai musuh yang rendah. Keduanya sekarang juga muncul saat pendekar di lantai.

Level 1 dan 2 tidak berubah: 635.904 persamaan memberi hasil sama. Permainan otomatis dari Archer, Dire Wolf, Hawk, Griffin (main ulang), dan Wyvern selesai di tiga ukuran layar tanpa galat dan tanpa teks yang meluap.

Pantau saat dicoba siswa: berapa kali a ditolak sebelum benar, apakah siswa memasukkan letak kaki atau menebak, dan apa yang mereka lakukan saat titik lemah lebih rendah dari kaki. Belum diuji: siswa, vivo Y21, Smartboard.

## Perubahan 2026-12-29: Level 1 sampai 3 mengikuti lore

Permintaan j: "Coba sesuaikan levelnya dengan Lore." / "Semua level". Angka HP, damage, dan bentuk serangan tidak berubah.

| Prediksi (briefing) | Hasil (uji otomatis, bukan siswa) | Status |
|---|---|---|
| Beban saat menghitung tetap | Percakapan hanya di luar giliran; panel soal dan arena tidak berubah ukuran | ⏳ siswa |
| Bacaan bertambah | Level 1: 26 kalimat, 220 kata; Level 2: 22 kalimat, 166 kata; Level 3: 21 kalimat, 152 kata; kalimat terpanjang 15 kata | ⚠️ perlu dilihat di kelas |
| Cerita tidak mengganggu setelah tumbang | Ulang dari cek poin dan "Main ulang" langsung ke soal; Lewati dan Esc bekerja | ✅ |
| Kotak teks bisa menutupi tokoh di layar kecil | Tidak terjadi: kotak menutupi panel soal, bukan arena (360×670, 820×1080, 1366×700, tanpa luapan) | ✅ |
| Konsep hampir netral | Sedikit menguat: pemurnian crossbow menambah dua soal akar tentang tanda, misalnya x + 2 = 0 jadi x = −2 | ⏳ siswa |
| Motivasi naik | Belum terukur | ⏳ siswa |

Cara mengukur di kelas: berapa siswa menekan Lewati, dan apakah mereka bisa menceritakan kembali siapa Ren.

## Perubahan 2026-12-29 (2): ULTIMATE setelah Level 1

Permintaan j: "Sistem combo sudah ada sejak awal. Ultimate setelah level 1". Simulasi Level 1 (`combo.js`, 300 sampai 400 permainan, katana, siswa kuat / sedang / lemah):

| Aturan | Giliran | Tumbang siswa lemah |
|---|---|---|
| Sebelumnya, dengan ULTIMATE | 10,5 / 15,1 / 23,4 | 0,13 |
| Tanpa ULTIMATE, combo tidak dipakai | 12,0 / 17,0 / 26,5 | 0,28 |
| Tanpa ULTIMATE, combo dipakai untuk serangan bawah tanah | 10,9 / 14,8 / 22,2 | 0,12 |

Goblin Shaman saja (600 permainan), siswa lemah: 14,2 menjadi 15,8 giliran, tumbang 0,17 menjadi 0,18.

| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| Siswa lemah lebih lama di Level 1 | 3 giliran lebih lama bila combo tidak dipakai; hilang bila serangan bawah tanah dipakai | sesuai simulasi |
| Siswa mencoba a positif di Level 1 | Belum terukur | ⏳ siswa |
| Bingung saat combo penuh tanpa tombol | Pesannya menunjuk serangan bawah tanah | ⏳ siswa |

## Perubahan 2026-12-29: Level 4, Kawah Mahkota

Permintaan j: "Tambahkan level 4 dan ingat kembali ciri khas tiap level. Kaji untuk sistem sekarang". Hanya di versi coba.

Ciri khas: Level 1 akar dan satu titik; Level 2 akar negatif dan dua fase; Level 3 titik puncak dan pijakan bertingkat; Level 4 bentuk umum, skala yang berubah, dan titik asal yang berpindah.

| Dimensi | Prediksi (briefing) | Hasil (simulasi dan main otomatis, bukan siswa) | Status |
|---|---|---|---|
| Konsep | Menguat: tiga bentuk bertemu di bentuk umum | Bentuk akar dan puncak sama-sama dipakai lalu dijabarkan; tiap pertarungan memakai yang sesuai boss aslinya | ⏳ siswa |
| Beban kognitif | Paling tinggi dari semua level | Nilai \|c\| sering 60 sampai 240, terbesar sekitar 330. Giliran pertama hanya c | ⚠️ ⏳ siswa |
| Hitung cepat | Mengecil | Main otomatis: 2 sampai 21 soal hitung per 15 sampai 27 giliran | ✅ |
| Pertarungan terlalu panjang | Mungkin | Lemah sampai kuat: tiap gema 4 sampai 6 giliran, Ren 9 sampai 12 giliran. Siswa lemah tumbang 0,5 kali melawan Ren | ✅ simulasi |
| Salah menjabarkan | Sering untuk siswa lemah | Simulasi mengandaikan siswa lemah ditolak 0,6 sampai 0,7 kali per giliran; giliran tidak hilang dan jenis kekeliruan disebut di Mudah | ⏳ siswa |
| Siswa membaca kotak, bukan angka sumbu | Risiko | Titik lemah dan kaki diberi label angka yang sudah memakai skala, jadi sumbu hanya perlu dibaca untuk memilih tempat mendarat. Risikonya kecil, tetapi latihan membaca skalanya juga berkurang | ⚠️ |
| Skala mendatar | Tidak diprediksi | Semula 1 kotak = 1 satuan di 75 sampai 98% pergantian. Pemilihannya diubah: kini 50 sampai 60% di Gema Shaman dan Ren ksatria, 65 sampai 90% di pertarungan lain | ⚠️ |
| Ponsel | Angka sumbu panjang, Ren berserk memenuhi layar | 360×670: tidak ada tulisan yang meluap; tubuh Ren berserk terpotong di tepi, titik lemahnya tetap terlihat | ✅ |
| Level 1 sampai 3 | Tidak berubah | 241.350 serangan acak dinilai aturan lama dan baru: 0 beda | ✅ |

Celah yang ikut dari Level 3: di Gema Wyvern dan dua wujud naga, menaruh titik puncak tepat di titik lemah hampir selalu kena. Kesulitannya pindah ke menjabarkan.

Diukur di kelas: berapa kali salah menjabarkan (dicatat di layar akhir), berapa kali mendarat di lava, dan apakah siswa memakai angka sumbu saat memilih tempat mendarat.

Alat: `skrip/uji-level4.js`, `skrip/seimbang-level4.js`, `skrip/foto-level4.js`, `skrip/bot.js`.

## Skala 1 sampai 5 tiap giliran, 2026-12-29 (permintaan j)

| Hal | Prediksi (briefing) | Hasil | Status |
|---|---|---|---|
| Selalu ada soal | Senjata yang dipegang punya jawaban wajar | 0 galat di 9 fase. Senjata lain bisa sulit: staff tanpa jawaban wajar di 18 sampai 72% situasi | ✅ |
| Ukuran *c* | Mengecil | Nilai tengah |*c*| 6 sampai 16, 90% di bawah 28 sampai 90 (sebelumnya sering 60 sampai 240) | ✅ |
| *a* pecahan | Lebih sering | 70 sampai 81% jawaban yang disarankan memakai *a* pecahan | ✅ terbukti, beban hitung naik |
| Sebaran skala | Merata | 1 sampai 4 sering muncul, mendatar 5 jarang karena jawabannya sering tidak rapi | ⚠️ |
| Tempo | Gelombang tiap giliran terasa lambat | Animasi dipersingkat setelah dua kali pertama: 650 + 250 ms | ⏳ siswa |

## Tebing dan jurang di Level 3 dan Gema Wyvern, 2026-12-29 (permintaan j)

| Hal | Prediksi (briefing) | Hasil | Status |
|---|---|---|---|
| Tempat mendarat ikut dihitung | Jawaban kena bisa tetap jatuh | 33 sampai 50% lintasan katana yang mengenai titik lemah berakhir di jurang | ✅ simulasi |
| Selalu ada jawaban aman | Harus dijamin | 1.500 giliran acak di 6 fase: senjata yang dipegang selalu punya jawaban aman | ✅ |
| Tata letak bertahan 2 giliran | Satu kesempatan memperbaiki | 94 sampai 100% bertahan 2 giliran; sisanya 1 giliran karena tidak ada serangan yang muat | ✅ |
| Siswa menghindari katana | Crossbow dan staff tidak terkena jurang | Belum terukur | ⏳ siswa |
| Ponsel | Tepi tebing harus jelas | 360×670: tidak ada tulisan meluap. Memilih tata letak 0,1 sampai 1 detik di peramban yang diperlambat 6 kali | ⚠️ |
| Level 1 dan 2 | Tidak berubah | Pembanding aturan lama dan baru: 0 beda | ✅ |

Diukur di kelas: senjata yang dipilih, dan berapa kali jatuh ke jurang per pertarungan. Alat: `skrip/uji-tebing.js`, `skrip/foto-tebing.js`. Simulasi seimbang di Level 3 masih memakai medan lama, jadi lama pertarungan di tebing belum disimulasikan.

## Tanda serangan cepat dan tertunda disederhanakan, 2026-12-29 (permintaan j)

| Hal | Prediksi (briefing) | Hasil | Status |
|---|---|---|---|
| Giliran mulai lebih cepat | Sekitar 0,7 detik | Gerakan pembuka dihapus: 700 ms (tertunda) dan 780 ms (cepat) | ✅ |
| Arena lebih lega di ponsel | Ya | 360×670: hanya simbol di atas musuh, tidak ada tulisan meluap | ✅ |
| Persamaan yang dicari sama | Tidak berubah | Letak bayangan dan kecepatan tidak diubah; `uji-tempo.js` 0 galat | ✅ |
| Siswa lemah paham simbolnya | Risiko | Dijelaskan sekali di Level 1, dan akibatnya tetap ditulis di panel | ⏳ siswa |

## Efek serangan staff dan crossbow, 2026-12-29 (permintaan j)

| Hal | Prediksi (briefing) | Hasil | Status |
|---|---|---|---|
| Staff mengarah ke puncak | Perhatian ke titik puncak | Ledakan hanya cincin di puncak; tiang cahaya, lengkung, serpihan, dan ledakan di sumbu x dihapus. Debris tetap sampai akar | ✅ foto, ⏳ siswa |
| Akar kedua staff kurang menonjol | Risiko | Debris dan garis putus-putus masih menunjuk ke akarnya | ⏳ siswa |
| Panah penanda terlihat | Ya | Panah berbatang sekitar 1 kotak, terbang 160 + 80 ms per kotak (sebelumnya 90 + 55), menancap sampai kristal kena | ✅ |
| Panah menutupi titik lemah di ponsel | Risiko | Label titik lemah memang disembunyikan saat menyerang, jadi tidak ada yang tertutup | ✅ |

Alat: `skrip/foto-efek.js`.

## Perubahan 2026-12-29: ULTIMATE tiap senjata, membatalkan serangan musuh

Katana Meteor Parabola, crossbow Comet Bolt, staff Twin Meteor. Damage tidak berubah. Uji: `skrip/uji-ultimate.js`, 24 pertarungan × 3 senjata, titik lemah, tubuh, dan meleset (`AKSI=serang` = pembanding).

| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| Ide kunci menguat: serangan menempuh persamaan siswa | Titik kena, puncak, dan akar tetap dari `nilai()`; belum terukur pada siswa | ⏳ siswa |
| Beban kognitif sama | Tidak ada nilai baru yang dihitung | ⏳ siswa |
| Siswa lemah terbantu saat hanya mengenai tubuh | Balasan 0 dari semua ULTIMATE yang mengenai tubuh; sebelumnya katana selalu dibalas | ✅ uji |
| Motivasi naik | Tidak bisa diukur tanpa siswa | ⏳ siswa |
| Risiko: dipakai sebagai jalan aman, bukan mengincar titik lemah | Belum terukur; bandingkan `REKAP.inti` dan `REKAP.badan` | ⏳ siswa |
| Risiko: animasi terasa lama | Titik kena 2,1 sampai 3,7 detik sejak ditekan; serangan biasa 0,4 sampai 2,6 detik | ⏳ siswa |
| Risiko: tidak pas di tebing atau ke kiri | Lolos di semua pertarungan, ke kiri dan ke kanan, juga saat kena sebelum puncak | ✅ uji |
| Perangkat: paling berat di ponsel | CPU 6× lebih lambat, 360×670: katana 41 fps (biasa 45), crossbow 39 (48), staff 30 (37). vivo Y21 belum | ⚠️ |

Dua masalah lama ikut ditemukan dan diperbaiki: lawan boss Level 1 dan 2, mendarat di angka pecahan (mis. 1,5) membuat permainan berhenti karena tidak ada serangan yang adil dari sana, sehingga pendekar kini melangkah ke angka bulat; staff dengan ORB yang muncul tepat di dinding tebing membuat giliran macet.

## Perubahan 2026-12-29 (2): ULTIMATE untuk *a* > 0

Katana Abyss Crescent, crossbow Abyss Comet, staff Twin Descent. Memakai ketiga slot combo dengan +30. Uji: `BAWAH=1 node skrip/uji-ultimate.js`.

| Prediksi (briefing) | Hasil | Status |
|---|---|---|
| Ide kunci menguat: titik terendah, kedua akar, dan arah buka terlihat | Seluruh lintasan digambar dari akar pertama sampai titik kena; belum terukur pada siswa | ⏳ siswa |
| Beban kognitif sedikit naik | Belum terukur | ⏳ siswa |
| Risiko: *a* negatif lebih mudah, jadi jarang dipakai | Belum terukur; bandingkan `REKAP.bawah` dan `REKAP.ultimate` | ⏳ siswa |
| Risiko: damage mengecil bila *a* besar | Terjadi: titik lemah 62 bisa turun sampai 19 (katana), aturan pengali lama | ⚠️ |
| Tidak perlu menghindar setelah kena | Tidak ada balasan atau sapuan di semua pertarungan | ✅ uji |
| Perangkat setara ULTIMATE biasa | CPU 6× lebih lambat: 37 sampai 39 fps, serangan bawah tanah biasa 40 sampai 41. Satu bingkai sekitar 0,7 detik saat arena mengecil sudah ada pada serangan biasa | ✅ simulasi, vivo Y21 belum |

## Wyvern melempar pendekar ke tebing lain, 2026-12-29 (dipilih j)

Penyebab: letak x pendekar tetap berubah, tetapi tata letak baru dibangun mengelilinginya, jadi ia tampak kembali ke tengah tebing.

| Hal | Prediksi (briefing) | Hasil | Status |
|---|---|---|---|
| Pendekar benar-benar berpindah | Ya | Simulasi: berakhir di tebing lain 90 sampai 94% (sebelumnya 32 sampai 46%). Di browser 78 dari 86 dorongan | ✅ uji |
| Tetap di tempatnya saat medan berubah | Ya | Pijakan bergeser 0 kali dari 49 pergantian di browser; jarak ke tengah tebing tidak berubah (sebelumnya 0,7 menjadi 0,2 kotak) | ✅ uji |
| Ide kunci menguat: persamaan dihitung ulang | Ya | Versi awal justru membuat persamaan terakhir masih kena titik lemah sampai 5% giliran, karena medan di sekitar kaki tetap. Setelah serangan seperti itu disaring: 0 | ⚠️ diperbaiki, ⏳ siswa |
| Risiko: jatuh dekat boss | Mungkin | Kurang dari 2 kotak dari boss 18 sampai 31% (sebelumnya 36 sampai 51%) | ✅ uji |
| Risiko: tidak ada tebing lain yang terjangkau | Sesekali | 6 sampai 10% dorongan tetap di tebing yang sama | ⚠️ |
| Risiko: tidak ada tata letak yang adil | Mungkin | 0 giliran tanpa tata letak | ✅ uji |
| Beban kognitif, motivasi | Sedikit naik, naik | Belum terukur | ⏳ siswa |

Alat: `skrip/uji-lempar.js`, `skrip/foto-lempar.js`.

## Tombol "Isi jawaban" di versi coba, 2026-12-29 (permintaan j)

| Hal | Prediksi (briefing) | Hasil | Status |
|---|---|---|---|
| Jawaban yang diisikan mengenai sasaran | Ya | 15 permainan otomatis hanya dengan tombol itu (4 lewat laptop Normal, 4 laptop Sulit, 4 ponsel Mudah, 3 ponsel bentuk umum), dari latihan sampai Skyfall: semua selesai, tidak ada jawaban yang ditolak atau meleset | ✅ uji |
| Tidak ada di versi terbit | Ya | `halaman/index.html` tidak memuatnya | ✅ uji |
| Muat di ponsel | Perlu dicek | 360×670 dan 1366×700, tidak menutupi combo | ✅ foto |
| Risiko: tidak ada jawaban yang wajar diketik untuk senjata yang dipegang | Sesekali | Tombol menulis "Tidak ada, ganti senjata"; terjadi 5 kali dari 221 soal | ⚠️ |
| Risiko: dipakai siswa | Mungkin | Hasil permainan di versi coba tidak bisa dipakai menilai siswa | ⏳ |

## Layar judul dengan nameplate, 2026-12-29

Nameplate pilihan j (ChatGPT, dipotong ke 347×182 piksel asli) di layar judul terpisah dengan satu tombol. Grid mati dan Origin Stone tidur sampai tombolnya ditekan. `?menu` di alamat melewati layar judul.

| Hal | Prediksi (briefing) | Hasil | Status |
|---|---|---|---|
| Ide kunci: parabola, puncak, akar | Hampir tidak berubah | Belum terukur | ⏳ siswa |
| Beban kognitif | Sedikit turun: satu tombol dulu | Tombol di layar pertama 1; menu lama tetap penuh di layar kedua. Kesan siswa belum terukur | ⏳ siswa |
| Motivasi | Sedikit naik | Belum terukur | ⏳ siswa |
| Terbaca di ponsel dan Smartboard | Ya, anak judul paling berisiko | Anak judul terbaca di foto 360 piksel; skala bulat 1×, 2×, 3× | ✅ foto, perangkat asli belum |
| Risiko: terpotong di layar kecil | Mungkin | Terjadi di ponsel mendatar (tombol di luar layar), sudah diperbaiki. Lolos di 7 ukuran | ✅ uji |
| Risiko: satu ketukan tambahan | Ya | Tepat satu; `?menu` melewatinya | ✅ uji |

Alat: `skrip/uji-judul.js`.

## Lobby peta dan versi pratinjau, 2026-12-29 (permintaan j)

Lobby peta dari game sebelumnya menjadi halaman pertama. Pertarungan dibuka lewat `?lawan=`, kemajuan disimpan per lawan, dan versi pratinjau memuat tombol "Isi jawaban".

| Hal | Prediksi (briefing) | Hasil | Status |
|---|---|---|---|
| Ide kunci | Hampir netral; kartu level menyebut satu ide | Belum terukur | ⏳ siswa |
| Beban kognitif | Turun: pilihan awal lebih sedikit | Layar awal dari 18 tombol lawan menjadi 4 level, satu terbuka. Kesan siswa belum terukur | ⏳ siswa |
| Hitung cepat | Tidak berubah | Kodenya tidak disentuh | ✅ |
| Motivasi | Naik | Belum terukur | ⏳ siswa |
| Siswa lemah melanjutkan dari lawan terakhir | Ya | Kemajuan tercatat per lawan; kartu menulis "Lanjutkan" | ✅ uji |
| Versi siswa tidak memuat jawaban | Ya | Berkasnya tidak diminta browser, tombolnya tidak ada | ✅ uji |
| Pratinjau tidak mengubah kemajuan | Ya | Tidak menulis apa pun dan tidak tertinggal setelah alamat biasa dibuka | ✅ uji |
| Muat di semua layar | Ya | Peta tanpa gulir di 6 ukuran, 320×568 sampai 1920×1080. Jendela Main ulang bisa digulir di ponsel mendatar | ✅ foto, perangkat asli belum |
| Risiko: siswa menemukan alamat pratinjau | Mungkin | Alamatnya terbuka, tanpa kata sandi | ⚠️ |
| Risiko: kemajuan hilang bila berganti perangkat | Ya | Kemajuan hanya di browser itu; ditulis di menu Pengaturan | ⚠️ |

Alat: `skrip/uji-lobby.js`.

## Kata sandi pratinjau lewat Google Sheet, 2026-12-29 (permintaan j)

Pratinjau meminta kata sandi. Google Apps Script membandingkannya dengan isi Google Sheet milik j, lalu mengirim kunci pembuka alat jawaban.

| Hal | Prediksi (briefing) | Hasil | Status |
|---|---|---|---|
| Konsep, beban kognitif, hitung cepat | Tidak berubah | Versi siswa lolos semua uji yang sama | ✅ uji |
| Motivasi | Usaha siswa lebih terjaga | Belum terukur | ⏳ siswa |
| Alamat pratinjau langsung | Ditolak | Lobby dan pertarungan sama-sama dialihkan ke halaman kata sandi; berkas jawaban tidak diminta | ✅ uji |
| Kata sandi benar, salah, kosong, server mati | Masing-masing punya pesan | Sesuai, dan sesudah server hidup kembali bisa masuk | ✅ uji, server tiruan |
| Ponsel dan Smartboard | Satu layar tambahan | Muat di 360×670 dan 1366×768; isian disamarkan | ✅ foto, perangkat asli belum |
| Risiko: internet atau server bermasalah | Pratinjau tidak bisa dibuka | Benar; versi siswa tidak terpengaruh | ⚠️ |
| Risiko: siswa yang paham kode | Masih bisa menghitung jawaban | Benar; alat jawaban lama juga masih ada di riwayat cabang publik | ⚠️ |

Server Google yang asli belum diuji: `Kode.gs` dijalankan di Node dengan layanan Google tiruan. Alat: `skrip/uji-lobby.js` (kasus "kata sandi" dan "server belum dipasang").

## Tampilan tahap 1, tebasan beragam, dan hadiah combo, 2026-12-29 (permintaan j)

Versi coba terpisah, belum terbit. Soal, waktu, dan damage tidak berubah.

| Hal | Prediksi (briefing) | Hasil | Status |
|---|---|---|---|
| Musuh Level 1 lebih mudah dibedakan | Selisih warna dari 89-97 menjadi 120 | Laptop 101-105, tablet 98-102, ponsel 87-92 (dari 89-97). Sasaran tidak tercapai. Garis tepinya jelas di foto, tetapi angka rata-rata ini hampir tidak menangkapnya | ⚠️ sebagian |
| Tebasan tidak monoton | Tiga jenis berbeda tiap QTE | Ya, penutup hanya bila tiga benar | ✅ uji |
| Risiko: giliran melambat | Sedikit | Dari 330 ms menjadi 333-433 ms, penutup 500-533 ms; paling banyak sekitar 0,3 detik per QTE. Hadiah combo menambah 1,1 detik pesan | ✅ uji |
| Letak pendekar dan musuh sesudah tebasan | Tetap | Tetap di 8 pertarungan | ✅ uji |
| ULTIMATE lebih cepat penuh karena hadiah | Naik | Simulasi Level 2, katana saja, tiga lawan: siswa kuat 2,3 menjadi 3,0 kali, sedang 2,2 menjadi 2,9, lemah 1,8 menjadi 2,3. Lama pertarungan hampir sama (sedang 16,2 menjadi 15,6 giliran) | ⚠️ perlu dipantau |
| Risiko: berhenti mencoba bentuk baru | Mungkin | Slot dari bentuk baru turun sedikit: kuat 8,5 menjadi 7,1, sedang 8,1 menjadi 7,4, lemah 6,6 menjadi 6,4 | ⚠️ siswa |
| Motivasi dan ketelitian hitung cepat | Naik | Belum terukur | ⏳ siswa |

Alat: `skrip/uji-tebas.js`, `skrip/combo.js` (HADIAH=0 sebagai pembanding). `uji-hijau.js` dibetulkan karena macet di dialog pembuka. Belum diuji: siswa, vivo Y21, Smartboard.

## Efek suara tahap 1, 2026-12-30 (permintaan j)

Versi coba terpisah, belum terbit. Soal, waktu, dan damage tidak berubah.

| Hal | Prediksi (briefing) | Hasil | Status |
|---|---|---|---|
| Hening saat menulis, berhitung, membaca | Selalu | Keluaran suara diukur 45 detik di 3 ukuran layar dengan kecepatan asli: nol di semua contoh. Bot memainkan Level 1-4 di 3 ukuran: tidak ada bunyi yang ditolak atau terpotong lebih dari 0,2 detik jam permainan (batas ketelitian bot yang dipercepat) | ✅ uji |
| Beban kognitif | Tetap | Paling banyak 2 bunyi sekaligus, terpanjang saat bertarung 0,7 detik. Pengaruhnya pada siswa belum terukur | ⏳ siswa |
| Pemahaman konsep | Hampir tetap; bunyi titik lemah mungkin mendorong menghitung a | Belum terukur | ⏳ siswa |
| Hitung cepat | Tetap | Batas waktu tidak berubah. Ketelitian belum terukur | ⏳ siswa |
| Motivasi | Naik | Belum terukur | ⏳ siswa |
| Risiko: siswa lemah sering mendengar bunyi salah | Dibuat lembut | Bunyi salah 9 dB lebih pelan dari titik lemah, yang paling pelan dari semua | ⚠️ siswa |
| Ponsel: nada rendah hilang | Mungkin | Energi di atas 300 Hz 64-99% di semua bunyi. Speaker vivo Y21 belum dicoba | ⚠️ perangkat |

Temuan: bunyi tebasan semula terpotong soal berikutnya sekitar 50 ms, lalu dipendekkan menjadi sekitar 0,1 detik.
Cara mengukur di kelas: banding ketelitian hitung cepat dan lama menulis persamaan dengan suara aktif dan bisu, lalu catat berapa siswa yang membisukan.
Alat: `skrip/uji-suara.js`, `skrip/ukur-suara.js`, dan hitungan bunyi di `skrip/bot.js`. Belum diuji: siswa, vivo Y21, Smartboard.

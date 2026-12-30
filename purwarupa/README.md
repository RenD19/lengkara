# Purwarupa Lengkara: Level 1 sampai 4

Pintu masuknya lobby (`../index.html`). `halaman/index.html` yang dibuka langsung menampilkan daftar semua lawan untuk uji coba. Di bawah permainannya ada penjelasan aturan dan hitbox tiap pose.

| Berkas di `halaman/` | Isinya |
|---|---|
| `aturan.js` | Semua angka, serangan musuh, dan penilaian lintasan |
| `hitbox-raja.js` | Hitbox tiap pose Dire Wolf, Moon Guard, dan Werewolf King |
| `hitbox-level1.js` | Hitbox boneka jerami dan goblin Level 1 |
| `hitbox-level3.js` | Hitbox Mountain Hawk, Griffin, dan Mountain Wyvern |
| `cerita.js` | Naskah percakapan tiap lawan, kotak percakapan, dan hadiah tiap akhir level |
| `hitbox-level4.js` | Hitbox Ren: ksatria, naga, berserk, manusia |
| `kawah.js` | Level 4: kawah, pulau, skala sumbu, pergantian wujud Ren, penutup Skyfall |
| `gunung.js` | Level 3: arena gunung, tebing dan jurang, batu penghalang, dialog, penutup staff |
| `latihan.js` | Latihan Nenek Parabela dan tombol Tanya Nenek |
| `arena-level1.js` | Halaman Nenek, hutan goblin, dan jebakan gantung |
| `duel.js` | Jalannya pertarungan dan isian persamaan |
| `umum.js` | Mode bentuk umum: menjabarkan, jenis kekeliruan, dan bantuannya |
| `lembah.js` | Serangan lewat bawah tanah (a > 0): tampilan dan jalannya |
| `tempo.js` | Simbol dan efek bayangan serangan tertunda (jam pasir) dan cepat (dua panah) |
| `gambar.js`, `proyektil-vertex.js` | Gambar arena, tokoh, dan efek staff |
| `sambung.js` | Penghubung lobby: membaca `?lawan=`, mencatat kemajuan, tombol kembali, dan membuka `coba/isi-jawaban.terkunci` di pratinjau |
| `kemajuan.js`, `layar-penuh.js` | Kemajuan siswa dan layar penuh, dipakai juga oleh lobby |
| `penjelasan.js` | Tabel di bawah permainan, dibaca dari `aturan.js` |

## Uji

Perlu Node. Skrip yang membuka peramban juga perlu Playwright.

```
node skrip/uji.js rain step low         # semua persamaan untuk serangan yang disebut; tanpa nama = semuanya, beberapa menit
node skrip/uji-orb.js                   # staff yang tidak melewati kristal
node skrip/seimbang.js '{}' 1500 raja   # simulasi siswa di permainan pertama (katana saja); ULANG=1 = main ulang dengan ketiga senjata; juga archer, petarung, shaman, serigala, penjaga, hawk, griffin, wyvern
node skrip/ulang-bentuk.js penjaga katana 200   # siswa yang mengulang satu lintasan terus
node skrip/bot.js /tmp/hasil/ archer    # memainkan halaman di 3 ukuran layar, mulai dari lawan ini
node skrip/uji-lobby.js /tmp/w          # lobby sampai kembali ke lobby, versi siswa dan pratinjau; tambahkan nama kasus untuk menjalankan satu saja
node skrip/uji-judul.js /tmp/w/         # layar judul di 7 ukuran layar; tambahkan berkas versi coba untuk mengujinya
node skrip/ukur-suara.js                 # panjang dan keras tiap bunyi; --kalibrasi sesudah mengubah resep di suara.js
node skrip/uji-suara.js /tmp/w/         # hening saat siswa berpikir (keluaran suara diukur), tombol bisu, tautan kelas
node skrip/uji-combo.js /tmp/w/         # aturan combo di halaman, 3 ukuran layar
ATURAN=3 node skrip/combo.js $PWD/.. 1 400   # simulasi combo Level 1 (2 = Level 2); SLOT, ULT, SISWA=1
node skrip/ulang-akar.js                 # seberapa sering akar yang sama masih bisa dipakai; CARA=tanpa|acak|ingat, FASE=1
node skrip/uji-level4.js [fase ...]        # Level 4: jawaban bulat di tiap skala, bolak-balik satuan, kontak
node skrip/seimbang-level4.js [jumlah]    # Level 4: lama pertarungan untuk siswa lemah, sedang, kuat
node skrip/foto-level4.js <folder>        # Level 4: foto di layar ponsel dan laptop
node skrip/uji-tempo.js                  # serangan tertunda dan cepat: letak bayangan dan banyak jawaban wajar
node skrip/uji-marah.js /tmp/w/         # boss marah di halaman, 3 ukuran layar
node skrip/uji-grafik.js /tmp/w/        # grafik langsung dan tombol Lihat lintasan di Mudah
node skrip/uji-umum.js /tmp/w/          # mode bentuk umum, ketiga senjata dan tingkat
node skrip/gabung.js /tmp/coba.html     # satu berkas untuk versi coba terpisah, dengan tombol "Isi jawaban" dari coba/isi-jawaban.js (tidak ikut repo, disimpan di luar)
node skrip/kunci-jawaban.js <berkas kunci>   # wajib setelah coba/isi-jawaban.js berubah
node skrip/uji-isi-jawaban.js /tmp/coba.html hawk ponsel mudah   # memainkan versi coba hanya dengan tombol itu
node skrip/uji-latihan.js 360 670 salah B   # memainkan latihan Nenek; foto ke /tmp/w/
```

`seimbang.js` menyimpan hitungan di `/tmp/seimbang-<lawan>-<banyak senjata>.json`. Hapus berkas itu setelah mengubah serangan atau situasi. Skrip `medan*`, `skema*`, `arena-lama*`, dan `gambar-*` membuat gambar di `arsip/`; beberapa di antaranya membaca gambar dari repo `permainan`.

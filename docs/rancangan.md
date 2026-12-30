# Rancangan game

Dokumen ini menjelaskan rancangan seperti yang berjalan di purwarupa per 2026-12-27. Tanda **[j]** berarti diputuskan atau diminta j ([keputusan.md](keputusan.md)). Tanda **[usulan]** berarti pilihan Claude yang belum disetujui ([usulan.md](usulan.md)).

## Inti

- Siswa membuat serangannya sendiri dengan menulis fungsi kuadrat. Semua lintasan yang kena diterima. **[j]**
- Memilih senjata terbaik untuk tiap keadaan adalah tantangan tersendiri. **[j]**
- Musuh yang bergerak meninggalkan bayangan di titik kontak. Bayangan itulah sasarannya. **[j]**
- Tidak ada soal atau pengecoh yang ditulis tangan. Tiap serangan musuh hanya berisi tempat musuh, titik lemah, dan daerah bahaya. **[usulan]**

## Satu giliran

1. Musuh menunjukkan rencananya: bayangan biru, titik lemah kuning, daerah bahaya merah.
2. Siswa memilih senjata. Senjata terakhir diingat.
3. Siswa mengisi persamaan, lalu menekan Serang, ULTIMATE, atau Charge.
4. Serangan dan musuh bergerak bersamaan dan bertemu di bayangan.
5. Bila pendekar berakhir di daerah merah, muncul dua soal hitung cepat untuk menghindar. Bila salah, ia kena damage dan terpental.

![Bayangan Dire Wolf sebagai sasaran](gambar/contoh-dire-wolf.png)

## Senjata

| Senjata | Persamaan | Cara menyerang | Risiko |
|---|---|---|---|
| **Katana** | y = a(x − x₁)(x − x₂) | Melompat ke titik lemah, atau mendarat di daerah hijau dekat musuh lalu menebas lewat 3 soal hitung cepat **[j]** | Kena tubuh saja dibalas musuh. Mendarat di bawah musuh kena damage **[j]** |
| **Crossbow** | y = a(x − x₁)(x − x₂) | Panah penanda lurus sebelum musuh bergerak, lalu tembakan kristal **[j]** | Tetap di tempat yang diincar musuh |
| **Staff** | y = a(x − xₚ)² + yₚ **[j]** | Meteor meledak di titik puncak, lebih dahsyat bila musuh ada di sana. Debrisnya berakhir di akar **[j]** | Tetap di tempat yang diincar musuh, kecuali saat Charge |

- Lintasan staff harus melewati kristal (ORB), 1 kotak di depan dan 1 kotak di atas pendekar. Bila tidak, ORB terbentuk di akar persamaannya dan damagenya jauh lebih kecil. **[j]**
- Charge memakai persamaan staff untuk melompat dan menyimpan tenaga. ORB terlihat selama ada tenaga. **[j]**
- Isian pecahan ditulis bersusun, pembilang di atas penyebut. **[j]**
- Combo punya 3 slot. **[j]** Slot terisi bila serangan mengenai titik lemah dengan bentuk lintasan yang belum ada di sana. Bentuk = nilai a dan jarak kedua akar, jadi lintasan yang digeser tetap sama. Kena tubuh dan meleset tidak mengubah slot. Tiga tebasan yang semuanya benar menambah 1 slot sebagai hadiah, di luar slot dari serangannya, tetap paling banyak 3. **[j]** 29 Des (versi coba)
- a > 0 membuka serangan lewat bawah tanah untuk ketiga senjata, memakai 1 slot combo. **[j]** Rinciannya di `ATURAN.lembah`. **[usulan]**
- Slot penuh membuka ULTIMATE di semua level. Isinya terbawa ke lawan berikutnya. **[j]**

### Damage sekarang

Semua angka ini **[usulan]**, kecuali sentuhan staff di luar puncak (12), yang dipilih j.

| Senjata | Tubuh | Titik lemah | Lainnya |
|---|---|---|---|
| Katana | 14, lalu dibalas 30 oleh raja (15 Dire Wolf, 20 Moon Guard) | 32 | Tebas 3 × 10; tertimpa musuh 20 |
| Crossbow | 14 | 30 | Panah penanda 6 |
| Staff | 28 bila puncaknya di tubuh, 12 bila hanya tersentuh | 44 bila puncaknya di sana | Tanpa melewati ORB tinggal 30%; Charge +20, paling banyak 40 |

ULTIMATE menambah 30.

## Musuh

| Musuh | HP | Yang dilatih | Serangan |
|---|---|---|---|
| Dire Wolf | 90 | Sasaran rendah dan cepat | Moonlit Pounce, Moon Howl, Wild Dash |
| Moon Guard | 100 | Tinggi lintasan, karena perisainya menahan | Shield Bash, Half-Moon Wave, Moonfall |
| Werewolf King | 280 | Dua fase, semua senjata | Hunter's Mark, Moonlit Leap, Crimson Volley, lalu Savage Lunge, Gem Crusher, Crescent Claw |

- Musuh selalu mengincar tempat pendekar dan bisa membuatnya terpental. **[j]**
- Sapuan lantai harus dilompati: Wild Dash, Half-Moon Wave, Hunter's Mark, Crescent Claw. Crossbow dan staff tetap boleh menembak, tetapi pasti kena damage. **[j]**
- Titik lemah menghentikan serangan musuh, kecuali sapuan yang sudah dilepas. **[usulan]**
- Boss marah tiap titik lemahnya kena dan menggeser pendekar dengan bilangan bulat, tanpa damage, supaya akar yang sama tidak bisa dipakai berulang kali. Tiap boss punya caranya sendiri: Soul Pull, Spirit Gale, Royal Roar. **[j]** Nama, arah Goblin Shaman, dan tempat jatuhnya **[usulan]**.
- Setiap pose punya hitbox sendiri. **[j]**
- Kotak hitbox hanya tampil di versi uji coba. Bayangan musuh dan tanda titik lemah tetap terlihat di semua versi. **[j]**

### Level 1

Terpasang 28 Des, angka dan serangannya [usulan] kecuali latihan Nenek dan urutan lawannya, yang mengikuti Level 1 game sebelumnya.

| Lawan | HP | Serangan |
|---|---|---|
| Latihan Nenek Parabela (boneka jerami) | tidak ada | Membaca lantai angka; mengisi x₁ dan x₂; menghitung a dari satu titik; satu serangan utuh |
| Goblin Archer | 100 | Arrow Rain, Back Step, Low Shot |
| Goblin Petarung | 120 | Ambush Leap, Charge Sweep, Cleaver Rush |
| Goblin Shaman | 200 | Soul Wave, Spirit Orb, Grave Leap; mulai HP 100 ia terbang: Diving Orb, Soul Storm, Spirit Swoop |

Low Shot, Charge Sweep, dan Soul Wave harus dilompati. Di hutan, jebakan gantung membatasi tinggi lompatan pada beberapa serangan. Tombol Tanya Nenek memberi langkah berikutnya tanpa menyebut jawabannya.

### Level 3: Vertex Mount

Terpasang 28 Des di versi coba terpisah. Urutan lawan dan desain gambarnya dari j di game sebelumnya. Serangan, angka, dan letaknya [usulan].

| Lawan | HP | Balasan | Serangan |
|---|---|---|---|
| Mountain Hawk | 100 | 15 | Feather Volley, Diving Strike, Cliff Shelter |
| Griffin | 130 | 20 | Sky Dive, Wing Gust (mendorong, tanpa damage), Talon Rush |
| Mountain Wyvern | 260, badai mulai HP 130 | 25 | Boulder Drop, Peak Raise, Tail Tremor; lalu Summit Dive, Stone Barrier, Rockstorm |

- Permainan pertama memakai katana dan crossbow. Staff didapat di serangan terakhir Mountain Wyvern. **[j]**
- Batu melayang dan bukit adalah penghalang lintasan: harus dilewati di atas atau di bawahnya. **[usulan]**
- Pendekar berdiri di pijakan bertingkat, jadi kakinya bukan akar. **[j]** Semua senjata memakai bentuk puncak: pilih titik puncak, lalu cari a dari letak kaki. Tingginya 0 sampai 2 dan berganti paling lama tiap dua giliran. **[usulan]**
- Mountain Wyvern marah dengan Twin Gust: dua dorongan bilangan bulat berturut-turut, siswa menjumlahkannya. **[usulan]**
- Penutup: pada sisa HP 12 Mountain Wyvern hanya bisa dijatuhkan dengan titik puncak staff tepat di titik lemahnya. Tanpa batas waktu; setelah dua kali keliru titik puncaknya diisikan, dan a tetap dicari siswa. **[usulan]**

## Arena

- Level 1 dan 2 datar, tanpa penghalang tambahan kecuali sesuai tema. Mulai Level 3 pijakannya bertingkat. **[j]**
- Bisa bergeser jauh; siswa diberi peringatan bahwa persamaan lebih mudah di sekitar Origin Stone (0, 0). **[j]** Batasnya x = −12 sampai 12, dan peringatan muncul lewat 5 kotak. **[usulan]**
- Pemain mengatur posisinya sendiri dengan lompatan katana. **[j]**

## Cek poin

- Cek poin mengikuti HP boss. Bila tumbang, HP pendekar kembali ke sisa saat masuk cek poin itu. HP yang sedikit adalah risiko yang disengaja, jadi tidak ada lantai HP. **[j]**
- Letaknya di HP raja 210, 140, dan 70. **[usulan]**

## Bantuan dan tingkat kesulitan

- Giliran pertama hanya mengisi satu nilai, lalu bertahap bebas. Bantuan kembali setelah dua giliran tanpa kena. **[usulan]**
- Mudah: lintasan terlihat saat mengisi. Normal: hanya tanda x₁ dan x₂. Sulit: tanpa tanda, kotak tubuh tersembunyi. **[usulan]** Di versi selain uji coba, hitbox tersembunyi di semua tingkat. **[j]**
- Permainan pertama: Level 1 dan 2 hanya katana, crossbow didapat setelah Level 2, staff setelah Level 3. Saat main ulang atau di Sulit, senjata yang sudah terbuka bisa dipakai di level mana pun. Satu senjata boleh lebih sulit di level tertentu. **[j]**

## Belum dirancang

Musik. (Efek suara ada di versi coba terpisah sejak 2026-12-30, lihat `docs/keputusan.md`. Level 4 sudah ada di versi coba, lihat `docs/keputusan.md`.) Bahan dari game sebelumnya bisa dipakai lagi bila j menginginkannya.

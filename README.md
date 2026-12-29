# Lengkara: Duel Parabola

Repo desain untuk game belajar fungsi kuadrat. Siswa menulis persamaannya sendiri untuk menyerang, dan semua lintasan yang mengenai musuh diterima. Tidak ada pilihan ganda.

![Contoh giliran dengan staff](docs/gambar/contoh-staff.png)

Tahap sekarang: **lobby peta dan purwarupa Level 1 sampai 4**, dari latihan Nenek Parabela sampai Ren. Belum pernah dicoba siswa.

## Isi

| Tempat | Isinya |
|---|---|
| [docs/rancangan.md](docs/rancangan.md) | Rancangan game: alur giliran, senjata, musuh, tingkat kesulitan |
| [docs/keputusan.md](docs/keputusan.md) | Keputusan j, dengan tanggal dan kutipannya |
| [docs/usulan.md](docs/usulan.md) | Usulan Claude yang belum disetujui, dan hal yang masih terbuka |
| [docs/evaluasi-belajar.md](docs/evaluasi-belajar.md) | Kerangka evaluasi yang dibaca sebelum setiap perubahan |
| [docs/log-evaluasi.md](docs/log-evaluasi.md) | Prediksi dan hasil uji sejauh ini |
| [index.html](index.html), [lobby/](lobby/) | Lobby: peta level, Main ulang, koleksi, pengaturan |
| [pratinjau/](pratinjau/) | Pintu masuk versi pratinjau untuk guru |
| [purwarupa/](purwarupa/) | Purwarupa yang bisa dimainkan, dan skrip ujinya |
| [hitbox-musuh/](hitbox-musuh/) | Rancangan hitbox 18 pose musuh dari Level 1 sampai 4 |
| [arsip/](arsip/) | Gambar medan yang pernah dirancang dan belum atau tidak dipakai |

## Memainkan

| Versi | Alamat | Isinya |
|---|---|---|
| Siswa | https://rend19.github.io/lengkara/ | Level terbuka berurutan, kemajuan tersimpan di perangkat, tanpa kotak hitbox |
| Pratinjau guru | https://rend19.github.io/lengkara/pratinjau/ | Semua level terbuka, tombol "Isi jawaban", kotak hitbox, dan penjelasan aturan. Kemajuan tidak ditulis |

Kedua versi memakai kode yang sama; bedanya hanya `?pratinjau=1` di alamat. Alamat pratinjau tidak dikunci, jadi siswa yang mengetahuinya bisa membukanya.

Dari salinan lokal: buka `index.html` di peramban. Tidak ada yang perlu dipasang.

## Aturan kerja

1. Baca `docs/evaluasi-belajar.md`, lalu tulis briefing singkat sebelum mengubah rancangan.
2. Keputusan j masuk ke `docs/keputusan.md`. Yang lain tetap di `docs/usulan.md` sampai j menyetujuinya.
3. Semua angka pertarungan ada di `purwarupa/halaman/aturan.js`, tidak tersebar di kode lain.
4. Catat hasilnya di `docs/log-evaluasi.md`.

Game sebelumnya ada di [RenD19/permainan](https://github.com/RenD19/permainan) dan tidak berubah oleh repo ini.

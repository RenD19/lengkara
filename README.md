# Lengkara: Duel Parabola

Repo desain untuk game belajar fungsi kuadrat. Siswa menulis persamaannya sendiri untuk menyerang, dan semua lintasan yang mengenai musuh diterima. Tidak ada pilihan ganda.

![Contoh giliran dengan staff](docs/gambar/contoh-staff.png)

Tahap sekarang: **desain dan satu purwarupa** (Level 1: latihan Nenek Parabela, Goblin Archer, Goblin Petarung, Goblin Shaman; Level 2: Dire Wolf, Moon Guard, Werewolf King). Belum pernah dicoba siswa.

## Isi

| Tempat | Isinya |
|---|---|
| [docs/rancangan.md](docs/rancangan.md) | Rancangan game: alur giliran, senjata, musuh, tingkat kesulitan |
| [docs/keputusan.md](docs/keputusan.md) | Keputusan j, dengan tanggal dan kutipannya |
| [docs/usulan.md](docs/usulan.md) | Usulan Claude yang belum disetujui, dan hal yang masih terbuka |
| [docs/evaluasi-belajar.md](docs/evaluasi-belajar.md) | Kerangka evaluasi yang dibaca sebelum setiap perubahan |
| [docs/log-evaluasi.md](docs/log-evaluasi.md) | Prediksi dan hasil uji sejauh ini |
| [purwarupa/](purwarupa/) | Purwarupa yang bisa dimainkan, dan skrip ujinya |
| [hitbox-musuh/](hitbox-musuh/) | Rancangan hitbox 18 pose musuh dari Level 1 sampai 4 |
| [arsip/](arsip/) | Gambar medan yang pernah dirancang dan belum atau tidak dipakai |

## Memainkan purwarupa

Langsung di peramban: **https://rend19.github.io/lengkara/**

Dari salinan lokal: buka `index.html` di peramban; halaman itu langsung menuju `purwarupa/halaman/`. Tidak ada yang perlu dipasang.

## Aturan kerja

1. Baca `docs/evaluasi-belajar.md`, lalu tulis briefing singkat sebelum mengubah rancangan.
2. Keputusan j masuk ke `docs/keputusan.md`. Yang lain tetap di `docs/usulan.md` sampai j menyetujuinya.
3. Semua angka pertarungan ada di `purwarupa/halaman/aturan.js`, tidak tersebar di kode lain.
4. Catat hasilnya di `docs/log-evaluasi.md`.

Game sebelumnya ada di [RenD19/permainan](https://github.com/RenD19/permainan) dan tidak berubah oleh repo ini.

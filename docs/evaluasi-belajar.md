# Evaluasi cara siswa belajar

Dibaca sebelum setiap perubahan rancangan atau purwarupa. Diturunkan dari kerangka di repo `permainan` dan disesuaikan untuk pertarungan bebas.

## Alur kerja

1. Baca halaman ini dan entri terbaru di [log-evaluasi.md](log-evaluasi.md).
2. Tulis briefing dengan templat di bawah sebelum mengubah apa pun.
3. Kerjakan, lalu kumpulkan bukti yang disebut di "Cara mengukur".
4. Catat hasilnya di log: ✅ terbukti, ⚠️ sebagian, ❌ meleset, ⏳ belum bisa diukur.
5. Perbarui halaman ini bila ada pelajaran baru.

## Dimensi yang dinilai

### 1. Pemahaman konsep

| Bagian persamaan | Terlihat di permainan | Bukti siswa memahaminya |
|---|---|---|
| Akar x₁, x₂ | Tempat berangkat dan mendarat | Memilih tempat mendarat yang aman, bukan mencoba-coba |
| Nilai a | Tinggi lintasan pada jarak akar yang sama | Mengenai titik lemah, bukan hanya tubuh |
| Titik puncak (xₚ, yₚ) | Tempat meteor staff meledak | Menaruh puncak di musuh |
| a dari puncak dan satu titik | Lintasan staff melewati kristal | Menghitung a dari letak kristal |

Pertanyaan utama: apakah siswa bisa menang tanpa menghitung, atau dengan satu persamaan yang sama terus?

### 2. Beban kognitif

- Berapa nilai bebas yang harus dipikirkan sekaligus?
- Apakah aturan ketiga senjata mudah dibedakan?
- Apakah bayangan, titik lemah, daerah merah, dan daerah hijau terbaca tanpa penjelasan?

### 3. Hitung cepat

- Apakah waktunya cukup untuk siswa lemah?
- Apakah porsinya masih lebih kecil dari soal fungsi?

### 4. Motivasi

- Apakah siswa mengerti kenapa serangannya meleset?
- Apakah kesalahan terasa adil, termasuk mengulang dari cek poin dengan HP sedikit?

### 5. Siswa lemah dan kuat

- Siswa lemah: berapa kali tumbang, dan apakah ia mengganti senjata sebelum tumbang kedua?
- Siswa kuat: apakah masih ada keputusan sulit, atau satu pola selalu menang?

### 6. Perangkat

| Perangkat | Kondisi | Yang dicek |
|---|---|---|
| **vivo Y21** (ponsel siswa/guru) | 360×800 CSS (≈360×670 dengan bilah Chrome), Android 12, kelas bawah, sentuh | Tanpa gulir, tombol ≥40 px, teks terbaca, ±60 fps dengan CPU 6× lambat, label KETUK! |
| **Smartboard Hisense 75"** (kelas) | 4K, Android 13, mode papan pintar lebar 1366, multi-touch | Terbaca dari bangku belakang, tombol angka di `#keys`, papan ketik Android tidak menutupi, siswa maju bergantian |
| iPad / Mac | Safari, tanpa scroll | Tata letak di 1180×740, 1024×680, 820×1080, 768×940, 1440×790, 1280×700 |

## Templat briefing

Salin ke thread sebelum mulai bekerja:

```
Briefing evaluasi belajar: <nama perubahan>
Perubahan: <apa yang berubah bagi siswa, 1–2 kalimat>
Ide kunci: <lawan/level + efek ke ide kunci: menguatkan / netral / mengaburkan>
Prediksi efek:
- Beban kognitif: <naik/turun/sama + alasan>
- QTE: <…>
- Motivasi/alur: <…>
- Siswa lemah: <…> · Siswa kuat: <…>
- Perangkat (vivo Y21 / Smartboard): <…>
Risiko: <1–3 risiko paling mungkin>
Cara mengukur: <uji otomatis/tangkapan layar yang dibuat sekarang> + <yang perlu dicek bersama siswa: pengamatan kelas, jumlah percobaan, waktu per giliran>
```

## Cara mengukur

- **Tanpa siswa:** `purwarupa/skrip/uji.js` mencoba semua persamaan di semua situasi, `seimbang.js` mensimulasikan siswa kuat, sedang, dan lemah, `bot.js` memainkan halaman di tiga ukuran layar.
- **Dengan siswa:** jumlah giliran, berapa kali tumbang, senjata yang dipilih, dan apakah a dihitung atau ditebak.

## Pelajaran sejauh ini

- Simulasi tidak bisa menilai motivasi atau kebingungan. Jangan tulis ✅ untuk hal itu tanpa siswa.
- Periksa selalu satu lintasan yang sama di semua situasi. Pola pemenang tunggal sudah beberapa kali muncul.
- Mengubah satu angka damage bisa memindahkan senjata terbaik. Jalankan `seimbang.js` untuk ketiga senjata.
- Penghalang di tengah lintasan memaksa siswa memeriksa y di x kedua. Periksa bahwa setiap senjata masih punya jawaban dengan pecahan sederhana setelah penghalang dipasang.
- Tempat mendarat juga akar. Setelah katana mendarat, persamaan yang sama bisa dipakai untuk melompat balik. Uji pengulangan akar dengan `ulang-akar.js`.

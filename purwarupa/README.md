# Purwarupa duel bebas Level 2

Buka `halaman/index.html` di peramban. Di bawah permainannya ada penjelasan aturan dan hitbox tiap pose.

| Berkas di `halaman/` | Isinya |
|---|---|
| `aturan.js` | Semua angka, serangan musuh, dan penilaian lintasan |
| `hitbox-raja.js` | Hitbox tiap pose Dire Wolf, Moon Guard, dan Werewolf King |
| `duel.js` | Jalannya pertarungan dan isian persamaan |
| `gambar.js`, `proyektil-vertex.js` | Gambar arena, tokoh, dan efek staff |
| `penjelasan.js` | Tabel di bawah permainan, dibaca dari `aturan.js` |

## Uji

Perlu Node. Skrip yang membuka peramban juga perlu Playwright.

```
node skrip/uji.js                       # semua persamaan di semua situasi, sekitar 40 detik
node skrip/uji-orb.js                   # staff yang tidak melewati kristal
node skrip/seimbang.js '{}' 1500 raja   # simulasi siswa; juga serigala atau penjaga
node skrip/bot.js /tmp/hasil/           # memainkan halaman di 3 ukuran layar
```

`seimbang.js` menyimpan hitungan di `/tmp/seimbang-hasil.json`. Hapus berkas itu setelah mengubah serangan atau situasi. Skrip `medan*`, `skema*`, `arena-lama*`, dan `gambar-*` membuat gambar di `arsip/`; beberapa di antaranya membaca gambar dari repo `permainan`.

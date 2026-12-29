/* ===== Isi lobby: level, crystal, dan lawan Main ulang. Menambah level atau lawan cukup di sini. =====
   Kemajuan (level terbuka, lawan yang sudah kalah) dihitung purwarupa/halaman/kemajuan.js. */
'use strict';
window.DAFTAR = {
  /* nama = papan di peta */
  LEVEL: [
    { n: 1, nama: "Hutan", judul: "Hutan Perbatasan", topik: "Akar dan nilai a", ide: "Akar menentukan tempat berangkat dan mendarat. Nilai a menentukan tinggi lintasannya." },
    { n: 2, nama: "Reruntuhan", judul: "Reruntuhan di Tebing", topik: "Akar dan sumbu simetri", ide: "Titik puncak selalu tepat di tengah kedua akarnya." },
    { n: 3, nama: "Puncak", judul: "Vertex Mount", topik: "Titik puncak", ide: "Bentuk puncak langsung menunjukkan titik tertinggi lintasan." },
    { n: 4, nama: "Gunung Api", judul: "Kawah Mahkota", topik: "Bentuk umum", ide: "Bentuk umum menyatukan arah buka, akar, dan titik puncak." }
  ],
  /* Hadiah tiap level. f = gambar ke- di crystal.png, x dan y = letaknya di gear */
  CRYSTAL: [
    { nama: "Curve Crystal", warna: "ungu", f: 0, x: 10, y: 36, dari: "Goblin Shaman", guna: "Membuka ULTIMATE", ide: "Nilai a: arah buka dan lebar lengkung", rumus: "y = <u>a</u>(x − x₁)(x − x₂)" },
    { nama: "Root Crystal", warna: "biru", f: 1, x: 38, y: 36, dari: "Werewolf King", guna: "Tenaga Magic Crossbow", ide: "Kedua akar x₁ dan x₂", rumus: "y = a(x − <u>x₁</u>)(x − <u>x₂</u>)" },
    { nama: "Vertex Crystal", warna: "putih", f: 2, x: 24, y: 9, dari: "Mountain Wyvern", guna: "Tenaga Staff of Vertex", ide: "Titik puncak (xₚ, yₚ)", rumus: "y = a(x − <u>xₚ</u>)² + <u>yₚ</u>" }
  ],
  /* id = nilai ?lawan= di halaman pertarungan. gambar = lobby/gambar/musuh-<gambar>.png. mulai = fase yang bisa dipilih. */
  LAWAN: {
    1: [{ id: "latihan", nama: "Latihan Nenek", gambar: "latihan" }, { id: "archer", nama: "Goblin Archer", gambar: "archer" }, { id: "petarung", nama: "Goblin Petarung", gambar: "petarung" },
      { id: "shaman", nama: "Goblin Shaman", gambar: "shaman", boss: true, mulai: [["shaman", "Awal"], ["murka", "Terbang"]] }],
    2: [{ id: "serigala", nama: "Dire Wolf", gambar: "direwolf" }, { id: "penjaga", nama: "Moon Guard", gambar: "moonguard" },
      { id: "1", nama: "Werewolf King", gambar: "werewolf", boss: true, mulai: [["1", "Awal"], ["2", "Cakar"]] }],
    3: [{ id: "hawk", nama: "Mountain Hawk", gambar: "hawk" }, { id: "griffin", nama: "Griffin", gambar: "griffin" },
      { id: "wyvern", nama: "Mountain Wyvern", gambar: "wyvern", boss: true, mulai: [["wyvern", "Awal"], ["badai", "Terbang"]] }],
    4: [{ id: "gshaman", nama: "Gema Shaman", gambar: "gemashaman", mulai: [["gshaman", "Awal"], ["gmurka", "Terbang"]] }, { id: "gxbow", nama: "Gema Werewolf", gambar: "gemawerewolf", mulai: [["gxbow", "Awal"], ["gcakar", "Cakar"]] },
      { id: "gwyvern", nama: "Gema Wyvern", gambar: "gemawyvern", mulai: [["gwyvern", "Awal"], ["gbadai", "Terbang"]] },
      { id: "ksatria", nama: "Ren", gambar: "ren", boss: true, mulai: [["ksatria", "Ksatria"], ["naga", "Naga"], ["berserk", "Berserk"]] }]
  },
  TINGKAT: [["mudah", "Mudah"], ["normal", "Normal"], ["sulit", "Sulit"]],
  /* Kalimat Nenek Parabela saat pendekar berlatih */
  NENEK: { benar: ["Bagus, tepat sasaran!", "Ya, begitu!"], salah: ["Terlalu jauh. Maju selangkah.", "Perhatikan jarakmu dulu."] }
};
/* Alamat pertarungan; mode pratinjau selalu ikut terbawa */
DAFTAR.alamat = o => "purwarupa/halaman/index.html?" + new URLSearchParams({ ...o, ...(Kemajuan.pratinjau ? { pratinjau: "1" } : {}) });

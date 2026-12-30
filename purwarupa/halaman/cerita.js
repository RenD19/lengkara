/* CERITA: percakapan sebelum dan sesudah tiap lawan, hadiah tiap akhir level, dan gambarnya.
   Naskah disalin dari lore yang disetujui j (repo permainan, bersama/percakapan/naskah.js). Kalimat Nenek yang menunjuk cara main lama diganti dan ditandai "diganti".
   Satu baris = [siapa, teks, wajah]. *...* = yang dicari (kuning), _x_ = variabel. Sekitar 14 kata per giliran dan 4 giliran per percakapan.
   Tampil sekali: tidak diulang setelah tumbang, dan tidak tampil di "Main ulang". */
'use strict';
const TEMPAT = { archer: 'Halaman Nenek Parabela', petarung: 'Hutan Perbatasan', shaman: 'Hutan Perbatasan', serigala: 'Reruntuhan di Tebing', penjaga: 'Reruntuhan di Tebing', raja: 'Reruntuhan di Tebing', hawk: 'Vertex Mount', griffin: 'Vertex Mount', wyvern: 'Vertex Mount', gemaShaman: 'Kawah Mahkota', gemaRaja: 'Kawah Mahkota', gemaWyvern: 'Kawah Mahkota', ren: 'Kawah Mahkota' };
const TOKOH = { pendekar: 'Pendekar', nenek: 'Nenek Parabela', archer: 'Goblin Archer', petarung: 'Goblin Petarung', shaman: 'Goblin Shaman', serigala: 'Dire Wolf', penjaga: 'Moon Guard', raja: 'Werewolf King', hawk: 'Mountain Hawk', griffin: 'Griffin', wyvern: 'Mountain Wyvern', gemaShaman: 'Gema Shaman', gemaRaja: 'Gema Werewolf King', gemaWyvern: 'Gema Wyvern', ren: 'Ren', renManusia: 'Ren' };
const NASKAH = {
  gemaShaman: { sebelum: [
    ['ren', 'Kau membawa ketiga crystal kepadaku. Terima kasih.'], ['pendekar', 'Goblin Shaman? Bukankah ia sudah pulih?'],
    ['nenek', 'Itu hanya gema, ingatan di dalam Curve Crystal. Shaman yang asli aman.', 'tenang'], ['nenek', 'Ren mengubah skala Origin Stone. Baca *skala barunya* dulu sebelum menghitung.', 'petunjuk'],
  ], sesudah: [['ren', 'Satu gema padam. Crystalmu masih mengingat yang lain.'], ['pendekar', 'Aku juga masih ingat cara menghadapinya.']] },
  gemaRaja: { sebelum: [
    ['ren', 'Raja itu memanggilku sahabat. Lucu, bukan?'], ['pendekar', 'Ia sungguh mempercayaimu, Ren.'], ['nenek', 'Baca kedua akarnya, lalu kalikan faktornya sampai menjadi *bentuk umum*.', 'petunjuk'],
  ], sesudah: [['ren', 'Satu salah hitung saja, dan kau akan jatuh. Kenapa tidak berhenti?'], ['pendekar', 'Kalau aku jatuh, aku hitung lagi.']] },
  gemaWyvern: { sebelum: [
    ['ren', 'Di gunung itu aku belajar bahwa semua yang naik pasti jatuh.'], ['pendekar', 'Bukan jatuh yang salah, Ren.'], ['nenek', 'Baca titik puncaknya, lalu jabarkan kuadratnya menjadi *bentuk umum*.', 'petunjuk'],
  ], sesudah: [['ren', 'Cukup dengan gema. Datanglah ke dalam kawah.'], ['nenek', 'Aku ikut bersamamu sampai akhir. Bawa dia pulang.', 'tenang']] },
  ren: { sebelum: [
    ['ren', 'Curve, Root, Vertex. Bisakah kau menyatukan ketiganya?'], ['pendekar', 'Nenek menunggumu pulang, Ren.'], ['ren', 'Pulang? Aku sedang membuat langit tempat tidak ada yang jatuh!'],
    ['nenek', 'Cari *nilai _a_, _b_, dan _c_*. Kamu sudah mengenal semuanya. Aku percaya padamu.', 'ayo'],
  ], sesudah: [
    ['pendekar', 'Kau memang jatuh, Ren. Tapi kali ini aku sudah menghitung tempat mendaratmu.'], ['renManusia', 'Dulu satu tanda minus membuat temanku cedera. Sejak itu aku berhenti menghitung.'],
    ['nenek', 'Kesalahan hitung bukan alasan berhenti menghitung. Pulanglah, Ren.', 'bangga'], ['renManusia', 'Codex utuh lagi. Izinkan aku mengajar, supaya tidak ada yang berhenti menghitung.'],
  ] },
  busur: { sesudah: [
    ['nenek', 'Bawalah Busur Parabola milikku. Cahayanya sudah lama padam, tetapi ia akan selalu mengikutimu.', 'tenang'],
  ] },
  archer: {
    sebelum: [
      ['archer', 'Ssst… cahaya batu itu terlihat sampai ke hutan.'],
      ['pendekar', 'Kenapa kamu mengintai halaman Nenek?'],
      ['archer', 'Perintah Shaman! Siapa pun yang membangunkan Origin Stone harus dihentikan.'],
      ['nenek', 'Tenang, sama seperti boneka jerami. Cari *kedua akar*: kakimu dan tempatmu mendarat.', 'ayo'],   // diganti: dulu "kakimu dan kakinya"
    ],
    sesudah: [
      ['archer', 'Aduh! Lompatanmu lebih tepat daripada panahku.'],
      ['pendekar', 'Siapa Shaman itu?'],
      ['archer', 'Pemimpin kami. Sejak ada batu ungu di tongkatnya, tidak ada yang berani membantah.'],
      ['nenek', 'Batu ungu… Pergilah ke hutan. Suaraku ikut lewat Origin Stone.', 'khawatir'],
    ],
  },
  petarung: {
    sebelum: [
      ['petarung', 'Berhenti! Jalan ini milik goblin!'],
      ['pendekar', 'Aku hanya mau bertemu Shaman.'],
      ['petarung', 'Lompat saja kalau berani. Golokku di bawah, jebakan di atas!'],
      ['nenek', 'Lewati celahnya. Dua akar dan satu titik cukup untuk mencari *nilai _a_*.', 'jelas'],
    ],
    sesudah: [
      ['petarung', 'Kau lewat tepat di celahnya. Itu bukan kebetulan.'],
      ['pendekar', 'Bukan. Aku menghitung *nilai _a_* dari titik yang harus kulewati.'],
      ['petarung', 'Kalau begitu, hentikan Shaman. Batu itu membuatnya lupa pada kami.'],
    ],
  },
  shaman: {
    sebelum: [
      ['shaman', 'Jadi kau yang membangunkan batu tua itu.'],
      ['pendekar', 'Crystal di tongkatmu bukan milikmu!'],
      ['shaman', 'Ksatria merah memberikannya padaku. Sekarang semua lengkungan tunduk padaku!'],
      ['nenek', 'Titiknya kini bisa ada di lereng, bukan di puncak. Cara mencari *nilai _a_* tetap sama.', 'petunjuk'],
    ],
    lepas: [['pendekar', 'Crystalnya belum stabil, dan energinya memaksa keluar!']],
    tenang: [['nenek', 'Kamu tidak apa-apa? Tahan sebentar, biar kutenangkan crystal ini.', 'khawatir']],
    sesudah: [
      ['shaman', 'Kepalaku ringan… Batu itu terus berbisik, meminta lebih.'],
      ['pendekar', 'Siapa ksatria merah yang memberikannya?'],
      ['shaman', 'Ia tidak menyebut nama. Katanya, ia benci melihat sesuatu jatuh.'],
      ['nenek', 'Benci jatuh… Semoga dugaanku salah.', 'khawatir'],
    ],
  },
  serigala: {
    sebelum: [
      ['serigala', 'Auuuuu!'],
      ['pendekar', 'Matanya merah, dan kalungnya berlambang mahkota.'],
      ['nenek', 'Ia bisa mendarat di kiri nol. Perhatikan *tanda akarnya*: −1 ditulis (_x_ + 1).', 'petunjuk'],
    ],
    sesudah: [
      ['serigala', 'Hng…'],
      ['pendekar', 'Cahaya merah di matanya padam. Kamu lelah, ya?'],
      ['nenek', 'Cahaya itu berasal dari dalam kastil. Ikuti jejaknya.', 'tenang'],
    ],
  },
  penjaga: {
    sebelum: [
      ['penjaga', 'Berhenti. Raja sedang sakit dan tidak menerima tamu.'],
      ['pendekar', 'Biarkan aku menolongnya.'],
      ['penjaga', 'Tamu terakhir juga berkata begitu, lalu ia meninggalkan crossbow terkutuk itu.'],
      ['nenek', 'Perisainya menahan serangan dari depan. Lewat *di atasnya*, menuju titik lemah di bahunya.', 'petunjuk'],   // diganti: dulu soal ujung perisai yang tertutup kabut
    ],
    sesudah: [
      ['penjaga', 'Punggungku terbuka, tetapi kau menahan pedangmu.'],
      ['pendekar', 'Aku datang untuk menolong rajamu, bukan melukai siapa pun.'],
      ['penjaga', 'Kalau begitu, masuklah. Kadang beliau masih mendengar suara kami.'],
    ],
  },
  raja: {
    sebelum: [
      ['raja', 'Bulan ini milikku… atau milik crystal itu?'],
      ['pendekar', 'Yang Mulia, lepaskan crossbow itu!'],
      ['raja', 'Tidak bisa. Lari… sebelum ia menyuruhku menembak!'],
      ['nenek', 'Ia masih melawan dari dalam. Incar *crystal merahnya*, bukan rajanya.', 'khawatir'],   // diganti: dulu menangkis bola
    ],
    sesudah: [
      ['raja', 'Sunyi sekali. Suara di kepalaku hilang.'],
      ['pendekar', 'Siapa yang memberi Yang Mulia crossbow itu?'],
      ['raja', 'Ren, ksatria merah. Ia menyebutnya hadiah persahabatan.'],
      ['nenek', 'Ren… Dulu ia muridku yang paling berbakat.', 'khawatir'],
    ],
    murni: [['nenek', 'Jangan disentuh! Crystal itu baru saja menguasai sang raja. Kita murnikan dulu bersama.', 'khawatir']],
  },
  hawk: {
    sebelum: [
      ['hawk', 'Kiiik!'],
      ['pendekar', 'Ia menjaga sarangnya. Batu-batu di sini bergerak sendiri!'],
      ['nenek', 'Pijakanmu tidak selalu di tanah. Pilih *titik puncak*, lalu hitung _a_ dari kakimu.', 'petunjuk'],   // diganti: dulu soal titik terendah dan tanda a
    ],
    sesudah: [
      ['hawk', 'Kik.'],
      ['pendekar', 'Sarangmu aman. Aku hanya lewat.'],
      ['nenek', 'Batunya menjadi liar karena Vertex Crystal ada di puncak. Teruslah naik.', 'tenang'],
    ],
  },
  griffin: {
    sebelum: [
      ['griffin', 'Pathfinder. Ren bilang kalian datang untuk merampas langitku.'],
      ['pendekar', 'Ren juga bilang crossbow terkutuk itu hadiah persahabatan.'],
      ['griffin', 'Kata-kata mudah dibuat. Buktikan dengan lompatanmu!'],
      ['nenek', 'Pijakannya berganti-ganti. Puncak dan satu pijakan cukup untuk menghitung *nilai _a_*.', 'jelas'],
    ],
    sesudah: [
      ['griffin', 'Setiap lompatanmu jujur. Berarti Ren yang menipuku.'],
      ['pendekar', 'Kamu bukan satu-satunya.'],
      ['griffin', 'Naiklah. Penjaga gunung di puncak sedang kesakitan.'],
    ],
  },
  wyvern: {
    sebelum: [
      ['wyvern', 'GRAAAAR!'],
      ['pendekar', 'Retakan di tubuhnya menyala. Ia menelan crystalnya!'],
      ['nenek', 'Dulu ia menggendong murid-muridku ke puncak ini. Tolong tenangkan dia.', 'khawatir'],
      ['nenek', 'Medannya akan berubah-ubah. Setiap kali berubah, hitung lagi *nilai _a_*.', 'petunjuk'],
    ],
    sesudah: [
      ['pendekar', 'Retakannya padam. Nek, tongkat tua ini milik siapa?'],
      ['nenek', 'Milikku. Kutancapkan di sini pada hari Ren gagal ujian.', 'khawatir'],
      ['nenek', 'Satu tanda minus terlupa, dan temannya cedera. Sejak itu ia membenci jatuh.', 'khawatir'],
      ['pendekar', 'Kalau begitu, kita jemput dia, Nek.'],
    ],
  },
};
/* Kalimat di layar akhir level: hadiah dan arah perjalanan berikutnya */
const HADIAH = { 1: '<b class="kuning">Curve Crystal</b> menyalakan Busur Parabola lagi. Mulai sekarang combo yang penuh membuka <b class="kuning">ULTIMATE</b>. Crystalnya berdenyut ke arah kastil runtuh di tepi tebing.', 2: '<b class="kuning">Root Crystal dan Magic Crossbow</b> menjadi milikmu. Crystalnya bergetar ke arah Vertex Mount.', 3: '<b class="kuning">Vertex Crystal dan Staff of Vertex</b> menjadi milikmu. Dari sana terlihat asap Kawah Mahkota, tempat Ren menunggu.', 4: '<b class="kuning">Codex utuh lagi.</b> Ren pulang ke rumah Nenek dan mulai mengajar.' };

const kunciCerita = f => ({ gshaman: 'gemaShaman', gmurka: 'gemaShaman', gxbow: 'gemaRaja', gcakar: 'gemaRaja', gwyvern: 'gemaWyvern', gbadai: 'gemaWyvern', ksatria: 'ren', naga: 'ren', berserk: 'ren', skyfall: 'ren', murka: 'shaman', 1: 'raja', 2: 'raja', badai: 'wyvern', penutup: 'wyvern' })[f] || f, dilihat = new Set();
const urai = s => s.replace(/\*([^*]+)\*/g, '<b class="kuning">$1</b>').replace(/_(\w)_/g, '<i class="v">$1</i>');
const adaCerita = () => !G.ulang && !G.tanpaCerita;   // main ulang: ceritanya sudah pernah dibaca; tanpaCerita dipakai skrip uji
const gambarPotret = {}; for (const f of Object.keys(TOKOH).filter(k => k !== 'nenek').map(k => 'potret-' + k)) { const i = gambarPotret[f] = new Image(); i.alt = ''; i.src = 'sprite/' + f + '.png'; }
/* Percakapan di kotak bawah, menutupi panel soal. true = dibaca sampai habis, false = dilewati atau tidak tampil */
function cerita(id, saat) {
  const k = `${id}.${saat}`, baris = NASKAH[id]?.[saat]; if (!baris || !adaCerita() || dilihat.has(k)) return Promise.resolve(false); dilihat.add(k);
  mode('gerak'); kata(''); $('rumus').innerHTML = ''; $('sederhana').innerHTML = ''; G.mode = 'dialog'; $('duel').dataset.mode = 'cerita';
  const e = $('cerita'); e.style.minHeight = $('duel').getBoundingClientRect().bottom - $('arena').getBoundingClientRect().bottom + 'px'; $('tempat').textContent = saat === 'sebelum' ? `Level ${levelFase(G.fase)}: ${TEMPAT[id]}` : ''; $('tempat').hidden = saat !== 'sebelum';
  return new Promise(selesai => {
    let i = -1, t0 = 0; const tutup = utuh => { G.lewatiCerita = null; $('lanjut').onclick = $('lewatiCerita').onclick = null; mode('gerak'); selesai(utuh); };
    const maju = () => {
      if (i >= 0 && performance.now() - t0 < 250) return; if (++i >= baris.length) return tutup(true); t0 = performance.now(); const [siapa, teks, wajah] = baris[i];   // ketukan ganda tidak melompati kalimat
      e.dataset.siapa = siapa === 'nenek' || siapa === 'pendekar' ? siapa : 'musuh'; const p = $('potret'); p.className = siapa === 'nenek' ? 'nenekBesar' : ''; p.style.setProperty('--p', POTRET[wajah] || 0); p.replaceChildren(...(siapa === 'nenek' ? [] : [gambarPotret['potret-' + siapa]]));
      $('namaTokoh').textContent = TOKOH[siapa]; $('ucapan').innerHTML = urai(teks); $('lewatiCerita').hidden = baris.length < 2;
    };
    $('lanjut').onclick = maju; $('lewatiCerita').onclick = () => tutup(false); G.lewatiCerita = () => tutup(false); maju(); $('lanjut').focus({ preventScroll: true });
  });
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && G.lewatiCerita) { e.preventDefault(); G.lewatiCerita(); } });

/* ---------- Hadiah ---------- */
/* G.benda = { s, f, x, y, skala } : satu benda cerita di arena. G.hadiah = 1 bila crystal level ini sudah masuk ke Busur Parabola. */
function gambarBenda() {
  const b = G.benda; if (!b) return; const X = SX(b.x), Y = SY(b.y + (b.naik || 0)), R = S * (0.9 + 0.12 * Math.sin(G.t / 180)); g.save(); const q = g.createRadialGradient(X, Y, 0, X, Y, R); q.addColorStop(0, b.cahaya + 'b0'); q.addColorStop(1, b.cahaya + '00'); g.fillStyle = q; g.fillRect(X - R, Y - R, 2 * R, 2 * R); g.restore();
  tempel(b.s, b.f, b.x, b.y, { skala: b.skala, arah: b.arah });
}
/* Setelah menang pendekar mundur selangkah, supaya tidak berdiri di atas lawannya selama percakapan */
async function mundurCerita() { if (L4()) return; const h = G.hero, r = G.raja, s = Math.sign(h.x - r.x) || -1; if (!adaCerita() || h.dasar || Math.abs(h.x - r.x) >= 2.5) return; const x = Math.round(r.x + s * 3), y = Math.round(r.x - s * 3); await loncatKe(Math.abs(x) > 7 && Math.abs(y) < Math.abs(x) ? y : x); }   // bilangan bulat: giliran berikutnya berangkat dari sini
const letakBusur = () => [G.hero.x - G.hero.arah * 50 / U, G.hero.y + 56 / U];
const terbangBenda = (ms, x1, y1, lengkung = 0) => { const b = G.benda, x0 = b.x, y0 = b.y; return gerak(ms, u => { const v = u * u * (3 - 2 * u); b.x = x0 + (x1 - x0) * v; b.y = y0 + (y1 - y0) * v + lengkung * 4 * v * (1 - v); }); };
/* Curve Crystal retak dari tongkat Shaman, energinya memaksa keluar, lalu Nenek menenangkannya */
async function lepasCurve() {
  const r = G.raja, h = G.hero; if (!adaCerita()) return; G.benda = { s: 'crystalCerita', f: 0, x: r.x - r.arah * 0.6, y: 1.9, skala: 1.6, cahaya: '#b45cff' }; G.goyang = G.t + 250; kata('<b class="kuning">Curve Crystal retak dari tongkatnya</b> dan melesat ke arahmu.'); await jeda(700); await terbangBenda(750, h.x + h.arah * 0.5, 1.5, 0.8);
  await cerita('shaman', 'lepas'); G.judul = 'ULTIMATE'; h.arah = Math.sign(r.x - h.x) || 1; h.s = 'lompat'; h.f = 0; G.goyang = G.t + 900;
  for (let i = 0; i < 4; i++) { h.f = Math.min(3, i); const x = h.x + (r.x - h.x) * (i + 1) / 4; G.fx.push({ s: 'arwah', f: [0, 1, 2, 3], d: 90, x, y: 1.1, t0: G.t, skala: 0.9 + i * 0.25 }); await jeda(150); } G.judul = null; h.s = 'diam';
}
async function tenangkanCurve() {
  if (!G.benda) return; await cerita('shaman', 'tenang'); G.fx.push({ s: 'pemurnian', f: [0, 1, 2, 3, 8, 9, 10, 11], d: 110, x: G.benda.x, y: G.benda.y, t0: G.t, skala: 2.4 }); await jeda(800); await terbangBenda(600, ...letakBusur()); G.benda = null; G.hadiah = 1; G.judul = 'Curve Crystal didapat'; bunyi('hadiah'); kata('<b class="kuning">Busur Parabola menyala lagi</b> untuk pertama kalinya sejak lama. ULTIMATE terbuka.'); await jeda(1900); G.judul = null; kata('');
}
/* Crossbow raja dimurnikan: tiap akar yang tepat membirukan satu crystal. Tanpa batas waktu dan tanpa damage. */
async function murnikanCrossbow() {
  if (!adaCerita()) return; const h = G.hero, r = G.raja, s0 = Math.sign(r.x - h.x) || 1, s = Math.abs(r.x - h.x) < 4.5 ? -s0 : s0, x = h.x + s * 1.6; G.benda = { s: 'xRebah', f: 2, x, y: 0, skala: 1.2, arah: s, naik: 0.3, cahaya: '#ff3b2f' }; h.arah = s; await jeda(700); await cerita('raja', 'murni');
  const p = -acak(1, 3), q = acak(2, 5), b = G.benda, f_ = v => `${x_} ${v < 0 ? '+' : '−'} ${Math.abs(v)}`; Object.assign(b, { s: 'xMurni', f: 0, naik: 0 }); await terbangBenda(500, x, 1.4); G.murni = true;
  for (const [n, v] of [p, q].entries()) {
    await tanyaAngka(`${n ? NAMA.x2 : NAMA.x1} = `, v, `${n ? 'Satu lagi' : `Crystalnya menyimpan ${y_} = −(${f_(p)})(${f_(q)})`}. Agar ${f_(v)} = 0, berapa ${x_}?`, w => w === -v ? `Tandanya terbalik. Bila ${x_} = ${tulis(w)}, maka ${f_(v)} = ${tulis(w - v)}, bukan 0.` : `Bila ${x_} = ${tulis(w)}, maka ${f_(v)} = ${tulis(w - v)}. Cari yang hasilnya 0.`);
    G.fx.push({ s: 'pemurnian', f: n ? [4, 5, 8, 9, 10, 11] : [4, 5, 6, 7], d: 110, x: b.x, y: b.y + 0.2, t0: G.t, skala: 2.6 }); b.f = n + 1; if (n) b.cahaya = '#4aa8ff'; kataNenek(n ? 'Crystalnya biru. Kutukannya benar-benar hilang.' : 'Tepat. Cahaya Origin Stone mengalir ke crystalnya.', 3); await jeda(1600);
  }
  G.murni = false; await terbangBenda(500, ...letakBusur()); G.benda = null; G.hadiah = 1; mode('gerak'); $('rumus').innerHTML = ''; G.judul = 'Magic Crossbow didapat'; bunyi('hadiah'); kata('<b class="kuning">Root Crystal dan Magic Crossbow</b> masuk ke Busur Parabola.'); await jeda(1900); G.judul = null;
}

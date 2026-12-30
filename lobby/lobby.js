/* ===== Lobby: peta, kartu level, koleksi, dan isi menu Pengaturan ===== */
'use strict';
const $ = id => document.getElementById(id), Q = new URLSearchParams(location.search);
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const LEVEL = DAFTAR.LEVEL, scene = $("scene"), cv = $("cv"), bisaHover = matchMedia("(hover: hover)").matches;

/* ---------- Pengaturan: satu blok = satu bagian menu ---------- */
Setelan.tambah({ id: "tingkat", nama: "Tingkat", awal: "normal", pilihan: [{ nilai: "mudah", nama: "Mudah", ket: "Grafik membantu" }, { nilai: "normal", nama: "Normal", ket: "Hanya akar atau puncak ditandai" }, { nilai: "sulit", nama: "Sulit", ket: "Tanpa tanda bantuan" }] });
Setelan.tambah({ id: "bentuk", nama: "Bentuk soal", ket: "Level 4 selalu memakai bentuk umum.", awal: "rumus", pilihan: [{ nilai: "rumus", nama: "Rumus", ket: "Bentuk akar dan bentuk puncak" }, { nilai: "umum", nama: "Bentuk umum", ket: "y = ax² + bx + c di semua level" }] });
Setelan.tambah({
  id: "penuh", nama: "Layar penuh", ket: "Setelah pindah halaman, layar penuh kembali pada ketukan pertama.", awal: "nonaktif", tampil: () => LayarPenuh.bisa, pilihan: [{ nilai: "aktif", nama: "Aktif" }, { nilai: "nonaktif", nama: "Nonaktif" }],
  baca: () => LayarPenuh.aktif() ? "aktif" : "nonaktif", tulis: v => v === "aktif" ? LayarPenuh.masuk().then(jadi => jadi ? "" : "Browser ini menolak layar penuh.") : LayarPenuh.keluar()
});
addEventListener("layarpenuh", () => Setelan.segarkan());
Setelan.tambah({ id: "suara", nama: "Efek suara", ket: "Hening saat kamu menulis persamaan dan berhitung. Tombol pengeras suara di arena juga mengubahnya.", awal: "aktif", pilihan: [{ nilai: "aktif", nama: "Aktif" }, { nilai: "nonaktif", nama: "Nonaktif" }], baca: () => SUARA.aktif() ? "aktif" : "nonaktif", tulis: v => { SUARA.atur(v === "aktif"); if (v === "aktif") setTimeout(() => SUARA.main("titik_lemah"), 150); } });
Setelan.tambah({ id: "kemajuan", nama: "Kemajuan", ket: "Tersimpan di perangkat dan browser ini saja.", elemen: "#reset", tampil: () => !Kemajuan.pratinjau });

/* ---------- Status level ---------- */
const berikut = () => LEVEL.find(l => !Kemajuan.tamat(l.n)) || null;
const status = n => Kemajuan.tamat(n) ? "selesai" : !Kemajuan.terbuka(n) ? "terkunci" : berikut() === LEVEL[n - 1] ? "berikut" : "terbuka";
const KET = { selesai: "✓ Selesai", berikut: "▶ Mulai di sini", terbuka: "Terbuka", terkunci: "Terkunci" };
const masuk = n => DAFTAR.alamat({ lawan: Kemajuan.lanjutan(n), tingkat: Setelan.nilai("tingkat"), bentuk: Setelan.nilai("bentuk"), ...(Kemajuan.tamat(n) ? { ulang: "1" } : {}) });
if (Kemajuan.pratinjau) scene.append(el("p", "pita-pratinjau", "Pratinjau guru: jawaban terlihat"));

/* ---------- Peta ---------- */
let terpilih = 0, dekat = 0, kataK = -1;   // terpilih: diketuk · dekat: di bawah kursor
const peta = buatPeta(cv, { status, kata, setelahUkur: letakkan, jeda: () => MainUlang.terbuka });
const papan = LEVEL.map(l => {
  const b = el("button", "papan"), gb = el("img", "gembok"); b.type = "button"; gb.src = "lobby/gambar/gembok.png"; gb.alt = ""; b.append(el("span", null, l.nama), gb); $("papanLevel").append(b);
  b.addEventListener("click", e => { e.stopPropagation(); ketuk(l.n); });
  if (bisaHover) { b.addEventListener("mouseenter", () => lewat(l.n)); b.addEventListener("mouseleave", () => lewat(0)); }
  return b;
});
function letakkan() {
  scene.style.setProperty("--s", peta.skala);
  LEVEL.forEach((l, i) => { const k = peta.kotakPapan(l.n); Object.assign(papan[i].style, { left: k.x + "px", top: k.y + "px", width: k.w + "px", height: k.h + "px" }); });
  const n = peta.kepalaNenek(); $("gelembung").style.left = n.x + "px"; $("gelembung").style.top = n.y + "px";
}
function segarkan() {
  const s = dekat || terpilih; peta.sorot(s);
  LEVEL.forEach((l, i) => { const st = status(l.n); papan[i].className = "papan " + (l.n === s ? "emas" : st === "terkunci" ? "batu terkunci" : "kayu") + (l.n === s && st === "terkunci" ? " terkunci" : ""); papan[i].setAttribute("aria-pressed", l.n === terpilih); papan[i].setAttribute("aria-label", `Level ${l.n}: ${l.nama}. ${KET[st].replace(/^\W+/, "")}`); });
}
function lewat(n) { if (n !== dekat) { dekat = n; segarkan(); } }
/* Ketukan pertama menyorot dan membuka kartu; ketukan kedua pada level yang sama masuk ke level. */
function ketuk(n) { if (n && n === terpilih && Kemajuan.terbuka(n)) { location.href = masuk(n); return; } terpilih = n; segarkan(); kartu(); }
const titik = e => { const r = cv.getBoundingClientRect(); return peta.di(e.clientX - r.left, e.clientY - r.top); };
scene.addEventListener("click", e => { if (e.target.closest("button")) return; const d = titik(e); if (d === "mimbar") MainUlang.buka(); else if (d === "hero" || d === "nenek") nasihat(); else ketuk(typeof d === "number" ? d : 0); });
if (bisaHover) {
  scene.addEventListener("mousemove", e => { if (e.target !== cv) return; const d = titik(e); lewat(typeof d === "number" ? d : 0); cv.style.cursor = d ? "pointer" : ""; });
  scene.addEventListener("mouseleave", () => lewat(0));
}

/* ---------- Kartu level ---------- */
function kartu() {
  const k = $("kartu"), l = LEVEL[(terpilih || (berikut() || LEVEL[0]).n) - 1], st = status(l.n); k.innerHTML = ""; k.classList.toggle("terbuka", !!terpilih);
  const tutup = el("button", "tutup-kartu", "✕"); tutup.type = "button"; tutup.setAttribute("aria-label", "Tutup kartu level"); tutup.onclick = () => ketuk(0);
  const kp = el("div", "kp"), im = el("img"), tx = el("div"), p = el("p", "ide"); im.src = `lobby/gambar/lambang-${l.n}.png`; im.alt = ""; tx.append(el("span", "badge", "Level " + l.n), el("h2", null, l.judul), el("span", "st " + st, KET[st])); kp.append(im, tx); p.append(el("b", null, l.topik + ". "), l.ide); k.append(tutup, kp, p);
  if (st === "terkunci") { k.append(el("p", "syarat", `Selesaikan Level ${l.n - 1} dulu untuk membuka level ini.`)); return; }
  const id = Kemajuan.lanjutan(l.n), sambung = id !== Kemajuan.LAWAN_LEVEL[l.n][0]; if (sambung) k.append(el("p", "lawan-berikut", "Berikutnya: " + DAFTAR.LAWAN[l.n].find(m => m.id === id).nama));
  const t = el("div", "tingkat"); t.setAttribute("role", "group"); t.setAttribute("aria-label", "Tingkat");
  for (const [v, nama] of DAFTAR.TINGKAT) { const b = el("button", null, nama); b.type = "button"; b.setAttribute("aria-pressed", Setelan.nilai("tingkat") === v); b.onclick = () => { Setelan.atur("tingkat", v); Setelan.segarkan(); }; t.append(b); }
  const a = el("a", "play", st === "selesai" ? "Main lagi" : sambung ? "Lanjutkan" : "Masuk"); a.href = masuk(l.n); k.append(t, a);
}
addEventListener("setelan", kartu);

/* ---------- Nenek Parabela ---------- */
let nasihatSampai = 0;
function kata(jenis, k) {
  const g = $("gelembung"); if (performance.now() < nasihatSampai) return;
  if (!jenis) { g.hidden = true; kataK = -1; return; }
  if (k !== kataK) { kataK = k; const isi = DAFTAR.NENEK[jenis]; g.textContent = isi[Math.floor(k / 3) % isi.length]; g.hidden = false; }
}
function nasihat() { const g = $("gelembung"); g.textContent = (berikut() || LEVEL[0]).ide; g.hidden = false; kataK = -1; nasihatSampai = performance.now() + 5000; }

/* ---------- Koleksi: Busur Parabola + crystal hadiah tiap level ---------- */
const punya = i => Kemajuan.pratinjau || Kemajuan.tamat(i + 1), SEL = 48, muatGambar = n => new Promise(ok => { const i = new Image(); i.onload = i.onerror = () => ok(i); i.src = `purwarupa/halaman/sprite/${n}.png`; });
let gambarBusur;
async function lukisBusur(c) {   // gear kusam sampai crystal pertama didapat; tempat kosong diberi bayangan gelap
  const [gear, crystal] = await (gambarBusur || (gambarBusur = Promise.all([muatGambar("gear"), muatGambar("crystal")]))), g = c.getContext("2d"), emas = DAFTAR.CRYSTAL.some((_, i) => punya(i)) ? 1 : 0, sel = n => g.drawImage(gear, n * SEL, 0, SEL, SEL, 0, 0, SEL, SEL);
  sel(emas); DAFTAR.CRYSTAL.forEach((k, i) => { g.filter = punya(i) ? "none" : "brightness(.25)"; g.drawImage(crystal, k.f * 16, 0, 16, 24, k.x - 8, k.y - 23, 16, 24); }); g.filter = "none"; sel(6 + emas);
}
function bukaKoleksi() {
  const c = el("canvas", "busur"), ul = el("ul", "daftar-crystal"); c.width = c.height = SEL; c.setAttribute("aria-hidden", "true"); lukisBusur(c);
  DAFTAR.CRYSTAL.forEach((k, i) => { const li = el("li", k.warna + (punya(i) ? "" : " belum")); li.innerHTML = punya(i) ? `<b>${k.nama}</b><small>${k.guna}</small><span>${k.ide}</span> <code>${k.rumus}</code>` : `<b>${k.nama}</b><small>Belum didapat · kalahkan ${k.dari}</small>`; ul.append(li); });
  $("koleksi").replaceChildren(c, ul); $("dKoleksi").hidden = false; $("dKoleksi").querySelector("button").focus();
}
const tutupKoleksi = () => { if (!$("dKoleksi").hidden) { $("dKoleksi").hidden = true; $("bKoleksi").focus(); } };
$("dKoleksi").addEventListener("click", e => { if (e.target === $("dKoleksi") || e.target.closest(".tutup")) tutupKoleksi(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") tutupKoleksi(); });
$("bUlang").onclick = () => MainUlang.buka(); $("bKoleksi").onclick = bukaKoleksi;

/* ---------- Hapus kemajuan: dua ketukan ---------- */
{ let siap = 0; const b = $("reset"), semula = () => { siap = 0; b.textContent = "Hapus kemajuan"; b.classList.remove("warn"); };
  b.onclick = () => { if (!siap) { siap = setTimeout(semula, 3000); b.textContent = "Ketuk lagi untuk menghapus"; b.classList.add("warn"); return; } clearTimeout(siap); semula(); Kemajuan.hapus(); b.textContent = "Kemajuan dihapus"; muatUlang(); }; }

function muatUlang() { terpilih = dekat = 0; segarkan(); kartu(); }
addEventListener("pageshow", muatUlang);
$("bMain").onclick = () => { $("judulAwal").hidden = true; }; if (Q.has("dari")) $("judulAwal").hidden = true; else $("bMain").focus({ preventScroll: true });
new ResizeObserver(() => peta.ukur()).observe(scene); peta.jalankan();

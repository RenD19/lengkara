/* ===== Jendela Main ulang: pilih lawan yang sudah terbuka. Isinya di daftar-level.js, bingkainya lobby/gambar/mg-*.png. =====
   Main ulang tidak mengubah kemajuan dan tidak memutar cerita. Di mode pratinjau, ceritanya bisa dipilih. */
'use strict';
(function () {
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const gambar = (n, c) => { const i = el("img", c); i.src = `lobby/gambar/${n}.png`; i.alt = ""; return i; };
  let kotak, isi, asal = null, lv = 1, musuh = null; const pilih = {};   // pilihan terakhir, selama halaman terbuka

  function bangun() {
    kotak = el("div", "mg"); kotak.hidden = true; kotak.setAttribute("role", "dialog"); kotak.setAttribute("aria-modal", "true"); kotak.setAttribute("aria-labelledby", "mgJudul");
    const p = el("div", "mg-panel"), kp = el("header", "mg-kepala"), kembali = el("button", "mg-kembali"), judul = el("h2", null, "Main ulang"); kembali.type = "button"; kembali.setAttribute("aria-label", "Tutup"); kembali.append(gambar("mg-kembali"));
    judul.id = "mgJudul"; isi = el("div", "mg-isi mg-replay"); kp.append(kembali, judul); p.append(kp, isi); kotak.append(p); document.body.append(kotak);
    kembali.addEventListener("click", tutup); kotak.addEventListener("click", e => { if (e.target === kotak) tutup(); });
    document.addEventListener("keydown", e => {
      if (kotak.hidden) return; if (e.key === "Escape") tutup();
      if (e.key === "Tab") {   // fokus tetap di dalam jendela
        const f = [...kotak.querySelectorAll("button:not([disabled]), a[href]")], a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); }
      }
    });
  }
  function tutup() { kotak.hidden = true; if (asal) asal.focus(); }

  function baris(nama, L, nilai, ubah) {
    const r = el("div", "mg-pilihan"); r.setAttribute("role", "group"); r.setAttribute("aria-label", nama); r.append(el("span", null, nama));
    for (const [v, teks] of L) { const b = el("button", null, teks); b.type = "button"; b.setAttribute("aria-pressed", v === nilai); b.onclick = () => { r.querySelectorAll("button").forEach(q => q.setAttribute("aria-pressed", q === b)); ubah(v); }; r.append(b); }
    return r;
  }
  function tampil() {
    isi.innerHTML = ""; const tab = el("div", "mg-tab"), badan = el("div", "mg-badan"); isi.append(tab, badan);
    for (const L of DAFTAR.LEVEL) {
      const b = el("button"), buka = Kemajuan.terbuka(L.n); b.type = "button"; b.setAttribute("aria-pressed", L.n === lv); b.append(gambar("lambang-" + L.n), el("span", null, "Level " + L.n)); if (!buka) { b.classList.add("terkunci"); b.setAttribute("aria-label", `Level ${L.n}, terkunci`); }
      b.onclick = () => { lv = L.n; musuh = null; tampil(); isi.querySelector('.mg-tab [aria-pressed="true"]').focus(); }; tab.append(b);
    }
    if (!Kemajuan.terbuka(lv)) { badan.append(gambar("gembok", "mg-kunci"), el("p", "mg-kosong", `Selesaikan Level ${lv - 1} dulu untuk membuka lawan Level ${lv}.`)); return; }
    const M = DAFTAR.LAWAN[lv], kartu = el("div", "mg-kartu"), bawah = el("div", "mg-bawah"); badan.append(kartu, bawah); musuh = musuh || M[0];
    for (const m of M) {
      const b = el("button", "mg-musuh" + (m.boss ? " boss" : "")); b.type = "button"; b.append(gambar("musuh-" + m.gambar), el("b", null, m.nama), el("small", null, Kemajuan.menang(m.id) ? "✓ Menang" : "\u00a0"));
      if (m.boss) b.append(gambar("mg-mahkota", "mg-mahkota")); b.onclick = () => { musuh = m; rincian(); }; kartu.append(b);
    }
    function rincian() {
      [...kartu.children].forEach((b, i) => b.setAttribute("aria-pressed", M[i] === musuh)); bawah.innerHTML = ""; pilih.mulai = musuh.id;
      const a = el("a", "mg-lawan", musuh.id === "latihan" ? "Mulai latihan" : "Lawan " + musuh.nama), segar = () => { a.href = DAFTAR.alamat({ lawan: pilih.mulai, tingkat: Setelan.nilai("tingkat"), bentuk: Setelan.nilai("bentuk"), satu: "1", ...(pilih.cerita === "ya" ? {} : { ulang: "1" }) }); };
      if (musuh.mulai) bawah.append(baris("Mulai dari", musuh.mulai, musuh.id, v => { pilih.mulai = v; segar(); }));
      bawah.append(baris("Tingkat", DAFTAR.TINGKAT, Setelan.nilai("tingkat"), v => { Setelan.atur("tingkat", v); segar(); }));
      if (Kemajuan.pratinjau) bawah.append(baris("Cerita", [["tidak", "Tanpa"], ["ya", "Dengan"]], pilih.cerita || "tidak", v => { pilih.cerita = v; segar(); }));
      segar(); bawah.append(a);
    }
    rincian();
  }
  window.MainUlang = { buka() { if (!kotak) bangun(); asal = document.activeElement; kotak.hidden = false; tampil(); kotak.querySelector(".mg-kembali").focus(); }, get terbuka() { return !!kotak && !kotak.hidden; } };
})();

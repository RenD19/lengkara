/* HANYA UNTUK VERSI COBA DAN PRATINJAU (permintaan j): tombol "Isi jawaban" mengetikkan jawaban yang benar, supaya pertarungan bisa ditinjau tanpa menghitung.
   Dipasang di dua tempat: versi coba satu berkas (skrip/gabung.js) dan versi pratinjau (?pratinjau=1, dimuat halaman/sambung.js; permintaan j 29 Des). index.html tidak memuatnya, jadi versi siswa tidak punya tombol ini.
   Ketukan pertama = jawaban paling sederhana yang mengenai titik lemah, dan yang bentuknya belum ada di combo didahulukan. Ketukan berikutnya = jawaban lain; bila combo cukup, yang kedua memakai a > 0. */
'use strict';
{
  const gaya = document.createElement('style'); gaya.textContent = '#isiJawaban{position:absolute;right:10px;top:44px;min-height:44px;padding:4px 12px;font-size:15px;line-height:1.15;background:#170d1de6;border:2px dashed var(--hijau,#7be08a);color:#fff}#isiJawaban small{display:block;font-size:13px;opacity:.85}#duel:not([data-mode=susun],[data-mode=hitung]) #isiJawaban{display:none}@media(max-width:400px){#isiJawaban{right:6px;padding:3px 8px;font-size:14px;max-width:118px}#isiJawaban small{font-size:12px}}'; document.head.append(gaya);
  const tombol = document.createElement('button'); tombol.type = 'button'; tombol.id = 'isiJawaban'; $('arena').append(tombol);
  const E = 1e-6, dekat = (u, v) => Math.abs(u - v) < E, rapikan = v => Math.round(v * 1e9) / 1e9 + 0, pecah = v => { for (let d = 1; d <= 99; d++) if (dekat(v * d, Math.round(v * d))) return d; return 0; };
  const bisaKetik = (V, bentuk) => V.every((v, i) => { const d = pecah(v), n = Math.abs(Math.round(v * d)); return d && n < (bentuk === 'umum' || L4() ? 1000 : 100); });
  const berat = V => V.reduce((s, v, i) => { const d = pecah(v); return s + (d - 1) * (i ? 3 : 1) + Math.abs(v) * (i ? 0.3 : 2); }, 0);
  /* Persamaan dalam kotak [a, p, q] menjadi isian yang sedang diminta */
  const keIsian = P => isiUmum() ? keSatuan(keUmum(P, G.senjata, G.o), 'umum', G.skala).map(rapikan) : keSatuan(P, puncakKah() ? 'puncak' : 'akar', G.skala).map(rapikan);

  /* a > 0: lewat bawah tanah lalu mengenai titik lemah */
  function lembah() {
    const o = G.o, w = G.senjata, x0 = asal(w, o), y0 = tinggiAsal(w, o), [ix, iy] = o.inti, L = [], uji = P => { if (!(P[0] > 0) || P[0] > 9) return; const r = nilaiLembah(P, w, o); if (!r.gagal && !r.kecil && r.jenis === 'inti') L.push([P, r]); };
    if (pakaiPuncak(w, o)) { for (let xp = Math.round(x0) - 7; xp <= x0 + 7; xp++) if (Math.abs(xp - x0) > 0.5) for (let yp = Math.ceil(y0) - 1; yp >= -5; yp--) if (yp < y0) { const a = (y0 - yp) / (xp - x0) ** 2; if (Math.abs(a * (ix - xp) ** 2 + yp - iy) < 3) uji([a, xp, yp]); } }
    else for (let q = Math.round(x0) - 9; q <= x0 + 9; q++) if (Math.abs(q - x0) > 0.5) { const v = (ix - x0) * (ix - q); if (v > 0) { uji([iy / v, x0, q]); for (const [m, n] of NILAI_A) if (Math.abs(m / n * v - iy) < 1.2) uji([m / n, x0, q]); } }
    return L;
  }
  /* Semua jawaban untuk soal yang sedang tampil: [{ V: isian, ket }] */
  function cari() {
    const o = G.o, w = G.senjata, K = kunci(), diberi = Object.fromEntries(K.filter(k => !G.buka.includes(k)).map(k => [k, nilaiE(G.E[k])]).filter(([, v]) => Number.isFinite(v)));
    if (G.khusus) return [{ V: [G.khusus.benar], ket: '' }];
    if (bertahap() && G.langkah === 2) return [{ V: keUmum(G.asal, w, o).map(rapikan), ket: 'hasil jabaran' }];
    if (G.fase === 'latihan') { const p = diberi.x1 ?? o.h; if (!G.buka.includes('a')) return [{ V: [diberi.a, p, diberi.x2 ?? G.raja.x], ket: '' }]; const [ix, iy] = o.inti, q = diberi.x2 ?? ix + Math.sign(ix - p); return [{ V: [rapikan(iy / ((ix - p) * (ix - q))), p, q], ket: '' }]; }
    if (G.fase === 'skyfall') return [{ V: keIsian(contohSkyfall(o)), ket: '' }];
    if (G.fase === 'penutup') { const [xp, yp] = o.inti; return [{ V: [rapikan((tinggiAsal(w, o) - yp) / (asal(w, o) - xp) ** 2), xp, yp], ket: 'puncak di titik lemah' }]; }
    const bentuk = isiUmum() ? 'umum' : 'puncak', lihat = new Set(), susun = (D, ket) => D.map(([P, r]) => ({ P, r, V: keIsian(P), ket: r.jenis === 'inti' ? ket : 'kena tubuh' })).filter(j => bisaKetik(j.V, bentuk) && !lihat.has(j.V.join()) && lihat.add(j.V.join()))
      .map(j => { const cocok = K.every((k, i) => diberi[k] === undefined || dekat(diberi[k], j.V[i])), ada = j.r.lebar !== undefined && G.isi.has(kunciBentuk(j.r)); return { ...j, n: berat(j.V) + (cocok ? 0 : 1000) + (ada ? 200 : 0) + (j.r.jenis === 'inti' ? 0 : 500) }; }).sort((a, b) => a.n - b.n);
    let D = jawaban(o, w); if (!D.length) { const p = pandu(o, w); if (p) D = [puncakKah() ? [-p.A[0] / p.A[1], p.xp, p.yp] : [-p.A[0] / p.A[1], asal(w, o), p.q]]; }
    const L = susun(D.filter(P => P.every(Number.isFinite)).map(P => [P, nilai(P, w, o)]).filter(([, r]) => !r.gagal && !r.lava && ['inti', 'badan'].includes(r.jenis)), 'titik lemah').slice(0, 11), B = cukupLembah() ? susun(lembah(), 'a > 0').slice(0, 3) : [];
    return [...L.slice(0, 1), ...B, ...L.slice(1)].slice(0, 12);
  }
  let tanda = null, daftar = null, ke = -1; const kini = () => [G.mode, G.giliran, G.senjata, G.langkah, G.fase, G.khusus?.pre, G.isi.size, G.o?.id, G.o?.v, G.o?.h, G.buka?.join()].join('|');
  function tulisTombol() { const h = G.mode === 'hitung', j = ke >= 0 && daftar?.[ke]; tombol.innerHTML = h ? 'Jawab benar' : !j ? 'Isi jawaban' : `${daftar.length > 1 ? `Jawaban ${ke + 1}/${daftar.length}` : 'Jawaban terisi'}${j.ket ? `<small>${j.ket.replace('>', '&gt;')}</small>` : ''}`; }
  function isi() {
    if (G.mode === 'hitung') return G.jawab(G.benar); if (G.mode !== 'susun' || !G.o && !G.khusus) return; const t = kini(); if (t !== tanda || !daftar) { tanda = t; daftar = cari(); ke = -1; }
    if (!daftar.length) { tombol.innerHTML = 'Tidak ada<small>ganti senjata</small>'; return; } ke = (ke + 1) % daftar.length; kunci().forEach((k, i) => { G.E[k] = dari(daftar[ke].V[i]); }); G.segar = true; tampilRumus(); tulisTombol();
  }
  tombol.onclick = isi; tombol.title = 'Hanya di versi coba dan pratinjau. Pintasan: J'; document.addEventListener('keydown', e => { if ((e.key === 'j' || e.key === 'J') && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat) isi(); });
  setInterval(() => { if (kini() !== tanda) { tanda = kini(); daftar = null; ke = -1; tulisTombol(); } }, 150); tulisTombol();
}

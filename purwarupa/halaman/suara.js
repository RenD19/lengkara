/* Suara Lengkara (permintaan j 2026-12-30). Semua bunyi dibuat dengan Web Audio, tanpa berkas audio.
 *
 * Prinsip: berbunyi saat arena bergerak, hening saat siswa menulis persamaan, menjawab hitung cepat, atau membaca percakapan.
 * Suara hanya menemani yang sudah terlihat. Tidak ada informasi yang hanya ada di suara, dan tidak ada bunyi sebelum serangan berangkat.
 *
 * Dipakai: bunyi('titik_lemah'), bunyi('combo1', 320) (ditunda sekian ms jam permainan). Semua angka penyetelan ada di SUARA_ATURAN.
 * Pilihan siswa disimpan di 'lengkara.setelan.suara' (aktif | nonaktif), sama dengan menu Pengaturan di lobby.
 * Alamat dengan ?suara=nonaktif (tautan untuk kelas) memulai dalam keadaan bisu; siswa tetap bisa menyalakannya. */
'use strict';
const SUARA_ATURAN = {
  volume: 0.6, bersamaan: 2, jedaSama: 70, redam: 0.06,   // paling banyak 2 bunyi sekaligus; bunyi yang sama tidak diulang dalam 70 ms; redam = detik memudar saat harus hening
  hening: ['susun', 'hitung', 'dialog', 'tumbang', 'buka'],   // G.mode yang harus hening
  /* [penting (angka besar menang bila lebih dari 2), panjang ms, keras dibanding bunyi lain dalam dB, penguat hasil skrip/ukur-suara.js] */
  bunyi: {
    lepas_katana: [1, 200, -6, 1.309], lepas_crossbow: [1, 200, -5, 0.734], lepas_staff: [1, 260, -5, 0.572],
    titik_lemah: [5, 350, 0, 0.863], tubuh: [5, 200, -2, 0.811], tertahan: [5, 200, -3, 0.663], meleset: [4, 240, -8, 0.88],
    tebas: [5, 160, -1, 0.981], salah: [3, 240, -9, 0.608], hindar: [3, 240, -5, 1.173], terkena: [4, 240, -3, 0.704],
    combo1: [2, 240, -7, 0.499], combo2: [2, 240, -7, 0.466], combo_penuh: [2, 520, -6, 0.488],
    marah_raung: [4, 720, -3, 0.813], marah_angin: [4, 720, -4, 1.514], marah_arwah: [4, 720, -4, 0.579],
    ult_isi: [3, 460, -5, 0.521], ult_kena: [6, 520, 1, 0.618],
    origin: [3, 700, -6, 0.574], mendarat: [2, 140, -7, 0.798], hadiah: [3, 800, -5, 0.524], selesai: [3, 1500, -4, 0.493]
  },
  marah: { shaman: 'marah_arwah', murka: 'marah_angin', wyvern: 'marah_angin', badai: 'marah_angin', 1: 'marah_raung', 2: 'marah_raung' }
};
const SUARA = (() => {
  const B = SUARA_ATURAN.bunyi, KUNCI = 'lengkara.setelan.suara';
  /* ---------- Bahan ---------- */
  let derau = null;
  const isiDerau = c => { if (derau && derau.sampleRate === c.sampleRate) return derau; derau = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = derau.getChannelData(0); let s = 1234567; for (let i = 0; i < d.length; i++) { s = s * 16807 % 2147483647; d[i] = s / 1073741823.5 - 1; } return derau; };
  const selubung = (c, t, vol, naik, dur) => { const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + naik); g.gain.exponentialRampToValueAtTime(vol * 0.015, t + dur); g.gain.linearRampToValueAtTime(0, t + dur + 0.01); return g; };
  const saring = (c, tipe, f, q = 1) => { const s = c.createBiquadFilter(); s.type = tipe; s.frequency.value = f; s.Q.value = q; return s; };
  /* nada dari f0 ke f1 Hz selama dur detik */
  const nada = (c, ke, t, f0, f1, dur, vol, { tipe = 'sine', naik = 0.005, getar, filter } = {}) => {
    const o = c.createOscillator(), g = selubung(c, t, vol, naik, dur); o.type = tipe; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    if (getar) { const l = c.createOscillator(), d = c.createGain(); l.frequency.value = getar[0]; d.gain.value = getar[1]; l.connect(d).connect(o.frequency); l.start(t); l.stop(t + dur + 0.02); }
    if (filter) o.connect(saring(c, ...filter)).connect(g); else o.connect(g); g.connect(ke); o.start(t); o.stop(t + dur + 0.02); };
  /* desis: derau yang disaring dari f0 ke f1 Hz */
  const desis = (c, ke, t, f0, f1, dur, vol, { tipe = 'bandpass', q = 1, naik = 0.005 } = {}) => {
    const s = c.createBufferSource(), f = saring(c, tipe, f0, q), g = selubung(c, t, vol, naik, dur); s.buffer = isiDerau(c); s.loop = true; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); s.connect(f).connect(g).connect(ke); s.start(t, t * 7 % 0.8); s.stop(t + dur + 0.02); };
  const lonceng = (c, k, t, f, dur, vol) => { nada(c, k, t, f, f, dur, vol, { tipe: 'triangle' }); nada(c, k, t, f * 2, f * 2, dur * 0.6, vol * 0.3); };

  /* ---------- Resep. Nada tengah selalu ada, karena speaker ponsel hampir tidak mengeluarkan nada di bawah 300 Hz ---------- */
  const RESEP = {
    lepas_katana(c, k, t) { desis(c, k, t, 700, 2400, 0.2, 0.7, { q: 1.4, naik: 0.05 }); },
    lepas_crossbow(c, k, t) { nada(c, k, t, 400, 370, 0.16, 0.45, { tipe: 'triangle' }); desis(c, k, t, 3500, 3000, 0.03, 0.5, { tipe: 'highpass' }); desis(c, k, t + 0.02, 2600, 1300, 0.17, 0.4, { q: 2, naik: 0.03 }); },
    lepas_staff(c, k, t) { for (const f of [523, 784]) nada(c, k, t, f, f * 1.8, 0.26, 0.22, { naik: 0.06, getar: [14, f * 0.03] }); desis(c, k, t, 1500, 3600, 0.24, 0.25, { q: 2, naik: 0.08 }); },
    /* Empat hasil serangan: terang, biasa, tumpul, desir pelan */
    titik_lemah(c, k, t) { desis(c, k, t, 2600, 700, 0.1, 0.7, { q: 0.8 }); nada(c, k, t, 620, 300, 0.1, 0.5, { tipe: 'triangle' }); lonceng(c, k, t + 0.02, 1319, 0.24, 0.35); lonceng(c, k, t + 0.07, 1976, 0.27, 0.32); },
    tubuh(c, k, t) { desis(c, k, t, 1500, 500, 0.12, 0.8, { q: 0.8 }); nada(c, k, t, 560, 260, 0.14, 0.55, { tipe: 'triangle' }); nada(c, k, t, 190, 80, 0.18, 0.3); },
    tertahan(c, k, t) { desis(c, k, t, 900, 420, 0.07, 0.8, { q: 1.5 }); nada(c, k, t, 430, 390, 0.18, 0.4, { tipe: 'square', filter: ['lowpass', 1100] }); nada(c, k, t, 611, 590, 0.1, 0.25, { tipe: 'triangle' }); },
    meleset(c, k, t) { desis(c, k, t, 1500, 500, 0.24, 0.6, { q: 0.9, naik: 0.06 }); },
    tebas(c, k, t) { desis(c, k, t, 4200, 1100, 0.12, 0.7, { q: 1.2 }); nada(c, k, t, 600, 280, 0.1, 0.45, { tipe: 'triangle' }); nada(c, k, t, 1760, 1740, 0.15, 0.16, { tipe: 'triangle' }); nada(c, k, t, 2637, 2610, 0.13, 0.09); },
    salah(c, k, t) { nada(c, k, t, 392, 370, 0.14, 0.4, { tipe: 'triangle', naik: 0.02 }); nada(c, k, t + 0.09, 330, 311, 0.15, 0.4, { tipe: 'triangle', naik: 0.02 }); },
    hindar(c, k, t) { desis(c, k, t, 600, 2800, 0.2, 0.6, { q: 1.5, naik: 0.07 }); nada(c, k, t + 0.08, 784, 1175, 0.15, 0.2, { tipe: 'triangle' }); },
    terkena(c, k, t) { desis(c, k, t, 1100, 380, 0.14, 0.8, { q: 0.8 }); nada(c, k, t, 520, 210, 0.22, 0.5, { tipe: 'triangle' }); nada(c, k, t, 170, 70, 0.2, 0.3); },
    /* Combo: nada naik tiap slot, akhirnya akor */
    combo1(c, k, t) { lonceng(c, k, t, 659, 0.24, 0.4); },
    combo2(c, k, t) { lonceng(c, k, t, 880, 0.24, 0.4); },
    combo_penuh(c, k, t) { [1109, 1319, 1760].forEach((f, i) => lonceng(c, k, t + i * 0.07, f, 0.38 - i * 0.02, 0.32)); },
    marah_raung(c, k, t) { for (const f of [150, 157]) nada(c, k, t, f * 1.25, f * 0.7, 0.7, 0.5, { tipe: 'sawtooth', naik: 0.12, getar: [27, 18], filter: ['bandpass', 760, 0.8] }); desis(c, k, t, 900, 420, 0.7, 0.5, { q: 1, naik: 0.12 }); },
    marah_angin(c, k, t) { desis(c, k, t, 420, 1700, 0.42, 0.7, { q: 2.5, naik: 0.25 }); desis(c, k, t + 0.28, 1700, 480, 0.43, 0.7, { q: 2.5, naik: 0.06 }); },
    marah_arwah(c, k, t) { for (const [f, g] of [[440, 330], [466, 349]]) nada(c, k, t, f, g, 0.7, 0.3, { tipe: 'triangle', naik: 0.18, getar: [6, 22] }); desis(c, k, t, 1100, 650, 0.68, 0.35, { q: 3, naik: 0.2 }); },
    ult_isi(c, k, t) { for (const f of [220, 223]) nada(c, k, t, f, f * 4, 0.46, 0.3, { tipe: 'sawtooth', naik: 0.34, filter: ['lowpass', 2000, 3] }); desis(c, k, t, 500, 5000, 0.46, 0.35, { q: 2, naik: 0.36 }); },
    ult_kena(c, k, t) { desis(c, k, t, 4500, 450, 0.38, 0.8, { q: 0.6 }); nada(c, k, t, 700, 260, 0.26, 0.6, { tipe: 'triangle' }); nada(c, k, t, 170, 50, 0.4, 0.4); [1047, 1568].forEach(f => nada(c, k, t + 0.03, f, f, 0.48, 0.16, { tipe: 'triangle' })); },
    origin(c, k, t) { [392, 587, 784].forEach((f, i) => nada(c, k, t + i * 0.12, f, f, 0.44, 0.3, { tipe: 'triangle', naik: 0.05 })); desis(c, k, t, 1800, 4000, 0.6, 0.08, { q: 2, naik: 0.25 }); },
    mendarat(c, k, t) { desis(c, k, t, 900, 350, 0.12, 0.8, { q: 0.8 }); nada(c, k, t, 380, 190, 0.11, 0.4, { tipe: 'triangle' }); },
    hadiah(c, k, t) { [784, 988, 1175].forEach((f, i) => lonceng(c, k, t + i * 0.11, f, 0.5, 0.32)); },
    selesai(c, k, t) { [[523, 0], [659, 0.16], [784, 0.32], [1047, 0.52]].forEach(([f, a]) => lonceng(c, k, t + a, f, a > 0.5 ? 0.95 : 0.34, 0.34)); for (const f of [659, 784]) nada(c, k, t + 0.52, f, f, 0.9, 0.12, { tipe: 'triangle' }); }
  };
  const pasang_ = (c, ke, id, t) => { const g = c.createGain(); g.gain.value = B[id][3]; g.connect(ke); RESEP[id](c, g, t); return g; };

  /* ---------- Pilihan aktif atau bisu ---------- */
  let ingat = null; const simpan = v => { ingat = v; try { localStorage.setItem(KUNCI, v); } catch (e) { /* berlaku sampai halaman ditutup */ } };
  const aktif = () => { let v = ingat; try { v = localStorage.getItem(KUNCI) ?? ingat; } catch (e) { /* idem */ } return v !== 'nonaktif'; };
  const minta = new URLSearchParams(location.search).get('suara'); if (minta === 'nonaktif' || minta === 'aktif') simpan(minta);

  /* ---------- Pemutar. Browser baru mengizinkan suara sesudah ketukan pertama di tiap halaman ---------- */
  let c = null, utama = null, main_ = [];
  const buka = () => {
    if (!aktif()) return; try { if (!c) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; c = new AC(); const batas = c.createDynamicsCompressor(); batas.threshold.value = -6; batas.ratio.value = 12; utama = c.createGain(); utama.gain.value = SUARA_ATURAN.volume; utama.connect(batas).connect(c.destination); } if (c.state !== 'running' && !document.hidden) c.resume().catch(() => {}); } catch (e) { c = null; } };
  for (const e of ['pointerup', 'click', 'keydown']) document.addEventListener(e, () => { if (!c || c.state !== 'running') buka(); }, true);
  document.addEventListener('visibilitychange', () => { if (!c) return; if (document.hidden) c.suspend().catch(() => {}); else buka(); });
  const adaG = () => typeof G !== 'undefined' && G, kini = () => adaG() ? G.t : performance.now(), hening = () => !!adaG() && SUARA_ATURAN.hening.includes(G.mode);
  const padam = m => { if (m.g) { const t = c.currentTime; m.g.gain.setTargetAtTime(0.0001, t, SUARA_ATURAN.redam / 3); setTimeout(() => m.g.disconnect(), SUARA_ATURAN.redam * 3000); } };
  const diam = () => { main_.forEach(padam); main_ = []; };
  const api = { RESEP, aktif, buka, diam, pantau: null,   // pantau(peristiwa) dipakai skrip uji
    main(id) {
      if (!B[id]) throw Error('bunyi tidak dikenal: ' + id); if (hening()) { api.pantau?.({ jenis: 'ditolak', id, t: kini() }); return; } const t = kini(), [penting, lama] = B[id];
      main_ = main_.filter(m => m.akhir > t); if (main_.some(m => m.id === id && t - m.t < SUARA_ATURAN.jedaSama)) return;
      if (main_.length >= SUARA_ATURAN.bersamaan) { const k = main_.reduce((a, b) => b.penting < a.penting || b.penting === a.penting && b.t < a.t ? b : a); if (k.penting > penting) return; padam(k); main_.splice(main_.indexOf(k), 1); }
      const m = { id, penting, t, akhir: t + lama, g: null }; main_.push(m); api.pantau?.({ jenis: 'main', id, t, lama, bersama: main_.length });
      if (aktif() && c?.state === 'running') m.g = pasang_(c, utama, id, c.currentTime + 0.005);
    },
    atur(ya) { simpan(ya ? 'aktif' : 'nonaktif'); if (ya) buka(); else diam(); dispatchEvent(new CustomEvent('suara')); },
    async render(id, sr = 44100) { derau = null; const o = new OfflineAudioContext(1, Math.ceil(sr * (B[id][1] / 1000 + 0.2)), sr); pasang_(o, o.destination, id, 0.005); const b = await o.startRendering(); derau = null; return Array.from(b.getChannelData(0)); }
  };

  /* ---------- Di halaman pertarungan: tombol bisu di arena, dan hening begitu siswa harus berpikir ---------- */
  const duel = document.getElementById('duel');
  if (duel) {
    new MutationObserver(() => { if (hening()) { const t = kini(); main_.filter(m => m.akhir > t).forEach(m => api.pantau?.({ jenis: 'terpotong', id: m.id, sisa: m.akhir - t, mode: G.mode })); diam(); } }).observe(duel, { attributes: true, attributeFilter: ['data-mode'] });
    const b = document.createElement('button'); b.type = 'button'; b.id = 'bisu'; document.getElementById('arena').append(b);
    const tampil = () => { const ya = aktif(); b.setAttribute('aria-label', ya ? 'Matikan suara' : 'Nyalakan suara'); b.title = ya ? 'Suara aktif' : 'Suara mati'; b.classList.toggle('mati', !ya); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="isi" d="M3 9h4l6-5v16l-6-5H3z"/>${ya ? '<path d="M16 9q2 3 0 6M19 6q4 6 0 12"/>' : '<path d="M16 9l6 6M22 9l-6 6"/>'}</svg>`; };
    b.onclick = () => { api.atur(!aktif()); b.blur(); }; addEventListener('suara', tampil); tampil();
  }
  return api;
})();
/* tunda = ms jam permainan, supaya bunyi kedua tidak menumpuk di bunyi hasil serangan */
const bunyi = (id, tunda = 0) => { if (tunda) jeda(tunda).then(() => SUARA.main(id)); else SUARA.main(id); };

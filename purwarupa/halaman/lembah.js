/* Serangan lewat bawah tanah (a > 0): tampilan arena di bawah lantai, bidikan, dan jalannya serangan. Aturannya di aturan.js (nilaiLembah, jadwalLembah), angkanya di ATURAN.lembah.
   G.bawahTanah = persamaan yang sedang ditulis atau dijalankan memakai a > 0 dan isi combo cukup. G.lembah = serangan yang sedang digambar { r, w, s (jarak tempuh), warna, tPenuh }. */
'use strict';
const cukupLembah = () => G.fase !== 'latihan' && G.isi.size >= ATURAN.lembah.slot, namaLembah = () => ATURAN.lembah.nama[G.senjata];
const zona = () => G.bawahTanah ? 'crossbow' : G.senjata;   // pendekar tidak melompat, jadi daerah bahayanya sama seperti saat menembak

/* Damage titik lemah untuk isian sekarang, dan keterangan intervalnya di bawah persamaan */
const damageLembah = (a, kecil) => Math.round((A.senjata[G.senjata].inti + A.lembah.tambah + G.simpan) * pengaliLembah(a, G.senjata, kecil));
const persenLembah = a => Math.round(pengaliLembah(a, G.senjata) * 100);
const aS = v => v * G.skala.sy / G.skala.sx ** 2;   // nilai a dalam kotak ditulis dalam satuan
function tulisInterval(a) { const K = A.lembah, lebih = pengaliLembah(a, G.senjata) < 1; $('sederhana').insertAdjacentHTML('beforeend', `<span class="interval${lebih ? ' lebih' : ''}">Damage penuh: 0 &lt; ${NAMA.a} ≤ ${tulis(aS(K.penuh[G.senjata]))}${lebih ? `. Sekarang ${persenLembah(a)}%` : ''}</span>`); }

/* ---------- Arena di bawah lantai ---------- */
Object.assign(G, { bawah: 0, tujuBawah: 0, tTuju: 0, bawahTanah: false, lembah: null, jalurBidik: null });
/* Arena mengecil supaya lantai di bawahnya terlihat. Menunggu sebentar selama siswa mengetik, supaya tidak berganti di setiap angka. */
const palingBawah = () => ATURAN.lembah.lihat[ATURAN.lembah.lihat.length - 1];   // lintasan yang lebih dalam keluar dari tepi bawah layar
const pilihanBawah = () => ATURAN.lembah.lihat.filter((v, i) => i < 2 || cv.clientHeight / (6.75 + v) >= 24);   // di layar pendek arena tidak dikecilkan lagi, supaya titik lemah tidak tertutup slot combo
function lihatBawah(dalam, tunda = 0) { const t = dalam === null ? 0 : pilihanBawah().find((v, i, L) => dalam <= v - 0.8 || i === L.length - 1); if (t !== G.tujuBawah) { G.tujuBawah = t; G.tTuju = G.t + tunda; } }
function aturBawah() { if (G.bawah === G.tujuBawah || G.t < G.tTuju) return; const u = Math.min(1, (G.t - G.tTuju) / 240), n = Math.ceil(u * 5) / 5; if (G.dariBawah === undefined) G.dariBawah = G.bawah; const b = n >= 1 ? G.tujuBawah : G.dariBawah + (G.tujuBawah - G.dariBawah) * n; if (n >= 1) G.dariBawah = undefined; if (b !== G.bawah) { G.bawah = b; ukur(); } }
const BATU = Array.from({ length: 70 }, (_, i) => { const k = n => { const s = Math.sin(n * 91.7 + 13.1) * 43758.5; return s - Math.floor(s); }; return [k(i) * 28 - 14, -0.75 - k(i + 100) * 10, 0.05 + k(i + 200) * 0.1]; });
function gambarTanah() {
  if (!G.bawah) return; const y0 = OY + S * 0.32, r = g.createLinearGradient(0, y0, 0, H); r.addColorStop(0, '#0b061000'); r.addColorStop(0.12, '#0b061066'); r.addColorStop(1, '#0b0610cc'); g.fillStyle = r; g.fillRect(0, y0, W, H - y0);
  for (const [x, y, b] of BATU) { const X = SX(x), Y = SY(y), n = Math.max(2, b * S); if (X < -n || X > W || Y > H) continue; g.fillStyle = '#ffffff12'; g.fillRect(X, Y, n * 1.8, n); g.fillStyle = '#00000040'; g.fillRect(X, Y + n, n * 1.8, Math.max(1, n * 0.4)); }
}
function gridBawah() {
  if (!G.bawah || !G.gridA) return; g.lineWidth = px(1); g.strokeStyle = '#ffffff24'; g.beginPath(); for (let y = -1; SY(y) < H; y--) { g.moveTo(0, SY(y)); g.lineTo(W, SY(y)); } g.stroke();
}
function angkaBawah() { if (!G.bawah || G.gridA < 0.5) return; const X = Math.max(px(24), Math.min(W - px(6), SX(sumbu().x) - px(5))); for (let y = -1; SY(y) < H - px(G.tandaDalam ? 36 : 5); y--) { if (S < px(22) && y % 2) continue; teks(bilangan(dY(y)), X, SY(y), '#f7eee0', 12, 'right'); } }

/* ---------- Bidikan ---------- */
function bidikanLembah() {   // dipanggil bidikan(); true bila persamaannya terbuka ke atas dan bisa dipakai
  const [a, p, q] = persamaan(), siap = G.mode === 'susun' && a > 0 && cukupLembah(), beda = siap !== G.bawahTanah; let dmg = null; G.bawahTanah = siap; G.jalurBidik = null;
  $('sederhana').querySelector('.interval')?.remove(); if (siap) { dmg = damageLembah(a, false); tulisInterval(a); } if (beda || dmg !== G.dmgLembah) { G.dmgLembah = dmg; tampilAksi(); } [...$('combo').querySelectorAll('span')].forEach((e, i) => e.classList.toggle('pakai', siap && i < ATURAN.lembah.slot));
  if (!siap) { lihatBawah(null, 350); return false; }
  const o = G.o, st = G.senjata === 'staff', T = ATURAN.tingkat[G.tingkat], x0 = asal(G.senjata, o), bp = puncakKah(), r = lengkap() ? isiUmum() ? nilaiIsian() : nilaiLembah([a, p, q], G.senjata, o) : null;
  lihatBawah(r ? bp ? -q : -(r.puncak?.[1] ?? 0) : 0, 350); G.selisih = null; G.bidik = null; G.crystal = G.senjata === 'crossbow' ? x0 : null;
  G.titik = titikAsal();
  if (T.akar && !isiUmum() && bp && Number.isFinite(p) && Math.abs(p) <= 99) G.titik.push(q ? { x: p, y: q, t: '', w: '#ffffff' } : { x: p, t: 'xₚ', w: '#ffffff' });
  if (T.akar && !isiUmum() && !bp) for (const [v, t] of [[p, 'x₁'], [q, 'x₂']]) if (Number.isFinite(v) && Math.abs(v - x0) > 0.05) G.titik.push({ x: v, t, w: '#ffffff' });
  if (grafikTampil() && r) { if (r.jalur) G.jalurBidik = r.jalur; else if (bp) { const l = Math.sqrt((ATURAN.lembah.atas - q) / a); if (l > 0) G.bidik = { f: x => a * (x - p) ** 2 + q, a: p - l, b: p + l }; } else G.bidik = { f: x => a * (x - p) * (x - q), a: Math.min(p, q), b: Math.max(p, q) }; if (G.bidik && !Number.isFinite(G.bidik.a + G.bidik.b)) G.bidik = null; }
  return true;
}
function gagalLembah(r, a) {   // alasan persamaan belum bisa dipakai
  const st = G.senjata === 'staff', K = ATURAN.lembah;
  return { slot: [`${NAMA.a} positif membuka ke atas, jadi seranganmu lewat bawah tanah.`, `Itu memakai ${K.slot} combo, isi combomu ${G.isi.size}.`],
    nol: [G.o.puncakan ? 'Titik terendahnya tepat segaris dengan tempat berangkatmu.' : 'Kedua akarnya terlalu dekat, jadi tidak ada lintasan.', 'Giliranmu belum terpakai.'], asal: [`Di ${x_} = ${uX(r.x0)} persamaanmu bernilai ${y_} = ${uY2(r.y0 ?? 0)}, bukan ${uY(tinggiAsal(G.senjata, G.o))}.`, G.o.puncakan ? `Lintasannya harus melewati (${uX(r.x0)}, ${uY(tinggiAsal(G.senjata, G.o))}), tempat berangkatnya.` : isiUmum() ? `Lintasannya harus melewati (${uX(r.x0)}, 0), tempat berangkatnya.` : `Salah satu akar harus ${uX(r.x0)}, tempat berangkatnya.`],
    akar: ['Lintasanmu tidak melewati ORB dan tidak punya dua akar.', `Lewati kristal di (${uX(r.x0)}, ${uY(tinggiAsal('staff', G.o))}), atau buat ${NAMA.yp} negatif.`], arena: [`Seranganmu keluar dari tanah di ${x_} = ${uX2(r.x2 ?? 0)}, di luar arena.`, 'Giliranmu belum terpakai.'] }[r.gagal];
}
/* Dipanggil coba() untuk a > 0. true = sudah ditangani. */
function cobaLembah(r, aksi) {
  if (!r.lembah || G.fase === 'latihan') return false; if (G.fase === 'penutup' || G.fase === 'skyfall') { G.REKAP.coba++; kataNenek(`${NAMA.a} positif membuka ke atas, jadi lintasanmu turun dulu. Pakai ${NAMA.a} negatif.`, 2); return true; } if (!cukupLembah()) r = { ...r, gagal: 'slot' };
  if (r.gagal) { G.REKAP.coba++; if (r.gagal === 'asal') G.selisih = { x: r.x0, y: G.o.k, ke: r.y0 }; const [a, b] = gagalLembah(r); kata(`<b class="merah">Belum bisa berangkat.</b> ${a}`, b); return true; }
  mainLembah(r, aksi).catch(e => { console.error(e); kata('Terjadi kesalahan. Tekan Mulai lagi.'); usai(false, true); }); return true;
}

/* ---------- Jalannya serangan ---------- */
function hasilLembah(r, o) {
  const [ix, iy] = o.inti, w = G.senjata, t = `titik lemahnya di (${uX(ix)}, ${uY(iy)})`, benda = { katana: 'Tebasanmu', crossbow: 'Crystal', staff: 'Debris' }[w];
  const curam = !r.kecil && pengaliLembah(r.a, w) < 1 ? ` Damagenya ${persenLembah(r.a)}% karena ${NAMA.a} lebih dari ${tulis(aS(A.lembah.penuh[w]))}.` : '';
  if (r.jenis === 'inti') return `<b class="kuning">Titik lemah!</b> Serangan ${sebut()} terhenti.${r.kecil ? ` Damagenya kecil karena lintasanmu tidak melewati kristal di (${uX(r.xk)}, ${uY(tinggiAsal('staff', o))}).` : curam}`;
  if (r.jenis === 'penghalang') return kataHalang(r, o); if (r.jenis === 'perisai') return '<b class="merah">Tertahan perisai.</b> Seranganmu perlu keluar dari tanah di belakang perisai.';
  const pun = (ix - r.x2) * r.d >= 0 ? `Di ${x_} = ${uX(ix)} tingginya ${uY2(r.f(ix))}, ${t}.` : `${benda} keluar dari tanah di ${x_} = ${uX2(r.x2)}, ${t}.`;
  return r.jenis === 'badan' ? `<b class="hijau">${r.serempet ? `Menyerempet ${sebut()} saat ia bergerak.` : 'Kena tubuh.'}</b> ${curam ? curam.slice(1) : pun}` : `<b class="merah">Tidak kena.</b> ${pun}`;
}
async function mainLembah(r, aksi) {
  const o = G.o, w = G.senjata, W_ = A.senjata[w], K = A.lembah, h = G.hero, raja = G.raja, J = jadwalLembah(r, w, o), lama = o.gerak ? lamaGerak(o) : 0, st = w === 'staff', kena = () => r.jenis === 'inti' || r.jenis === 'badan', warna = WARNA[r.jenis] || WARNA.lain;
  Object.assign(G, { main: true, bawahTanah: true, jejakBayangan: o.gerak, bidik: null, jalurBidik: null, tuju: r.x2, titik: [{ x: r.x0, y: r.y0, w: '#8fdcff' }], judul: namaLembah(), selisih: r.kecil ? { x: r.xk, y: tinggiAsal('staff', o), ke: r.yk } : null }); lihatBawah(-r.puncak[1]); mode('gerak'); kata(`<b class="kuning">${namaLembah()}!</b>`); h.arah = r.d;
  const L = G.lembah = { r, w, s: 0, warna: '#ffffff', tPenuh: null }, dekat = o.sapu && o.gerak; let henti = false, masuk = false, keluar = false, berangkat = false;
  const ult = aksi === 'ultimate', jurus = ult && ULT_AKTIF(r, w, o), batal = ult && A.ultimateBatal && kena(); if (ult) { G.judul = null; kata('<b class="kuning">ULTIMATE!</b>'); }
  const semburat = (x, n = 1.1) => { G.fx.push({ s: 'debu', f: [8, 9, 10, 11], d: 80, x, y: 0, t0: G.t, skala: n }); G.goyang = Math.max(G.goyang, G.t + 150); };
  if (st && !jurus) G.vertex = { L: r.kecil ? 0 : ProyektilVertex.tingkatDuel(G.simpan) + 1, f: r.f, x0: r.x0, y0: r.y0, h: r.puncak[0], k: r.puncak[1], x2: r.akhir, laju: 1, tSiap: G.t, x: null, tLedak: null, jenis: r.diPuncak === false || r.jenis !== 'inti' ? 'dahsyat' : 'inti', debris: { letak: u => letakLembah(r, r.sPuncak + (r.sAkhir - r.sPuncak) * u), tiba: Math.max(1, (r.sAkhir - r.sPuncak) * J.cepat), y2: letakLembah(r, r.sAkhir)[1] } };
  const susun = t => {
    if (!henti) { const z = letakRaja(o, t - J.raja); raja.x = dekat && (z.x - o.h) * o.s < 1.6 ? o.h + o.s * 1.6 : z.x; raja.y = z.y; pasang(z.pose); }
    const th = t - J.mulai, s = L.s = Math.max(0, Math.min(r.sAkhir, th / J.cepat)), [x, y] = letakLembah(r, s);
    if (th > 0 && !berangkat) { berangkat = true; if (!jurus) bunyi('lepas_' + w); } if (th > 0 && !masuk && (!st || y < 0)) { masuk = true; semburat(x); } if (th > 0 && !keluar && s >= r.sMuncul && r.puncak[1] < 0) { keluar = true; semburat(r.x2, 1.4); }
    if (w === 'katana') { h.s = 'lompat'; h.f = th < -140 ? 1 : th < 0 ? 4 : th < 130 ? 5 : 6; if (s >= r.sAkhir && L.tPenuh === null) L.tPenuh = G.t; }
    else if (st) { const v = G.vertex; h.s = th < 260 ? 'rapal' : 'staff'; h.f = th < 260 ? 3 : 0; if (v.tLedak === null && th >= 0) { v.x = x; if (s >= r.sPuncak) { v.x = null; v.tLedak = G.t; G.goyang = G.t + 420; } } }
    else { h.s = 'panah'; h.f = th < 0 ? 1 : th < 200 ? 2 : 0; const [x1, y1] = letakLembah(r, s + 0.1), habis = s >= (kena() ? r.sKena : r.sAkhir); G.peluru = th >= 0 && !habis ? { s: 'bautBiru', x, y, putar: Math.atan2(-(y1 - y), x1 - x), skala: 1.25 } : null; if (habis && kena()) L.s = r.sKena; }
  }, jalan = (a, b) => gerak(Math.max(0, b - a), (_, d) => susun(a + d));
  await jeda(260);   // arena mengecil dulu
  if (w === 'crossbow') { await tembakPenanda(o); if (rajaHabis()) { G.lihat = false; G.judul = null; pasang(lawan().pose.kena[0]); await jeda(500); return menang(); } }
  if (r.kecil) kata('<b class="merah">Kristal tidak dilewati.</b>', `ORB terbentuk di akar persamaanmu, ${x_} = ${uX2(r.x0)}. Damagenya jauh lebih kecil.`);
  if (jurus) { G.lembah = null; await ULTIMATE(r, w, o); G.lembah = Object.assign(L, { w: 'ultimate', s: r.sKena }); }   // w bukan katana: bekas tebasan birunya tidak digambar lagi
  else if (st) { h.s = 'rapal'; h.f = 2; await jeda(ProyektilVertex.LAMA.siap * 0.78); h.f = 3; await jeda(ProyektilVertex.LAMA.siap * 0.22); } else if (w === 'katana') { h.s = 'lompat'; h.f = 1; await jeda(160); h.f = 4; await jeda(200); }
  if (!jurus) await jalan(0, J.kontak); let damage = 0, mati = false, dipakai = false; G.judul = null;
  if (kena()) {
    const inti = r.jenis === 'inti'; if (!jurus) bunyi(inti ? 'titik_lemah' : 'tubuh'); L.warna = warna; damage = Math.round((W_[r.jenis] + (ult ? A.ultimate : K.tambah) + G.simpan) * pengaliLembah(r.a, w, r.kecil)); dipakai = catat(ult ? 'ultimate' : 'lembah', w, r) === 'pakai' && !ult; G.REKAP[inti ? 'inti' : 'badan']++; G.nyawaRaja -= damage; mati = rajaHabis(); raja.putih = G.t + 130; G.goyang = G.t + (inti ? 320 : 200);
    if (!st && !jurus) G.fx.push({ s: w === 'katana' ? 'tebas' : 'bautBiru', f: w === 'katana' ? [0, 1, 2, 3] : [8, 9, 10, 11], d: 80, x: r.x, y: r.y, arah: r.d, t0: G.t, skala: 1.5 }); angkaDi(o.inti[0], o.inti[1] + 1, String(damage), inti || ult ? '#ffd23c' : '#ffffff', ult ? 44 : inti ? 34 : 26); if (inti) G.judul = 'Titik lemah!'; kata(hasilLembah(r, o) + (batal && !inti ? ` Serangan ${sebut()} batal.` : ''));
    if (r.sAkhir > r.sKena && w !== 'crossbow') await gerak((r.sAkhir - r.sKena) * J.cepat, (_, d) => { L.s = r.sKena + d / J.cepat; if (w === 'katana' && L.s >= r.sAkhir) L.tPenuh ??= G.t; }); await jeda(st && r.sPuncak === r.sKena ? 780 : 480); G.judul = null;
    const ganti = dekatGanti(); if (inti || mati || ganti || batal) { henti = true; const [k0, k1] = lawan().pose.kena, x1 = raja.x, y1 = raja.y, x2 = o.teguh ? x1 : Math.max(0.35 - A.arena, Math.min(A.arena - 0.35, x1 + r.d * 0.5)); if (!o.terbang) pulauDi(x2); pasang(k0); const b = permukaanG(x2, y1 + 0.1); gerak(380, u => { raja.x = x1 + (x2 - x1) * u; raja.y = b + (y1 - b) * (1 - u * u); pasang(u < 0.5 ? k0 : k1); }); }
    if (ganti && !mati) { G.nyawaRaja = angkaLawan(G.fase).ganti; G.naikFase = true; }
  } else { bunyi(r.jenis === 'lewat' ? 'meleset' : 'tertahan'); if (r.jenis === 'penghalang') tandaiHalang(); if (r.jenis !== 'lewat') { G.goyang = G.t + 150; G.fx.push({ s: 'debu', f: [8, 9, 10, 11], d: 90, x: r.x, y: Math.max(0, r.y - 0.4), t0: G.t }); } kata(hasilLembah(r, o) + (ult ? ' Combo tidak hilang.' : '')); G.kosong++; }
  const selesai = Math.max(J.kontak, kena() ? 0 : J.sampai, henti ? 0 : J.raja + lama); if (selesai > J.kontak) { const s1 = L.s; await gerak(selesai - J.kontak, (_, d) => { susun(J.kontak + d); L.s = Math.max(s1, L.s); }); } else await jeda(200);
  G.peluru = null; h.s = 'diam'; await jeda(350); G.lembah = null; G.selisih = null; G.titik = []; lihatBawah(null);
  if (mati) return menang(); pasangBatu(null); if (o.sapu && !batal) await sapuan(o, r, henti); else if (!henti) { G.lihat = true; await jeda(260); await balasan(o, 'crossbow', false, false); } G.lihat = false; if (G.nyawa <= 0) return tumbang(); h.s = 'diam';
  if (dipakai) kata(`<b class="kuning">${namaLembah()} memakai ${K.slot} combo.</b>`, `Isi combo sekarang ${G.isi.size}.`); await jeda(dipakai ? 1500 : 1900); await marah(r); G.sisi = Math.sign(raja.x - h.x) || G.sisi; if (G.naikFase) await gantiFase(); await giliran();
}

/* ---------- Gambar ---------- */
function garisJalur(J, s0, s1, w, putus) { for (const [l, c] of [[6, '#150b1bc0'], [3, w]]) { g.strokeStyle = c; g.lineWidth = px(l); g.setLineDash(putus ? [px(7), px(6)] : []); g.beginPath(); let n = 0; for (let i = 0; i < J.length; i += 4) { const [x, y, s] = J[Math.min(i, J.length - 1)]; if (s < s0 || s > s1) continue; if (y < -palingBawah() - 0.5) { n = 0; continue; } n++ ? g.lineTo(SX(x), SY(y)) : g.moveTo(SX(x), SY(y)); } const e = J[J.length - 1]; if (s1 >= e[2] && n) g.lineTo(SX(e[0]), SY(e[1])); g.stroke(); } g.setLineDash([]); }
/* Bekas tebasan: pita yang meruncing di kedua ujung, mengikuti grafiknya dari jarak tempuh s0 sampai s1 */
function bilah(r, s0, s1, a) {
  if (s1 - s0 < 0.1) return; const n = 36, P = Array.from({ length: n + 1 }, (_, i) => letakLembah(r, s0 + (s1 - s0) * i / n)), sisi = (b, d) => P.map(([x, y], i) => { const [p, q] = P[Math.max(0, i - 1)], [u, v] = P[Math.min(n, i + 1)], l = Math.hypot(u - p, v - q) || 1, k = b * Math.sin(Math.PI * Math.min(1, 0.04 + 0.96 * (i / n)) ** 1.6) * d; return [SX(x - (v - q) / l * k), SY(y + (u - p) / l * k)]; });
  g.save(); g.globalAlpha = a; for (const [b, c] of [[0.26, '#150b1b'], [0.2, '#8fdcff'], [0.1, '#ffffff']]) { g.fillStyle = c; g.beginPath(); for (const [x, y] of [...sisi(b, 1), ...sisi(b, -1).reverse()]) g.lineTo(x, y); g.fill(); } g.restore();
}
/* Titik terendah di bawah tepi layar: tanda panah dengan nilai y, dan cahaya ledakan staff dari bawah */
function tandaDalam([x, y], tLedak = null) {
  if (SY(y) <= H) return; G.tandaDalam = true; const X = Math.max(px(44), Math.min(W - px(44), SX(x))), u = tLedak === null ? 1 : (G.t - tLedak) / 700;
  if (u < 1) { const R = S * (2 + 3 * u), r = g.createRadialGradient(SX(x), H, 0, SX(x), H, R); r.addColorStop(0, '#fff3c0'); r.addColorStop(0.35, '#6ec4ffb0'); r.addColorStop(1, '#6ec4ff00'); g.save(); g.globalAlpha = 1 - u; g.fillStyle = r; g.fillRect(SX(x) - R, H - R, R * 2, R); g.restore(); }
  g.fillStyle = '#ffffff'; g.strokeStyle = '#150b1b'; g.lineWidth = px(3); g.beginPath(); g.moveTo(X - px(7), H - px(13)); g.lineTo(X + px(7), H - px(13)); g.lineTo(X, H - px(4)); g.closePath(); g.stroke(); g.fill(); teks('y = ' + bilangan(Math.round(dY(y) * 10) / 10), X, H - px(24), '#ffffff', 13, 'center');
}
function gambarLembah() {
  G.tandaDalam = false;
  if (G.jalurBidik) { garisJalur(G.jalurBidik, 0, 1e9, '#ffffff', true); tandaDalam(G.jalurBidik.reduce((a, b) => b[1] < a[1] ? b : a)); } if (G.lembah?.s) tandaDalam(G.lembah.r.puncak, G.lembah.w === 'staff' ? G.vertex?.tLedak ?? null : null); const m = G.lembah; if (!m || !m.s) return; const r = m.r; garisJalur(r.jalur, 0, m.s, m.warna); if (m.w !== 'katana') return;
  if (m.s < r.sMuncul) return bilah(r, Math.max(0, m.s - 1.6), m.s, 1); bilah(r, r.sMuncul, m.s, m.tPenuh === null ? 1 : Math.max(0.35, 1 - (G.t - m.tPenuh) / 2000));
}

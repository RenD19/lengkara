/* Alur pertarungan bebas: rencana raja -> senjata + persamaan -> gerak serentak -> hitung cepat -> balasan. Aturan dan angka: aturan.js. */
'use strict';
const A = ATURAN, WARNA = { inti: '#ffd23c', badan: '#62f08c', lain: '#ff9d8f' };
/* Musuh tiap tahap. sebut = panggilannya di kalimat; pose = dipakai di luar serangan yang diatur aturan.js; urutan kunci = urutan pertarungan. */
const LAWAN = {
  latihan: { nama: 'Latihan Nenek', sebut: 'boneka', pose: { siaga: 'boneka', pindah: 'boneka', kena: ['boneka-kena', 'boneka'], balas: 'boneka' }, hantam: { boneka: ['boneka'] } },
  archer: { nama: 'Goblin Archer', sebut: 'archer', gerak: 'loncat', pose: { siaga: 'archer-siaga', pindah: 'archer-lompat', kena: ['archer-kena', 'archer-darat'], balas: 'archer-lepas', kalah: ['archer-kena', 'archer-kalah'] }, hantam: { rain: ['archer-lepas', 'archer-lepas'], step: ['archer-lepas', 'archer-lepas'], low: ['archer-lepas'] }, akhir: 'Goblin Archer menyerah.' },
  petarung: { nama: 'Goblin Petarung', sebut: 'goblin', gerak: 'loncat', pose: { siaga: 'goblin-siaga', pindah: 'goblin-lompat', kena: ['goblin-kena', 'goblin-siaga'], balas: 'goblin-bacok', kalah: ['goblin-kena', 'goblin-kalah'] }, hantam: { ambush: ['goblin-bacok', 'goblin-bacok'], rush: ['goblin-bacok', 'goblin-bacok'], sweep: ['goblin-bacok'] }, akhir: 'Goblin Petarung menyerah.' },
  shaman: { nama: 'Goblin Shaman', sebut: 'shaman', gerak: 'asap', pose: { siaga: 'shaman-siaga', pindah: 'shaman-lompat', kena: ['shaman-kena', 'shaman-siaga'], balas: 'shaman-hantam', kalah: ['shaman-kalah-0', 'shaman-kalah-1'] }, hantam: { wave: ['shaman-hantam'], orb: ['shaman-rapal', 'shaman-rapal'], grave: ['shaman-hantam', 'shaman-hantam'] } },
  murka: { nama: 'Goblin Shaman', sebut: 'shaman', gerak: 'asap', pose: { siaga: 'shaman-terbang', pindah: 'shaman-terbang', kena: ['shaman-jatuh', 'shaman-pusing'], balas: 'shaman-tukik', kalah: ['shaman-pusing', 'shaman-kalah-0', 'shaman-kalah-1'] }, hantam: { diving: ['shaman-tukik', 'shaman-ancang'], storm: ['shaman-tukik', 'shaman-tukik'], swoop: ['shaman-hantam', 'shaman-hantam'] }, akhir: 'Goblin Shaman tumbang.' },
  serigala: { nama: 'Dire Wolf', sebut: 'serigala', pose: { siaga: 'wolf-siaga', pindah: 'wolf-lari', kena: ['wolf-udara', 'wolf-dorong'], balas: 'wolf-lompat', kalah: ['wolf-dorong', 'wolf-kalah'] }, hantam: { pounce: ['wolf-darat', 'wolf-darat'] }, akhir: 'Cahaya merah di mata Dire Wolf padam.' },
  penjaga: { nama: 'Moon Guard', sebut: 'penjaga', pose: { siaga: 'guard-siaga', pindah: 'guard-jalan', kena: ['guard-kena', 'guard-kena'], balas: 'guard-dorong', kalah: ['guard-kena', 'guard-kalah'] }, hantam: { bash: ['guard-dorong', 'guard-dorong'], moonfall: ['guard-tancap', 'guard-dorong'], halfmoon: ['guard-dorong'] }, akhir: 'Moon Guard menurunkan perisainya.' },
  1: { nama: 'Werewolf King', sebut: 'raja', pose: { siaga: 'xbow-siaga', pindah: 'xbow-lompat', kena: ['xbow-kena', 'xbow-kena'], balas: 'xbow-hentak' }, hantam: { mark: ['xbow-hentak'], leap: ['xbow-jongkok', 'xbow-hentak'] } },
  2: { nama: 'Werewolf King', sebut: 'raja', pose: { siaga: 'siaga', pindah: 'terjang-2', kena: ['kena-0', 'kena-2'], balas: 'cakar-2' }, hantam: { lunge: ['terjang-3', 'cakar-2'], crusher: ['hantam-2', 'hantam-2'], crescent: ['cakar-2'] } },
  hawk: { nama: 'Mountain Hawk', sebut: 'hawk', gerak: 'terbang', pose: { siaga: 'hawk-terbang', pindah: 'hawk-terbang', kena: ['hawk-kena', 'hawk-terbang'], balas: 'hawk-tukik', kalah: ['hawk-kena', 'hawk-kalah'] }, hantam: { feather: ['hawk-lepas', 'hawk-lepas'], strike: ['hawk-tukik', 'hawk-tukik'], shelter: ['hawk-lepas', 'hawk-lepas'] }, akhir: 'Mountain Hawk berhenti menyerang.' },
  griffin: { nama: 'Griffin', sebut: 'griffin', pose: { siaga: 'griffin-siaga', pindah: 'griffin-terkam', kena: ['griffin-pental', 'griffin-kena'], balas: 'griffin-darat', kalah: ['griffin-kena', 'griffin-kalah'] }, hantam: { sky: ['griffin-darat', 'griffin-ancam'], gust: ['griffin-hembus'] }, akhir: 'Griffin mengakui lompatanmu.' },
  wyvern: { nama: 'Mountain Wyvern', sebut: 'wyvern', pose: { siaga: 'wyvern-siaga', pindah: 'wyvern-terbang', kena: ['wyvern-pental', 'wyvern-kena'], balas: 'wyvern-hantam' }, hantam: { boulder: ['wyvern-tegak', 'wyvern-hantam'], peak: ['wyvern-hantam', 'wyvern-tegak'], tremor: ['wyvern-hantam'] } },
  badai: { nama: 'Mountain Wyvern', sebut: 'wyvern', gerak: 'terbang', pose: { siaga: 'wyvern-terbang', pindah: 'wyvern-terbang', kena: ['wyvern-pental', 'wyvern-jatuh'], balas: 'wyvern-tukik', kalah: ['wyvern-jatuh', 'wyvern-kalah'] }, hantam: { summit: ['wyvern-tukik', 'wyvern-tukik'], barrier: ['wyvern-raung', 'wyvern-raung'], rockstorm: ['wyvern-raung', 'wyvern-raung'] }, akhir: 'Vertex Crystal terlepas. Mountain Wyvern tenang kembali.' },
};
LAWAN.penutup = LAWAN.badai;
/* Level 4: gema memakai pose boss aslinya; Ren punya tiga wujud */
for (const f in GEMA) LAWAN[f] = { ...LAWAN[GEMA[f]], nama: 'Gema ' + LAWAN[GEMA[f]].nama, sebut: 'gema', akhir: 'Gema itu padam.' };
LAWAN.gcakar.pose = { ...LAWAN.gcakar.pose, kalah: ['tumbang-0', 'tumbang-1', 'tumbang-2'] };
Object.assign(LAWAN, {
  ksatria: { nama: 'Ren', sebut: 'Ren', pose: { siaga: 'ren-siaga', pindah: 'ren-lompat', kena: ['ren-kena', 'ren-siaga'], balas: 'ren-tebas' }, hantam: { ember: ['ren-tebas'], crater: ['ren-darat', 'ren-tebas'], burst: ['ren-api', 'ren-api'] } },
  naga: { nama: 'Ren, wujud naga', sebut: 'Ren', gerak: 'terbang', pose: { siaga: 'naga-terbang', pindah: 'naga-terbang', kena: ['naga-kena', 'naga-kena'], balas: 'naga-ekor' }, hantam: { dragon: ['naga-terjang', 'naga-terjang'], embers: ['naga-serbu', 'naga-serbu'], lash: ['naga-ekor', 'naga-ekor'] } },
  berserk: { nama: 'Ren, naga berserk', sebut: 'Ren', gerak: 'darat', pose: { siaga: 'berserk-siaga', pindah: 'berserk-siaga', kena: ['berserk-tarik', 'berserk-tarik'], balas: 'berserk-sabet' }, hantam: { breath: ['berserk-sembur'], claw: ['berserk-sabet', 'berserk-cakar'], eruption: ['berserk-raung', 'berserk-raung'] } },
  skyfall: { nama: 'Ren', sebut: 'Ren', pose: { siaga: 'naga-jatuh', pindah: 'naga-jatuh', kena: ['naga-jatuh', 'naga-baring'], balas: 'naga-jatuh' }, hantam: {} },
});
const REN_ = ['ksatria', 'naga', 'berserk', 'skyfall'];
const lawan = () => LAWAN[G.fase], sebut = () => lawan().sebut, Sebut = () => sebut()[0].toUpperCase() + sebut().slice(1), nyawaAwal = f => f === 'naga' || f === 'berserk' ? ATURAN.ren[f] : FASE_LANJUT.includes(f) ? angkaLawan(f).ganti : angkaLawan(f).nyawa, angkaLawan = f => REN_.includes(f) ? { ...ATURAN.ren, ganti: ATURAN.ren[f === 'ksatria' ? 'naga' : 'berserk'] } : ATURAN[f === 'gmurka' ? 'gshaman' : f === 'gcakar' ? 'gxbow' : f === 'gbadai' ? 'gwyvern' : f === 1 || f === 2 ? 'raja' : f === 'murka' ? 'shaman' : f === 'badai' || f === 'penutup' ? 'wyvern' : f];
const BERIKUT = { archer: 'petarung', petarung: 'shaman', serigala: 'penjaga', penjaga: 1, hawk: 'griffin', griffin: 'wyvern', gmurka: 'gxbow', gcakar: 'gwyvern', gbadai: 'ksatria' }, FASE_BARU = { shaman: 'murka', 1: 2, wyvern: 'badai', gshaman: 'gmurka', gxbow: 'gcakar', gwyvern: 'gbadai', ksatria: 'naga', naga: 'berserk' }, FASE_LANJUT = ['murka', 2, 'badai', 'gmurka', 'gcakar', 'gbadai', 'naga', 'berserk'];   // lawan sesudahnya; fase kedua musuh yang sama
const tempatFase = f => f === 'latihan' || f === 'archer' ? 'halaman' : LEVEL1.includes(f) ? 'hutan' : LEVEL3.includes(f) ? 'gunung' : LEVEL4.includes(f) ? 'kawah' : 'lair', boleh = () => senjataBoleh(G.fase, G.tingkat, G.ulang), dekatGanti = () => G.fase in FASE_BARU && G.nyawaRaja <= angkaLawan(G.fase).ganti;
Object.assign(G, { tingkat: 'normal', ulang: false, bentukSoal: 'rumus', langkah: 1, asal: null, bidikAsal: null, awal: 'latihan', kenal: new Set(), khusus: null, kirim: null, main: false, giliran: 0, urut: 0, lingkar: 0, sisi: 1, kosong: 0, menu: false, buka: null, pilih: null, E: {}, REKAP: null, laju: 1 });
const rekapBaru = () => ({ giliran: 0, inti: 0, badan: 0, tebas: 0, tebasan: 0, senjata: {}, hitung: [0, 0], tumbang: 0, coba: 0, balas: 0, bentuk: [], bawah: 0, ultimate: 0, ultimatePertama: null });   // bentuk = kunci semua bentuk yang pernah mengenai titik lemah

/* ---------- Jam ---------- */
let gerakan = [], jam = null; const gerak = (ms, fn) => new Promise(r => gerakan.push({ t0: G.t, ms, fn, r })), jeda = ms => gerak(ms, null);
let lalu = 0; function putaran(t) { const dt = Math.min(50, t - lalu || 16) * G.laju; lalu = t; langkah(dt); gambar(); requestAnimationFrame(putaran); }
function langkah(dt) { G.t += dt; const s = []; for (const w of gerakan) { const u = Math.min(1, (G.t - w.t0) / Math.max(1, w.ms)); if (w.fn) w.fn(u, u * w.ms); if (u >= 1) { w.habis = true; s.push(w); } } gerakan = gerakan.filter(w => !w.habis); if (jam) jam(); s.forEach(w => w.r()); }

/* ---------- Tulisan matematika ---------- */
const pc = (n, d) => `<span class="pc" role="img" aria-label="${n} per ${d || '…'}"><span>${n}</span><span>${d || '…'}</span></span>`;
const fpb = (a, b) => b ? fpb(b, a % b) : a, x_ = '<i class="v">x</i>', y_ = '<i class="v">y</i>';
function tulis(v, campuran = true, maks = 24) { for (let d = 1; d <= maks; d++) { const n = Math.abs(v) * d; if (Math.abs(n - Math.round(n)) < 1e-6) { const m = Math.round(n); return (v < -1e-9 ? '−' : '') + (d === 1 ? m : campuran && m > d ? Math.floor(m / d) + pc(m % d, d) : pc(m, d)); } } return (v < 0 ? '−' : '') + String(Math.round(Math.abs(v) * 100) / 100).replace('.', ','); }
const faktor = p => Math.abs(p) < 1e-9 ? x_ : `(${x_} ${p > 0 ? '−' : '+'} ${tulis(Math.abs(p), false)})`;
const NAMA = { a: '<i class="v">a</i>', x1: `${x_}<sub>1</sub>`, x2: `${x_}<sub>2</sub>`, xp: `${x_}<sub>p</sub>`, yp: `${y_}<sub>p</sub>`, b: '<i class="v">b</i>', c: '<i class="v">c</i>', n: '?' };
const puncakKah = () => G.senjata === 'staff' || asalPuncak(G.fase);   // bentuk puncak: staff (aturan j), dan semua senjata di Level 3, Gema Wyvern, dan Ren wujud naga karena kaki pendekar di pijakan bukan akar
const BENTUK = { akar: ['a', 'x1', 'x2'], puncak: ['a', 'xp', 'yp'], umum: ['a', 'b', 'c'] }, kunci = () => G.khusus ? ['n'] : isiUmum() ? BENTUK.umum : BENTUK[puncakKah() ? 'puncak' : 'akar'], isianKosong = () => Object.fromEntries(['a', 'x1', 'x2', 'xp', 'yp', 'b', 'c', 'n'].map(k => [k, kosongE()]));   // staff memakai bentuk puncak (aturan j)
const kosongE = () => ({ neg: false, num: '', den: null }), nilaiE = e => e.num === '' || e.den === '' || +e.den === 0 && e.den !== null ? NaN : (e.neg ? -1 : 1) * e.num / (e.den === null ? 1 : +e.den);
const dari = v => { for (let d = 1; d <= 99; d++) { const n = Math.abs(v) * d; if (Math.abs(n - Math.round(n)) < 1e-6) return { neg: v < 0, num: String(Math.round(n)), den: d === 1 ? null : String(d) }; } };
const isian = () => kunci().map(k => nilaiE(G.E[k])), lengkap = () => isian().every(Number.isFinite);
const kata = (...b) => { $('kata').innerHTML = b.filter(Boolean).map(t => `<span>${t}</span>`).join(''); };

/* ---------- Panel ---------- */
const TOMBOL = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '/', 'hapus', 'lanjut'];
function papan() {
  $('tombol').className = ''; $('tombol').innerHTML = TOMBOL.map(t => `<button type="button" data-t="${t}" ${{ '-': 'aria-label="Ganti tanda"', '/': 'aria-label="Pecahan: pindah ke penyebut"', hapus: 'aria-label="Hapus"', lanjut: 'aria-label="Nilai berikutnya"' }[t] || ''}>${{ '-': '±', '/': pc('□', '□').replace(/ role.*?">/, ' aria-hidden="true">'), hapus: '⌫', lanjut: '▸' }[t] || t}</button>`).join('');
}
function isiTok(k) { const e = G.E[k]; if (e.num === '' && !e.neg) return NAMA[k]; const t = (e.neg ? '−' : '') + (e.den === null ? e.num || '…' : pc(e.num, e.den)); return k !== 'a' && k !== 'n' && e.neg ? `(${t})` : t; }
function tampilRumus() {
  const ada = document.activeElement?.dataset?.k, t = k => `<button type="button" class="tok${G.E[k].num ? ' isi' : ''}" data-k="${k}" aria-pressed="${G.pilih === k}" ${G.buka.includes(k) && G.mode === 'susun' ? '' : 'disabled'} aria-label="Nilai ${{ a: 'a', x1: 'x satu', x2: 'x dua', xp: 'x puncak', yp: 'y puncak', b: 'b', c: 'c', n: 'jawaban' }[k]}"><span>${isiTok(k)}</span></button>`;
  if (G.khusus) { $('rumus').className = ''; $('rumus').innerHTML = `<span>${G.khusus.pre}</span>${t('n')}`; $('sederhana').innerHTML = ''; if ($('rumus').scrollWidth > $('rumus').clientWidth) $('rumus').className = 'kecil'; return; }
  const st = puncakKah(), um = isiUmum(); $('rumus').innerHTML = um ? rumusUmum(t) : `<span>${y_} = </span>${t('a')}<span>(${x_} − </span>` + (st ? `${t('xp')}<span>)<sup>2</sup> + </span>${t('yp')}` : `${t('x1')}<span>)(${x_} − </span>${t('x2')}<span>)</span>`); if (ada) $('rumus').querySelector(`[data-k=${ada}]`)?.focus({ preventScroll: true });
  const [a, p, q] = isian(); $('sederhana').innerHTML = um && bertahap() ? tombolAsal() : um ? lengkap() && a ? tulisUmum([a, p, q]) : '' : lengkap() ? `${y_} = ${a === 1 ? '' : a === -1 ? '−' : tulis(a, false, 99)}${st ? (Math.abs(p) < 1e-9 ? x_ : faktor(p)) + '<sup>2</sup>' + (q ? ` ${q < 0 ? '−' : '+'} ${tulis(Math.abs(q), false)}` : '') : Math.abs(q) < 1e-9 && p ? faktor(q) + faktor(p) : faktor(p) + faktor(q)}` : ''; $('rumus').className = ''; if ($('rumus').scrollWidth > $('rumus').clientWidth) $('rumus').className = 'kecil'; bidikan();
}
/* Grafik lintasan di Mudah: langsung saat diketik di giliran awal, sesudahnya hanya lewat tombol, supaya siswa menghitung dulu lalu memeriksa. Mengganti angka menyembunyikannya lagi. */
const adaGrafik = () => A.tingkat[G.tingkat].kurva && G.fase !== 'latihan' && !G.murni, grafikLangsung = () => G.giliranLawan <= A.grafik.langsung || G.kosong >= A.bantuanSetelah, isianKini = () => G.senjata + (G.langkah || '') + isian().join();
const grafikTampil = () => adaGrafik() && (grafikLangsung() || G.terlihat === isianKini());
function tampilLihat() { const b = $('lihat'), ada = !!G.o && G.mode !== 'buka' && adaGrafik() && !grafikLangsung(); b.hidden = !ada; if (!ada) return; b.classList.toggle('sembunyi', G.mode !== 'susun'); b.disabled = !G.sisaLihat || !lengkap() || grafikTampil(); b.innerHTML = `Lihat lintasan <b>${G.sisaLihat}×</b>`; }
function lihatLintasan() { if (G.mode !== 'susun' || $('lihat').hidden || $('lihat').disabled) return; G.sisaLihat--; G.REKAP.lihat = (G.REKAP.lihat || 0) + 1; G.terlihat = isianKini(); tampilRumus(); }
$('lihat').onclick = lihatLintasan;
/* Tanda tempat berangkat di arena: kaki pendekar atau crystal, dan untuk staff juga kristalnya */
function titikAsal() { const o = G.o, st = G.senjata === 'staff', x0 = asal(G.senjata, o), x = st ? o.h : x0, y = tinggiAsal(G.senjata, o); return [{ x, y: o.k || undefined, t: `(${bilangan(dX(x))}, ${bilangan(dY(o.k))})`, w: '#8fdcff' }, ...(st ? [{ x: x0, y, t: `(${bilangan(dX(x0))}, ${bilangan(dY(y))})`, w: '#8fdcff', polos: true }] : [])]; }
function bidikan() {   // tanda akar (Mudah, Normal) dan lintasan langsung (Mudah)
  tampilLihat(); G.bidikAsal = null; if (!G.o || G.mode !== 'susun') return; if (isiUmum() && bertahap() && grafikTampil()) { const [a, p, q] = asalK(), l = puncakKah() ? -q / a > 0 ? Math.sqrt(-q / a) : 3 : 0; G.bidikAsal = { f: x => puncakKah() ? a * (x - p) ** 2 + q : a * (x - p) * (x - q), a: Math.max(G.kam - 14, l ? p - l : Math.min(p, q)), b: Math.min(G.kam + 14, l ? p + l : Math.max(p, q)) }; }
  if (bidikanLembah()) return; if (isiUmum()) return bidikanUmum(); const T = A.tingkat[G.fase === 'latihan' ? 'normal' : G.tingkat], [a, p, q] = keK(isian()), x0 = asal(G.senjata, G.o), st = G.senjata === 'staff'; G.titik = titikAsal(); G.selisih = null; G.bidik = null;
  if (st || G.o.puncakan) {   // ORB: titik yang harus dilewati lintasan staff
    if (T.akar && Number.isFinite(p) && Math.abs(p) <= 99) G.titik.push(Number.isFinite(q) && q > 0 ? { x: p, y: q, t: '', w: '#ffffff' } : { x: p, t: 'xₚ', w: '#ffffff' });
    if (grafikTampil() && lengkap() && a) { const l = a < 0 && q > 0 ? Math.sqrt(-q / a) : 9; G.bidik = { f: x => a * (x - p) ** 2 + q, a: Math.max(G.kam - 14, p - l), b: Math.min(G.kam + 14, p + l) }; } G.crystal = G.senjata === 'crossbow' ? x0 : null; return;
  } G.crystal = G.senjata === 'crossbow' ? x0 : null;
  if (T.akar) for (const [v, t] of [[p, 'x₁'], [q, 'x₂']]) if (Number.isFinite(v) && Math.abs(v - x0) > 0.05) G.titik.push({ x: v, t, w: '#ffffff' });
  if (grafikTampil() && lengkap() && a) G.bidik = { f: x => a * (x - p) * (x - q), a: Math.max(G.kam - 14, Math.min(p, q)), b: Math.min(G.kam + 14, Math.max(p, q)) };
}
const tombolLewati = '<button type="button" id="lewati">Lewati latihan</button>';
const KET = { katana: 'lompat ke titik lemah atau tebas', crossbow: 'penanda, lalu crystal', staff: 'kuat di titik puncak' };
const tombolJabar = m => `<button type="button" id="serang" class="srg" ${m ? '' : 'disabled'}>Jabarkan<small>menjadi a, b, c</small></button>`;
const comboPenuh = () => G.isi.size >= A.combo, bukaUlt = () => ultimateBoleh(G.fase, G.tingkat, G.ulang), tombolUlt = m => !bukaUlt() ? '' : `<button type="button" id="ultimate" class="ult" ${m && comboPenuh() ? '' : 'disabled'}>ULTIMATE<small>${comboPenuh() ? `+${A.ultimate}` : `combo ${G.isi.size}/${A.combo}`}</small></button>`;
/* Slot combo di arena: gambar kecil tiap lintasan, semuanya dengan skala yang sama supaya bedanya terlihat. */
let comboLama = '';
function tampilCombo() {
  const L = [...G.isi], k = L.map(([k]) => k).join() + (G.comboSama || ''); if (k === comboLama && $('combo').firstChild) return; comboLama = k;
  const gb = ({ a, lebar }) => { const t = -a * lebar * lebar / 4, u = Math.min(5, 40 / lebar, 25 / t), w = lebar * u, h = t * u; return `<svg viewBox="0 0 44 32" aria-hidden="true"><path d="M${22 - w / 2} 28Q22 ${28 - 2 * h} ${22 + w / 2} 28"/></svg>`; };
  $('combo').innerHTML = `<b>Combo ${L.length}/${A.combo}</b>` + Array.from({ length: A.combo }, (_, i) => L[i] ? `<span class="isi${L[i][0] === G.comboSama ? ' sama' : ''}" role="img" aria-label="a = ${String(Math.round(L[i][1].a * 100) / 100).replace('.', ',')}, jarak akar ${String(Math.round(L[i][1].lebar * 10) / 10).replace('.', ',')}">${gb(L[i][1])}</span>` : '<span role="img" aria-label="Slot kosong"></span>').join('');
  $('combo').classList.toggle('penuh', comboPenuh());
}
const tanpaBahaya = () => G.fase === 'latihan' || G.fase === 'penutup' || G.fase === 'skyfall' || !!G.murni, gantiFase = () => ({ ...GANTI_KAWAH, shaman: faseMurka, wyvern: faseBadai }[G.fase] || faseCakar)(), tandaiHalang = () => { if (G.jebak) G.jebak.kena = G.t; if (G.batu) G.batu.kena = G.t; };
function tampilAksi() {
  $('combo').hidden = tanpaBahaya(); tampilCombo();
  if (G.mode === 'dialog') { $('aksi').innerHTML = G.tombolDialog.map((t, i) => `<button type="button" data-d="${i}" class="${i ? '' : 'utama'}">${t}</button>`).join('') + (G.fase === 'latihan' && G.tombolDialog.length < 2 ? tombolLewati : ''); $('aksi').firstChild.focus({ preventScroll: true }); return; }
  if (boleh().length === 1 || G.murni) {   // hanya katana (permainan pertama Level 1 dan 2): tempat tombol lain dipakai bantuan Nenek
    const m = G.mode === 'susun', W_ = A.senjata.katana, lat = tanpaBahaya(), bw = m && G.bawahTanah; $('aksi').innerHTML = (menulisAsal() ? tombolJabar(m) : `<button type="button" id="serang" class="srg" ${m ? '' : 'disabled'}>${G.kirim ? G.tombolKirim : bw ? namaLembah() : G.fase === 'skyfall' ? 'Lompat' : 'Serang'}${lat ? '' : `<small>${bw ? `${G.dmgLembah}, ${A.lembah.slot} combo` : `${W_.inti}, tebas ${A.tebas.damage}`}</small>`}</button>`) + (lat ? '' : tombolUlt(m && !menulisAsal())) + (lat && !G.bisaTanya ? '' : `<button type="button" id="tanya" ${m ? '' : 'disabled'}>Tanya Nenek${lat ? '' : '<small>petunjuk langkah</small>'}</button>`) + (G.fase === 'latihan' ? tombolLewati : ''); return; }
  const m = G.mode === 'susun', kr = w => { const i = Object.keys(A.senjata).indexOf(w); return `<i class="kr${i < G.isi.size ? ' isi' : ''}" style="--f:${i};left:${[2, 28, 15][i]}px;top:${[13, 13, -9][i]}px"></i>`; }, b = (id, k, t, k2, ok = true) => `<button type="button" id="${id}" class="${k}" ${m && ok ? '' : 'disabled'}>${t}<small>${k2}</small></button>`, W_ = A.senjata[G.senjata];
  $('aksi').innerHTML = `<button type="button" class="gear" id="gear" aria-expanded="${G.menu}" aria-label="Ganti senjata, sekarang ${W_.nama}" ${m ? '' : 'disabled'}><span class="ikon">${Object.keys(A.senjata).slice(0, punyaCrystal()).map(kr).join('')}</span><span>${W_.nama}<small>${G.menu ? 'tutup' : 'ganti'}</small></span></button>`
    + (menulisAsal() ? tombolJabar(m) : b('serang', 'srg', m && G.bawahTanah ? namaLembah() : 'Serang', m && G.bawahTanah ? `${G.dmgLembah}, ${A.lembah.slot} combo` : G.simpan ? `charge +${G.simpan}` : G.senjata === 'katana' ? `${W_.inti}, tebas ${A.tebas.damage}` : `${W_.badan} / ${W_.inti}`) + tombolUlt(m) + (G.senjata === 'staff' ? b('charge', 'chg', 'Charge', `lompat, +${A.charge}`, G.simpan < A.chargeMaks) : ''))
    + (G.menu && m ? `<div id="menu" style="--n:${boleh().length}" role="group" aria-label="Pilih senjata">${boleh().map(w => [w, A.senjata[w]]).map(([w, s]) => `<button type="button" data-w="${w}" aria-pressed="${w === G.senjata}">${s.nama}<small>${KET[w]}</small></button>`).join('')}</div>` : '');
}
function mode(m) { G.mode = m; $('duel').dataset.mode = m; tampilLihat(); if (m === 'susun') { papan(); tampilRumus(); } else if (G.buka) tampilRumus(); tampilAksi(); if (m === 'gerak') $('tombol').querySelectorAll('button').forEach(b => { b.disabled = true; }); }
function tekan(t) {
  if (G.mode !== 'susun') return; const k = G.pilih, e = G.E[k]; if (t === 'lanjut') { const L = G.buka; G.pilih = L[(L.indexOf(k) + 1) % L.length]; G.segar = true; return tampilRumus(); }
  if (G.segar && /\d/.test(t)) Object.assign(e, { num: '', den: null, neg: e.num ? false : e.neg }); G.segar = false;
  if (t === '-') e.neg = !e.neg; else if (t === '/') { if (e.den === null) { if (e.num) e.den = ''; } else if (e.den === '') e.den = null; }
  else if (t === 'hapus') { if (e.den) e.den = e.den.slice(0, -1); else if (e.den === '') e.den = null; else if (e.num) e.num = e.num.slice(0, -1); else e.neg = false; }
  else { const j = e.den === null ? 'num' : 'den'; if (e[j].length < ((isiUmum() || L4()) && j === 'num' ? 3 : 2) && !(j === 'den' && !e.den && t === '0')) e[j] = (e[j] === '0' ? '' : e[j]) + t; }
  tampilRumus();
}
$('tombol').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; b.dataset.j !== undefined ? G.jawab?.(+b.dataset.j) : tekan(b.dataset.t); };
$('rumus').onclick = e => { const b = e.target.closest('.tok'); if (b && !b.disabled) { G.pilih = b.dataset.k; G.segar = true; tampilRumus(); } };
$('aksi').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.id === 'lewati') return lewatiLatihan(); if (b.dataset.d !== undefined) return G.jawabDialog?.(+b.dataset.d); if (G.mode !== 'susun') return; if (b.id === 'tanya') return tanyaNenek(); if (b.id === 'gear') { G.menu = !G.menu; return tampilAksi(); } if (b.dataset.w) return gantiSenjata(b.dataset.w); G.menu = false; coba(b.id); };
document.addEventListener('click', e => { if (G.menu && e.target.isConnected && !$('aksi').contains(e.target)) { G.menu = false; tampilAksi(); } });
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat && e.key !== 'Backspace') return; const kena = document.activeElement, tombolLain = kena?.tagName === 'BUTTON' && !kena.closest('#tombol,#rumus');
  if (G.mode === 'hitung' && /^[1-4]$/.test(e.key)) return G.jawab(+e.key - 1); if (G.mode !== 'susun' || $('duel').getBoundingClientRect().bottom < 200) return;
  const t = { Backspace: 'hapus', ArrowRight: 'lanjut', '−': '-', '+': null }[e.key] ?? (/^[0-9\-/]$/.test(e.key) ? e.key : null); if (G.menu && /^[1-3]$/.test(e.key)) return gantiSenjata(Object.keys(A.senjata)[e.key - 1]); if (G.menu && e.key === 'Escape') { G.menu = false; return tampilAksi(); }
  if (t) { e.preventDefault(); tekan(t); } else if (e.key === 'Enter' && !tombolLain) { e.preventDefault(); coba('serang'); }
});

/* ---------- Situasi ---------- */
function pakaiPandu() {   // giliran awal atau setelah beberapa kali meleset: sebagian nilai sudah diisi
  const J = G.jenisBuka, o = G.o; if (!boleh().includes(G.senjata)) G.senjata = 'katana'; G.E = isianKosong(); G.langkah = 1; G.asal = null; G.buka = [...kunci()];
  if (J !== 'semua' && L4()) panduKawah(); else if (J !== 'semua' && isiUmum()) panduUmum(); else if (J !== 'semua') { const p = pandu(o, G.senjata, J); if (p && puncakKah()) { const b = J === 'a' ? 'a' : 'yp', v = { a: -p.A[0] / p.A[1], xp: p.xp, yp: p.yp }; for (const k in v) if (k !== b) G.E[k] = dari(v[k]); G.buka = [b]; } else if (p) { G.E.x1 = dari(asal(G.senjata, o)); if (J === 'a') G.E.x2 = dari(p.q); else G.E.a = dari(-p.A[0] / p.A[1]); G.buka = [J]; } } G.pilih = G.buka[0]; G.segar = true;
}
const tempat = () => G.senjata === 'staff' ? `Kristal ada di (${uX(asal('staff', G.o))}, ${uY(tinggiAsal('staff', G.o))}).` : G.o.puncakan ? `${G.senjata === 'crossbow' ? 'Crystal ada' : 'Kakimu'} di (${uX(asal(G.senjata, G.o))}, ${uY(G.o.k)}).` : G.senjata === 'crossbow' ? `Crystal ada di ${x_} = ${uX(asal('crossbow', G.o))}.` : `Kakimu di ${x_} = ${uX(G.o.h)}.`;
function jelaskan(awal) { if (isiUmum()) return kata(awal || kataSerang(G.o), jelaskanUmum()); const o = G.o, J = G.buka.length === 1 ? G.buka[0] : null; kata(awal || kataSerang(o), J === 'yp' ? `${tempat()} Cari ${NAMA.yp}.` : J === 'a' ? puncakKah() ? `${tempat()} Cari ${NAMA.a} supaya lintasannya lewat ${G.senjata === 'katana' ? 'kakimu' : 'kristal'}.` : `Kedua akar sudah terisi. Cari ${NAMA.a}.` : J === 'x2' ? `${tempat()} Cari ${NAMA.x2}.` : `${tempat()} ${{ staff: 'Lewati kristal supaya damagenya penuh.', katana: o.terbang || o.puncakan ? 'Incar titik kuning.' : 'Incar kuning atau hijau.', crossbow: 'Incar titik kuning.' }[G.senjata]}${!o.sapu || G.senjata === 'katana' ? '' : G.senjata === 'staff' ? ` Untuk lolos, Charge melompat dari kakimu (${uX(o.h)}, ${uY(o.k)}).` : ' Menembak tidak menghindari sapuan ini.'}`); }
function gantiSenjata(w) { G.menu = false; if (w !== G.senjata) { G.senjata = w; if (G.jenisBuka !== 'semua') pakaiPandu(); else { G.langkah = 1; G.asal = null; G.buka = [...kunci()]; if (!G.buka.includes(G.pilih)) { G.pilih = G.buka[1]; G.segar = true; } } G.fx.push({ s: 'bautBiru', f: [4, 5, 4], d: 70, x: G.hero.x, y: 1, t0: G.t }); jelaskan(); tampilRumus(); } tampilAksi(); }
/* Gerak pura-pura: raja mengancang di tempat terjangan biasa sebelum pindah. Bayangan baru muncul sesudahnya, jadi yang dihitung siswa selalu serangan yang sebenarnya. */
async function puraPura(o) { const r = G.raja, x0 = r.x, x1 = o.h + o.s * o.bentuk.tipu; r.arah = x0 > x1 ? -1 : 1; await gerak(380, u => { pasang(lawan().pose.pindah); r.x = x0 + (x1 - x0) * u; r.y = 3 * u * (1 - u); }); r.y = 0; r.arah = -o.s; pasang('terjang-0'); await jeda(650); }
const pasang = (nama) => { const P = POSE[nama]; G.raja.s = P.s; G.raja.f = P.anim ? P.anim[Math.floor(G.t / 75 / (P.lambat || 1)) % P.anim.length] : P.f; };
async function giliran() {
  if (G.cek && cekKe() > G.cek.n) { simpanCek(); mode('gerak'); G.judul = `Cek poin ${G.cek.n}`; kata(`<b class="kuning">Cek poin tersimpan.</b> Bila tumbang, kamu mengulang dari sini dengan HP ${G.nyawa}.`); await jeda(1900); G.judul = null; }
  const h = G.hero; h.s = 'diam'; h.y = h.dasar; await rapikanKaki(); G.vertex = null; G.bawahTanah = false; lihatBawah(null); Object.assign(G, { lembah: null, jalurBidik: null, comboSama: null, main: false, tuju: null, lihat: false, kurva: null, bidik: null, titik: [], crystal: null, peluru: null, sapuan: null, jejakBayangan: false, menu: false, isyarat: false });
  if (Math.abs(h.x) > A.dekatOrigin && !G.diperingatkan && !L4()) {   // saran sekali saja, tidak menghalangi (aturan j)
    G.diperingatkan = true; mode('gerak'); G.o = null; $('rumus').innerHTML = ''; $('sederhana').innerHTML = ''; G.judul = 'Jauh dari Origin Stone'; kata('<b class="kuning">Kamu bebas bertarung di sini.</b>', `Tetapi persamaannya lebih mudah di sekitar Origin Stone (0, 0), karena angkanya lebih kecil.`); await jeda(3800); G.judul = null; }
  G.giliranLawan++; const blh = boleh(); let o = null, sk = null, medan = null; if (bertingkat(G.fase)) { medan = pilihGunung(blh); ({ o, sk } = medan); }
  for (let c = 0; c < 3 && !o; c++) { const id = URUTAN[G.fase][G.urut++ % 3]; for (const s of [G.sisi, -G.sisi]) { if (L4()) { sk = pilihKawah(id, 0, s, blh); if (!sk) continue; o = sk.o; break; } const L = SERANGAN[id].inti.map((_, v) => situasi(id, h.x, s, v)).filter(z => adil(z, blh)); if (L.length) { const v = pilihBentuk(id, L.map(z => z.v), blh, G.jejak); o = L.find(z => z.v === v); break; } } }
  if (!G.cek) simpanCek(); G.giliran++; G.REKAP.giliran++; G.sisi = o.s; G.o = o; G.buka = null; G.sisaLihat = A.grafik.lihat; G.terlihat = null; mode('gerak'); kata(''); if (medan) await pasangTebing(medan.T, medan.baru); else if (L4()) aturPulau(o.pulau);
  const r = G.raja, yk = o.gerak ? o.tinggi(0) : o.bayangan.y; pasangJebakan(o.jebakan); if (o.bentuk.tipu) await puraPura(o); if (Math.abs(r.x - o.dari) > 0.05 || Math.abs(r.y - yk) > 0.01) { const x0 = r.x, y0 = r.y;
    const cara = lawan().gerak || (G.fase === 'serigala' || G.fase === 'penjaga' ? 'darat' : 'lompat'), jarak = Math.abs(x0 - o.dari); if (G.batu) pasangBatu(null); r.arah = x0 > o.dari ? -1 : 1;
    if (cara === 'asap') { await asap(true); r.x = o.dari; r.y = yk; r.arah = -o.s; pasang(letakRaja(o, -1).pose); await asap(false); }
    else { const n = Math.max(1, Math.round(jarak / 1.6)); await gerak({ darat: 160 + 110 * jarak, loncat: 200 + 130 * jarak, lompat: 480, terbang: 260 + 90 * jarak }[cara], u => { pasang(lawan().pose.pindah); r.x = x0 + (o.dari - x0) * u; r.y = y0 + (yk - y0) * u + { darat: 0, loncat: 0.45 * Math.abs(Math.sin(Math.PI * u * n)), lompat: 5.2 * u * (1 - u), terbang: 1.6 * u * (1 - u) }[cara]; }); if (cara === 'lompat') G.goyang = G.t + 120; } }
  if (o.batu && pasangBatu(o.batu)) await jeda(LAMA_BATU); else if (!o.batu) pasangBatu(null); if (G.jebak?.naik) await jeda(420);
  r.x = o.dari; r.y = yk; r.arah = -o.s; h.arah = o.s; pasang(letakRaja(o, -1).pose); await isyaratTempo(o); G.lihat = true;
  if (sk) { G.sisaSkala = sk.baru ? A.skala.tiap - 1 : G.sisaSkala - 1; G.lihat = false; await gantiSkala(sk.K, sk.baru); G.lihat = true; pasang(letakRaja(o, -1).pose); await kenalkanKawah(o); }
  if (LEVEL1.includes(G.fase)) await kenalkan(o); if (LEVEL3.includes(G.fase)) await kenalkanGunung(o);
  const awal = LEVEL1.includes(G.fase) ? A.panduan[G.fase]?.[G.giliranLawan - 1] : ['a', 'x2'][G.giliran - 1];
  G.jenisBuka = awal || (G.kosong >= A.bantuanSetelah + 2 ? 'a' : G.kosong >= A.bantuanSetelah ? 'x2' : 'semua'); pakaiPandu(); mode('susun'); jelaskan(); if (!$('lihat').hidden && !G.kenal.has('lihat')) { G.kenal.add('lihat'); $('kata').insertAdjacentHTML('beforeend', `<span><b class="biru">Sekarang hitung dulu.</b> Lalu periksa dengan Lihat lintasan, ${A.grafik.lihat} kali tiap giliran.</span>`); }
}

/* ---------- Menyerang ---------- */
function coba(aksi) {
  if (G.kirim) return G.kirim(); if (aksi === 'ultimate' && !bukaUlt()) return;
  const L = isian(), k = kunci().find((_, i) => !Number.isFinite(L[i])); if (k) { G.pilih = k; G.segar = false; tampilRumus(); return kata(`${NAMA[k]} belum diisi.`); }
  if (cobaUmum()) return; const r = nilaiIsian(aksi === 'charge' ? 'charge' : 'serang'); if (cobaLembah(r, aksi)) return;
  if (r.gagal) return gagalBerangkat(r, aksi, L);
  main(r, aksi).catch(e => { console.error(e); kata('Terjadi kesalahan. Tekan Mulai lagi.'); usai(false, true); });
}
function gagalBerangkat(r, aksi, L) {
  const x0 = r.x0; if (r.gagal && G.senjata === 'staff') { G.REKAP.coba++; const cg = aksi === 'charge', di = cg ? `kakimu di (${uX(x0)}, ${uY(G.o.k)})` : `ORB di (${uX(x0)}, ${uY(tinggiAsal('staff', G.o))})`; G.selisih = r.gagal === 'asal' ? { x: x0, y: r.yAwal, ke: r.y0 } : null;
    const [t, u] = { nol: L[0] ? [`Titik puncaknya tepat segaris dengan ${di}.`, `Pilih ${NAMA.xp} selain ${uX(x0)}.`] : [`Bila ${NAMA.a} = 0, lintasannya datar.`, ''], asal: [`Di ${x_} = ${uX(x0)} persamaanmu bernilai ${y_} = ${uY2(r.y0)}, bukan ${uY(r.yAwal)}.`, `Lompatannya harus melewati ${di}.`], akar: [`Titik puncaknya tidak di atas lantai, jadi persamaanmu tidak punya dua akar untuk membuat ORB.`, `${NAMA.yp} harus positif.`], lembah: [`${NAMA.a} positif membuka ke atas.`, 'Titik puncaknya jadi titik terendah.'], arena: [`Kamu akan mendarat di ${x_} = ${uX2(r.x2 ?? 0)}, di luar arena.`, ''] }[r.gagal]; return kata(`<b class="merah">Belum bisa berangkat.</b> ${t}`, u || 'Giliranmu belum terpakai.'); }
  if (r.gagal && G.o.puncakan) { G.REKAP.coba++; const [xk, yk] = [uX(x0), uY(G.o.k)], n = G.senjata === 'crossbow' ? 'crystal' : 'kakimu'; G.selisih = r.gagal === 'asal' ? { x: x0, y: G.o.k, ke: r.y0 } : null;
    const [t, u] = { nol: L[0] ? [`Titik puncakmu tepat segaris dengan ${n} di (${xk}, ${yk}).`, `Geser titik puncaknya ke kiri atau ke kanan.`] : [`Bila ${NAMA.a} = 0, lintasannya datar.`, ''], asal: [`Di ${x_} = ${xk} persamaanmu bernilai ${y_} = ${uY2(r.y0)}, sedangkan ${n} di ${y_} = ${yk}.`, isiUmum() ? `Lintasannya harus melewati (${xk}, ${yk}).` : `Masukkan (${xk}, ${yk}) ke persamaanmu, lalu hitung ${NAMA.a} lagi.`], arena: [`Kamu akan mendarat di ${x_} = ${uX2(r.x2 ?? 0)}, di luar arena.`, ''] }[r.gagal] || ['', '']; return kata(`<b class="merah">Belum bisa berangkat.</b> ${t}`, u || 'Giliranmu belum terpakai.'); }
  if (r.gagal) { G.REKAP.coba++; const t = { nol: L[0] ? `Kedua akarnya terlalu dekat, jadi tidak ada lintasan.` : `Bila ${NAMA.a} = 0, lintasannya datar.`, asal: `Di ${x_} = ${uX(x0)} persamaanmu bernilai ${y_} = ${uY2(r.y0 ?? 0)}, bukan 0.`, lembah: `${NAMA.a} positif membuka ke atas, jadi lintasannya masuk ke lantai.`, arena: `${uX2(r.x2 ?? 0)} ada di luar arena. Mendaratlah antara ${uX(-A.arena)} dan ${uX(A.arena)}.` }[r.gagal]; return kata(`<b class="merah">Belum bisa berangkat.</b> ${t}`, r.gagal === 'asal' ? isiUmum() ? `Lintasannya harus melewati (${uX(x0)}, 0), tempat berangkatnya.` : `Salah satu akar harus ${uX(x0)}, tempat berangkatnya.` : 'Giliranmu belum terpakai.'); }
}
const angkaDi = (x, y, n, w, b) => G.angka.push({ x, y, n, w, b, t0: G.t });
async function main(r, aksi) {
  const o = G.o, w = G.senjata, W_ = A.senjata[w], h = G.hero, raja = G.raja, J = jadwal(r, w, o), kenaRaja = () => ['inti', 'badan', 'lintas'].includes(r.jenis), c = waktu(r, w), lama = o.gerak ? lamaGerak(o) : 0, L = Math.abs(r.x2 - r.x0);
  G.main = true; G.jejakBayangan = o.gerak; G.bidik = null; G.bidikAsal = null; G.tuju = r.lompat ? r.x2 : null; G.selisih = r.kecil ? { x: r.xk, y: tinggiAsal(w, o), ke: r.yk } : null; G.titik = [{ x: r.x0, y: r.y0, w: '#8fdcff' }]; mode('gerak'); kata(`<b class="kuning">${aksi === 'ultimate' ? 'ULTIMATE!' : aksi === 'charge' ? 'Charge!' : W_.nama + '!'}</b>`); h.arah = r.d; const warna = WARNA[r.jenis] || WARNA.lain;
  const lari = o.sapu && o.gerak, tahan = lari && kenaSapu(o, r) && !r.lompat, lolos = o.sapu && !lari && !kenaSapu(o, r), xs = o.bayangan.x - o.s * 0.8;   // sapuan yang berhasil dilompati lewat di bawah pendekar begitu ia cukup tinggi, di depan raja
  let xp = r.x0; if (lolos) while (r.f(xp) < r.k + A.sapu.tinggi - 0.02) xp += r.d * 0.05; const tp = J.mulai + c.di(xp), tempuh = Math.min(420, tp); if ((xs - xp) * o.s < 0.5) xp = xs - o.s * 0.5;
  /* turun dari sisi batu bila lintasannya terhenti di sana, lalu berdiri di pijakan barunya */
  const berdiri = async () => { const y = r.y2, y1 = h.y; if (y1 - y > 0.15) await gerak(90 + 80 * (y1 - y), u => { h.y = y1 + (y - y1) * u * u; }); h.y = h.dasar = y; tukarPijak(); };
  let kenaSudah = false, henti = false, dibalas = false; const meteor = w === 'staff' && aksi !== 'charge' && r.jenis !== 'perisai';
  G.vertex = meteor ? { L: r.kecil ? 0 : ProyektilVertex.tingkatDuel(G.simpan, aksi === 'ultimate'), f: r.f, x0: r.x0, y0: r.y0, h: r.puncak[0], k: r.puncak[1], x2: r.x2, laju: L / c.total, tSiap: G.t, x: null, tLedak: null, jenis: { inti: 'inti', badan: 'dahsyat' }[r.jenis] || 'biasa' } : null;
  const susun = t => {   // t = ms sejak mulai, tanpa jeda
    if (!henti) { const z = letakRaja(o, t - J.raja); raja.x = tahan && (z.x - o.h) * o.s < 1.6 ? o.h + o.s * 1.6 : z.x; raja.y = z.y; pasang(z.pose); }   // musuh yang berlari: bagian yang menabrak pendekar diputar di sapuan()
    if (lolos && t >= tp - tempuh) G.sapuan = gelombang(o, xs + (xp - xs) * (t - tp + tempuh) / tempuh);
    const th = t - J.mulai, akhirT = meteor ? c.total : c.di(r.akhir), u = Math.max(0, Math.min(akhirT, th)), x = r.x0 + r.d * L * u / c.total, y = r.f(x), miring = Math.atan2(-(r.f(x + r.d * 0.02) - y), 0.02 * r.d) + (r.d < 0 ? 0 : 0);
    if (th > 0) G.kurva = { f: r.f, a: r.x0, b: x, w: kenaSudah || t > J.kontak ? warna : '#ffffff' };
    if (r.lompat) { h.x = x; h.y = Math.max(0, y); const v = u / c.total; if (aksi === 'charge') { h.s = 'charge'; h.f = th <= 0 ? 1 : v < 0.3 ? 2 : v < 0.5 ? 3 : v < 0.7 ? 4 : v < 1 ? 5 : 6; } else if (dibalas) { h.s = 'hempas'; h.f = v < 1 ? 1 : 3; } else { h.s = 'lompat'; h.f = th <= 0 ? 1 : kenaSudah ? (v < 1 ? 5 : 6) : v < 0.35 ? 2 : v < 1 ? 3 : 6; } }
    else if (meteor) {   // meteor selalu meledak di titik puncak; debrisnya bergerak sendiri mengikuti jam (gambarVertex)
      const v = G.vertex; h.s = th < 260 ? 'rapal' : 'staff'; h.f = th < 260 ? 3 : 0; if (v.tLedak === null && th >= 0) { v.x = x; if (th >= c.di(v.h) - 1) { v.x = null; v.tLedak = G.t; G.goyang = G.t + { biasa: 90, dahsyat: 330, inti: 420 }[v.jenis]; G.bidik = { f: r.f, a: Math.min(v.h, r.x2), b: Math.max(v.h, r.x2) }; } }
    }
    else { h.s = w === 'staff' ? 'staff' : 'panah'; h.f = w === 'staff' ? 0 : th < 0 ? 1 : th < 200 ? 2 : 0; const tiba = kenaRaja() && w === 'crossbow' ? t >= J.kontak : th >= akhirT; G.peluru = th >= 0 && !tiba ? { s: w === 'staff' ? 'bolaPutih' : 'bautBiru', x, y, putar: miring, skala: aksi === 'ultimate' ? 1.6 : w === 'staff' ? 0.9 : 1 } : null; }
  };
  const jalan = (a, b) => gerak(b - a, (_, d) => susun(a + d));
  if (w === 'crossbow') { await tembakPenanda(o); if (rajaHabis()) { G.lihat = false; pasang(lawan().pose.kena[0]); await jeda(500); return menang(); } }
  if (r.kecil) kata('<b class="merah">Kristal tidak dilewati.</b>', `ORB terbentuk di akar persamaanmu, ${x_} = ${uX2(r.x0)}. Damagenya jauh lebih kecil.`);
  if (meteor) { h.s = 'rapal'; h.f = 2; await jeda(ProyektilVertex.LAMA.siap * 0.78); h.f = 3; await jeda(ProyektilVertex.LAMA.siap * 0.22); }
  await jalan(0, J.kontak); let damage = 0, mati = false, combo = null;
  if (kenaRaja()) {
    kenaSudah = true; susun(J.kontak); const inti = r.jenis === 'inti'; damage = Math.round((W_[r.jenis] + tambahan(aksi)) * (r.kecil ? W_.orbMeleset : 1)); combo = catat(aksi, w, r); G.REKAP[inti ? 'inti' : 'badan']++; raja.putih = G.t + 130; G.goyang = Math.max(G.goyang, G.t + (inti ? 260 : 130));
    if (!meteor || r.jenis === 'lintas') G.fx.push({ s: w === 'katana' ? 'tebas' : 'bautBiru', f: w === 'katana' ? [0, 1, 2, 3] : [8, 9, 10, 11], d: 80, x: r.x, y: r.y + (w === 'katana' ? 0.4 : 0), arah: r.d, t0: G.t, skala: aksi === 'ultimate' ? 2.2 : w === 'staff' ? 0.9 : 1.1 }); G.nyawaRaja -= damage; rajaHabis(); angkaDi(o.inti[0], o.inti[1] + 1, String(damage), inti ? '#ffd23c' : '#ffffff', inti ? 34 : 26); if (inti) G.judul = 'Titik lemah!';
    kata(hasilKata(r, o)); await jeda(meteor && r.jenis === 'lintas' ? 120 : meteor ? 780 : 620); G.judul = null; mati = rajaHabis();
    if (dibalasKah(r) && !mati) {   // katana yang hanya mengenai tubuh: musuh menyambar balik di udara
      const n = balas(); if (G.fase !== 1) pasang(lawan().pose.balas); kata(`<b class="merah">${Sebut()} membalas!</b> Katana hanya aman bila mengenai titik lemah.`); G.fx.push({ s: 'cakar', f: [0, 1, 2, 3], d: 90, x: h.x, y: h.y + 0.6, arah: raja.arah, t0: G.t, skala: 1.3 }); await jeda(130);
      dibalas = true; h.s = 'hempas'; h.f = 0; h.putih = G.t + 130; G.goyang = G.t + 220; kurangi(n); G.REKAP.balas++; angkaDi(h.x, h.y + 1.9, String(n), '#ff7a68', 28); await jeda(900);
    }
    const ganti = dekatGanti(); if (inti || mati || ganti) { henti = true; const jatuhKe = G.fase === 'skyfall' ? r.x2 : o.teguh ? raja.x : r.hijau && !mati && !ganti ? o.ke : null; const [k0, k1] = lawan().pose.kena; pasang(k0); const [x1, y1] = [raja.x, raja.y]; let x2 = jatuhKe ?? (G.fase === 'latihan' ? x1 : Math.max(0.35 - A.arena, Math.min(A.arena - 0.35, x1 + r.d * 0.5))); if (!o.terbang) pulauDi(x2); if (G.tebing.length) x2 = dekatTebing(x2);   // bila pendekar akan mendarat di daerah hijau, raja jatuh di tempat mendaratnya
      { const b = G.tebing.length ? permukaanG(x2) : permukaanG(x2, y1 + 0.1); gerak(380, u => { raja.x = x1 + (x2 - x1) * u; raja.y = b + (y1 - b) * (1 - u * u); pasang(u < 0.5 ? k0 : k1); }); } }
    kata(hasilKata(r, o)); if (ganti && !mati) { G.nyawaRaja = angkaLawan(G.fase).ganti; G.naikFase = true; }
  } else if (r.jenis === 'tebas') {   // mendarat di dekat raja: tiap hitung cepat yang benar = satu tebasan
    await berdiri(); const n = await qteTebas(o, aksi, true); if (n) { damage = 1; combo = catat(aksi, w, r); } mati = G.nyawaRaja <= 0; if (mati) henti = true;
  } else if (BUNTU.includes(r.jenis)) { if (r.jenis === 'penghalang') tandaiHalang(); G.goyang = G.t + 150; G.fx.push({ s: 'debu', f: [8, 9, 10, 11], d: 90, x: r.x, y: Math.max(0, r.y - 0.4), t0: G.t }); kata(hasilKata(r, o)); }
  const buntu = BUNTU.includes(r.jenis), selesai = r.jenis === 'tebas' ? J.kontak : Math.max(J.kontak, buntu ? J.kontak : r.lompat || !kenaRaja() ? J.sampai : meteor ? J.mulai + c.total : 0, henti ? 0 : J.raja + lama);
  if (r.jenis === 'charge' || r.jenis === 'lewat') kata(hasilKata(r, o));
  if (buntu && r.lompat) { const [x1, y1] = [h.x, h.y]; await gerak(360, u => { h.s = 'hempas'; h.f = u < 0.6 ? 1 : 2; h.x = x1 + (r.x0 - x1) * u; h.y = y1 + (r.k - y1) * u + 1.6 * u * (1 - u); }); }
  if (selesai > J.kontak) { if (buntu) { const f = r.lompat; await gerak(selesai - J.kontak, (_, d) => { if (!henti) { const z = letakRaja(o, J.kontak + d - J.raja); raja.x = z.x; raja.y = z.y; pasang(z.pose); } if (f) { h.s = 'hempas'; h.f = 4; } }); } else { const e = false; await jalan(J.kontak, selesai); if (e) G.fx.push({ s: 'bautBiru', f: [8, 9, 10, 11], d: 80, x: r.x, y: r.y, t0: G.t, skala: 1.4 }); } }
  if (meteor && G.vertex.tLedak !== null) { const sisa = G.vertex.tLedak + L / 2 / G.vertex.laju + 450 - G.t; if (sisa > 0) await jeda(sisa); G.bidik = null; }   // tunggu debris sampai di akar
  if (r.lava && !buntu) await jatuhLava(r); const balik = buntu || r.lava;
  G.peluru = null; G.sapuan = null; if (r.lompat) { h.x = balik ? r.x0 : r.x2; if (balik) h.y = h.dasar; else await berdiri(); if (r.jenis !== 'tebas') { h.s = dibalas ? 'hempas' : 'lompat'; h.f = dibalas ? 4 : 6; } if (r.puncak[1] - r.y2 > A.puncakMaks && !balik) { kurangi(A.damageJatuh); angkaDi(h.x, h.y + 1.8, String(A.damageJatuh), '#ff9d8f'); G.goyang = G.t + 200; } }
  if (r.hijau && kenaRaja() && !mati && !G.naikFase && G.nyawa > 0) { G.sapuan = null; await jeda(260); await qteTebas(o, aksi, false); mati = G.nyawaRaja <= 0; }
  if (r.jenis === 'charge') { G.simpan = Math.min(A.chargeMaks, G.simpan + A.charge); G.fx.push({ s: 'bautBiru', f: [4, 5, 4, 5], d: 90, x: h.x, y: 1, t0: G.t, skala: 1.3 }); }
  if (!damage && r.jenis !== 'charge') G.kosong++;
  if (!mati && dekatGanti()) { G.nyawaRaja = angkaLawan(G.fase).ganti; G.naikFase = true; }
  if (tanpaBahaya()) { G.lihat = false; await jeda(500); return G.usaiSerang(r); }
  if (mati) return menang(); pasangBatu(null); if (o.sapu && G.nyawa > 0) await sapuan(o, r, henti); else if (!henti) { G.lihat = true; await jeda(260); if (G.nyawa > 0 && !r.lava) await balasan(o, w, dibalas, r.lompat && !buntu); } G.lihat = false; if (G.nyawa <= 0) return tumbang(); if (h.s !== 'diam') h.s = 'diam';
  if (combo === 'baru') kata(comboPenuh() ? `<b class="kuning">Combo penuh!</b> ${bukaUlt() ? 'ULTIMATE siap dipakai kapan saja.' : `Pakai untuk ${namaLembah()}: tulis ${NAMA.a} positif.`}` : `<b class="kuning">Combo ${G.isi.size}/${A.combo}.</b> Kenai titik lemah lagi dengan bentuk lintasan yang berbeda.`, G.isi.size === A.lembah.slot && `${NAMA.a} positif sekarang membuka ${namaLembah()}, serangan lewat bawah tanah.`);
  if (combo === 'sama') kata('<b class="kuning">Bentuk ini sudah ada di combo.</b>', `Lintasan yang hanya digeser tetap berbentuk sama. Coba ${puncakKah() ? 'titik puncak yang jaraknya' : 'jarak akar'} lain.`);
  await jeda(damage && !combo ? 900 : combo === 'sama' ? 2600 : 1900); if (comboPenuh() && adaCerita() && G.tingkat !== 'sulit' && bukaUlt() && !G.kenal.has('ultimate')) { G.kenal.add('ultimate'); await dialog(`Curve Crystal menyimpan energi combomu, dan sekarang sudah stabil. Tekan <b class="kuning">ULTIMATE</b> untuk melepasnya: damagenya bertambah ${A.ultimate}.`, { potret: 5, tombol: ['Mengerti'] }); } await marah(r); G.sisi = Math.sign(raja.x - h.x) || G.sisi; if (G.naikFase) await gantiFase(); await giliran();
}
/* Mendarat di daerah hijau: tiap hitung cepat yang benar = satu tebasan. pertama = belum ada serangan yang kena, jadi tenaga Charge dan ULTIMATE dipakai di tebasan pertama. */
async function qteTebas(o, aksi, pertama) {
  const h = G.hero, raja = G.raja; let n = 0; h.y = h.dasar; h.arah = Math.sign(raja.x - h.x) || h.arah; h.s = 'lompat'; h.f = 6; kata('<b class="hijau">Mendarat di daerah hijau.</b> Tebas!'); await jeda(350); const tinggi = (o.gerak ? o.yKe : o.bayangan.y) + (['latihan', 'archer', 'petarung'].includes(G.fase) ? 0.7 : 1.2);
  for (let i = 0; i < A.tebas.soal && G.nyawaRaja > 0; i++) {
    const ok = await hitung(`Tebas ${i + 1} dari ${A.tebas.soal}`, ['·', ':', '−'][(G.giliran + i) % 3]); mode('gerak'); if (!ok) continue; const kuat = !n++ && pertama, d = A.tebas.damage + (kuat ? tambahan(aksi) : 0);
    h.s = 'lompat'; h.f = 5; G.fx.push({ s: 'tebas', f: [0, 1, 2, 3], d: 70, x: raja.x - h.arah * 0.4, y: tinggi, arah: h.arah, t0: G.t, skala: aksi === 'ultimate' && kuat ? 2.2 : 1.3 }); G.nyawaRaja -= d; raja.putih = G.t + 120; G.goyang = G.t + 130; angkaDi(raja.x, tinggi + 1.6, String(d), '#ffffff', 28); await jeda(330); h.f = 6;
  }
  if (n) G.REKAP.tebas++; G.REKAP.tebasan += n; kata(n ? `<b class="hijau">${n} tebasan kena.</b>` : '<b class="merah">Tebasannya meleset.</b>'); h.s = 'diam'; await jeda(300); return n;
}
const tambahan = aksi => (aksi === 'ultimate' ? A.ultimate : 0) + G.simpan;
function catat(aksi, w, r) {
  const R = G.REKAP; G.simpan = 0; G.kosong = 0; R.senjata[w] = (R.senjata[w] || 0) + 1; if (tanpaBahaya()) return null; if (aksi === 'lembah') { R.bawah++; const n = pakaiCombo(G.isi, A.lembah.slot); tampilCombo(); return n; }
  const k = kunciBentuk(r), hasil = isiCombo(G.isi, r, aksi === 'ultimate'); if (r.jenis === 'inti' && !R.bentuk.includes(k)) R.bentuk.push(k); if (hasil === 'pakai') { R.ultimate++; R.ultimatePertama ??= R.giliran; } if (hasil === 'sama') G.comboSama = k; tampilCombo(); return hasil;
}
/* Panah penanda: lurus dari crossbow ke titik lemah di bayangan sebelum raja bergerak, menembus tubuh dan medan. */
async function tembakPenanda(o) {
  const h = G.hero, raja = G.raja, k = penanda(o), [x1, y1] = o.inti, x0 = h.x, y0 = h.y + 1, putar = Math.atan2(-(y1 - y0), x1 - x0); let kena = false; h.s = 'panah'; h.f = 1; kata(`<b class="kuning">Penanda!</b> ${k ? `Panahnya menembus ${sebut()}.` : `${Sebut()} tidak berada di garisnya.`}`); await jeda(220); h.f = 2;
  await gerak(90 + 55 * Math.hypot(x1 - x0, y1 - y0), u => { G.peluru = { s: 'bautBiru', x: x0 + (x1 - x0) * u, y: y0 + (y1 - y0) * u, putar, skala: 0.6 }; if (k && !kena && u >= k.u) { kena = true; G.nyawaRaja -= A.penanda; raja.putih = G.t + 110; angkaDi(raja.x, raja.y + (LEVEL1.includes(faseAsli(G.fase)) || G.fase === 'hawk' ? 1.8 : 2.8), String(A.penanda), '#cfd8ff', 22); } });
  G.peluru = null; G.fx.push({ s: 'bautBiru', f: [4, 5, 4, 5], d: 80, x: x1, y: y1, t0: G.t, skala: 0.8 }); await jeda(260);
}
const dibalasKah = r => r.jenis === 'badan' && G.senjata === 'katana' && balas() > 0, balas = () => Math.round((angkaLawan(G.fase).balas ?? A.balasKatana) * A.tingkat[G.tingkat].damageRaja);
function hasilKata(r, o) {
  const [ix, iy] = o.inti, di = x => uY2(r.f(x)), lewat = (ix - r.x0) * r.d > 0 && (r.akhir - ix) * r.d >= 0;
  if (r.jenis === 'inti') return `<b class="kuning">Titik lemah!</b> Serangan ${sebut()} terhenti.${r.kecil ? ` Damagenya kecil karena lintasanmu tidak melewati kristal di (${uX(r.xk)}, ${uY(tinggiAsal('staff', o))}).` : ''}`; if (r.jenis === 'charge') return `<b>Tenaga tersimpan.</b> Serangan berikutnya +${Math.min(A.chargeMaks, G.simpan + A.charge)}.`;
  if (r.jenis === 'tersangkut') return `<b class="merah">Menabrak ${sebut()}.</b> Charge perlu lompatan yang tidak menyentuhnya.`;
  if (r.jenis === 'penghalang') return kataHalang(r, o);
  if (r.jenis === 'perisai') return `<b class="merah">Tertahan ${o.teguh ? 'sisik di badannya' : 'perisai'}</b> karena tingginya ${uY2(Math.round(r.y * 4) / 4)} di sana. ${o.teguh ? 'Hanya sayapnya yang bisa dilukai.' : 'Lintasannya perlu lewat di atas perisai.'}`;
  const pun = G.senjata === 'staff' ? r.kecil ? `Damage kecil: di ${x_} = ${uX(r.xk)} tingginya ${uY2(r.yk)}, kristalnya di ${uY(tinggiAsal('staff', o))}.` : `Titik puncakmu (${uX2(r.puncak[0])}, ${uY2(r.puncak[1])}), titik lemahnya (${uX(ix)}, ${uY(iy)}).` : lewat ? `Di ${x_} = ${uX(ix)} tingginya ${di(ix)}, titik lemahnya di ${uY(iy)}.` : `Lintasanmu berakhir di ${x_} = ${o.puncakan || L4() ? uX2(r.x2) : tulis(r.x2)}, titik lemahnya di ${x_} = ${uX(ix)}.`;
  return r.jenis === 'badan' || r.jenis === 'lintas' ? `<b class="hijau">${r.serempet ? `Menyerempet ${sebut()} saat ia bergerak.` : r.jenis === 'lintas' ? 'Kena tubuh, bukan dengan titik puncak.' : G.senjata === 'staff' ? 'Titik puncak kena tubuh!' : 'Kena tubuh.'}</b> ${pun}` : `<b class="merah">Tidak kena.</b> ${pun}`;
}

/* ---------- Balasan raja ---------- */
const JATUH = { volley: 'bola', howl: 'bolaPutih', rain: 'panahArcher', step: 'panahArcher', orb: 'arwah', diving: 'arwah', storm: 'arwah', feather: 'bulu', shelter: 'bulu', boulder: 'batuJatuh', barrier: 'batuJatuh', rockstorm: 'batuJatuh', embers: 'bola' }, MELETUS = ['burst', 'eruption'];   // MELETUS = apinya naik dari bawah
async function efekSerang(o, i) {
  const r = G.raja, Z = bahayaUntuk(o, zona()), id = o.S.asli || o.id; if (MELETUS.includes(id)) { pasang(lawan().hantam[id][i]); for (const [p, q] of Z) for (let n = Math.max(1, Math.round((q - p) / 0.9)), k = 0; k < n; k++) { const x = p + (q - p) * (k + 0.5) / n; G.fx.push({ s: 'bola', f: [0, 1, 2, 3], d: 70, x, y: -0.6, ke: x, yk: 2.6 + (k % 2) * 0.7, ms: 420, t0: G.t, putar: -Math.PI / 2, skala: 0.9 }); } await jeda(260); }
  else if (JATUH[id]) { const s = JATUH[id], panah = s === 'panahArcher'; if (lawan().hantam[o.S.asli || o.id]) pasang(lawan().hantam[o.S.asli || o.id][i]); for (const [p, q] of Z) for (let n = levelFase(faseAsli(G.fase)) !== 2 ? Math.max(1, Math.round((q - p) / 1.3)) : 1, k = 0; k < n; k++) { const x = p + (q - p) * (k + 0.5) / n; G.fx.push({ s, f: panah ? [0] : [0, 1, 2, 3], d: 70, x, y: 6.5 + (k % 2) * 0.8, ke: x, yk: permukaanG(x) + 0.3, ms: 380, t0: G.t, putar: panah ? -Math.PI / 2 : Math.PI / 2 }); } await jeda(380); }
  else if (o.tukik) {   // menukik sekali lagi, kali ini ke tengah daerah merah; giliran berikutnya dari sisi seberang
    const xm = (Z[0][0] + Z[0][1]) / 2, x0 = r.x, y0 = r.y, x1 = Math.max(0.5 - A.arena, Math.min(A.arena - 0.5, 2 * xm - x0)); r.arah = Math.sign(xm - x0) || r.arah; gerak(620, u => { pasang(Math.abs(u - 0.5) < 0.25 ? o.S.pose : o.S.laju[+(u > 0.5)]); r.x = x0 + (x1 - x0) * u; r.y = y0 - (y0 - G.hero.dasar - 0.1) * 4 * u * (1 - u); }); await jeda(300); }
  else if (id === 'peak') { pasang(lawan().hantam.peak[i]); for (const [p, q] of Z) for (let x = p + 0.5; x < q; x += 1) G.fx.push({ s: 'duri', f: [0, 1, 1, 2, 3], d: 90, x, y: permukaanG(x), t0: G.t, skala: 0.9 }); await jeda(160); }
  else { pasang(lawan().hantam[id][i]); if (['lunge', 'pounce', 'sky', 'crater', 'lash', 'claw'].includes(id)) G.fx.push({ s: 'cakar', f: [0, 1, 2, 3], d: 80, x: o.bentuk.tipu ? G.hero.x : r.x + r.arah * 1.4, y: r.y + 0.9, arah: r.arah, t0: G.t, skala: 1.3 }); await jeda(120); }
  G.goyang = G.t + 200; for (const [p, q] of Z) for (let x = Math.max(G.kam - 7, p) + 0.6; x < Math.min(G.kam + 7, q); x += 1.3) G.fx.push({ s: 'debu', f: [8, 9, 10, 11], d: 85, x, y: permukaanG(x), t0: G.t });
}
/* Sapuan lantai: gelombang cakar (fase cakar) atau panah rendah (fase crossbow) yang menyusuri lantai. */
const GEL1 = { low: { s: 'panahArcher', f: [0, 0, 0, 0], y: 0.55, skala: 1.2 }, sweep: { s: 'gelombangTanah', f: [4, 5, 6, 7], y: 0, skala: 1 }, wave: { s: 'gelombangArwah', f: [4, 5, 6, 7], y: 0, skala: 1.15 }, gust: { s: 'angin', f: [0, 1, 2, 3], y: 0.7, skala: 1.3 }, tremor: { s: 'gelombangTanah', f: [4, 5, 6, 7], y: 0, skala: 1.2 }, ember: { s: 'cakar', f: [4, 5, 6, 7], y: 0.55, skala: 1.3 }, breath: { s: 'cakar', f: [4, 5, 6, 7], y: 0.7, skala: 1.8 } };
const gelombang = (o, x) => { const G1 = gelombangRata(o, x); return { ...G1, y: G1.y + (G.tebing.length && !diTebing(G.tebing, x) ? G.hero.dasar : permukaanG(x, G.hero.dasar)) }; }, gelombangRata = (o, x) => ({ ...(GEL1[o.S.asli || o.id] ? GEL1[o.S.asli || o.id] : (o.S.asli || o.id) === 'crescent' || o.id === 'halfmoon' ? { s: 'cakar', f: [4, 5, 6, 7], y: 0.55, skala: 1.2 } : { s: 'baut', f: [0, 1, 2, 3], y: 0.4, skala: 1.2 }), x, arah: -o.s });
const kurangi = n => { G.nyawa = Math.max(angkaLawan(G.fase).minHp ?? -999, G.nyawa - n); };   // melawan archer pendekar tidak bisa tumbang
function lukai(d) { if (!d) { G.goyang = G.t + 120; return; } const h = G.hero, n = Math.round(d * A.tingkat[G.tingkat].damageRaja); kurangi(n); G.REKAP.kena = (G.REKAP.kena || 0) + 1; h.putih = G.t + 130; G.goyang = G.t + 200; angkaDi(h.x, h.y + 1.9, String(n), '#ff7a68', 28); }
/* Pendekar terlempar menjauhi raja, atau melewatinya bila di belakangnya tidak cukup ruang. */
async function terpental(o) {
  const h = G.hero, x0 = h.x, y0 = h.y, x1 = dekatTebing(tempatPental(x0, G.raja.x, o.s), 0.7, true), yb = G.tebing.length ? permukaanG(x1) : permukaanG(x1, y0 + 0.3), lewat = (G.raja.x - x0) * (G.raja.x - x1) < 0, t = lewat ? 3.6 : 1.7; h.s = 'hempas'; h.arah = -Math.sign(x1 - x0) || h.arah; pulauDi(x1);
  await gerak(lewat ? 820 : 620, u => { h.f = u < 0.15 ? 0 : u < 0.93 ? 1 : 2; h.x = x0 + (x1 - x0) * u; h.y = y0 + (yb - y0) * u + t * 4 * u * (1 - u); }); h.x = x1; h.y = h.dasar = yb; h.f = 3; G.goyang = G.t + 160;
  for (const i of [-0.6, 0.6]) G.fx.push({ s: 'debu', f: [8, 9, 10, 11], d: 85, x: x1 + i, y: yb, t0: G.t }); await jeda(260); h.f = 4; await jeda(260); h.f = 5; await jeda(200); h.s = 'diam';
}
async function sapuan(o, r, henti) {
  const h = G.hero, x0 = o.bayangan.x; if (!kenaSapu(o, r)) { kata($('kata').innerHTML, o.gerak ? `<b class="hijau">${Sebut()} lewat di bawah kakimu.</b>` : '<b class="hijau">Sapuannya lewat di bawah kakimu.</b>'); return jeda(400); }
  if (o.gerak) { const m = G.raja, x1 = m.x; m.y = h.dasar; m.arah = Math.sign(h.x - x1) || -o.s; await gerak(160 + 90 * Math.abs(h.x - x1), u => { pasang(o.S.pose); m.x = x1 + (h.x - x1) * u; }); pasang(lawan().pose.siaga); } else {
  if (!henti) pasang(lawan().hantam[o.S.asli || o.id][0]); await gerak(180 + 60 * Math.abs(x0 - h.x), u => { G.sapuan = gelombang(o, x0 + (h.x - x0) * u); }); G.sapuan = null; }
  lukai(o.S.damage); kata($('kata').innerHTML, `<b class="merah">${o.S.damage ? 'Kena sapuan.' : 'Terhempas angin, tanpa damage.'}</b> ${r.lompat ? `Lompatanmu perlu setinggi ${A.sapu.tinggi} kotak atau lebih.` : 'Serangan ini hanya bisa dilompati.'}`); await terpental(o); await jeda(500);
}
async function balasan(o, w, dibalas, melompat) {
  const h = G.hero; if (w === 'katana' && melompat && tertimpa(o, h.x)) {   // mendarat di tempat raja mendarat
    if (dibalas) return efekSerang(o, 0); kata(`<b class="merah">${Sebut()} mendarat menimpamu.</b> Mendaratlah di luar daerah merahnya.`); G.REKAP.balas++; lukai(A.tebas.tertimpa); efekSerang(o, 0); await terpental(o); return jeda(600); }
  if (!dalamBahaya(o, h.x, w)) { kata($('kata').innerHTML, '<b class="hijau">Kamu berdiri di tempat aman.</b>'); await efekSerang(o, 0); return jeda(500); }
  for (let i = 0; i < 2; i++) {
    const ok = await hitung(`Kamu di daerah merah: menghindar ${i + 1} dari 2`, i ? '+' : '−'); mode('gerak'); await efekSerang(o, i);
    if (!ok) { lukai(o.S.damage); kata('<b class="merah">Kamu terpental.</b> Tempat berangkatmu berubah.'); await terpental(o); return jeda(500); }
    h.s = 'elak'; await gerak(320, u => { h.f = u < 0.2 ? 1 : u < 0.8 ? 2 : 3; h.y = h.dasar + 1.4 * 4 * u * (1 - u) * 0.5; }); h.y = h.dasar; h.s = 'diam'; await jeda(180);
  } kata('');
}
/* Cek poin: keadaan disimpan apa adanya saat nyawa raja melewati batas ATURAN.raja.cekPoin. Tumbang = kembali ke keadaan itu, nyawa pendekar tidak ditambah. */
const cekKe = () => (angkaLawan(G.fase).cekPoin || []).filter(b => G.nyawaRaja <= b).length;
function simpanCek() { G.cek = { n: cekKe(), x: G.hero.x, rx: G.raja.x, isi: [...G.isi], g: Object.fromEntries(['nyawa', 'nyawaRaja', 'fase', 'urut', 'sisi', 'simpan', 'merah'].map(k => [k, G[k]])) }; }
async function tumbang() {
  const h = G.hero, c = G.cek; G.nyawa = 0; G.REKAP.tumbang++; h.s = 'hempas'; h.f = 4; kata('<b class="merah">Kamu tumbang.</b>'); await jeda(1300); G.mode = 'tumbang'; $('duel').dataset.mode = 'tumbang'; $('layar').querySelector('h1').textContent = 'Kamu tumbang';
  $('layarTeks').innerHTML = `${c.n ? `Kembali ke cek poin ${c.n}` : `Kembali ke awal melawan ${LAWAN[c.g.fase].nama}`}: HP ${LAWAN[c.g.fase].sebut} <b class="merah">${c.g.nyawaRaja}</b>, HP kamu <b class="hijau">${c.g.nyawa}</b>.`; $('mulai').textContent = c.n ? 'Ulang dari cek poin' : 'Ulang'; $('mulai2').textContent = 'Mulai dari awal'; $('mulai2').hidden = !c.n && c.g.fase === G.awal; $('mulai').focus({ preventScroll: true });
}
function pulih() { const c = G.cek; Object.assign(G, c.g, { isi: new Map(c.isi), naikFase: false, o: null, fx: [], angka: [], judul: null, pijak: null, batu: null, runtuhan: [], tebing: [], pulau: [], sisaSkala: 0, gel: null, telan: null }); pulauDi(c.x); if (bertingkat(G.fase)) siapkanTebing(c.x, c.rx); Object.assign(G.hero, { x: c.x, y: 0, dasar: 0, s: 'diam' }); Object.assign(G.raja, { x: c.rx, y: 0 }); pasang(lawan().pose.siaga); giliran(); }
async function faseCakar() {
  const r = G.raja; G.naikFase = false; G.jejak = jejakBaru(); G.fase = 2; G.urut = 0; G.o = null; r.y = 0; kata('<b class="kuning">Raja membuang crossbow.</b> Permatanya menancap di cakar: itulah titik lemahnya sekarang.'); mode('gerak'); G.merah = 1;
  for (const [f, d] of [[15, 420], [17, 420], [18, 420], [19, 500]]) { r.s = 'xbow'; r.f = f; if (f === 19) { r.putih = G.t + 160; G.goyang = G.t + 350; G.fx.push({ s: 'baut', f: [8, 9, 10, 11], d: 90, x: r.x - r.arah * 1.1, y: 1.1, t0: G.t, skala: 1.6 }); } await jeda(d); } pasang('siaga'); await jeda(900);
}
/* Musuh berikutnya: pertarungan baru dengan HP pendekar penuh; crystal dan tenaga Charge tetap. */
async function musuhBaru(f) {
  const r = G.raja, h = G.hero, T = tempatFase(f), pindah = G.tempat !== T; if (pindah) { await gerak(450, u => { G.gelap = u; }); Object.assign(h, { x: -2, y: 0, dasar: 0, s: 'diam' }); G.pijak = null; G.tebing = []; G.tempat = T; }
  if (!bertingkat(f)) await ratakanTebing(); const s = h.x > 0 ? -1 : 1, L1 = LEVEL1.includes(f); Object.assign(G, { fase: f, nyawaRaja: angkaLawan(f).nyawa, nyawa: A.pendekar.nyawa, urut: 0, kosong: 0, giliranLawan: 0, jejak: jejakBaru(), cek: null, o: null, benda: null, hadiah: 0, naikFase: false, sisi: s, skala: SKALA1, sisaSkala: 0, gel: null, pulau: [], kurva: null, titik: [], jebak: null, judul: LAWAN[f].nama }); r.hilang = true; h.s = 'diam'; h.arah = s; if (!boleh().includes(G.senjata)) G.senjata = 'katana'; mode('gerak'); $('rumus').innerHTML = ''; $('sederhana').innerHTML = '';
  if (pindah) await gerak(450, u => { G.gelap = 1 - u; }); G.gelap = 0;
  kata(`<b class="kuning">${LAWAN[f].nama} datang.</b> HP kamu kembali penuh.`); r.arah = -s; r.y = 0; pulauDi(h.x); pulauDi(h.x + s * 5.5); const g_ = LAWAN[f].gerak; if (bertingkat(f) && !G.tebing.length) { h.y = h.dasar = 0; siapkanTebing(Math.round(h.x), Math.round(h.x) + s * 5.5); } const xr = dekatTebing(h.x + s * 5.5), yr = permukaanG(xr);
  pasangBatu(null); if (g_ === 'asap') { r.x = xr; pasang(lawan().pose.siaga); await asap(false); } else { r.hilang = false; await gerak(900, u => { pasang(lawan().pose.pindah); r.x = xr + s * 5 * (1 - u); r.y = yr + (G.tebing.length ? 1.5 * (1 - u) : g_ === 'terbang' ? 1.5 * (1 - u) : g_ === 'loncat' ? 0.45 * Math.abs(Math.sin(Math.PI * u * 3)) : f === 1 || f === 'gxbow' || f === 'ksatria' ? 5 * u * (1 - u) : 0); }); } r.y = yr; pasang(lawan().pose.siaga); if (f === 1) G.goyang = G.t + 160; await jeda(900); G.judul = null; await cerita(kunciCerita(f), 'sebelum'); await giliran();
}
async function menang() { const r = G.raja; if (G.fase === 'berserk') return skyfall(); if (perluStaff()) return penutupStaff(); pasangBatu(null); mode('gerak'); Object.assign(G, { lihat: false, peluru: null, vertex: null, kurva: null, titik: [], bidik: null, selisih: null, o: null });
  if (lawan().pose.kalah) { const L = lawan(), y1 = r.y; pasangJebakan(null); kata(`<b class="hijau">${L.akhir}</b>`); G.hero.s = 'diam'; G.hero.y = G.hero.dasar; if (G.tebing.length) r.x = dekatTebing(r.x); const yb = G.tebing.length ? permukaanG(r.x) : permukaanG(r.x, y1 + 0.1); await gerak(300, u => { r.y = y1 + (yb - y1) * u; }); r.y = yb; for (const [i, p] of L.pose.kalah.entries()) { pasang(p); await jeda(650); if (G.fase === 'murka' && !i) await lepasCurve(); } await jeda(500);
    if (G.fase in GEMA) { await asap(true); }
    if (G.fase === 'murka') await tenangkanCurve(); await mundurCerita(); if (G.fase === 'badai' && adaCerita()) G.tongkat = { x: G.hero.x - 1.2 * (Math.sign(G.raja.x - G.hero.x) || 1) }; await cerita(kunciCerita(G.fase), 'sesudah'); const f = BERIKUT[G.fase]; return f ? musuhBaru(f) : usai(true); }
  kata('<b class="hijau">Yang pecah adalah kutukannya, bukan rajanya.</b> Werewolf King bebas.'); r.y = 0; for (let i = 0; i < 4; i++) { pasang('tumbang-' + i); await jeda(480); } G.hero.s = 'diam'; G.hero.y = 0; await jeda(900); await mundurCerita(); await cerita('raja', 'sesudah'); await murnikanCrossbow(); usai(true); }

/* ---------- Hitung cepat: bilangan negatif, satu operasi ---------- */
const acak = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), par = v => v < 0 ? `(−${-v})` : String(v), T_ = v => (v < 0 ? '−' : '') + Math.abs(v);
function hitung(judul, op) {
  let x, y, j; const beda = () => { do { x = acak(-9, 9); y = acak(-9, 9); } while (Math.abs(x) < 2 || Math.abs(y) < 2 || x > 0 && y > 0 || Math.abs(x) === Math.abs(y)); }; beda(); if (op === '·') j = x * y; else if (op === ':') { j = x; x = j * y; } else j = op === '+' ? x + y : x - y;
  const P = [j]; for (const c of op === '·' || op === ':' ? [-j, j + 1, -j - 1, j - 2] : [-j, op === '+' ? x - y : x + y, op === '+' ? y - x : -x - y, j + 2, j - 2, j + 3]) if (P.length < 4 && !P.includes(c)) P.push(c); P.sort((a, b) => a - b);
  G.mode = 'hitung'; $('duel').dataset.mode = 'hitung'; tampilLihat(); tampilAksi(); kata(judul); $('rumus').className = ''; $('rumus').innerHTML = `<span class="soal">${T_(x)} ${op} ${par(y)} = ?</span>`; $('sederhana').innerHTML = G.fase === 'latihan' ? 'Tanpa batas waktu selama latihan.' : '<div class="jam"><i id="jam"></i></div>'; $('tombol').className = 'hitung'; $('tombol').innerHTML = P.map((v, i) => `<button type="button" data-j="${i}">${T_(v)}</button>`).join('');
  return new Promise(res => { const t0 = G.t, batas = G.fase === 'latihan' ? Infinity : A.waktuHitung * 1000 * A.tingkat[G.tingkat].waktu; const jawab = async i => { if (G.mode !== 'hitung') return; jam = null; G.mode = 'gerak'; const ok = P[i] === j; G.REKAP.hitung[0] += ok ? 1 : 0; G.REKAP.hitung[1]++; [...$('tombol').children].forEach((b, k) => { b.disabled = true; if (P[k] === j) b.classList.add('ya'); else if (k === i) b.classList.add('bukan'); }); if (!ok) kata(`${i < 0 ? 'Waktu habis. ' : ''}${T_(x)} ${op} ${par(y)} = ${T_(j)}.`); await jeda(ok ? 350 : 1500); res(ok); }; G.jawab = jawab; jam = () => { const u = (G.t - t0) / batas, e = $('jam'); if (e) e.style.width = Math.max(0, 1 - u) * 100 + '%'; if (u >= 1) jawab(-1); }; });
}

/* ---------- Mulai, usai ---------- */
function pilihTingkat() { $('tingkat').innerHTML = Object.entries(A.tingkat).map(([k, t]) => `<button type="button" data-l="${k}" aria-pressed="${k === G.tingkat}">${t.nama}</button>`).join(''); }
$('tingkat').onclick = e => { const b = e.target.closest('button'); if (b) { G.tingkat = b.dataset.l; pilihTingkat(); $('ketTingkat').textContent = KETT[b.dataset.l]; pilihMain(); } };
const KETT = { mudah: `Grafik langsung di ${A.grafik.langsung} giliran pertama, lalu ${A.grafik.lihat} kali lihat tiap giliran.`, normal: 'Hanya akar atau titik puncak yang ditandai saat diisi.', sulit: 'Tanpa tanda bantuan, kotak tubuh disembunyikan.' };
/* Permainan pertama atau main ulang: menentukan senjata yang sudah terbuka (ATURAN.buka) */
const ketMain = () => G.tingkat === 'sulit' ? 'Sulit: ketiga senjata sudah terbuka.' : G.ulang ? 'Game sudah pernah selesai: ketiga senjata bisa dipakai di semua level.' : `Katana. ULTIMATE didapat setelah Level ${A.buka.ultimate}, crossbow setelah Level ${A.buka.crossbow}, staff setelah Level ${A.buka.staff}.`;
function pilihMain() { $('permainan').innerHTML = [[0, 'Main pertama'], [1, 'Main ulang']].map(([k, t]) => `<button type="button" data-u="${k}" aria-pressed="${!!k === G.ulang}">${t}</button>`).join(''); $('ketMain').textContent = ketMain(); }
$('permainan').onclick = e => { const b = e.target.closest('button'); if (b) { G.ulang = b.dataset.u === '1'; pilihMain(); } };
const BENTUK_SOAL = { rumus: ['Rumus', 'Level 1 dan 2 bentuk akar. Level 3 dan staff bentuk puncak. Level 4 selalu bentuk umum.'], umum: ['Bentuk umum', 'Isi a, b, c. Di Mudah: tulis rumusnya dulu, lalu jabarkan.'] };
function pilihBentukSoal() { $('bentukSoal').innerHTML = `<b>Bentuk soal</b>` + Object.entries(BENTUK_SOAL).map(([k, [t]]) => `<button type="button" data-b="${k}" aria-pressed="${k === G.bentukSoal}">${t}</button>`).join(''); $('ketBentuk').textContent = BENTUK_SOAL[G.bentukSoal][1]; }
$('bentukSoal').onclick = e => { const b = e.target.closest('button'); if (b) { G.bentukSoal = b.dataset.b; pilihBentukSoal(); } };
{ const p = document.createElement('p'); p.id = 'ketTingkat'; p.textContent = KETT.normal; $('tingkat').after(p); }
const AWAL = { 'Level 1': [['latihan', 'Latihan Nenek'], ['archer', 'Goblin Archer'], ['petarung', 'Goblin Petarung'], ['shaman', 'Goblin Shaman'], ['murka', 'Fase terbang']], 'Level 2': [['serigala', 'Dire Wolf'], ['penjaga', 'Moon Guard'], ['1', 'Werewolf King'], ['2', 'Fase cakar']], 'Level 3': [['hawk', 'Mountain Hawk'], ['griffin', 'Griffin'], ['wyvern', 'Mountain Wyvern'], ['badai', 'Fase terbang']], 'Level 4': [['gshaman', 'Gema Shaman'], ['gxbow', 'Gema Werewolf'], ['gwyvern', 'Gema Wyvern'], ['ksatria', 'Ren'], ['naga', 'Naga'], ['berserk', 'Berserk']] };
function pilihAwal() { $('awal').innerHTML = Object.entries(AWAL).map(([l, m]) => `<div class="baris"><b>${l}</b>${m.map(([k, t]) => `<button type="button" data-m="${k}" aria-pressed="${k === String(G.awal)}">${t}</button>`).join('')}</div>`).join(''); }
$('awal').onclick = e => { const b = e.target.closest('button'); if (b) { G.awal = +b.dataset.m || b.dataset.m; pilihAwal(); $('mulai').textContent = 'Mulai'; } };
function mulai(fase = G.awal, s = null) {
  gerakan = []; jam = null; if (fase === 'latihan') return mulaiLatihan(); if (fase === 'penutup') { fase = 'badai'; if (s) s.g = { ...s.g, fase, senjata: 'katana' }; } Object.assign(G, { tempat: tempatFase(fase), gridA: 1, tangan: false, sasaran: null, rak: null, jebak: null, batu: null, pijak: null, tebing: [], umurTebing: 0, akarLama: null, runtuhan: [], tongkat: null, lepas: null, bisaTanya: false, usaiSerang: null, asap: null, gelap: 0, khusus: null, kirim: null, benda: null, hadiah: 0, murni: false, giliranLawan: 0, jejak: jejakBaru(), nyawa: A.pendekar.nyawa, nyawaRaja: nyawaAwal(fase), skala: SKALA1, sisaSkala: 0, gel: null, telan: null, pulau: [], fase, giliran: 0, urut: 0, sisi: 1, kosong: 0, simpan: 0, isi: new Map(), senjata: 'katana', naikFase: false, merah: fase === 2 ? 1 : 0, REKAP: rekapBaru(), fx: [], angka: [], judul: null, o: null, cek: null, diperingatkan: false });
  Object.assign(G.hero, { x: -2, y: 0, dasar: 0, arah: 1, s: 'diam' }); Object.assign(G.raja, { x: 3, y: 0, arah: -1, hilang: false }); pasang(lawan().pose.siaga); if (fase === 'skyfall') fase = G.fase = 'berserk'; if (fase === 'berserk') G.raja.x = 4; pulauDi(-2); if (bertingkat(fase)) siapkanTebing(-2, 3); if (s) { Object.assign(G, s.g, { isi: new Map(s.isi) }); G.hero.x = s.x; if (bertingkat(G.fase)) siapkanTebing(s.x, G.raja.x); return giliran(); } if (FASE_LANJUT.includes(fase)) return giliran(); cerita(kunciCerita(fase), 'sebelum').then(giliran);
}
function usai(menangKah, galat) {
  G.mode = 'usai'; $('duel').dataset.mode = 'usai'; const L1 = G.fase === 'murka', L3 = LEVEL3.includes(G.fase), L4_ = L4(), lanjut = menangKah && (L1 ? ['serigala', 'Lanjut ke Level 2'] : L4_ ? null : L3 ? ['gshaman', 'Lanjut ke Level 4'] : ['hawk', 'Lanjut ke Level 3']); const R = G.REKAP, w = Object.entries(R.senjata).map(([k, n]) => `${A.senjata[k].nama} ${n} kali`).join(', '); $('layar').querySelector('h1').textContent = !menangKah ? 'Pertarungan terhenti' : L1 ? 'Level 1 selesai' : L3 ? 'Level 3 selesai' : L4_ ? 'Ren pulang' : 'Raja dibebaskan'; if (!galat) $('layarTeks').innerHTML = `${menangKah && adaCerita() ? HADIAH[levelFase(G.fase)] + '<br>' : ''}${R.giliran} giliran: ${R.inti} kena titik lemah, ${R.badan} kena tubuh, ${R.tebas} kali menebas dari dekat. ${w}. ${R.balas ? `Dibalas ${R.balas} kali. ` : ''}${R.tumbang ? `Tumbang ${R.tumbang} kali. ` : ''}${R.bentuk.length} bentuk lintasan berbeda mengenai titik lemah,${bukaUlt() ? ` ULTIMATE ${R.ultimate} kali,` : ''} serangan bawah tanah ${R.bawah} kali. Hitung cepat benar ${R.hitung[0]} dari ${R.hitung[1]}.${R.lihat ? ` Melihat lintasan ${R.lihat} kali.` : ''}${R.jabar ? ` Salah menjabarkan ${R.jabar} kali.` : ''}${R.lava ? ` Mendarat di lava ${R.lava} kali.` : ''}`; if (lanjut) { G.awal = lanjut[0]; pilihAwal(); } $('mulai').textContent = lanjut ? lanjut[1] : 'Main lagi'; $('mulai2').hidden = true; kata('');
}
$('mulai').onclick = () => G.mode === 'tumbang' ? pulih() : (dilihat.clear(), mulai()); $('mulai2').onclick = () => mulai(); $('mulai2').hidden = true; pilihTingkat(); pilihMain(); pilihBentukSoal(); pilihAwal(); papan(); G.E = isianKosong(); G.buka = [...kunci()]; G.mode = 'buka'; G.fase = 'latihan'; G.tempat = 'halaman'; G.o = situasi('boneka', -2, 1); tampilRumus(); tampilAksi(); pasang('boneka'); $('tombol').querySelectorAll('button').forEach(b => { b.disabled = true; });
window.claude?.hot?.snapshot(() => ({ main: !!G.REKAP && G.mode !== 'usai' && G.mode !== 'tumbang', tingkat: G.tingkat, ulang: G.ulang, bentukSoal: G.bentukSoal, x: Math.round(G.hero.x), isi: [...G.isi], g: Object.fromEntries(['nyawa', 'nyawaRaja', 'fase', 'giliran', 'urut', 'sisi', 'kosong', 'simpan', 'senjata', 'REKAP', 'merah', 'cek', 'diperingatkan', 'giliranLawan', 'tempat', 'jejak'].map(k => [k, G[k]])) }));
const buka = d => siap.then(() => { ukur(); requestAnimationFrame(putaran); if (d?.tingkat) { G.tingkat = d.tingkat; pilihTingkat(); } if (d?.ulang) G.ulang = true; pilihMain(); if (d?.bentukSoal) { G.bentukSoal = d.bentukSoal; pilihBentukSoal(); } if (d?.main) mulai(d.g.fase, d); });
if (window.claude?.hot?.ready) window.claude.hot.ready(buka); else buka(window.claude?.hot?.data);

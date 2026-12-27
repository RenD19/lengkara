/* Gambar skema medan Level 1 sampai 4 (1080 px, tiga medan per level). Lintasan dan jumlahnya dihitung skema-level.js.
   node gambar-skema.js <folder berisi duel-pertama, duel-werewolf, duel-gunung, duel-kawah> [folder hasil] */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), Z = require('./skema-level.js');
const GAME = process.argv[2], O = process.argv[3] || path.join(__dirname, '../../arsip/medan-level/'), HB = path.join(__dirname, '../../hitbox-musuh/halaman/sprite/'); fs.mkdirSync(O, { recursive: true });
const P = 'g/duel-pertama/sprite/hutan-', W = 'g/duel-werewolf/sprite/lair-', N = 'g/duel-gunung/sprite/', L = 'g/duel-kawah/sprite/';
/* benda: [gambar, jarak sisi kiri dari kaki pendekar, lebar, tinggi, nama, potongan gambar] */
const tembok = [2, 0, 40, 48];
const LEVEL = [
  { n: 1, judul: 'Level 1: hutan goblin', ket: 'Bisa. Tunggul dan totem yang sekarang hanya hiasan dijadikan benda padat.', latar: [[P + 'jauh.png', 0]], tanah: P + 'tanah.png', medan: [
    { w: 'k', m: 'shaman-darat', h: -4, e: [1, 0], b: [P + 'tunggul.png', 1.2, 0.85, 0.83, 'Tunggul'], ket: 'Tunggul tepat di depan crystal, shaman di tanah' },
    { w: 'x', m: 'shaman-darat', h: -3, e: [1, 0], b: [P + 'tunggul.png', 0.22, 0.58, 0.56, 'Tunggul'], ket: 'Tunggul di antara kaki dan crystal' },
    { w: 's', m: 'shaman-terbang', h: -3, e: [1, 2], b: [P + 'totem.png', 1.4, 0.62, 1.54, 'Totem'], ket: 'Totem tinggi di depan crystal, shaman terbang' }] },
  { n: 2, judul: 'Level 2: Werewolf Lair', ket: 'Bisa. Tembok rendah dan pilar patah sudah ada di latar, tinggal dijadikan benda padat.', latar: [[W + 'langit.png', 0], [W + 'jauh.png', 1]], tanah: W + 'lantai.png', medan: [
    { w: 'k', m: 'raja-cakar', h: -4, e: [1, 0], b: [W + 'tembok-rendah.png', 1.2, 0.77, 0.92, 'Tembok rendah', tembok], ket: 'Tembok rendah tepat di depan crystal, raja di lantai' },
    { w: 'x', m: 'raja-crossbow', h: -3, e: [1, 0], b: [W + 'tembok-rendah.png', 0.22, 0.52, 0.62, 'Tembok rendah', tembok], ket: 'Tembok rendah di antara kaki dan crystal' },
    { w: 's', m: 'raja-cakar', h: -3, e: [1, 2], b: [W + 'pilar-patah.png', 1.4, 0.6, 1.27, 'Pilar patah'], ket: 'Pilar patah di depan crystal, raja sedang melompat' }] },
  { n: 3, judul: 'Level 3: puncak gunung', ket: 'Bisa. Tumpukan batu dan menara batu sudah ada. Platform dan bukit tidak diubah.', latar: [[N + 'langit.png', 0], [N + 'jauh.png', 1]], tanah: N + 'lantai.png', medan: [
    { w: 'k', m: 'griffin-darat', h: -4, e: [1, 0], b: [N + 'tumpukan-batu.png', 1.2, 0.73, 0.92, 'Tumpukan batu'], ket: 'Tumpukan batu tepat di depan crystal, Griffin di tanah' },
    { w: 'x', m: 'hawk', h: -3, e: [1, 2], b: [N + 'tumpukan-batu.png', 0.22, 0.55, 0.69, 'Tumpukan batu'], ket: 'Tumpukan batu di antara kaki dan crystal' },
    { w: 's', m: 'wyvern-terbang', h: -3, e: [1, 3], b: [N + 'menara-batu.png', 1.5, 0.57, 1.57, 'Menara batu'], ket: 'Menara batu di depan crystal, Mountain Wyvern terbang' }] },
  { n: 4, judul: 'Level 4: kawah gunung api', ket: 'Bisa. Pulau di atas lava sudah menyulitkan katana. Dua batu perlu diwarnai ulang.', latar: [[L + 'latar.png', 2]], medan: [
    { w: 'k', m: 'ren-ksatria', h: -4, e: [1, 0], b: [N + 'tumpukan-batu.png', 1.2, 0.73, 0.92, 'Tumpukan batu', null, true], ket: 'Platform utuh (4-2 dan 4-4 fase 1) ditambah batu', utuh: true },
    { w: 'x', m: 'ren-naga', h: -3, e: [1, 2], ket: 'Pulau di atas lava (4-1, 4-3, 4-4 fase 2 dan 3)', pulau: true },
    { w: 's', m: 'wyvern-terbang', gambar: L + 'wyvern.png', h: -3, e: [1, 3], b: [N + 'menara-batu.png', 1.5, 0.57, 1.57, 'Menara batu', null, true], ket: 'Pulau ditambah menara batu, Gema Wyvern terbang', pulau: true }] },
];
/* Contoh lintasan: yang berhasil diutamakan mengenai titik lemah dengan a sederhana; yang gagal diutamakan yang terhenti oleh medan padahal berhasil di tanah datar. */
const SEDERHANA = [[1, 4], [1, 3], [1, 2], [1, 5], [1, 1], [1, 6], [2, 5], [3, 4]], urut = r => { const i = SEDERHANA.findIndex(([m, n]) => m === r.m[0] && n === r.m[1]); return i < 0 ? 9 : i; };
for (const lv of LEVEL) for (const M of lv.medan) {
  const [x, w, t] = M.b ? M.b.slice(1, 4) : []; M.kotak = M.b ? [[M.h + x, 0, M.h + x + w, t]] : []; M.jurang = M.pulau ? [[-9, M.h - 0.65], [M.h + 0.65, M.e[0] - 0.65], [M.e[0] + 0.65, 99]] : [];
  const H = Z.hitung(M), D0 = Z.hitung({ ...M, kotak: [], jurang: [] }); M.n = H.n; M.d = D0.n; M.garis = [];
  for (const s of ['k', 'x', 's']) { const f = r => r.a * ((r.q - r.x0) / 2) ** 2, wajar = r => f(r) < 4.6;
    if (s === M.w) { const r = H.L[s].filter(r => r.kena && wajar(r)).sort((a, b) => !!b.inti - !!a.inti || urut(a) - urut(b))[0]; M.garis.push({ ...r, w: s }); }
    else { const r = H.L[s].filter((r, i) => !r.kena && D0.L[s][i].kena && wajar(r)).sort((a, b) => urut(a) - urut(b))[0]; if (r) M.garis.push({ ...r, w: s, gagal: true }); } }
  M.K = Z.kotakMusuh(M.m, M.e[0], M.e[1], -1); console.log(lv.n, M.w, M.n, 'dari', M.d, M.garis.map(g => `${g.w} ${g.m.join('/')} ${g.x0}>${g.q} ${g.gagal ? g.sebab : g.inti ? 'inti' : 'kena'}`).join(' | ')); }
if (GAME) (async () => {
  const s = http.createServer((q, r) => { const u = decodeURIComponent(q.url), f = u.startsWith('/g/') ? path.join(GAME, u.slice(3)) : u.startsWith('/h/') ? path.join(HB, u.slice(3)) : null; if (!f || !fs.existsSync(f)) { r.writeHead(u === '/' ? 200 : 404, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset=utf-8><body>'); } r.writeHead(200, { 'content-type': 'image/png' }); r.end(fs.readFileSync(f)); }).listen(0), b = await chromium.launch();
  await Promise.all(LEVEL.map(async lv => { const p = await b.newPage({ viewport: { width: 1080, height: 2500 } }); p.on('pageerror', e => console.log(lv.n, e.message)); await p.goto(`http://127.0.0.1:${s.address().port}/`);
    await p.addStyleTag({ content: `body{margin:0;background:#171a35;color:#f7eee0;font:24px/1.3 "Atkinson Hyperlegible","DejaVu Sans",sans-serif;width:1080px}header{padding:26px 34px 20px}h1{margin:0;font-size:44px;line-height:1.1}header p{margin:8px 0 0;font-size:26px;color:#c9cbea}canvas{display:block}section{border-top:4px solid #2f3563}.kp{padding:14px 34px 12px;display:flex;gap:16px;align-items:baseline}.kp b{font-size:32px;white-space:nowrap}.kp span{color:#e4e2f3}.st{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;padding:14px 34px 24px}.st div{color:#e4e2f3;font-size:22px}.st b{font-size:25px}.st i{display:block;height:14px;background:#2f3563;margin-top:7px}.st i u{display:block;height:100%}footer{padding:16px 34px 26px;color:#c9cbea;font-size:21px;border-top:4px solid #2f3563}` });
    await p.evaluate(async ({ lv, G }) => {
      const W_ = { k: '#ff9a4d', x: '#5ce6ff', s: '#dba2ff' }, NM = { k: 'Katana', x: 'Crossbow', s: 'Staff' }, HERO = { k: 'h-katana', x: 'h-crossbow', s: 'h-staff' }, C = {}, muat = u => C[u] ??= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('gagal memuat ' + u)); i.src = '/' + u; });
      document.body.innerHTML = `<header><h1>${lv.judul}</h1><p>${lv.ket}</p></header>`;
      for (const M of lv.medan) {
        const S = 100, WW = 1080, HH = 640, OY = 550, OX = 540 + 50, Z = S / 52, SX = x => OX + x * S, SY = y => OY - y * S, sec = document.createElement('section');
        sec.innerHTML = `<div class="kp"><b style="color:${W_[M.w]}">Medan ${NM[M.w].toLowerCase()}</b><span>${M.ket}</span></div><canvas width="${WW}" height="${HH}"></canvas><div class="st">${['k', 'x', 's'].map(w => `<div><b style="color:${W_[w]}">${NM[w]}</b> ${M.n[w]} dari ${M.d[w]}<i><u style="width:${M.d[w] ? 100 * M.n[w] / M.d[w] : 0}%;background:${W_[w]}"></u></i></div>`).join('')}</div>`; document.body.append(sec);
        const g = sec.querySelector('canvas').getContext('2d'); g.imageSmoothingEnabled = false;
        const ubin = (i, y, z) => { for (let x = 0; x < WW; x += i.width * z) g.drawImage(i, Math.round(x), Math.round(y), Math.ceil(i.width * z), Math.round(i.height * z)); };
        for (const [u, j] of lv.latar) { const i = await muat(u); if (j === 0) { const z = Math.max(Z, OY / i.height); ubin(i, OY - i.height * z + 8, z); } else if (j === 1) ubin(i, OY - i.height * Z + 6, Z); else { const z = 2.2; ubin(i, HH - i.height * z, z); } }
        g.fillStyle = '#12142e55'; g.fillRect(0, 0, WW, OY);
        if (lv.tanah) ubin(await muat(lv.tanah), OY - 6, Z);
        const pj = async (u, x, w) => { const i = await muat(u); g.drawImage(i, SX(x - w / 2), OY - 4, w * S, i.height * w * S / i.width); };
        if (M.utuh) { const i = await muat('g/duel-kawah/sprite/pijakan-besar.png'); g.drawImage(i, SX(-5.2), OY - 4, 10 * S, i.height * Z); }
        if (M.pulau) { await pj('g/duel-kawah/sprite/pijakan-S.png', M.h, 1.3); await pj('g/duel-kawah/sprite/pijakan-S.png', M.e[0], 1.3); }
        g.lineWidth = 2; for (let x = -5; x <= 4; x++) { g.strokeStyle = x ? '#ffffff22' : '#ffffff66'; g.beginPath(); g.moveTo(SX(x), 0); g.lineTo(SX(x), OY); g.stroke(); } for (let y = 0; y <= 5; y++) { g.strokeStyle = y ? '#ffffff22' : '#ffffff66'; g.beginPath(); g.moveTo(0, SY(y)); g.lineTo(WW, SY(y)); g.stroke(); }
        const teks = (t, x, y, c, f = 22, al = 'center') => { g.font = `700 ${f}px "Atkinson Hyperlegible","DejaVu Sans",sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 7; g.strokeStyle = '#150b1b'; g.strokeText(t, x, y); g.fillStyle = c; g.fillText(t, x, y); };
        if (M.b) { const [u, , w, t, nama, pot, merah] = M.b, i = await muat(u), k = M.kotak[0], c = document.createElement('canvas'), s = pot || [0, 0, i.width, i.height]; c.width = s[2]; c.height = s[3]; const q = c.getContext('2d'); q.drawImage(i, ...s, 0, 0, s[2], s[3]); if (merah) { q.globalCompositeOperation = 'multiply'; q.fillStyle = '#c0604a'; q.fillRect(0, 0, s[2], s[3]); q.globalCompositeOperation = 'destination-in'; q.drawImage(i, ...s, 0, 0, s[2], s[3]); }
          if (M.pulau) { g.fillStyle = '#4a2430'; g.fillRect(SX(k[0]) + 4, OY - 2, w * S - 8, 60); } g.drawImage(c, SX(k[0]), SY(t), w * S, t * S); g.strokeStyle = '#ffd35a'; g.lineWidth = 3; g.setLineDash([9, 6]); g.strokeRect(SX(k[0]), SY(t), w * S, t * S); g.setLineDash([]); M.label = [nama, SX((k[0] + k[2]) / 2)]; }
        const spr = async (u, k, x, y) => { const i = await muat(u), m = G[k]; g.drawImage(i, SX(x) - m[2] * Z, SY(y) - m[3] * Z, m[0] * Z, m[1] * Z); };
        await spr('h/' + HERO[M.w] + '.png', HERO[M.w], M.h, 0); await spr('h/kristal.png', 'kristal', M.h + 1, 0); if (M.gambar) { const i = await muat(M.gambar), m = G[M.m]; console.log(i.width, i.height, m); } await spr(M.gambar || 'h/' + M.m + '.png', M.m, ...M.e);
        const kt = (k, c, f) => { g.fillStyle = f; g.strokeStyle = c; g.lineWidth = 3; g.fillRect(SX(k[0]), SY(k[3]), (k[2] - k[0]) * S, (k[3] - k[1]) * S); g.strokeRect(SX(k[0]), SY(k[3]), (k[2] - k[0]) * S, (k[3] - k[1]) * S); }; M.K.inti.forEach(k => kt(k, '#ffe45c', '#ffe45c44'));
        for (const r of [...M.garis].sort((a, b) => !a.gagal - !b.gagal)) { const f = x => -r.a * (x - r.x0) * (x - r.q); for (const [l, c] of [[r.gagal ? 11 : 15, '#150b1b'], [r.gagal ? 5 : 8, W_[r.w]]]) { g.strokeStyle = c; g.lineWidth = l; g.setLineDash(r.gagal ? [14, 11] : []); g.beginPath(); for (let i = 0; i <= 100; i++) { const x = r.x0 + (r.akhir - r.x0) * i / 100; g.lineTo(SX(x), SY(f(x))); } g.stroke(); } g.setLineDash([]);
          const X = SX(r.akhir), Y = SY(f(r.akhir)); if (r.gagal) for (const [l, c] of [[14, '#150b1b'], [6, '#ff5b48']]) { g.strokeStyle = c; g.lineWidth = l; g.beginPath(); g.moveTo(X - 12, Y - 12); g.lineTo(X + 12, Y + 12); g.moveTo(X + 12, Y - 12); g.lineTo(X - 12, Y + 12); g.stroke(); } else { g.fillStyle = '#150b1b'; g.beginPath(); g.arc(X, Y, 16, 0, 7); g.fill(); g.fillStyle = W_[r.w]; g.beginPath(); g.arc(X, Y, 10, 0, 7); g.fill(); } }
        for (let x = -5; x <= 4; x++) teks(String(x).replace('-', '−'), SX(x), OY + 24, '#ffffff', 20); if (M.label) teks(M.label[0], M.label[1], OY + 62, '#ffd35a', 24);
      }
      document.body.insertAdjacentHTML('beforeend', '<footer>Garis utuh berhasil, garis putus-putus terhenti (✕). Angka = banyaknya persamaan yang masih berhasil dibanding tanah datar tanpa benda. Kotak kuning kecil = titik lemah.</footer>');
    }, { lv, G: new Function(fs.readFileSync(path.join(HB, '../data.js'), 'utf8') + ';return GAMBAR')() });
    await p.screenshot({ path: path.join(O, `skema-level-${lv.n}.png`), fullPage: true, clip: { x: 0, y: 0, width: 1080, height: await p.evaluate(() => Math.ceil(document.querySelector('footer').getBoundingClientRect().bottom)) } }); })); await b.close(); s.close(); })();

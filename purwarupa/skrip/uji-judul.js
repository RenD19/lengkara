/* node uji-judul.js <folder foto> [berkas versi coba.html]: layar judul di tiap ukuran layar, lalu menu, lalu pertarungan. */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), D = path.join(__dirname, '../halaman/'), O = process.argv[2] || '/tmp/w/', T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
const UKURAN = [['ponsel', 360, 800, 2], ['ponsel-bilah', 360, 670, 2], ['ponsel-kecil', 320, 568, 2], ['ponsel-mendatar', 800, 360, 2], ['ipad', 820, 1080, 2], ['laptop', 1366, 768, 1], ['smartboard', 1920, 1080, 2]];
(async () => {
  const s = http.createServer((q, r) => { const u = q.url.split('?')[0], f = process.argv[3] && u === '/' ? process.argv[3] : D + (u === '/' ? 'index.html' : u.slice(1)); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || '' }); r.end(fs.readFileSync(f)); }).listen(0), b = await chromium.launch(); let gagal = 0;
  await Promise.all(UKURAN.map(async ([nama, width, height, deviceScaleFactor]) => {
    const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor }), salah = []; p.on('pageerror', e => salah.push(e.message)); const cek = (t, ok) => ok || salah.push(t);
    await p.goto(`http://127.0.0.1:${s.address().port}/`); await p.waitForTimeout(900); await p.screenshot({ path: path.join(O, `judul-${nama}.png`) });
    const k = await p.evaluate(() => { const i = document.querySelector('#judul img'), r = i.getBoundingClientRect(), t = $('keMenu').getBoundingClientRect(), a = $('arena').getBoundingClientRect(); return { muat: i.naturalWidth, skala: r.width / i.naturalWidth, kiri: r.left, kanan: innerWidth - r.right, atas: r.top - a.top, bawah: t.bottom, tt: t.height, lebar: document.documentElement.scrollWidth, tutup: getComputedStyle($('layar')).visibility }; });
    cek('gambar tidak termuat', k.muat > 0); cek('nameplate terpotong', k.kiri >= 0 && k.kanan >= 0 && k.atas >= 0); cek('tombol di luar layar', k.bawah <= Math.max(height, 0)); cek('grid masih menyala', !await p.evaluate(() => G.gridA)); cek('tombol kecil', k.tt >= 44); cek('meluber mendatar', k.lebar <= width); cek('menu belum tertutup', k.tutup === 'hidden'); if (width >= 347) cek('skala tidak bulat', Number.isInteger(k.skala));
    await p.click('#keMenu'); cek('menu tidak muncul', await p.evaluate(() => getComputedStyle($('layar')).visibility === 'visible' && !$('judul').offsetWidth && G.gridA === 1)); await p.screenshot({ path: path.join(O, `menu-${nama}.png`) });
    await p.click('[data-m="archer"]'); await p.click('#mulai'); await p.waitForTimeout(600); cek('pertarungan tidak mulai', await p.evaluate(() => G.mode !== 'buka'));
    await p.goto(`http://127.0.0.1:${s.address().port}/?menu`); await p.waitForTimeout(500); cek('?menu tidak melewati judul', await p.evaluate(() => !$('judul').offsetWidth));
    console.log(nama, salah.length ? 'GAGAL: ' + salah.join('; ') : 'lolos', JSON.stringify(k)); gagal += salah.length; await p.close();
  })); await b.close(); s.close(); process.exit(gagal ? 1 : 0);
})();

/* node gabung.js <keluaran.html> [judul] : menggabungkan halaman/ menjadi satu berkas (gaya, skrip, dan sprite ikut) untuk versi coba terpisah. */
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '../halaman/'), b64 = f => 'data:image/png;base64,' + fs.readFileSync(D + 'sprite/' + f).toString('base64');
let h = fs.readFileSync(D + 'index.html', 'utf8'); const css = fs.readFileSync(D + 'gaya.css', 'utf8').replace(/url\(sprite\/([\w-]+\.png)\)/g, (_, f) => `url(${b64(f)})`);
const S = Object.fromEntries(fs.readdirSync(D + 'sprite').filter(f => f.endsWith('.png') && f !== 'nameplate.png').map(f => [f.slice(0, -4), b64(f)]));
h = h.replace('<link rel="stylesheet" href="gaya.css">', () => `<style>${css}</style>`).replace('<script src="hitbox-raja.js">', () => `<script>const SPRITE = ${JSON.stringify(S)};</script><script src="hitbox-raja.js">`);
h = h.replace(/<script src="([\w-]+\.js)"><\/script>/g, (_, f) => `<script>${fs.readFileSync(D + f, 'utf8').replace("i.src = 'sprite/' + f + '.png'", 'i.src = SPRITE[f]').replace(/<\/script/g, '<\\/script')}</script>`);
h = h.replace(/src="sprite\/([\w-]+\.png)"/g, (_, f) => `src="${b64(f)}"`); h = h.replace('</body>', () => `<script>${fs.readFileSync(path.join(D, '../coba/isi-jawaban.js'), 'utf8')}</script>\n</body>`);   // alat tinjau, hanya di versi coba
if (process.argv[3]) h = h.replace(/<title>.*?<\/title>/, () => `<title>${process.argv[3]}</title>`);
if (/src="[\w-]+\.js"|'sprite\/' \+/.test(h)) throw Error('masih ada berkas luar'); fs.writeFileSync(process.argv[2], h); console.log(process.argv[2], (h.length / 1e6).toFixed(1) + ' MB');

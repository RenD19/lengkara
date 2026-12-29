/* node kunci-jawaban.js <berkas kunci> : mengunci coba/isi-jawaban.js (tidak ikut repo) menjadi coba/isi-jawaban.terkunci. Jalankan setiap kali isi-jawaban.js berubah.
   Berkas kunci = 32 bita acak dalam base64, disimpan di luar repo dan sama dengan KUNCI_JAWABAN di Apps Script. */
const fs = require('fs'), path = require('path'), { webcrypto: { subtle }, randomBytes } = require('crypto'), D = path.join(__dirname, '../coba/');
(async () => {
  const kunci = Buffer.from(fs.readFileSync(process.argv[2], 'utf8').trim(), 'base64'); if (kunci.length !== 32) throw Error('kunci harus 32 bita');
  const iv = randomBytes(12), k = await subtle.importKey('raw', kunci, 'AES-GCM', false, ['encrypt']), isi = await subtle.encrypt({ name: 'AES-GCM', iv }, k, fs.readFileSync(D + 'isi-jawaban.js'));
  fs.writeFileSync(D + 'isi-jawaban.terkunci', JSON.stringify({ iv: iv.toString('base64'), isi: Buffer.from(isi).toString('base64') }) + '\n'); console.log('isi-jawaban.terkunci ditulis');
})();

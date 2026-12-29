/* Membuka isi-jawaban.terkunci (AES-GCM) dengan kunci dari server kata sandi. Dipakai halaman pratinjau/ dan halaman/sambung.js. Mengunci ulang: skrip/kunci-jawaban.js. */
'use strict';
const bukaJawaban = (() => {
  const berkas = new URL('isi-jawaban.terkunci', document.currentScript.src).href, bita = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  return async kunci => {
    const r = await fetch(berkas, { cache: 'no-cache' }); if (!r.ok) throw Error('berkas'); const { iv, isi } = await r.json();
    const k = await crypto.subtle.importKey('raw', bita(kunci), 'AES-GCM', false, ['decrypt']); return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bita(iv) }, k, bita(isi)));
  };
})();

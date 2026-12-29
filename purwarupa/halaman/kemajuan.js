/* Kemajuan siswa, dipakai lobby (index.html di akar) dan halaman pertarungan.
   Alamat GitHub Pages dipakai bersama game lain, jadi semua kunci berawalan 'lengkara.':
   - lengkara.menang.<lawan>: lawan sudah dikalahkan di cerita (main ulang tidak menulis apa pun).
   - lengkara.selesai.<level>: level selesai; level berikutnya terbuka.
   Mode pratinjau (?pratinjau=1 di alamat, untuk guru dan peninjau): semua terbuka, kemajuan tidak dibaca dan tidak ditulis.
   Mode ini perlu kunci dari halaman kata sandi (pratinjau/), yang disimpan di tab ini saja. Tanpa kunci, alamatnya dialihkan ke halaman itu. */
'use strict';
const Kemajuan = (() => {
  const AWALAN = 'lengkara.', ingatan = {}, kunci = (() => { try { return sessionStorage.getItem('lengkara.kunci'); } catch (e) { return null; } })();
  const diminta = new URLSearchParams(location.search).get('pratinjau') === '1', pratinjau = diminta && !!kunci, asal = document.currentScript.src;
  const tolak = galat => { try { sessionStorage.removeItem('lengkara.kunci'); } catch (e) { /* tidak ada yang tersimpan */ } location.replace(new URL('../../pratinjau/index.html', asal).href + (galat ? '?galat=' + galat : '')); };
  if (diminta && !kunci) tolak();
  const baca = k => { try { return localStorage.getItem(AWALAN + k); } catch (e) { return ingatan[k] ?? null; } };
  const tulis = k => { if (pratinjau) return; ingatan[k] = '1'; try { localStorage.setItem(AWALAN + k, '1'); } catch (e) { /* penyimpanan ditolak: hanya diingat di halaman ini */ } };
  const LAWAN_LEVEL = { 1: ['latihan', 'archer', 'petarung', 'shaman'], 2: ['serigala', 'penjaga', '1'], 3: ['hawk', 'griffin', 'wyvern'], 4: ['gshaman', 'gxbow', 'gwyvern', 'ksatria'] };
  /* Fase kedua dihitung sebagai lawan yang sama */
  const INDUK = { murka: 'shaman', 2: '1', badai: 'wyvern', penutup: 'wyvern', gmurka: 'gshaman', gcakar: 'gxbow', gbadai: 'gwyvern', naga: 'ksatria', berserk: 'ksatria', skyfall: 'ksatria' };
  const induk = f => INDUK[f] || String(f), tamat = n => !pratinjau && baca('selesai.' + n) != null, menang = f => !pratinjau && baca('menang.' + induk(f)) != null;
  return {
    pratinjau, kunci, tolak, LAWAN_LEVEL, induk, tamat, menang,
    terbuka: n => pratinjau || n < 2 || tamat(n) || tamat(n - 1),
    jumlah: () => { let n = 0; while (n < 4 && (pratinjau || tamat(n + 1))) n++; return n; },   // banyak level selesai berurutan: menentukan senjata yang sudah terbuka
    catatMenang: f => tulis('menang.' + induk(f)), catatSelesai: n => tulis('selesai.' + n),
    /* Lawan pertama yang belum dikalahkan; level yang sudah selesai diulang dari awal */
    lanjutan: n => (!tamat(n) && LAWAN_LEVEL[n].find(f => !menang(f))) || LAWAN_LEVEL[n][0],
    hapus() { for (const n in LAWAN_LEVEL) for (const k of ['selesai.' + n, ...LAWAN_LEVEL[n].map(f => 'menang.' + f)]) { delete ingatan[k]; try { localStorage.removeItem(AWALAN + k); } catch (e) { /* tidak ada yang tersimpan */ } } }
  };
})();

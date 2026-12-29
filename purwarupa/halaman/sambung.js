/* Penghubung lobby dan pertarungan. Tidak melakukan apa pun bila alamatnya tanpa ?lawan=.
   lawan = lawan pertama · tingkat = mudah|normal|sulit · bentuk = rumus|umum · ulang=1 = tanpa cerita, senjata yang sudah terbuka boleh dipakai
   satu=1 = berhenti setelah lawan itu (Main ulang di lobby) · pratinjau=1 = memuat tombol "Isi jawaban" (perlu kata sandi, lihat pratinjau/), penjelasan, dan kotak hitbox */
'use strict';
{
  const Q = new URLSearchParams(location.search), sah = (v, L, awal) => L.includes(v) ? v : awal, L0 = sah(Q.get('lawan'), Object.keys(LAWAN).filter(f => f !== 'penutup' && f !== 'skyfall'), null);
  if (L0 !== null) {
    const PV = Kemajuan.pratinjau, SATU = Q.get('satu') === '1', kunci_ = f => isNaN(f) ? f : +f, rumah = '../../index.html?dari=game' + (PV ? '&pratinjau=1' : '');
    $('duel').dataset.lobby = ''; $('judul').hidden = true; document.title = 'Lengkara: Duel Parabola'; document.body.classList.toggle('siswa', !PV);
    G.tanpaKotak = !PV;   // aturan j: selain versi uji coba, kotak hitbox tidak tampil; bayangan dan titik lemah tetap
    G.tamat = Kemajuan.jumlah();

    /* Kembali ke lobby: di layar selesai atau tumbang langsung, di tengah pertarungan perlu ketukan kedua */
    const keluar = document.createElement('a'); keluar.id = 'keLobby'; keluar.href = rumah; keluar.className = 'tombol'; keluar.textContent = 'Kembali ke lobby'; $('mulai').parentNode.append(keluar);
    const kecil = document.createElement('button'); kecil.type = 'button'; kecil.id = 'keluar'; kecil.setAttribute('aria-label', 'Kembali ke lobby'); kecil.textContent = '‹'; $('arena').append(kecil); let yakin = 0;
    const batal = () => { clearTimeout(yakin); yakin = 0; kecil.textContent = '‹'; kecil.classList.remove('yakin'); };
    kecil.onclick = () => { if (yakin) { location.href = rumah; return; } kecil.textContent = 'Ketuk lagi untuk keluar'; kecil.classList.add('yakin'); yakin = setTimeout(batal, 3000); };

    /* Kemajuan ditulis saat lawan kalah di cerita. Main ulang satu lawan berhenti di sini; latihan tetap berlanjut ke Goblin Archer karena tombolnya menjanjikan itu. */
    const musuhBaru0 = musuhBaru, usai0 = usai;
    musuhBaru = async f => { if (SATU && G.fase !== 'latihan') return usai(true); if (!SATU) Kemajuan.catatMenang(G.fase); return musuhBaru0(f); };
    usai = (menangKah, galat) => {
      const n = levelFase(G.fase), nama = LAWAN[G.fase].nama, ulangLagi = G.awal; if (menangKah && !SATU) { Kemajuan.catatMenang(G.fase); Kemajuan.catatSelesai(n); G.tamat = Kemajuan.jumlah(); }
      usai0(menangKah, galat); if (!menangKah) return;
      if (SATU) { $('layar').querySelector('h1').textContent = `${nama} dikalahkan`; G.awal = ulangLagi; $('mulai').textContent = 'Lawan lagi'; return; }
      if (n === 4) G.awal = kunci_(Kemajuan.LAWAN_LEVEL[4][0]);
      G.ulang = Kemajuan.tamat(Math.min(4, n + 1));   // level berikutnya yang belum pernah selesai dimainkan dengan ceritanya
    };

    siap.then(() => {
      G.tingkat = sah(Q.get('tingkat'), Object.keys(A.tingkat), 'normal'); G.bentukSoal = sah(Q.get('bentuk'), Object.keys(BENTUK_SOAL), 'rumus'); G.ulang = Q.get('ulang') === '1'; G.awal = kunci_(L0); mulai();
      if (PV && !$('isiJawaban')) { const s = document.createElement('script'); s.src = '../coba/buka-jawaban.js'; document.body.append(s);
        s.onload = () => bukaJawaban(Kemajuan.kunci).then(isi => { const j = document.createElement('script'); j.textContent = isi; document.body.append(j); }, e => { if (!(e instanceof TypeError)) Kemajuan.tolak('kunci'); else console.warn('jawaban tidak termuat', e); }); }
    });
  }
}

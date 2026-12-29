/**
 * Server kata sandi pratinjau Lengkara. Ditempel di Google Sheet: Ekstensi > Apps Script.
 * Kata sandi ditulis pemilik Sheet di lembar "Kata sandi", sel B1. Situs tidak pernah membaca Sheet; hanya skrip ini.
 * Bila kata sandi benar, skrip mengirim kunci pembuka jawaban. Salinan di repo publik sengaja TANPA kunci.
 * @OnlyCurrentDoc
 */
const KUNCI_JAWABAN = '';
const LEMBAR = 'Kata sandi', SEL = 'B1', PANJANG_MINIMAL = 8, JEDA_SALAH = 1000;   // JEDA_SALAH dalam milidetik: memperlambat tebakan

/** Jalankan satu kali dari editor: membuat lembar "Kata sandi" dan meminta izin Google. */
function siapkan() {
  const buku = SpreadsheetApp.getActiveSpreadsheet(), s = buku.getSheetByName(LEMBAR) || buku.insertSheet(LEMBAR);
  s.getRange('A1').setValue('Kata sandi pratinjau'); s.getRange(SEL).setNumberFormat('@').setBackground('#fff2cc');
  s.getRange('A2').setValue('Tulis di kotak kuning, minimal ' + PANJANG_MINIMAL + ' huruf atau angka. Perubahan langsung berlaku. Jangan bagikan Sheet ini.');
  s.setColumnWidth(1, 200).setColumnWidth(2, 260);
}

function doPost(e) {
  let coba = ''; try { coba = String(JSON.parse(e.postData.contents).sandi || '').trim(); } catch (galat) { return jawab_({ ok: false, sebab: 'kosong' }); }
  if (!coba || coba.length > 200) return jawab_({ ok: false, sebab: coba ? 'salah' : 'kosong' });
  const s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(LEMBAR), sandi = s ? String(s.getRange(SEL).getDisplayValue()).trim() : '';
  if (sandi.length < PANJANG_MINIMAL || !KUNCI_JAWABAN) return jawab_({ ok: false, sebab: 'belum' });
  if (coba === sandi) return jawab_({ ok: true, kunci: KUNCI_JAWABAN });
  const kunci = LockService.getScriptLock(); try { kunci.waitLock(20000); Utilities.sleep(JEDA_SALAH); } catch (galat) { /* antrean penuh: tetap ditolak */ } finally { kunci.releaseLock(); }
  return jawab_({ ok: false, sebab: 'salah' });
}

/** Membuka alamat aplikasi web di browser: tanda bahwa pemasangan berhasil. */
function doGet() { return ContentService.createTextOutput('Server kata sandi Lengkara aktif.'); }

function jawab_(isi) { return ContentService.createTextOutput(JSON.stringify(isi)).setMimeType(ContentService.MimeType.JSON); }

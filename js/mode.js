/* Penentu mode: demo bila URL backend belum diisi atau alamat memuat ?demo=1.
 * Mode demo memuat logika bisnis yang sama dengan backend + data contoh, hanya saat dibutuhkan. */
(function (W, D) {
  'use strict';
  var url = (W.CONFIG && W.CONFIG.GAS_API_URL) || '', paksa = /[?&]demo=1\b/.test(location.search);
  W.DEMO_AKTIF = paksa || !url || /GANTI|XXXX/.test(url);
  W.DEMO_ARTIFACT = W.self !== W.top;                      // dipratinjau di dalam bingkai: tanpa service worker
  var v = (D.currentScript && (D.currentScript.src.match(/[?&]v=([^&]+)/) || [])[1]) || '';
  function muat(berkas) {
    return berkas.reduce(function (p, src) {
      return p.then(function () { return new Promise(function (ok, gagal) { var s = D.createElement('script'); s.src = src + (v ? '?v=' + v : ''); s.async = false; s.onload = ok; s.onerror = function () { gagal(new Error('Gagal memuat ' + src)); }; D.head.appendChild(s); }); });
    }, Promise.resolve());
  }
  var LOGIKA = ['js/logika-inti.js', 'js/logika-sinkron.js', 'js/logika-model.js', 'js/logika-aksi.js', 'js/logika-pengadaan.js'];
  /* Mode live menghitung semuanya di backend, jadi logika bisnis tidak ikut dimuat.
     Tetapi pembaca berkas Excel (impor Pemesanan Medium & Stok Opname) berjalan di peramban
     dan memakai CC.MED / CC.sinkron, jadi berkasnya dimuat sekali saat pertama dibutuhkan. */
  var pLogika = null;
  W.MUAT_LOGIKA = function () {
    if (W.DEMO_AKTIF) return W.DEMO_SIAPKAN || Promise.resolve();
    if (W.CC) return Promise.resolve();
    return pLogika || (pLogika = muat(LOGIKA));
  };
  if (!W.DEMO_AKTIF) return;
  W.DEMO_SIAPKAN = muat(LOGIKA.concat(['js/demo-sumber.js', 'js/demo.js']))
    .catch(function (er) { var l = D.getElementById('layar-awal'); if (l) l.querySelector('.teks-muat').innerHTML = 'Mode demo gagal dimuat<span>' + er.message + '</span>'; throw er; });
})(window, document);

# Panduan Instalasi — Monitoring Raw Material PBVM v2.4.0

Aplikasi ini terdiri dari dua bagian:

| Bagian | Isi | Dipasang di |
|---|---|---|
| **Backend** | 7 berkas: `appsscript.json`, `Kode.gs`, `Logika_1_Inti.gs`, `Logika_2_Sinkron.gs`, `Logika_3_Model.gs`, `Logika_4_Aksi.gs`, `Logika_5_Pengadaan.gs` | Google Apps Script (akun Google pemilik aplikasi) |
| **Frontend** | Isi berkas `pbvm-rawmat.zip` (folder ini) | GitHub Pages |

Perkiraan waktu: 45–60 menit. Kerjakan di laptop.

> **Sudah memasang v2.3.2?** Langsung ke bagian **E3. Memperbarui v2.3.2 → v2.4.0**. Versi lebih lama: bagian **E1**.

> **Mode demo.** Selama `js/config.js` belum diisi alamat backend, aplikasi berjalan dalam mode demo dengan data contoh di peramban. Akun demo: `supervisor`, `staf1`, `manajemen`, semuanya dengan PIN `123456`. Anda juga bisa membuka mode demo kapan saja dengan menambahkan `?demo=1` di alamat.

---

## A. Backend (Google Apps Script)

### A1. Siapkan spreadsheet sumber
1. Aplikasi membaca sampai **4 spreadsheet sumber**. Semuanya harus berbentuk **Google Sheets**, bukan berkas `.xlsx` yang hanya diunggah ke Drive (bila masih `.xlsx`: buka berkasnya → **File → Simpan sebagai Google Spreadsheet**):

   | # | Spreadsheet | Yang dibaca | Wajib? |
   |---|---|---|---|
   | 1 | **Jadwal Preparasi** | tab berawalan `Jadwal…` dan `Project…`, serta `Detail Jadwal` | ya |
   | 2 | **Transaksi Barang Masuk & Keluar** | Keluar, Masuk, Medium, Item Request, PR, Grant, Persediaan, Saldo Cepat | ya |
   | 3 | **STOCK OPNAME** (satu tab per bulan, mis. `NOVEMBER 2026`) | tab bulan **terbaru** saja; hasilnya baru menjadi stok awal setelah disetujui di menu Stok Opname | opsional |
   | 4 | **Form Pemesanan Media** | hanya bila berkasnya sudah dipindah ke Google Sheets; selama masih Excel, diimpor manual di menu List Pemesanan Medium | opsional |
2. Akun Google pemilik aplikasi minimal punya akses **Lihat** ke setiap spreadsheet yang diisi. Aplikasi hanya membaca; tidak pernah menulis ke spreadsheet client.
3. (Disarankan, PRD Tahap 0) Tambahkan kolom **Project** (dropdown) di tab Keluar dan Item Request.

### A2. Buat proyek Apps Script
1. Masuk dengan akun Google pemilik aplikasi, buka <https://script.google.com/home/projects/create>.
2. Ganti nama proyek menjadi **Monitoring RawMat PBVM Backend**.
3. **⚙ Setelan proyek** → centang **Tampilkan file manifes "appsscript.json" di editor**.

### A3. Tempel 7 berkas backend (urutan ini wajib)
| No | Berkas | Cara |
|---|---|---|
| 1 | `appsscript.json` | Sudah ada. Ganti seluruh isinya. |
| 2 | `Kode.gs` | Sudah ada (Inggris: `Code.gs` → ganti nama jadi `Kode`). Ganti seluruh isinya. |
| 3 | `Logika_1_Inti.gs` | **+ → Skrip**, nama `Logika_1_Inti`, tempel isi. |
| 4 | `Logika_2_Sinkron.gs` | idem |
| 5 | `Logika_3_Model.gs` | idem |
| 6 | `Logika_4_Aksi.gs` | idem |
| 7 | `Logika_5_Pengadaan.gs` | idem |

Simpan setiap berkas (**Ctrl+S**). Nomor di nama berkas menjaga urutan muat yang benar; jangan diganti.

### A4. Jalankan `setupAplikasi` sekali
1. Buka `Kode.gs`, pilih fungsi **setupAplikasi**, klik **▷ Jalankan**, lalu izinkan akses (Tinjau izin → Lanjutan → Buka … (tidak aman) → Izinkan). Peringatan "Google belum memverifikasi" wajar untuk aplikasi buatan sendiri.
2. Setup membuat folder **Monitoring RawMat**, spreadsheet **DB_Monitoring_RawMat**, semua tab, perlindungan tab sensitif, data awal (pengaturan, gedung, aturan), dan pemicu waktu.
3. **Catat PIN admin pertama** dari Log eksekusi:
   ```
   🔐 AKUN ADMIN PERTAMA (catat sekarang — PIN hanya tampil sekali):
      Username : supervisor
      PIN      : ••••••
   ```
   PIN hanya tampil sekali dan wajib diganti saat login pertama. Lupa? Jalankan `resetPinAdmin`.

Setup aman dijalankan ulang: data dan rahasia yang sudah ada tidak ditimpa.

### A5. Terbitkan sebagai Aplikasi Web
**Deploy → Deployment baru → Aplikasi web**: Jalankan sebagai **Saya**, akses **Siapa saja**. Salin URL yang berakhiran `/exec`. Uji dengan membukanya di tab baru: harus tampil `{"ok":true,"data":{"aplikasi":"Monitoring Raw Material PBVM"…`.

> Akses harus **Siapa saja**, karena aplikasi memakai login sendiri (username/email + PIN). Data tetap terlindungi: setiap permintaan diperiksa token bertanda tangan dan peran di server, dan tidak ada data yang dikirim sebelum login.

---

## B. Frontend (GitHub Pages)

### B1. Isi alamat backend
Folder hasil ekstrak **`pbvm-rawmat`** adalah folder frontend (di dalamnya langsung ada `index.html`, `css`, `js`). Buka `js/config.js` dengan Notepad, ganti isinya:
```js
window.CONFIG = {
  GAS_API_URL: 'https://script.google.com/macros/s/ID_DEPLOYMENT_ANDA/exec'
};
```
Hanya URL ini yang ada di frontend. Tidak ada token, PIN, atau ID spreadsheet.

### B2. Kirim ke GitHub (dari folder `pbvm-rawmat`)
Buat repository **Public** di <https://github.com/new> tanpa README. Buka PowerShell **di folder `pbvm-rawmat`** (bukan folder di atasnya) lalu jalankan satu per satu:
```bash
git init
git add .
git commit -m "Monitoring RawMat PBVM v2.4.0"
git branch -M main
git remote add origin https://github.com/USERNAME/pbvm-rawmat.git
git push -u origin main
```
Bila diminta password, pakai **Personal Access Token** (centang scope `repo`), bukan kata sandi akun. Layar tidak menampilkan apa pun saat token ditempel; tekan Enter.

### B3. Aktifkan GitHub Pages
Repository → **Settings → Pages** → Source **Deploy from a branch** → Branch **main** · **/ (root)** → **Save**. Centang **Enforce HTTPS**. Situs tampil di `https://USERNAME.github.io/pbvm-rawmat/` dalam 1–2 menit.

---

## C. Masuk pertama & setelan awal (Admin)
1. Buka situs, masuk dengan `supervisor` (atau email akun pemilik) dan PIN dari A4, lalu buat PIN baru (6 digit, bukan angka berurutan/sama).
2. **Pengaturan → Pengguna & PIN → Tambah pengguna**: buat akun 2 staf (peran Operator) dan, bila perlu, Viewer. PIN sementara tampil **sekali**; salin atau kirim lewat **Draf WA**.
3. **Koneksi & Sinkron → Sumber data**: tempel URL spreadsheet sumber pada kolom 1–4 (kolom 3 dan 4 boleh dikosongkan). Tombol **Templat** di bawah kolom-kolom itu mengunduh contoh susunan kolom tiap sumber, lengkap dengan lembar PETUNJUK. Lalu **Simpan sumber data** → **Pindai dulu** (pratinjau tanpa menyimpan) → **Sinkron sekarang**.
4. **Master Data → Material → Impor Excel** (templat tersedia): kode, nama ERP, satuan baku, kategori, stok minimum, alias di jadwal. Lalu **Alias per project** untuk nama yang berbeda arti per project (mis. "FBS" = FBS Gamma Irradiated di FBS GAMMA).
5. **Material & Stok → Stok awal → Impor stok awal dari Excel** (atau mulai sesi **Stok Opname** pertama). Tanpa stok awal, status material = "Data stok belum ada".
6. **Pengaturan → Aturan aplikasi**: isi **WA supervisor** (untuk draf WA), cek ambang hari dan jam kerja.
7. Tuntaskan **Validasi Data** (masalah Penting) dan **Penautan Project** sebelum go-live. Go-live di **Koneksi & Sinkron** (ketik GO-LIVE).
8. **Project & Production Order → Kebutuhan per tahap**: aplikasi sudah memuat template bawaan dari aplikasi trial (TC75, TC225, DME 1L, NaHCO3, FBS, CF1, Triple Select, PBS 1L, MEDIA, DME 20L, M-199E 1L). Periksa angkanya dan ubah bila berbeda.

### C2. Item Request & PR
Halaman **Item Request & PR** membaca tab Item Request, PR, dan Grant dari spreadsheet Transaksi (baca saja). Agar Item Request tampil di project yang benar, tambahkan kolom **Project** di tab Item Request (isi nama project persis seperti di aplikasi). Status kosong ditampilkan "Belum diisi"; anomali tanggal ditandai, nilai aslinya tidak diubah.

### C3. Pengadaan Medium (opsional)
Modul ini tidak menghalangi fitur lain. Bila ingin dipakai:
1. **Pengadaan Medium → Master kebutuhan → Muat master contoh dari aplikasi trial** (nPOL2, 1 bets = 400 L), atau **Master tipe lain** untuk membuat tabel sendiri. Setiap perubahan lewat **Buat revisi** menjadi versi baru; versi lama tetap tersimpan.
2. Buka project aplikasi → tab **Item Request & Medium** → per Production Order pilih master dan jumlah bets → **Hitung & tinjau** → **Simpan perhitungan**.
3. **Pengadaan Medium → Kebutuhan PO → Jadikan rencana pengadaan**. Item rencana dikelola di **Ringkasan & daftar** (status, jumlah dipesan, perkiraan datang, penerimaan). Petakan setiap item ke kode material agar bisa dibandingkan dengan stok dan dicatat masuk stok.
4. Rencana dan pesanan **tidak pernah** dihitung sebagai stok. Stok hanya bertambah dari penerimaan yang dicentang **Catat sebagai transaksi masuk stok**.
5. Tab **Impor Excel bulanan** menunggu berkas contoh dari client; pembacanya dibuat setelah susunan kolom berkas diketahui.

### C4. Ekspor & laporan
Setiap tabel utama punya tombol **Excel** dan **PDF** (semua baris sesuai filter). Di Detail Project, **Laporan PDF** bisa diunduh atau **disimpan ke Google Drive** (folder **Monitoring RawMat/Laporan**, dibuat otomatis saat pertama dipakai).

## D. Pasang di HP (PWA)
Android/Chrome: menu ⋮ → **Instal aplikasi**. iPhone/Safari: **Bagikan → Tambahkan ke Layar Utama**.

---

## Keamanan & rahasia
- Rahasia (`TOKEN_KEY`, `PIN_PEPPER`), `SPREADSHEET_ID`, folder, dan status sinkron disimpan di **Script Properties** (⚙ Setelan proyek). Dibuat otomatis oleh setup; jangan diketik manual.
- PIN disimpan sebagai hash bergaram; tidak pernah bisa dibaca ulang. 5× salah → akun terkunci 15 menit (diatur di Pengaturan).
- Tab `Pengguna`, `Setting`, `Riwayat` dilindungi. **Jangan bagikan spreadsheet database** ke pengguna aplikasi, dan jangan menambah editor proyek Apps Script sembarangan (editor bisa melihat Script Properties).
- Unduhan cadangan JSON tidak memuat kolom PIN.
- Bila curiga token bocor: jalankan `rotasiKunciToken` (semua pengguna login ulang).
- ID folder Laporan (`FOLDER_LAPORAN_ID`) juga disimpan di Script Properties. Laporan PDF tidak memuat PIN atau rahasia apa pun.

## Fungsi editor (Apps Script → pilih fungsi → ▷ Jalankan)
| Fungsi | Kegunaan |
|---|---|
| `setupAplikasi` | Setup awal / tambah kolom baru setelah pembaruan (aman diulang) |
| `resetPinAdmin` | Admin lupa PIN atau terkunci; PIN baru tampil di log |
| `bersihkanCache` | Setelah mengedit spreadsheet database secara langsung (tanpa ini perubahan terlihat ≤ 1 jam) |
| `pasangPemicu` | Pasang ulang pemicu sinkron penuh 30 menit (pengaman; perubahan sumber sudah dideteksi real time saat aplikasi terbuka), hangat 1 menit (jam kerja), cadangan mingguan |
| `matikanPemicuHangat` / `nyalakanPemicuHangat` | Hemat kuota pemicu (akun gratis ±90 menit/hari) |
| `rotasiKunciToken` | Keluarkan semua sesi |
| `cekPerforma` | Ringkasan cache & versi data |

## E. Memperbarui dari versi sebelumnya (Tahap A → v2.2.0)
1. **Backend:** ganti isi `Kode.gs` dan `Logika_1` sampai `Logika_4` dengan berkas baru, lalu tambah skrip baru **`Logika_5_Pengadaan`** dan tempel isinya. `appsscript.json` tidak berubah.
2. **Deploy → Kelola deployment → ✏ → Versi: Versi baru → Deploy** (URL `/exec` tetap sama).
3. Tab baru (`Medium_*`) dan kolom baru di `Project_Batch` dibuat otomatis saat pertama dipakai. Bila ingin langsung terlihat di spreadsheet database, jalankan `setupAplikasi` (aman diulang; data dan rahasia tidak ditimpa).
4. **Frontend:** salin isi ZIP baru ke folder repository Anda, **kecuali `js/config.js`** (biarkan berkas lama yang sudah berisi URL `/exec`). Lalu `git add .` → `git commit -m "v2.2.0"` → `git push`.
5. Buka aplikasi dan tekan **Ctrl+Shift+R**. Versi di kiri bawah sidebar harus **v2.2.0**.

## E1. Memperbarui dari Tahap A (v2.0.0-A) langsung ke v2.4.0
Cek versi backend yang sedang aktif: buka URL `/exec` di tab browser. Isinya `{"ok":true,"data":{…,"versi":"…"}}` — angka itulah versi backend sebenarnya. Angka di sidebar aplikasi bisa menyesatkan bila backend lama tidak melaporkan versinya.

1. **Ganti isi** `Kode.gs`, `Logika_1_Inti`, `Logika_2_Sinkron`, `Logika_3_Model`, `Logika_4_Aksi` dengan berkas v2.4.0.
2. **Tambah berkas skrip baru** `Logika_5_Pengadaan` (belum ada di Tahap A) lalu tempel isinya.
3. `appsscript.json` tidak berubah.
4. **Deploy → Kelola deployment → ✏ → Versi: Versi baru → Deploy**. URL `/exec` tetap.
5. Jalankan **`setupAplikasi`** sekali — aman diulang; PIN, rahasia, dan data lama tidak ditimpa. Ini membuat semua tab baru sejak Tahap A (`Medium_*`, `Opname_Sumber`, kolom tambahan `Project_Batch`) dan setting baru (`id_sumber_opname`, `id_sumber_medium`).
6. Buka `/exec` lagi — harus tertulis `"versi":"2.4.0"`.
7. **Frontend:** salin isi ZIP baru ke repository, kecuali `js/config.js`, lalu push.
8. Buka aplikasi, tekan **Ctrl+Shift+R**. Versi di kiri bawah sidebar harus **v2.4.0**. Bila versi backend dan frontend berbeda, aplikasi kini menampilkan **pita peringatan kuning** di bagian atas — kalau pita itu muncul, langkah 4 atau 5 belum selesai.

## E2. Memperbarui v2.2.0 → v2.3.2 (Revisi 1 client)
1. **Backend:** ganti isi **`Logika_1_Inti.gs`, `Logika_2_Sinkron.gs`, `Logika_3_Model.gs`, `Logika_4_Aksi.gs`, dan `Logika_5_Pengadaan.gs`** dengan berkas baru. `Kode.gs` dan `appsscript.json` **tidak berubah**.
2. **Deploy → Kelola deployment → ✏ → Versi: Versi baru → Deploy** (URL `/exec` tetap sama).
3. Jalankan **`setupAplikasi`** sekali (aman diulang; data, PIN, dan rahasia tidak ditimpa). Ini menambahkan tab baru **`Opname_Sumber`** dan dua setting baru (`id_sumber_opname`, `id_sumber_medium`).
4. **Frontend:** salin isi ZIP baru ke folder repository, **kecuali `js/config.js`** (biarkan yang lama berisi URL `/exec`). Lalu `git add .` → `git commit -m "v2.3.2"` → `git push`.
5. Buka aplikasi, tekan **Ctrl+Shift+R**. Versi di kiri bawah sidebar harus **v2.3.2**.
6. Buka **Koneksi & Sinkron → Sumber data**, isi kolom **3 · Stok Opname bulanan** bila dipakai, **Simpan sumber data**, lalu **Sinkron sekarang**.

**Yang berubah di v2.3.2:** Gantt Jadwal Produksi dan Rekap Kebutuhan RawMat per Batch per Tahap pindah ke bagian atas Dashboard · tab jadwal berawalan `Project…` ikut terbaca · penanda `MEDIA` di tab jadwal kini dikenali seperti `RawMat` dan tiap kebutuhan dipetakan ke batch yang benar · toggle cepat Selesai/Masih berjalan di daftar & detail project · menu `Pengadaan Medium` pindah ke **AREA KERJA** dan berganti nama **List Pemesanan Medium** (alamat `#/medium` tetap) · impor Excel Form Pemesanan Media dengan pratinjau dan timpa per bulan · sumber Stok Opname bulanan, unduh templat, dan impor opname menjadi stok awal.

## E3. Memperbarui v2.3.2 → v2.4.0 (real time + perbaikan)
1. **Backend:** ganti isi **keenam berkas** `Kode.gs`, `Logika_1_Inti.gs` sampai `Logika_5_Pengadaan.gs` dengan berkas v2.4.0 (`Logika_5` isinya sama, ditempel ulang agar tidak ada yang tertinggal). `appsscript.json` **tidak berubah**.
2. **Deploy → Kelola deployment → ✏ → Versi: Versi baru → Deploy** (URL `/exec` tetap sama). Bila Google meminta izin lagi, izinkan.
3. (Disarankan) Jalankan **`setupAplikasi`** sekali — aman diulang. Ini menambah baris setting baru `jeda_live`. Kolom baru `periode` di tab `Stok_Awal` dibuat otomatis saat pertama dipakai.
4. Buka URL `/exec` di tab baru — harus tertulis `"versi":"2.4.0"` (versi sebelumnya keliru menulis `2.0.0-A` di sini).
5. **Frontend:** salin isi ZIP baru ke folder repository, **kecuali `js/config.js`**, lalu `git add .` → `git commit -m "v2.4.0"` → `git push`. Buka aplikasi, tekan **Ctrl+Shift+R**; versi di kiri bawah sidebar harus **v2.4.0**.

**Yang berubah di v2.4.0:**
- **Sinkron real time.** Saat aplikasi terbuka, aplikasi mengecek perubahan tiap **4 detik** (bisa diatur 3–60 detik di **Pengaturan → Aturan aplikasi → Cek perubahan real time**). Data yang diubah pengguna lain langsung tampil tanpa muat ulang. Spreadsheet sumber yang diedit client (Transaksi, Jadwal, Stok Opname) terdeteksi dari waktu ubah berkasnya, lalu **hanya spreadsheet itu** yang disinkron. Lama sinkron mengikuti ukuran spreadsheet; lihat kolom durasi di Koneksi & Sinkron. Sinkron penuh tiap 30 menit tetap berjalan sebagai pengaman. Tab yang tidak dibuka dicek tiap 45 detik.
- Layar **tidak** disegarkan selama pengguna sedang mengetik, memilih teks, membuka jendela isian, atau punya isian/hitungan opname yang belum disimpan. Layar disegarkan setelah disimpan atau setelah pengguna berhenti mengetik. Kotak cari tetap fokus dengan isinya.
- **Perbaikan: List Pemesanan Medium dan Item Request & PR memuat tanpa henti** (permintaan gagal dikirim di peramban). Kini terbuka normal dan hasilnya di-cache server.
- **Perbaikan stok opname:** material yang dihitung di beberapa ruangan pada hari berbeda kini dijumlahkan (sebelumnya hanya baris bertanggal terakhir yang terhitung). Menyimpan ulang opname bulan yang sama mengganti hasil sebelumnya, tidak menambah.
- Nama tab opname lebih longgar: `DESEMBER 2026`, `Desember 2026`, `DES 2026`, `DESEMBER-2026`, `SO DESEMBER 2026`, `DESEMBER 2026 (revisi)` semua dikenali. Bila ada dua tab untuk bulan yang sama, yang namanya persis "BULAN TAHUN" dipakai dan laporan sinkron menyebutkannya.
- Laporan sinkron Saldo RawMat kini menghitung baris dari sheet saja (sebelumnya baris manual ikut terhitung).

## Memperbarui aplikasi
- **Backend berubah:** tempel isi baru → **Deploy → Kelola deployment → ✏ → Versi: Versi baru → Deploy** (URL tetap). Jalankan `setupAplikasi` bila ada tab/kolom baru.
- **Frontend berubah:** `git add .` → `git commit -m "…"` → `git push`. Bila tampilan masih lama: **Ctrl+Shift+R**.

## Jika ada masalah
| Gejala | Penyebab & solusi |
|---|---|
| Banner "Mode demo" masih tampil | `js/config.js` masih alamat contoh. Isi URL `/exec`, push ulang. |
| "Tidak dapat terhubung ke server" | URL salah, atau deployment bukan akses **Siapa saja**. |
| Sinkron: "Tidak bisa dibuka" | Spreadsheet sumber masih `.xlsx`, atau akun pemilik tidak punya akses lihat. |
| Sinkron: "Tab tidak ditemukan" | Nama tab berubah. Isi **Alias nama tab (JSON)** di Koneksi & Sinkron, mis. `{"keluar_medium":"TRANSASKSI PENGELUARAN MEDIUM"}`. Baris lama tidak ditandai hilang. |
| Error `… is not defined` saat Jalankan | Ada berkas backend yang belum ditempel/disimpan, atau nama berkas berbeda. |
| "Akun terkunci sementara" | Tunggu 15 menit atau Admin **Reset PIN**. Admin sendiri: `resetPinAdmin`. |
| Data yang diedit langsung di spreadsheet database belum tampil | Jalankan `bersihkanCache`. |
| Kuota pemicu habis | `matikanPemicuHangat`; sinkron otomatis saat aplikasi dibuka tetap berjalan. |
| "Simpan ke Drive tidak tersedia di mode demo" | Wajar di mode demo. Setelah tersambung ke backend, laporan tersimpan di folder Monitoring RawMat/Laporan. Unduh PDF tetap bisa di mode demo. |
| Item Request tidak muncul di project | Kolom **Project** belum ada di tab Item Request, atau namanya berbeda dari nama project di aplikasi (kolom Project di tabel menandai "tidak dikenal"). |
| Sinkron: tab `Grant` gagal, "Judul kolom nama barang tidak ditemukan" | Tab `Grant` di spreadsheet menulis judul `Item number` dua kali dan tidak punya kolom nama. Aplikasi kini memakai kolom kedua sebagai nama barang, jadi tab tetap terbaca. Bila judulnya dibetulkan menjadi `Kode Barang` dan `Nama Barang`, hasilnya tetap benar. |
| Sinkron: `Saldo RawMat` berstatus "Dilewati" | Bukan kegagalan. Tab `Saldo Raw Mat` memang opsional; bila tidak ada di spreadsheet, aplikasi melewatinya dan status keseluruhan tetap "berhasil". |
| Kode barang kosong di Item Request / PR | Judul kolom di tab `Transfer Material Masuk` dan `PR` tertulis `Koede Barang` (salah ketik). Aplikasi sudah mengenali ejaan itu, tetapi sebaiknya dibetulkan menjadi `Kode Barang` di spreadsheet. |
| Dashboard & Jadwal Produksi kosong, tidak ada project | Nama tab di spreadsheet jadwal tidak diawali "Jadwal" atau "Project". Aplikasi membaca tab yang namanya diawali salah satu kata itu, dengan pemisah bebas: spasi, garis bawah, atau tanda hubung (`Project_Gd43_nOPV1`, `Jadwal nOPV1 Gd 43 Lt.3`, `Arsip Project 4`). Tab bulan (JANUARY, NOVEMBER) dan `Sheet4` memang sengaja dilewati. |
| Pita kuning "Versi backend dan aplikasi berbeda" | Berkas `.gs` belum diperbarui, atau sudah diganti tapi belum **Deploy versi baru**. Ikuti bagian E1/E2. |
| Link sumber 3/4 selalu kosong lagi setelah disimpan | Backend lama belum mengenal kolom itu. Sejak v2.3.2 aplikasi memberi pesan merah yang menyebutkannya; perbarui `.gs` lalu Deploy versi baru. |
| Sinkron: "Tidak ada tab bernama bulan + tahun" | Spreadsheet Stok Opname tidak punya tab berisi nama bulan + tahun 4 angka (mis. `DESEMBER 2026`, `SO DESEMBER 2026`). Perbaiki nama tabnya, atau kosongkan kolom sumber 3. |
| Opname bulan baru tidak terbaca, yang muncul bulan lama | Tahun di nama tab harus 4 angka (`DESEMBER 2026`, bukan `DES 26`). Lihat nama tab yang dipakai di laporan Koneksi & Sinkron. |
| Stok Opname: "Belum ada data opname dari sinkron" | Kolom sumber **3** belum diisi, atau sinkron belum dijalankan setelah diisi. |
| Baris opname "belum terpeta ke master material" | Kode/nama item di sheet belum ada di **Material & Stok**. Tambahkan materialnya, atau isi **Alias** agar namanya dikenali. |
| Impor Medium: "Tidak ada baris yang terbaca" | Berkas tidak memuat lembar **Permintaan Media**, atau judul kolomnya berubah. Lembar tersembunyi memang tidak dibaca. |
| Kebutuhan Medium PO tidak dihitung | PO belum punya tipe/master medium. Atur di Detail Project → tab Item Request & Medium. |
| Edit di spreadsheet sumber belum muncul dalam beberapa detik | Pastikan mode **Trial**, link sumber terisi, dan akun pemilik punya akses ke spreadsheet itu. Google kadang menunda pencatatan waktu ubah berkas beberapa detik. Spreadsheet besar butuh waktu baca lebih lama (lihat durasi di Koneksi & Sinkron). Tombol **Sinkron sekarang** tetap bisa dipakai. |
| Layar tidak ikut berubah padahal data sudah berubah | Disengaja saat Anda sedang mengetik, ada jendela isian terbuka, atau ada isian yang belum disimpan. Simpan atau batalkan isian; layar segar dalam beberapa detik. |
| Kuota Apps Script terasa cepat habis | Naikkan **Cek perubahan real time** (mis. 10 detik) di Pengaturan → Aturan aplikasi. Cek ringan ini tidak membaca Script Properties dan hanya membuka Drive paling sering tiap 3 detik untuk semua pengguna sekaligus. |

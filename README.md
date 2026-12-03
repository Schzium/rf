# Novus Guide — aplikasi PWA untuk Chrome Android

Paket siap unggah ke **GitHub Pages**. Tidak membutuhkan npm, server backend, APK, Play Store, atau domain berbayar. Statistik/drop tetap dari panduan GoMMO milikmu. Halaman aplikasi sudah membawa data dan gambar; internet hanya diperlukan untuk unduhan pertama dan pembaruan.

## 1. Unggah ke GitHub

1. **Ekstrak ZIP ini** di komputer. Jangan hanya mengunggah ZIP sebagai satu file.
2. Buat repository, misalnya `novus-guide`. Untuk GitHub Pages gratis yang paling sederhana, pilih **Public**. Jika memakai private repository, ketersediaan Pages bergantung paket akunmu.
3. Di repository, pilih **Add file → Upload files**.
4. Unggah **isi folder hasil ekstrak**: `index.html`, `sw.js`, `manifest.webmanifest`, `app-install.js`, `app-install.css`, folder `icons`, dan berkas panduan. `index.html` harus berada langsung di root repository, **bukan** terbungkus satu folder lagi. `.nojekyll` ikutkan jika terlihat; paket ini tidak memerlukan Jekyll.
5. Pilih **Commit changes**.

Struktur yang benar:

```text
novus-guide/                  ← root repository
├── index.html               ← langsung di root, ~14,4 MB
├── manifest.webmanifest
├── sw.js
├── app-install.js
├── app-install.css
├── icons/
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── maskable-512.png
│   ├── apple-touch-icon.png
│   └── favicon.svg
├── .nojekyll
├── README.md
└── RELEASE.json
```

> **Perhatikan visibilitas data:** repository/Pages publik membuat statistik item, drop, dan data panduan di dalam HTML dapat dibaca atau diunduh siapa pun. Paket ini tidak menyertakan database server, file recovery, kredensial, atau data karakter. Jangan menambahkan berkas server/rahasia ke repository ini.

## 2. Aktifkan GitHub Pages

1. Buka repository → **Settings → Pages**.
2. Di **Build and deployment**, pilih **Source: Deploy from a branch**.
3. Pilih branch **main** (atau branch tempat file diunggah), folder **/(root)**, lalu **Save**.
4. Tunggu deployment berstatus berhasil. Lihat alamat pada halaman **Pages** atau menu **Actions** jika masih diproses.
5. Alamat biasanya berbentuk `https://USERNAME.github.io/novus-guide/`. Gunakan URL yang benar-benar ditampilkan GitHub; ganti `USERNAME` dan nama repo dengan milikmu. Paket tidak perlu diedit untuk nama repository yang berbeda.
6. Gunakan **HTTPS**. Jika pengaturan **Enforce HTTPS** tersedia, aktifkan. Tidak perlu custom domain.

**Jangan buka link `github.com/.../blob/.../index.html` atau link Raw.** Itu bukan alamat aplikasi Pages. Jangan buka file lokal `file://` untuk instalasi.

## 3. Pasang dari Chrome Android

1. Buka **alamat GitHub Pages** tadi langsung di **Chrome Android** terbaru—bukan browser di dalam aplikasi chat.
2. Pada kunjungan pertama, tunggu panduan tampil dan status berubah dari **“Menyiapkan offline (~15 MB)”** menjadi **“Siap offline”**. Biarkan tab terbuka sampai selesai; koneksi awal mengunduh HTML dan menyimpan salinannya.
3. Ketuk **Instal aplikasi** jika tombol tersedia. Jika belum muncul, buka menu Chrome **⋮ → Instal aplikasi** atau **Tambahkan ke layar utama → Instal**; tulisan menu bisa berbeda menurut versi Chrome/perangkat. Kunjungan/interaksi awal mungkin diperlukan agar Chrome menawarkan instalasi.
4. Ikuti konfirmasi Chrome. Ikon **Novus Guide** akan muncul di layar utama/daftar aplikasi. Buka dari ikon untuk tampilan mandiri tanpa address bar.
5. Setelah status **Siap offline**, coba aktifkan mode pesawat, tutup dan buka aplikasi lagi. Pencarian item, monster, drop, dan peta yang tertanam tetap dapat dipakai.

Ini **PWA**, bukan APK native. Distribusi/fitur instalasi ditangani Chrome dan Android; tombol pemasangan bisa berbeda menurut kebijakan browser. Paket menyediakan manifest, ikon, HTTPS melalui Pages, dan service worker untuk instalasi/offline.

## 4. Pembaruan

- Versi aplikasi disimpan sebagai satu cache rilis. Versi baru diunduh lengkap sebelum dinyatakan siap; pembaruan gagal tidak sengaja menghapus rilis lama.
- Ketika rilis baru sudah siap, muncul tombol **Perbarui**. Ketuk saat aman: halaman dimuat ulang dan filter/peta yang sedang dibuka akan direset. Jika semua jendela versi lama ditutup, pembaruan juga dapat aktif pada pembukaan berikutnya.
- **Untuk merilis konten baru, buat paket PWA baru**, lalu unggah seluruh isinya ke repository yang sama. Jangan hanya mengganti `index.html` sementara `sw.js` masih memakai versi cache lama. `sw.js` harus dibuat ulang dengan identitas rilis baru.
- Untuk perubahan kecil manual: ganti `VERSION` di `sw.js` dengan nilai baru yang unik, lalu unggah semua berkas yang berubah bersama-sama. Pastikan deployment berhasil sebelum menguji.
- Pembaruan membutuhkan internet. Versi terpasang tetap memakai data lama saat offline.

## 5. Bila ada masalah

- **404:** pastikan `index.html` berada di root branch yang dipilih Pages; periksa URL dan hasil deployment.
- **Tidak ada menu instalasi:** gunakan HTTPS Pages di Chrome Android terbaru, tunggu selesai, interaksi sebentar, dan pastikan belum terpasang. Jangan memakai incognito, browser chat, atau halaman repository.
- **Status offline tidak selesai:** periksa koneksi dan ruang penyimpanan, lalu muat ulang. Aplikasi memerlukan sekitar 15 MB file rilis, tetapi penggunaan browser sebenarnya bisa lebih besar saat decoding/pembaruan.
- **Ikon/gambar hilang setelah upload:** pastikan seluruh folder `icons` ikut diunggah; nama berkas case-sensitive. Gambar game sendiri sudah tertanam di HTML.
- **Masih versi lama:** buka saat online, lalu gunakan Perbarui bila tersedia. Hindari menghapus data situs kecuali perlu—penghapusan menghilangkan cache offline dan harus mengunduh lagi.
- **Offline hilang setelah lama tidak dipakai:** Android/Chrome bisa menghapus penyimpanan situs karena ruang rendah, penghapusan data browser, atau kebijakan perangkat. Buka lagi saat online untuk menyimpan ulang. Instalasi bukan jaminan cache permanen.
- Membuka HTML lama secara lokal tetap bisa menampilkan panduan, tetapi **tidak** memasang PWA. Gunakan URL Pages.

## Sumber & batasan

- Isi berdasarkan `PANDUAN_RF_ONLINE.html`, revisi label armor konsisten. Tidak mengubah statistik, persyaratan PT, grade, drop, atau spawn.
- Nama asli tetap dapat dicari. Jenis armor berasal dari persyaratan PT; yang tidak tercatat tidak ditebak.
- 159 entri memakai ikon referensi kode sama; 325 entri masih diberi label ikon belum tersedia. Model custom dapat berbeda.
- Tidak ada analytics, login, atau unggahan data karakter. Tidak ada koneksi ke server game. Permintaan jaringan aplikasi hanya ke berkas statis rilis pada origin Pages yang sama; gambar/game data tidak diambil dari situs referensi saat dipakai.
- Ikon aplikasi geometris N dibuat untuk paket ini, bukan logo resmi game. Panduan komunitas, tidak menyatakan afiliasi resmi.

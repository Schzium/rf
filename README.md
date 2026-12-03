# RF DB — siap unggah ke GitHub Pages

Aplikasi RF Online berbahasa **English**, bernama **RF DB**, dengan ikon `rf_black.ico` yang kamu berikan. Menu langsung **Items · Monsters · Maps**, tanpa banner sambutan. Bisa dipasang dari Chrome Android dan dipakai offline setelah unduhan pertama selesai.

## Upload: sekarang TIDAK ADA folder icons

1. Ekstrak `RF_DB_PWA_GITHUB.zip`.
2. Buka repository GitHub → **Add file → Upload files**.
3. Pilih **semua file hasil ekstrak sekaligus**, lalu unggah dan **Commit changes**.
4. Semua file sudah sejajar: `index.html`, `manifest.webmanifest`, `sw.js`, `app-install.js`, `app-install.css`, `english-ui.js`, `favicon.ico`, `icon-192.png`, `icon-512.png`, `maskable-512.png`, `apple-touch-icon.png`, `README.md`, dan `RELEASE.json`. `.nojekyll` opsional jika tidak terlihat pada pemilih file.
5. `index.html` harus langsung di root repository. Jangan unggah ZIP saja, dan jangan membungkus semua file di dalam folder tambahan.

Jika sebelumnya sudah mengunggah paket Novus Guide, unggah paket ini ke **repository dan lokasi yang sama**, pilih mengganti file dengan nama yang sama, lalu commit. Folder `icons` lama boleh dibiarkan; RF DB tidak menggunakannya lagi. Tidak perlu menghapus isi repository atau data aplikasi untuk memperbarui.

## GitHub Pages

- Repository → **Settings → Pages**.
- Pilih **Deploy from a branch → main → /(root) → Save**. Jika nama branch-mu berbeda, pilih branch tempat file diunggah.
- Tunggu deployment berhasil, kemudian buka URL HTTPS yang ditampilkan Pages, biasanya `https://USERNAME.github.io/NAMA-REPO/`.
- Gunakan alamat **Pages**, bukan halaman `github.com/.../blob/` atau tombol Raw.
- Nama repository tidak harus `rf-db`; semua alamat file bersifat relatif dan mendukung subfolder Pages.
- Repo public paling sederhana untuk Pages gratis. Pages dari repo private bergantung paket akun.

> Repository/Pages publik membuat data panduan, statistik dan drop dapat diakses siapa pun. Paket ini tidak membawa kredensial, database server, file recovery, atau data karakter. Jangan menambahkan berkas rahasia/server ke repository.

## Pasang di Chrome Android

1. Buka URL **HTTPS Pages** lewat Chrome Android terbaru, bukan browser di dalam aplikasi chat dan bukan mode incognito.
2. Tunggu tulisan **Offline ready**. Unduhan awal sekitar 15 MB; penggunaan penyimpanan browser bisa lebih besar saat decoding atau pembaruan.
3. Ketuk **Install app** bila tersedia. Alternatif: menu Chrome **⋮ → Instal aplikasi / Install app**, atau **Tambahkan ke layar utama → Instal**, tergantung versi Chrome.
4. Ikuti konfirmasi. Aplikasi bernama **RF DB** akan memakai ikon RF Online dari file milikmu.
5. Setelah siap offline, coba buka dari ikon saat mode pesawat. Pencarian, detail item/drop, dan peta memakai data yang sudah tertanam.

Ini **PWA**, bukan APK/Play Store. Penawaran instalasi bergantung Chrome/perangkat dan dapat membutuhkan kunjungan/interaksi awal. Uji pemasangan akhir dilakukan pada HP-mu setelah Pages aktif.

## Memperbarui versi yang sudah terpasang

- Buka aplikasi saat online. Jika muncul **Update**, ketuk saat aman; halaman dimuat ulang dan filter/peta saat ini direset.
- Rilis baru diunduh lengkap sebelum aktif. Jika gagal mengunduh, cache rilis lama tidak dihapus oleh proses instalasi yang gagal.
- Jika semua jendela lama ditutup, pembaruan yang siap dapat aktif pada pembukaan berikutnya.
- Identitas PWA dan scope tetap relatif, sehingga pembaruan bekerja pada URL repo lama. Nama/ikon di launcher Android bisa membutuhkan waktu mengikuti pembaruan Chrome/OS. Jika situs sudah RF DB tetapi launcher masih memakai nama/ikon lama, tutup/buka lagi; reinstall melalui Chrome bisa diperlukan, lalu tunggu offline-ready kembali.
- Untuk rilis data berikutnya, buat ulang paket beserta `sw.js` dan unggah seluruh file. Jangan mengganti `index.html` saja tanpa mengganti identitas VERSION di service worker.

## Batasan & sumber

- Data GoMMO tertanam **tidak diubah**: 50.664 item, 1.317 monster, 31 map; grade/PT/drop/spawn sama dengan revisi sebelumnya.
- English adalah lapisan tampilan. Nilai filter internal, nama asli sumber, kode item/monster/map dan angka tetap utuh. Nama item/map sebagai proper name tidak dikarang ulang. Pencarian juga menerima label jenis item dalam English.
- Jenis armor berasal dari persyaratan PT; entri tanpa catatan tetap **Not recorded**, bukan ditebak dari nama.
- 159 entri memakai ikon referensi kode yang sama; 325 entri belum punya ikon terverifikasi. Gambar custom bisa berbeda.
- Ikon aplikasi memakai sumber ICO yang diberikan (resolusi maksimum 256×256). Ukuran 512 merupakan hasil resize, bukan klaim aset sumber 512. Varian maskable diberi ruang aman agar logo tidak terpotong.
- Tidak ada analytics, login atau koneksi ke server game. Seluruh aset runtime berasal dari origin Pages yang sama; data/gambar game sudah tertanam.
- Cache tidak permanen: Android/Chrome dapat menghapusnya karena ruang rendah atau penghapusan data browser. Buka saat online untuk menyimpan kembali.

## Masalah umum

- **404:** cek URL Pages, deployment, branch dan posisi `index.html` di root.
- **Ikon tidak muncul:** pastikan semua PNG dan `favicon.ico` berada sejajar dengan `index.html`, nama huruf besar/kecil sama.
- **English tidak tampil:** pastikan `english-ui.js` ikut diunggah; gunakan Update setelah deployment selesai.
- **Belum siap offline:** periksa koneksi/ruang kosong lalu reload; tunggu status Offline ready sebelum menutup tab.
- **Menu instalasi tidak ada:** pastikan HTTPS Pages, Chrome Android terbaru, bukan incognito/browser chat, dan aplikasi belum terpasang.

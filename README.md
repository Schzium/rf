# Class — PT guide for the selected class

- Click a promotion class (for example Striker) and its own PT guide appears inside that class detail, directly after the class route and before the skills. Selecting another class immediately changes the guide. No added Show/Hide/View/Select action buttons on the cards.
- First: all five standard PT ceilings together, with selected class and character level in the heading. Striker ARS1 resolves through m_nClass1 to the Ranger table: Shield60 at character Lv66, NOT99. The actual same-family route is Ranger -> Gunner -> Striker. Where the source permits two Lv30 parents, a route selector names the selected parent.
- Second: choose a level-up step, starting at Base Lv1 -> Base Lv2. All five PT types show cap BEFORE -> AFTER (+n) and training EXP to fill newly opened PT, assuming the previous cap was full. These are not free points; promotion reward EXP is excluded.
- Third: choose the PT to train. The table lists each PT n -> n+1 and its EXP cost, stopping at the selected class ceiling. For Striker Shield this ends59->60; it never advertises61–99 as usable.
- Starting-class guide stops before its source first-promotion level (normally29); select a promoted class to see the full standard path through66. This is a guide boundary, not a claim that a player is forced to promote or cannot stay in the base class.
- IMPORTANT: source cap tables are family-level, not separate bespoke caps per promotion. The selected class uses its verified family table. PT release, cross-class paths, server overrides and current character state are not inferred. Generic unrelated Skill/Force/crafting curves were removed from this player guide; all audited numeric curves remain in source data.
- Sources: original nine GoMMO job tables, retained uploads/rf2232-pt-cap-reference.json in archive/workspace-evidence.tar.xz, and checked numeric routines. No gameplay data or game server/PT operations changed. pt-math-audit.json remains7681checks PASS.
- Implementation: jobs.js passes the selected class record into pt-progression.js; build_rf_db.py bundles it in cached jobs.js. Source mapping audit class-pt-guide-audit.json; browser harness rf-pwa-preview/rf-class-pt-guide-checks.html?demo.

# RF DB — Simple ammo, compact titles, original Map/Monster/Class interactions

- Ammo is one short family label, e.g. Bow, Beam Bow, Launcher, Faust Launcher. Special Ammo is simply Purse Charger. No ammunition lists, counts or expanders.
- ItemInfo titles use a normal 16px font and at most two lines, not the previous oversized heading. The full displayed name remains accessible via title/aria-label.
- 3,954 redundant Type-C weapon level suffixes, e.g. Cannon(25), are removed from displayed names in catalogue and ItemInfo. This suffix equals Required Level25 in the source, which remains in the Required Level row. Original raw names/codes are unchanged and available with the Source Show button. Accessory and Leon variant numbers are not stripped.
- Only catalogue Item cards use a separate View button; their name/image/card remains inert. Maps and Monsters use their original clickable cards/rows, including map legend and nested loot entries: no added Show/Hide/View buttons. Item source/acquisition/condition disclosures retain their explicit controls.
- Class portraits and promotion cards are directly clickable as before; no added Select/View buttons. Race tabs, filters, map toolbar, exact square map markers, map blank-click close and double-click reset retain original interactions. Item-dialog blank backdrops remain inert. Keyboard Escape is retained.
- One shared aligned ItemInfo table, all source stats/effects/PT/drops, complete linked Force data, real artwork, and the offline/update mechanism are preserved.

# RF DB — Reference ItemInfo layout

- ItemInfo follows the supplied RFDatabase screenshot: icon left of the title; one continuous label/value table; Special Effects, Upgrade and Trade in the same table; [Description] below it.
- Every label ends at the same horizontal position and every value starts at the same horizontal position, including Ammo and Special Effects. There are no separately sized header/equipment/stats grids.
- Ability names appear only in the item name. Special Effects use concise actual effects such as Increase maximum HP/FP by 5% and Increase moving speed by 1.00. No repeated Advanced Strength/Wind/Sharp prefix, Equipment effects heading, Stats & requirements heading, or explanatory filler.
- Ammo and Special Ammo use the source compatibility markers and exact ammunition records. The row shows only its simple source-derived weapon/ammo family (for example Bow, Beam Bow, Launcher or Faust Launcher), not individual ammunition names or variant counts. No public ammunition balance imported.
- Original name/code/grade and acquisition remain available in disclosures. Complete linked Force data and all per-item effects/penalties are preserved. Set-tier definitions remain unavailable, not invented.

# RF DB — Equipment ability explanations, all grades

- Audited 46,832 equipment records across every source grade (0–9), not only Type C: weapons, all five armor slots, shields, rings, amulets, cloaks/boosters, siege kits and named MAU components.
- 98,050 nonzero effect slots explained on 45,040 equipment records. Sharp, Wind, Fine, Smart, Strong, Solid, Strength, Advanced Strength, Vampire, Guardian, Protection, Saving, Grand, Endurance and Anti Sharp show actual per-item values and meanings. Intrinsic Force-armor/launcher-armor bonuses, Leon trade-offs and negative shield dodge values are included.
- Numeric amounts come only from each exact source record. Rates use percentages; additive bonuses remain points/source units; delays are converted from milliseconds to seconds. No generic server balance amounts are copied.
- These are **Equipment effects**, not fabricated item descriptions. No At a glance or stat-summary paragraphs were restored. Main and nested-drop details retain right-aligned labels, left-aligned values.
- **Known gap:** the export does not include the set-tier definition table. Set/PvP items show their own effects and an explicit set-bonus limitation, not fabricated thresholds or always-active full-set benefits.

# RF DB — ItemInfo rows and descriptions

- Tidak ada At a glance atau paragraf buatan yang menulis ulang statistik. Deskripsi item hanya memakai teks referensi yang cocok atau deskripsi skill Force yang ditautkan.
- Statistik tetap berupa baris dua kolom: label rata kanan, nilai rata kiri, termasuk dalam detail item dari drop monster. Tujuan scroll/tiket tetap pada baris Destination.
- Jika deskripsi belum diketahui, hanya catatan singkat; tidak diklaim bahwa semua item sudah memiliki deskripsi lengkap.

## Koreksi tooltip satu panel

- Satu bingkai luar; bingkai kartu item di dalam modal dihapus.
- Force core menampilkan satu penjelasan dari skill GoMMO yang ditautkan, bukan pesan deskripsi kosong di atas penjelasan yang sudah tersedia.
- Nama item dan nama Force tetap ditampilkan sesuai sumber walau berbeda, contoh Acuity → Celerity. Ikon item hanya sekali.
- Biaya FP/HP/SP, delay/durasi, informasi item dan sumber drop tetap tersedia. Tampilan detail utama dan drop memakai komponen yang sama.

# RF DB — Detailed data & modern dimensional UI

Paket ini mempertahankan seluruh data sumber GoMMO sambil memperluas detail yang ditampilkan dan menambahkan deskripsi referensi yang dapat dicocokkan. **Tidak diklaim bahwa setiap item custom atau record internal memiliki narasi lengkap di sumber publik.** Jumlah cakupan sebenarnya tercatat di `DESCRIPTION_COVERAGE.json` dan per record di `DESCRIPTION_COVERAGE.csv`.

## Yang berubah di revisi ini

- CSS baru: panel putih, emas champagne, dan hitam karbon, kartu berlapis, bayangan lembut, tombol timbul/tekan, serta detail yang lebih rapi. Tidak ada font/CDN wajib atau model 3D berat; tampilan tetap offline dan mendukung reduced motion.
- Detail tambahan diterapkan pada **semua kategori item, monster, map, dan Class**; bukan hanya halaman Class. Tidak ada statistik publik yang disalin ke nilai GoMMO.
- Deskripsi item dicocokkan dengan nama Inggris/localization sumber yang tepat. Sumber dan statusnya terlihat; kutipan panjang dipotong sebagai excerpt dengan tautan ke referensi aslinya. Deskripsi pendek dari sumber tidak dipanjangkan dengan filler.
- Sumber drop item ditampilkan balik di dalam detail item, memakai hubungan loot GoMMO yang sama. Jika definisi drop tidak unik, link dibedakan sebagai link kode, bukan klaim varian equipment tertentu. Sumber drop dapat disaring dan dipaginasi tanpa keluar dari detail.
- **76 Force core** tetap memakai ikon inventory bulat asli, sekarang juga membuka **Force yang ditautkan oleh data GoMMO**, lengkap dengan penjelasan dan data skill yang tersedia.
- Komponen MAU memiliki detail tambahan pertahanan/serangan/mastery jika nilainya memang ada pada record. Placeholder tetap tersembunyi hanya pada katalog; komponen bernama yang tidak punya ikon tetap tersedia.
- Monster mendapat detail tambahan interval serangan, kecepatan gerak, pemulihan HP, serta child monster jika tercatat. Tidak ada tebakan aggressive/race/dodge dari indeks yang belum terpetakan. Info yang sama tetap ada pada katalog, legenda dan popup lokal peta.
- Map memperoleh deskripsi referensi jika **kode file map dan identitasnya cocok**. Dungeon03/04 dipisahkan sebagai referensi keluarga file yang dipakai beberapa instance; tidak dipilih satu boss/varian sembarangan. Kode Cora yang dipakai untuk beberapa lokasi publik tidak diberi narasi tertentu. Panel juga memuat jumlah tipe monster, jumlah titik spawn dan rentang level yang tercatat di GoMMO. Rentang level yang tercatat bukan rekomendasi level/izin masuk dari situs publik. Map internal tanpa cerita yang cocok ditandai apa adanya.
- **49 kelas promosi** memperoleh uraian peran dari referensi wiki. Biaya HP/FP/SP, cast delay, dan durasi skill per level (bila efek aktif memiliki data durasi) ditampilkan dari GoMMO. Contoh: Howl tetap memakai durasi server 120 detik, bukan 1.080 detik dari versi publik.
- Skill tetap di dalam kelas yang diklik; tidak mengembalikan menu kategori/library skill terpisah. Tidak ada auto-select job, panel raw, tombol !, atau angka efek yang ditebak.
- Enam catatan Siege kit lama yang berisi asumsi aturan klasik tidak lagi ditampilkan sebagai aturan server. Record sumber tidak diedit; penjelasan pengganti hanya dipakai jika ada referensi yang cocok.

## Batas kelengkapan yang sengaja diperlihatkan

Export yang tersedia menyimpan nama, kode, nilai, flag dan hubungan data, tetapi bukan kumpulan seluruh teks tooltip client. Situs publik juga tidak memiliki setiap varian custom GoMMO. Karena itu panel yang tidak punya narasi cocok akan menyatakan kekurangannya—bukan diberi paragraf generik atau efek karangan. Beberapa efek numerik yang makna indeksnya belum terverifikasi tetap ditandai belum diterjemahkan. **Cakupan record dan detail terstruktur tidak sama dengan narasi 100% lengkap.**

Buka `DESCRIPTION_COVERAGE.json` untuk angka aktual paket ini. CSV memuat status tiap record, referensi dan cara pencocokan. Kedua file audit tidak menjadi menu developer di aplikasi.

---

## Upload: sekarang TIDAK ADA folder icons

1. Ekstrak `RF_DB_CLASS_PT_GUIDE.zip`.
2. Buka repository GitHub → **Add file → Upload files**.
3. Pilih **semua file hasil ekstrak sekaligus**, lalu unggah dan **Commit changes**.
4. Semua file sudah sejajar: `index.html`, `manifest.webmanifest`, `sw.js`, `app-install.js`, `app-install.css`, `english-ui.js`, `jobs.js`, `jobs-data.js`, `jobs-art.js`, `favicon.ico`, `icon-192.png`, `icon-512.png`, `maskable-512.png`, `apple-touch-icon.png`, `README.md`, dan `RELEASE.json`, dan `ITEM_AUDIT.csv`, `ITEM_IMAGE_AUDIT.csv`, `ITEM_IMAGE_ISSUES.csv`. `.nojekyll` opsional jika tidak terlihat pada pemilih file.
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
2. Tunggu tulisan **Offline ready**. Kunjungan awal mengunduh data dan artwork offline; penggunaan penyimpanan browser bisa lebih besar saat decoding atau pembaruan.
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

## Revisi mobile / audit terbaru

### Nama item — semua kategori diperiksa

- 50.664 item dalam 11 kategori diaudit. Ada 70 nama yang mengandung tanda tanya dari kolom lokalisasi sumber.
- **57 nama dipulihkan** dari `m_NameTag_5` record GoMMO yang sama, termasuk **51 ammo Event**. Contoh `??? Acid Grenade` menjadi **Event Acid Grenade**, bukan Acid Grenade biasa.
- **5 nama parsial** mempertahankan kata sumber yang masih terbaca, tanpa mengarang bagian yang hilang.
- **8 record tidak punya nama English utuh**: UI menulis **Name unavailable · [jenis]**, bukan menampilkan deretan tanda tanya atau menebak nama.
- Semua nama asli tetap tersimpan dan dapat dicari/dibuka di Original source name, termasuk asal nama pengganti. Identitas, varian, statistik, PT, grade dan data drop tidak berubah.
- Audit gambar lanjutan menemukan bahwa file ada belum tentu berisi gambar item. Hasil lengkap terbaru ada pada bagian audit gambar di bawah dan CSV yang disertakan.

### MAU dan Force core — revisi tampilan pemain

- **329 komponen MAU bernama Temporary/bernomor disembunyikan** dari katalog. Ini filter tampilan saja, bukan menonaktifkan item di server atau menghapus record sumber.
- Katalog MAU sekarang **163 entri bernama**. Sebanyak 19 belum punya artwork terverifikasi; entri valid ini tetap tersedia, tidak ikut dibuang hanya karena ikon kosong.
- **76 Force core valid semuanya memakai gambar inventory bulat asli sesuai kode item.** Bukan gambar skill kotak yang dipotong dengan CSS. Sebanyak 18 record sumber bernama `Not Available` disembunyikan.
- Total katalog pemain **50.317 item**, sedangkan seluruh **50.664 record asli tetap tersimpan**. Ada 347 placeholder yang tidak muncul di daftar pemain.
- **54 entri kepala/badan MAU** tetap memakai koreksi sprite dari revisi sebelumnya. Halaman lengan/kaki/shoulder/back tidak ditukar.
- Audit isi gambar tetap menolak 119 file literal Default/NO IMAGE. Kini ada **125 entri terlihat tanpa gambar terverifikasi**, bukan 444 gap yang semuanya ditampilkan. Audit mentah masih mencatat 444 gap termasuk placeholder tersembunyi.
- **3.952 file gambar** diperiksa/decode. `ITEM_IMAGE_AUDIT.csv` mencatat seluruh 50.664 record termasuk kolom visibility; `ITEM_IMAGE_ISSUES.csv` mencatat semua gap, termasuk placeholder tersembunyi.
- Tidak ada statistik, grade, PT, monster, map, spawn, atau nilai drop yang diganti. Drop yang benar-benar menunjuk sebuah record sumber tetap dipertahankan, meskipun record itu disembunyikan dari katalog biasa.

### Map / monster

- Atlas/legend memakai permukaan terang dengan nama gelap. Popup monster tetap gelap dengan nama terang eksplisit. Bukan lagi teks hitam di latar hitam.
- Marker, legenda nama di kiri/level-swatch kanan, exact hit, popup lokal dan tooltip nested drop tetap dipertahankan.

### Class — alur promosi dan skill dalam satu tempat

- Menu cukup **Class**. Tidak ada lagi menu bernama Class & Jobs atau pilihan katalog skill terpisah.
- Urutan **bangsa → gambar kelas awal → promosi Lv.30 → promosi Lv.40**. Dua tahap promosi memiliki kolom dan label terpisah, dengan panah per cabang berdasarkan tautan GoMMO.
- Job yang memiliki dua jalur masuk muncul pada kedua cabang; bukan koneksi yang ditebak dari wiki. Nama kelas tetap mengikuti sumber GoMMO.
- **Klik kelas promosi untuk membuka skill kelas itu di bawah pohon**, lalu tampilan bergeser ke bagian skill. Tidak otomatis memenuhi halaman dengan skill sebelum dipilih.
- **137 slot skill langsung / 120 skill unik** tetap memiliki penjelasan. Rilis ini memakai deskripsi halaman skill yang lebih lengkap ketika cocok; ringkasan yang sudah direview tetap menjadi fallback untuk nama/versi yang tidak cocok. Deskripsi ditandai sebagai **referensi publik**, tidak diklaim identik dengan efek GoMMO.
- Rujukan: RF Online Wiki untuk Accretia/Bellato/Cora. Laboring Breath menggunakan referensi nama yang tepat karena wiki menampilkan Magnetic Net sebagai penggantinya; tidak disamakan.
- Angka biaya HP/FP/SP berasal dari GoMMO; persentase, cooldown, dan angka efek wiki tidak dimasukkan sebagai angka server.
- Skill pasif tetap muncul dan ditandai Passive. Tombol !, panel raw/teknis, expander kosong, serta ikon kategori buatan tetap tidak ada.
- Deskripsi dan gambar tertanam/offline. Membuka tautan referensi web tentu memerlukan koneksi.

### Upload dan update

Upload **seluruh 24 file flat**, termasuk `detail-data.js`, `detail-ui.js`, `jobs-data.js`, `jobs-art.js`, `jobs.js`, CSS dan `sw.js`. Jangan unggah ZIP langsung atau mengganti index saja. Setelah deployment Pages berhasil, buka aplikasi HP saat online → **Update** → tunggu **Offline ready**. Menaruh ZIP di Drive belum mengubah situs GitHub/HP. Jika Update belum muncul, tekan **Check updates**. Bila masih belum muncul, tutup aplikasi dan semua tab situs yang sama, lalu buka lagi saat online. Tidak perlu menghapus aplikasi atau data browser terlebih dahulu.

## Batasan & sumber

- Data GoMMO tertanam **tidak diubah**: 50.664 item, 1.317 monster, 31 map; grade/PT/drop/spawn sama dengan revisi sebelumnya.
- English adalah lapisan tampilan. Nilai filter internal, nama asli sumber, kode item/monster/map dan angka tetap utuh. Nama item/map sebagai proper name tidak dikarang ulang. Pencarian juga menerima label jenis item dalam English.
- Jenis armor berasal dari persyaratan PT; entri tanpa catatan tetap **Not recorded**, bukan ditebak dari nama.
- Setelah file placeholder ditolak, **128 entri** masih memakai gambar referensi kode yang benar-benar berisi artwork. **444 entri** belum punya gambar terverifikasi. Gambar custom bisa berbeda.
- Ikon aplikasi memakai sumber ICO yang diberikan (resolusi maksimum 256×256). Ukuran 512 merupakan hasil resize, bukan klaim aset sumber 512. Varian maskable diberi ruang aman agar logo tidak terpotong.
- Tidak ada analytics, login atau koneksi ke server game. Seluruh aset runtime berasal dari origin Pages yang sama; data/gambar game sudah tertanam.
- Cache tidak permanen: Android/Chrome dapat menghapusnya karena ruang rendah atau penghapusan data browser. Buka saat online untuk menyimpan kembali.

## Masalah umum

- **404:** cek URL Pages, deployment, branch dan posisi `index.html` di root.
- **Ikon tidak muncul:** pastikan semua PNG dan `favicon.ico` berada sejajar dengan `index.html`, nama huruf besar/kecil sama.
- **English tidak tampil:** pastikan `english-ui.js` ikut diunggah; gunakan Update setelah deployment selesai.
- **Belum siap offline:** periksa koneksi/ruang kosong lalu reload; tunggu status Offline ready sebelum menutup tab.
- **Menu instalasi tidak ada:** pastikan HTTPS Pages, Chrome Android terbaru, bukan incognito/browser chat, dan aplikasi belum terpasang.

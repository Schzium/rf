/* English presentation only. GoMMO names, codes, source text, data and select values stay unchanged. */
(()=>{'use strict';
const T={
'Perlengkapan':'Items','Monster':'Monsters','Peta dunia':'Maps','Atlas Novus':'Maps','Panduan':'Help','Jenis panduan':'Database sections','Daftar panduan':'Database results',
'Cari nama atau kode. Saring kategori, jenis, grade, bangsa, dan level.':'Search items by name or code.','Kenali lawanmu. Periksa HP dan tempat mereka muncul.':'Browse monsters and spawn locations.','Pilih wilayah. Sentuh titik untuk detail monster tanpa meninggalkan peta.':'Choose a map to view monster spawns.',
'KATEGORI':'CATEGORY','JENIS ITEM':'ITEM TYPE','GRADE ITEM':'ITEM GRADE','BANGSA':'RACE','LEVEL ITEM':'ITEM LEVEL','LEVEL MONSTER':'MONSTER LEVEL','URUTKAN':'SORT BY','MONSTER TANPA LOKASI SPAWN':'MONSTERS WITHOUT SPAWN DATA','MAP TANPA LEVEL MONSTER':'MAPS WITHOUT MONSTER LEVELS',
'Semua':'All','Semua kategori':'All categories','Semua jenis':'All types','Semua grade':'All grades','Semua bangsa':'All races','Semua monster':'All monsters','Sembunyikan (Hide)':'Hide','Tampilkan (Show)':'Show',
'Senjata':'Weapons','Perisai':'Shields','Aksesori':'Accessories','Amunisi':'Ammunition','Material':'Materials','Komponen MAU':'MAU components','Tiket & portal':'Tickets & portals','Alat & lainnya':'Tools & other','Consumable':'Consumables',
'Helm':'Helmet','Baju':'Upper armor','Celana':'Lower armor','Sarung tangan':'Gloves','Sepatu':'Boots','Anting / amulet':'Earring / amulet','Cincin':'Ring','Booster / jubah':'Booster / cloak','Alat crafting':'Crafting tool','Bahan crafting':'Crafting material','Baterai alat tambang':'Mining battery','Item event':'Event item','Item lainnya':'Other item','Item pemulihan':'Recovery item','Item peta':'Map item','Kembang api':'Firework','Kotak hadiah':'Gift box','Kupon':'Coupon','Material monster':'Monster material','Peluru':'Ammunition','Peluru MAU':'MAU ammunition','Pemanggil NPC':'NPC summon','Sarung tangan':'Gloves','Scroll teleport':'Teleport scroll','Tas':'Bag','Tiket':'Ticket',
'Level terendah':'Level: low to high','Level tertinggi':'Level: high to low','Nama A–Z':'Name: A–Z','Serangan tertinggi':'Highest attack','Pertahanan tertinggi':'Highest defense','HP tertinggi':'Highest HP','Level minimum':'Minimum level','Level maksimum':'Maximum level','Terapkan filter':'Apply filters','Atur ulang filter':'Reset filters','Hapus filter':'Clear filters','Cari nama':'Search by name or code','Cari nama atau kode item…':'Search items by name or code…','Cari nama atau kode map…':'Search maps by name or code…','Cari nama, kode monster, atau map…':'Search monsters, codes or maps…',
'Menyiapkan panduan bermain…':'Loading RF DB…','Data ringkas dibuka di perangkatmu, tanpa internet.':'Opening the database on your device.','Memuat…':'Loading…','Tidak ada hasil yang cocok.':'No matching results.','Coba nama lain atau perluas rentang level dan pilihan bangsa.':'Try another name or broaden the filters.','← Sebelumnya':'← Previous','Berikutnya →':'Next →','Level minimum tidak boleh melebihi level maksimum.':'Minimum level must not exceed maximum level.','Panduan belum dapat dibuka':'Unable to open RF DB','Gunakan Chrome, Edge, atau Firefox versi terbaru untuk membuka panduan offline ini.':'Use a current version of Chrome, Edge or Firefox to open RF DB.',
'Jenis armor':'Armor type','Jarak dekat':'Melee','Jarak jauh':'Ranged','Belum tercatat':'Not recorded','Belum tercantum':'Not recorded','Level tidak tercantum':'Level not recorded','Bangsa':'Race','Serangan dasar':'Base attack','Pertahanan dasar':'Base defense','Jenis':'Type','Bonus':'Bonus','Statistik & syarat':'Stats & requirements','Lihat →':'View →','Statistik, lokasi & drop':'Stats, spawns & drops','Lokasi':'Location','Spawn belum tercatat':'Spawn not recorded','Monster · klik untuk show/hide info':'Monster · use Show for details','Monster · lihat lokasi berburu':'Monster · view spawns','Map · lihat monster di area':'Map · view monster spawns','Peta & daftar monster':'Map & monsters','Jenis monster':'Monster types','Level monster':'Monster level','HP & lokasi spawn':'HP & spawns',
'Nama asli sumber':'Original source name','Kode item GoMMO':'Item code','Kode item':'Item code','Tanpa batas':'Unlimited','Belum diterjemahkan':'Not translated','Jual NPC':'NPC sell','DATA DASAR GOMMO · TANPA BONUS KARAKTER':'Base item values','Ikon referensi berdasarkan kode item yang sama; model custom server bisa berbeda.':'Reference icon matched by exact item code; custom server models may differ.','Ikon belum tersedia':'Icon unavailable','Ikon belum tersedia; ilustrasi kategori':'Icon unavailable; category symbol','Ilustrasi kategori; gambar item belum tersedia':'Category symbol; item icon unavailable','Definisi item ini belum ada dalam ekspor GoMMO; statistik tidak ditebak.':'Item stats are not available.','Definisi ditandai tidak aktif dalam data item.':'This item definition is marked inactive.','Kecepatan gerak':'Movement speed',
'Informasi monster':'Monster info','Serangan':'Attack','Pertahanan':'Defense','Ketahanan elemen':'Elemental resistance','Api':'Fire','Air':'Water','Tanah':'Soil','Angin':'Wind','Lokasi spawn':'Spawn locations','Lokasi spawn belum tercatat dalam ekspor GoMMO.':'Spawn locations not available.','Lokasi spawn monster ini belum tercatat dalam ekspor server.':'No spawn locations recorded for this monster.','Map belum dikenal':'Unknown map','Lihat peta →':'View map →','Gambar monster ini belum tersedia; ikon di atas adalah simbol kategori.':'Monster portrait unavailable; a category symbol is shown.','Gambar monster ini belum tersedia; simbol kategori':'Monster portrait unavailable; category symbol','Gambar referensi monster ini belum tersedia; ilustrasi kategori':'Reference portrait unavailable; category symbol',
'Drop monster · GoMMO':'Monster drops','Loot normal':'Normal loot','Bukan jumlah item yang jatuh sekali kill. Klik item untuk membuka info.':'Possible outcomes, not items dropped per kill. Use View for item details.','Peluang tiap baris: mendapat ≥1 buah item tersebut per kill · rate 1×. Sebelum penalti level, premium, bonus, dan perubahan rate/event aktif.':'Each chance means at least one of that item per kill at 1× rate, before level penalties, premium, bonuses or active rate/event changes.','Cari drop…':'Search drops…','Cari item drop monster':'Search monster drops','Halaman drop sebelumnya':'Previous drops page','Halaman drop berikutnya':'Next drops page','Definisi item belum ada di ekspor':'Item stats unavailable','Kode memiliki beberapa definisi item':'Exact item variant uncertain','Definisi ditandai tidak aktif di data item':'Item definition marked inactive','Definisi belum pasti':'Uncertain definition','Belum pasti':'Unknown','Keanggotaan item pada pool belum dapat diverifikasi.':'Item membership in this pool could not be verified.','Peluang dasar mendapat minimal satu item ini dalam satu kill, bukan peluang per slot.':'Base chance of at least one of this item per kill, not a per-slot chance.','Tidak ada item yang cocok.':'No matching items.','Tidak ada pool drop normal aktif untuk monster ini dalam ekspor GoMMO.':'No normal drops are listed for this monster.','Tidak ditemukan tabel drop normal untuk kode monster ini dalam ekspor GoMMO.':'No confirmed monster drops.','Terpisah dari drop normal. Syarat aktif dan arti angka rate event belum terverifikasi; peluang tidak ditebak.':'Separate from normal loot. Event conditions and raw rate semantics are unverified; chances are not guessed.','Monster ini juga memiliki konfigurasi event. Aturan serta tambahan drop event belum terverifikasi.':'This monster also has event loot configuration. Event rules and additional drops are unverified.',
'Peta spawn interaktif':'Interactive spawn map','Pilih peta spawn':'Select spawn map','Pilih monster di peta':'Select monster on map','Warna setiap jenis monster':'Monster species colors','Peta monster. Klik titik berwarna untuk membuka popup detail tanpa pindah peta.':'Monster map. Tap a colored square for details without leaving the map.','Tampilkan atau sembunyikan grid peta':'Show or hide map grid','Perkecil peta':'Zoom out','Perbesar peta':'Zoom in','Tutup popup monster':'Close monster popup','Monster di area':'Monsters in this area','Sentuh titik untuk detail singkat. Warna titik mengikuti legenda; petanya tetap di tempat.':'Tap a square for details. Colors match the legend; the map stays in place.','Level monster di area':'Monster levels in this area','Kode referensi (opsional)':'Reference code (optional)','MONSTER · PANDUAN BERBURU':'MONSTER','PETA DUNIA':'MAP','HP dasar':'Base HP','Tutup':'Close','Tutup detail':'Close details','Lihat info ▾':'Show info ▾','Tutup info ▴':'Hide info ▴','Info item ▾':'Item info ▾',
'Data GoMMO · Statistik dasar, bukan hasil damage akhir.':'Base stats · bonuses not included.','Gambar dan peta referensi tersimpan di perangkatmu.':'Images and maps available offline.','Panduan offline · Tanpa login':'Offline database · No login','Sumber & batasan data':'Sources & limitations',
'Dua tangan':'Two-handed','Tangan kanan':'Right hand','Untuk Compound Siege. Cocok saat kamu ingin memakai skill serangan area tersebut.':'For Compound Siege and its area attack skill.','Untuk Doom Blast / Chain Rocket. Compound Siege tidak bisa dipakai dengan kit level 40 pada aturan RF klasik.':'For Doom Blast / Chain Rocket. Under classic RF rules, Compound Siege cannot be used with level 40 kits.',
'Syarat level':'Required level','Isi / kapasitas':'Amount / capacity','Daya tahan / kapasitas':'Durability / capacity','Jenis perlengkapan':'Equipment type','Bangsa yang dapat memakai':'Allowed races','Bellato, Cora, dan Accretia':'Bellato, Cora and Accretia','Tidak tercantum dalam data':'Not recorded','Batas level atas':'Maximum level','Dapat ditukar dengan pemain':'Player trade','Dapat disimpan di bank':'Bank storage','Ya':'Yes','Tidak':'No',
'Instal aplikasi':'Install app','Perbarui':'Update','Status aplikasi':'App status','Menyiapkan penyimpanan offline…':'Preparing offline storage…','Siap offline · data tersimpan di perangkat':'Offline ready · stored on this device','Mode offline · memakai data tersimpan':'Offline mode · using saved data','Versi baru siap dipakai.':'An update is ready.','Memuat versi baru…':'Loading the new version…'
};
function text(value){
 if(typeof value!=='string')return value;
 const core=value.trim();if(!core)return value;
 if(Object.prototype.hasOwnProperty.call(T,core))return value.replace(core,T[core]);
 let s=core;
 const rules=[
 [/^([\d,.]+) (item|monster|peta) ditemukan$/,(_,n,k)=>n+' '+(Number(n.replace(/,/g,''))===1?{item:'item',monster:'monster',peta:'map'}[k]:{item:'items',monster:'monsters',peta:'maps'}[k])+' found'],
 [/^(\d+)[–-](\d+) · Halaman (\d+) dari (\d+)$/, '$1–$2 · Page $3 of $4'],
 [/^· (\d+) monster tanpa lokasi spawn disembunyikan$/, '· $1 monsters without spawn data hidden'],
 [/^· (\d+) map tanpa level disembunyikan$/, '· $1 maps without monster levels hidden'],
 [/^· termasuk monster yang lokasi spawnnya belum tercatat$/, '· including monsters without recorded spawns'],
 [/^· termasuk map yang level monsternya belum tercatat$/, '· including maps without monster levels'],
 [/^· (.+)$/,(_,label)=>'· '+(T[label]||label)],
 [/^([\d,.]+) jenis$/, '$1 species'],[/^([\d,.]+) jenis monster$/, '$1 monster species'],
 [/^([\d,.]+) titik spawn$/, '$1 spawn points'],[/^([\d,.]+) titik$/, '$1 points'],
 [/^([\d,.]+) kemungkinan item$/, '$1 possible items'],
 [/^([\d,.]+) pool loot aktif\. Bukan jumlah item yang jatuh sekali kill\. Klik item untuk membuka info\.$/, '$1 active loot pools. Possible outcomes, not items dropped per kill. Use View for item details.'],
 [/^Respawn (.+) detik$/, 'Respawn $1 sec'],
 [/^([\d,.]+) efek khusus lain belum diterjemahkan; nilainya tidak ditebak\.$/, '$1 other special effects are not translated; values are not guessed.'],
 [/^([\d,.]+) slot maksimum · status talic karakter tidak dimuat$/, '$1 maximum slots · character talics not loaded'],
 [/^Item konfigurasi event \((\d+)\)$/, 'Event loot configuration ($1)'],
 [/^Daftar monster di area \((\d+)\)$/, 'Monsters in this area ($1)'],
 [/^Informasi (.+)$/, 'Info: $1'],[/^Detail (.+)$/, 'Details: $1'],
 [/^Ikon referensi · kode (.+) · model custom bisa berbeda$/, 'Reference icon · code $1 · custom models may differ'],
 [/^Ikon referensi · kode (.+)$/, 'Reference icon · code $1'],
 [/^Ikon referensi kode item untuk (.+)$/, 'Exact-code reference icon: $1'],
 [/^Ikon client untuk (.+)$/, 'Client icon: $1'],[/^Gambar referensi monster (.+)$/, 'Reference monster portrait: $1'],[/^Peta referensi (.+)$/, 'Reference map: $1'],
 [/^← Kembali ke (.+)$/, '← Back to $1'],[/^Kecepatan gerak (.+)$/, 'Movement speed $1'],
 [/^Jual NPC ([✓×])$/, 'NPC sell $1']
 ];
 for(const [rx,replacement]of rules){if(rx.test(s)){s=s.replace(rx,replacement);break}}
 s=s.replace(/\bJual NPC\b/g,'NPC sell');
 return value.replace(core,s);
}
window.RFEnglish={text,labels:T};
function protectedNode(node){return node.parentElement?.closest('script,style,code,.rf-original-name p,.rf-item-name,.card h2,.monster-info-heading code')}
function translateNode(node){
 if(node.nodeType===Node.TEXT_NODE){if(!protectedNode(node)){const old=node.nodeValue,translated=text(old);if(translated!==old){const option=node.parentElement;if(option?.tagName==='OPTION'&&!option.hasAttribute('value'))option.value=option.value;node.nodeValue=translated}}return}
 if(node.nodeType!==Node.ELEMENT_NODE||node.matches('script,style,code,.rf-original-name p,.rf-item-name,.card h2'))return;
 for(const attr of ['aria-label','placeholder','title','alt'])if(node.hasAttribute(attr)){const old=node.getAttribute(attr),translated=text(old);if(translated!==old)node.setAttribute(attr,translated)}
 for(const child of [...node.childNodes])translateNode(child);
}
function start(){
 translateNode(document.body);
 const observer=new MutationObserver(records=>{
  const nodes=new Set();for(const r of records){if(r.type==='childList')for(const n of r.addedNodes)nodes.add(n);else nodes.add(r.target)}
  for(const n of nodes)if(n.isConnected)translateNode(n);
 });
 observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder','title','alt']});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

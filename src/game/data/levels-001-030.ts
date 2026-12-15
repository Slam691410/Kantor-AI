import type { Level } from '../types';
import { L, pil, hit, bs, dd, ur } from './helpers';

// Tier 1 — Level Pemula (1–30): fondasi investasi, tujuan keuangan, dan kebiasaan uang yang sehat.
export const LEVELS_001_030: Level[] = [
  L(1, 'Apa Itu Investasi?', 'Memahami investasi sebagai menanam dana untuk hasil di masa depan.',
    ['Investasi adalah menempatkan uang pada aset dengan harapan memperoleh imbal hasil.', 'Imbal hasil bisa berupa kenaikan nilai, bunga, atau dividen.', 'Setiap investasi membawa risiko.'],
    [
      pil('L001-D1', 'Mana yang paling tepat disebut investasi?',
        [['Membeli barang konsumsi untuk dipakai sendiri', false, 'Barang konsumsi tidak menghasilkan imbal hasil.'],
         ['Menempatkan dana pada aset dengan harapan memperoleh imbal hasil', true, 'Benar. Investasi selalu berorientasi pada hasil di masa depan.'],
         ['Menyimpan uang tunai di bawah bantal', false, 'Uang tunai tidak bertambah nilainya.']],
        'Investasi berbeda dari belanja karena ada harapan imbal hasil.', 'Menganggap semua pengeluaran sebagai investasi.', 'Tanyakan: apakah dana ini kembali dengan nilai lebih besar?'),
      bs('L001-D2', 'Investasi tanpa risiko itu tidak ada.', true,
        'Hampir semua investasi memiliki risiko, termasuk deposito dalam bentuk risiko inflasi.', 'Salah', 'Imbal hasil yang lebih tinggi hampir selalu disertai risiko yang lebih besar.', 'Mengira produk yang menjanjikan untung besar tanpa risiko.', 'Selalu pahami risiko sebelum berinvestasi.'),
    ]),

  L(2, 'Menabung, Investasi, atau Spekulasi?', 'Membedakan menabung, investasi, dan spekulasi.',
    ['Menabung: menyimpan dana untuk kebutuhan jangka pendek dengan risiko sangat kecil.', 'Investasi: menanam dana untuk tujuan jangka menengah dan panjang.', 'Spekulasi: bertaruh pada perubahan harga jangka pendek dengan risiko tinggi.'],
    [
      pil('L002-D1', 'Dana untuk biaya sekolah anak tahun depan sebaiknya disimpan dalam bentuk...',
        [['Saham gorengan', false, 'Harga bisa turun tajam saat dana dibutuhkan.'],
         ['Tabungan atau deposito', true, 'Benar. Dana jangka pendek sebaiknya aman dan mudah dicairkan.'],
         ['Kripto', false, 'Kripto sangat volatil untuk dana yang harus tersedia pasti.']],
        'Tujuan jangka pendek membutuhkan kepastian nilai.', 'Menaruh dana jangka pendek di aset berisiko tinggi.', 'Sesuaikan instrumen dengan jangka waktu kebutuhan.'),
      hit('L002-D2', 'Anda membeli saham dalam sehari lalu menjualnya karena berharap naik 2% dalam jam. Ini termasuk...', 'Aktivitas dengan horizon sangat pendek dan tanpa analisis tesis.',
        [['Menabung', false, 'Menabung tidak berisiko harga.'], ['Spekulasi', true, 'Benar. Bertaruh pada gerak harga jangka sangat pendek.'], ['Investasi jangka panjang', false, 'Horizonnya terlalu pendek untuk disebut investasi jangka panjang.']],
        'Horizon waktu dan tujuan menentukan kategori aktivitas.', 'Menyebut spekulasi sebagai investasi.', 'Tetapkan horizon dan tujuan sebelum membeli.'),
    ]),

  L(3, 'Menetapkan Tujuan Keuangan', 'Menyusun tujuan keuangan yang jelas dan terukur.',
    ['Tujuan yang baik bersifat spesifik, terukur, dan punya tenggat.', 'Tujuan dibagi menjadi jangka pendek, menengah, dan panjang.', 'Jumlah dana tujuan dipengaruhi oleh inflasi.'],
    [
      pil('L003-D1', 'Mana tujuan keuangan yang paling baik?',
        [['Ingin kaya suatu saat nanti', false, 'Tidak terukur dan tidak punya tenggat.'],
         ['Mengumpulkan Rp30 juta untuk dana darurat dalam 12 bulan', true, 'Benar. Spesifik, terukur, dan punya tenggat.'],
         ['Ingin beli mobil bagus', false, 'Belum ada nominal dan waktu.']],
        'Tujuan SMART memudahkan perencanaan.', 'Menetapkan tujuan yang kabur sehingga sulit dicapai.', 'Gunakan format: nominal, tenggat, dan cara mencapainya.'),
      ur('L003-D2', 'Susun langkah menetapkan tujuan keuangan.',
        ['Tentukan tujuan dan nominalnya', 'Tetapkan tenggat waktu', 'Hitung dana bulanan yang dibutuhkan', 'Pilih instrumen yang sesuai horizon'],
        'Tujuan dulu, baru hitung kebutuhan dan pilih instrumen.', 'Memilih produk investasi sebelum tahu tujuannya.', 'Selalu mulai dari tujuan, bukan dari produk.'),
    ]),

  L(4, 'Inflasi dan Daya Beli', 'Memahami inflasi sebagai penggerus nilai uang.',
    ['Inflasi membuat harga barang naik sehingga daya beli uang turun.', 'Imbal hasil riil = imbal hasil nominal dikurangi inflasi.', 'Uang tunai yang diam kehilangan nilai dari waktu ke waktu.'],
    [
      hit('L004-D1', 'Uang Rp10 juta disimpan tanpa bunga selama setahun, inflasi 4%. Daya belinya setara dengan...', 'Harga barang naik 4% dalam setahun.',
        [['Rp10 juta', false, 'Harga barang sudah naik, jadi daya belinya berkurang.'], ['Sekitar Rp9,6 juta', true, 'Benar. 10 juta dibagi 1,04 kira-kira 9,6 juta dalam daya beli awal.'], ['Rp10,4 juta', false, 'Itu menghitung kenaikan uang, bukan penurunan daya beli.']],
        'Daya beli dihitung dengan membagi nilai uang dengan (1 + inflasi).', 'Mengira nilai nominal sama dengan daya beli.', 'Targetkan imbal hasil di atas inflasi agar nilai riil bertambah.'),
      bs('L004-D2', 'Deposito dengan bunga 3% saat inflasi 4% menghasilkan imbal hasil riil negatif.', true,
        'Benar. Imbal hasil riil sekitar -1%.', 'Salah. Imbal hasil riil adalah 3% dikurangi 4%.', 'Imbal hasil riil negatif berarti kekayaan riil menurun.', 'Mengira bunga nominal sama dengan keuntungan riil.', 'Bandingkan selalu imbal hasil dengan inflasi.'),
    ]),

  L(5, 'Bunga Majemuk', 'Memahami kekuatan bunga majemuk jangka panjang.',
    ['Bunga majemuk adalah bunga yang dihitung dari pokok ditambah bunga sebelumnya.', 'Semakin lama waktu, efek majemuk semakin besar.', 'Penambahan kecil yang rutin bisa menjadi besar.'],
    [
      hit('L005-D1', 'Rp5 juta ditanam dengan bunga majemuk 10% per tahun selama 2 tahun. Nilainya menjadi...', 'Hitung 5 juta × 1,10 × 1,10.',
        [['Rp6 juta', false, 'Itu hanya bunga sederhana tahun pertama.'], ['Rp6,05 juta', true, 'Benar. 5 juta × 1,1 × 1,1 = 6,05 juta.'], ['Rp7 juta', false, 'Itu bunga sederhana 2 tahun.']],
        'Bunga majemuk dihitung atas pokok dan bunga yang sudah terkumpul.', 'Menghitung bunga sederhana padahal bunganya majemuk.', 'Gunakan rumus nilai akhir = pokok × (1 + r)^n.'),
      bs('L005-D2', 'Menabung Rp500 ribu rutin setiap bulan lebih kuat efeknya daripada menunggu satu kali besar di masa depan jika waktunya sama.', true,
        'Benar. Setoran rutin dan waktu panjang memaksimalkan efek majemuk.', 'Salah. Setoran rutin dimulai lebih cepat memberi waktu lebih lama bagi bunga.', 'Kedisiplinan dan waktu lebih penting daripada nominal awal.', 'Menunggu punya modal besar sebelum mulai.', 'Mulai lebih awal, meski nominalnya kecil.'),
    ]),

  L(6, 'Dana Darurat', 'Menyiapkan dana darurat sebelum berinvestasi.',
    ['Dana darurat idealnya 3 sampai 6 bulan pengeluaran rutin.', 'Dana darurat disimpan di instrumen yang aman dan mudah dicairkan.', 'Dana darurat bukan untuk investasi berisiko.'],
    [
      pil('L006-D1', 'Pengeluaran rutin Anda Rp6 juta per bulan. Target dana darurat yang wajar adalah...', 
        [['Rp6 juta', false, 'Itu baru 1 bulan, masih kurang untuk keadaan darurat.'], ['Rp18 juta sampai Rp36 juta', true, 'Benar. Sekitar 3 sampai 6 bulan pengeluaran.'], ['Rp100 juta', false, 'Terlalu besar untuk kebutuhan dasar dan bisa menghambat investasi lain.']],
        'Dana darurat adalah bantalan saat kehilangan penghasilan.', 'Tidak punya dana darurat lalu terpaksa menjual investasi saat rugi.', 'Bangun dana darurat dulu, lalu investasikan sisanya.'),
      bs('L006-D2', 'Dana darurat sebaiknya ditempatkan di saham agar bisa tumbuh lebih cepat.', false,
        'Benar bahwa dana darurat harus aman. Saham bisa turun tajam di saat Anda butuh uang.', 'Tepat. Dana darurat harus aman dan likuid, bukan berisiko tinggi.', 'Dana darurat yang berisiko bisa gagal saat dibutuhkan.', 'Menaruh dana darurat di aset volatil.', 'Simpan dana darurat di tabungan atau deposito yang mudah dicairkan.'),
    ]),

  L(7, 'Anggaran Bulanan', 'Menyusun anggaran sederhana untuk mengalokasikan penghasilan.',
    ['Metode 50/30/20: kebutuhan 50%, keinginan 30%, tabungan dan investasi 20%.', 'Anggaran membantu memastikan ada dana untuk ditabung.', 'Catat pengeluaran untuk mengetahui kebocoran.'],
    [
      hit('L007-D1', 'Gaji Rp8 juta. Dengan metode 50/30/20, dana tabungan dan investasi per bulan adalah...', 'Hitung 20% dari gaji.',
        [['Rp800 ribu', false, 'Itu 10% dari gaji.'], ['Rp1,6 juta', true, 'Benar. 20% dari Rp8 juta.'], ['Rp2,4 juta', false, 'Itu 30%, porsi keinginan dalam metode ini.']],
        'Porsi tabungan dan investasi adalah 20% dari penghasilan.', 'Menghitung porsi yang salah sehingga tabungan kurang.', 'Otomatiskan transfer tabungan di awal bulan.'),
      ur('L007-D2', 'Susun langkah membuat anggaran bulanan.',
        ['Catat penghasilan bersih', 'Catat semua pengeluaran selama sebulan', 'Pisahkan kebutuhan, keinginan, dan tabungan', 'Evaluasi dan sesuaikan bulan berikutnya'],
        'Anggaran dimulai dari penghasilan dan data pengeluaran nyata.', 'Membuat anggaran tanpa mencatat pengeluaran nyata.', 'Evaluasi setiap bulan agar anggaran tetap realistis.'),
    ]),

  L(8, 'Utang Konsumtif', 'Mengenali bahaya utang konsumtif bagi investasi.',
    ['Utang konsumtif, seperti cicilan barang yang cepat turun nilainya, menggerus arus kas.', 'Bunga utang sering lebih tinggi daripada imbal hasil investasi.', 'Melunasi utang berbunga tinggi adalah investasi dengan imbal hasil pasti.'],
    [
      pil('L008-D1', 'Anda punya utang kartu kredit berbunga tinggi dan ingin mulai investasi. Langkah terbaik...',
        [['Investasi dulu agar cepat untung', false, 'Imbal hasil investasi belum tentu melebihi bunga utang.'], ['Lunasi utang berbunga tinggi lebih dulu', true, 'Benar. Pelunasan memberi imbal hasil setara bunga utang yang pasti.'], ['Tambah utang untuk investasi', false, 'Itu leverage berisiko tinggi tanpa dasar yang kuat.']],
        'Membayar utang berbunga tinggi adalah keputusan dengan hasil pasti.', 'Mengejar imbal hasil sambil membiarkan utang berbunga tinggi.', 'Urutkan prioritas: dana darurat, lunasi utang mahal, lalu investasi.'),
      bs('L008-D2', 'Cicilan gadget yang nilainya cepat turun adalah bentuk investasi karena aset itu bisa dijual lagi.', false,
        'Benar bahwa itu aset, tetapi nilainya turun cepat dan bunga cicilan membebani.', 'Tepat. Nilai barang konsumsi menyusut, dan bunga cicilan menjadi biaya.', 'Barang konsumsi biasanya kehilangan nilai, bukan menghasilkan.', 'Menganggap semua aset sebagai investasi.', 'Bedakan aset yang menghasilkan dari barang yang hanya dipakai.'),
    ]),

  L(9, 'Hubungan Risiko dan Imbal Hasil', 'Memahami bahwa imbal hasil tinggi selalu disertai risiko.',
    ['Risiko adalah kemungkinan hasil berbeda dari yang diharapkan.', 'Imbal hasil yang sangat tinggi tanpa risiko adalah tanda bahaya.', 'Diversifikasi membantu mengurangi risiko tanpa selalu mengurangi imbal hasil.'],
    [
      pil('L009-D1', 'Produk menjanjikan imbal hasil 40% per bulan tanpa risiko. Sikap yang tepat...',
        [['Langsung masuk sebelum kuota habis', false, 'Dorongan takut ketinggalan adalah jebakan umum.'], ['Curiga dan selidiki legalitas serta logika imbal hasil', true, 'Benar. Imbal hasil seperti itu hampir pasti skema penipuan atau sangat berisiko.'], ['Pinjam uang untuk ikut', false, 'Itu menambah risiko besar.']],
        'Imbal hasil yang tidak masuk akal adalah sinyal bahaya.', 'Terpancing janji untung besar.', 'Cek izin otoritas dan logika bisnis sebelum menyetor dana.'),
      bs('L009-D2', 'Deposito dan saham memiliki tingkat risiko yang sama.', false,
        'Deposito yang dijamin umumnya jauh lebih rendah risikonya daripada saham.', 'Tepat. Risiko dan imbal hasil keduanya berbeda jauh.', 'Saham bisa turun banyak; deposito dijamin umumnya stabil.', 'Menyamakan semua instrumen.', 'Bandingkan karakter risiko setiap instrumen.'),
    ]),

  L(10, 'Ujian Pemula I', 'Mengulang fondasi: tujuan, inflasi, bunga majemuk, dan dana darurat.',
    ['Ujian ini mengulang level 1 sampai 9.', 'Syarat lulus 70 persen dari total poin.', 'Jawaban dinilai instan dengan pembahasan.'],
    [
      hit('L010-D1', 'Rp20 juta, bunga majemuk 5% per tahun, 3 tahun. Nilai akhirnya kira-kira...', 'Hitung 20 juta × 1,05 × 1,05 × 1,05.',
        [['Rp23 juta', false, 'Itu bunga sederhana 3 tahun.'], ['Rp23,15 juta', true, 'Benar. 20 juta × 1,157625 ≈ 23,15 juta.'], ['Rp25 juta', false, 'Itu terlalu besar untuk bunga 5%.']],
        'Bunga majemuk dihitung berulang setiap tahun.', 'Menghitung sederhana padahal majemuk.', 'Gunakan rumus pangkat.'),
      pil('L010-D2', 'Anda baru bekerja dan belum punya dana darurat. Prioritas pertama...',
        [['Membeli saham untuk jangka panjang', false, 'Tanpa dana darurat, Anda bisa terpaksa menjual saat rugi.'], ['Menyisihkan dana darurat ke instrumen aman', true, 'Benar. Fondasi sebelum investasi berisiko.'], ['Membeli kendaraan kredit', false, 'Menambah utang saat belum siap.']],
        'Dana darurat adalah fondasi keuangan.', 'Melompat ke investasi tanpa fondasi.', 'Bangun dana darurat, lalu baru berinvestasi.'),
    ], { tantangan: 'Ujian Pemula I' }),

  L(11, 'Deposito dan Jaminan LPS', 'Memahami deposito dan perlindungan simpanan.',
    ['Deposito adalah simpanan berjangka dengan bunga tetap selama tenor.', 'LPS menjamin simpanan sampai batas tertentu per nasabah per bank.', 'Mencairkan deposito sebelum jatuh tempo bisa mengurangi bunga.'],
    [
      pil('L011-D1', 'Untuk apa deposito cocok?',
        [['Dana jangka pendek yang tidak boleh turun nilainya', true, 'Benar. Nilai nominal stabil dan dijamin sampai batas tertentu.'], ['Dana jangka panjang untuk pertumbuhan tinggi', false, 'Pertumbuhannya terbatas dibanding saham.'], ['Dana yang sering dicairkan', false, 'Pencairan dini bisa mengurangi bunga.']],
        'Deposito menjaga nilai nominal dan memberi bunga tetap.', 'Mengira deposito cocok untuk semua tujuan.', 'Sesuaikan deposito dengan tenor kebutuhan.'),
      bs('L011-D2', 'Simpanan di bank yang dijamin LPS sampai batas tertentu lebih aman dibanding simpanan tanpa jaminan.', true,
        'Benar. Jaminan LPS melindungi nasabah sampai batas nilai tertentu.', 'Salah. Simpanan yang dijamin memang lebih terlindungi.', 'Batas jaminan bisa berubah, cek ketentuan terbaru.', 'Mengira semua simpanan dijamin tanpa batas.', 'Pahami batas jaminan dan cek kondisi bank.'),
    ]),

  L(12, 'Tabungan vs Deposito', 'Membandingkan tabungan dan deposito untuk kebutuhan dana.',
    ['Tabungan fleksibel, bunganya biasanya rendah.', 'Deposito memberi bunga lebih tinggi dengan tenor tertentu.', 'Pilih sesuai kebutuhan likuiditas.'],
    [
      hit('L012-D1', 'Dana Rp10 juta. Deposito 6% per tahun untuk 1 tahun. Bunga bruto yang diterima...', 'Hitung 10 juta × 6%.',
        [['Rp600 ribu', true, 'Benar. 6% dari Rp10 juta. Pajak bunga juga perlu diperhitungkan.'], ['Rp60 ribu', false, 'Itu 0,6%.'], ['Rp6 juta', false, 'Itu jumlah yang salah.']],
        'Bunga sederhana tahunan dihitung dari pokok.', 'Salah menggeser koma desimal.', 'Cek kembali hitungan dengan persen.'),
      pil('L012-D2', 'Dana untuk kebutuhan dalam 1 bulan sebaiknya ditaruh di...',
        [['Deposito 12 bulan', false, 'Dana akan terkunci lama dan pencairan dini mengurangi bunga.'], ['Tabungan yang mudah diakses', true, 'Benar. Likuiditas menjadi prioritas.'], ['Saham', false, 'Harga bisa turun saat dibutuhkan.']],
        'Likuiditas penting untuk kebutuhan dekat.', 'Mengunci dana yang dibutuhkan segera.', 'Pisahkan dana berdasarkan tenggat.'),
    ]),

  L(13, 'Emas sebagai Aset', 'Memahami peran emas dalam portofolio.',
    ['Emas sering dianggap lindung nilai saat ketidakpastian meningkat.', 'Harga emas bisa naik turun cukup besar.', 'Emas tidak memberi arus kas seperti bunga atau dividen.'],
    [
      pil('L013-D1', 'Apa kelemahan utama emas sebagai investasi?',
        [['Tidak memberi arus kas dan harganya bisa berfluktuasi', true, 'Benar. Emas tidak memberi bunga atau dividen.'], ['Tidak bisa dijual', false, 'Emas bisa dijual kembali.'], ['Selalu turun', false, 'Harga emas bisa naik maupun turun.']],
        'Emas bermanfaat sebagai pelindung, tetapi tidak menghasilkan pendapatan rutin.', 'Mengira emas selalu naik.', 'Batasi porsi emas sesuai tujuan.'),
      bs('L013-D2', 'Emas selalu memberi imbal hasil lebih tinggi daripada saham dalam jangka panjang.', false,
        'Pernyataan ini tidak selalu benar. Kinerja tergantung periode dan kondisi pasar.', 'Tepat. Tidak ada aset yang selalu unggul sepanjang waktu.', 'Kinerja masa lalu tidak menjamin hasil ke depan.', 'Menganggap satu aset selalu unggul.', 'Bandingkan kinerja dalam periode panjang dan beragam kondisi.'),
    ]),

  L(14, 'Obligasi: Konsep Dasar', 'Memahami obligasi sebagai surat utang.',
    ['Obligasi adalah surat utang yang diterbitkan pemerintah atau perusahaan.', 'Pemegang obligasi menerima kupon dan pokok saat jatuh tempo.', 'Risiko utama adalah gagal bayar dan perubahan harga saat yield berubah.'],
    [
      pil('L014-D1', 'Saat Anda membeli obligasi, Anda pada dasarnya...',
        [['Menjadi pemilik sebagian perusahaan', false, 'Itu ciri saham.'], ['Memberi pinjaman kepada penerbit', true, 'Benar. Penerbit berjanji membayar kupon dan pokok.'], ['Menyimpan uang di bank', false, 'Itu deposito atau tabungan.']],
        'Obligasi adalah utang yang diterbitkan penerbit.', 'Mencampur obligasi dengan saham.', 'Pahami bahwa obligasi adalah pinjaman.'),
      hit('L014-D2', 'Obligasi nominal Rp10 juta dengan kupon 6% per tahun. Kupon yang diterima per tahun adalah...', 'Hitung 6% dari nominal.',
        [['Rp600 ribu', true, 'Benar. 6% × Rp10 juta.'], ['Rp60 ribu', false, 'Itu 0,6%.'], ['Rp6 juta', false, 'Itu jumlah yang salah.']],
        'Kupon dihitung dari nominal, bukan harga pasar.', 'Mengira kupon dihitung dari harga saat ini.', 'Ingat, kupon dihitung dari nominal.'),
    ]),

  L(15, 'Saham: Kepemilikan', 'Memahami saham sebagai kepemilikan sebagian perusahaan.',
    ['Saham memberi hak atas sebagian perusahaan.', 'Pendapatan dari saham berupa capital gain dan dividen.', 'Harga saham bisa turun, sehingga risikonya tinggi.'],
    [
      pil('L015-D1', 'Pemegang saham memperoleh...',
        [['Kupon tetap setiap bulan', false, 'Kupon adalah ciri obligasi.'], ['Hak atas sebagian perusahaan dan potensi dividen', true, 'Benar. Pemegang saham adalah pemilik sebagian perusahaan.'], ['Jaminan pengembalian modal', false, 'Harga saham bisa turun.']],
        'Saham adalah bukti kepemilikan.', 'Mengira saham memberi pendapatan tetap.', 'Pahami bahwa harga dan dividen tidak pasti.'),
      bs('L015-D2', 'Saham selalu memberi dividen setiap tahun.', false,
        'Tidak semua perusahaan membagi dividen. Banyak yang menahan laba untuk ekspansi.', 'Tepat. Dividen bergantung pada kebijakan perusahaan.', 'Dividen bukan jaminan.', 'Mengandalkan dividen tanpa memeriksa kebijakan perusahaan.', 'Cek riwayat dan kebijakan dividen.'),
    ]),

  L(16, 'Reksa Dana: Konsep Dasar', 'Memahami reksa dana sebagai wadah investasi bersama.',
    ['Reksa dana mengumpulkan dana banyak investor dan dikelola manajer investasi.', 'NAB atau NAB per unit dihitung harian.', 'Ada biaya pengelolaan yang memengaruhi imbal hasil.'],
    [
      pil('L016-D1', 'Keunggulan utama reksa dana bagi pemula adalah...',
        [['Bebas dari semua risiko', false, 'Reksa dana tetap berisiko sesuai jenisnya.'], ['Diversifikasi dan pengelolaan oleh profesional', true, 'Benar. Dana dibagi ke banyak aset dan dikelola manajer investasi.'], ['Selalu untung', false, 'Tidak ada jaminan untung.']],
        'Reksa dana membantu diversifikasi dengan nominal kecil.', 'Mengira reksa dana bebas risiko.', 'Pilih jenis reksa dana sesuai profil risiko.'),
      bs('L016-D2', 'Biaya pengelolaan reksa dana tidak memengaruhi hasil investasi.', false,
        'Biaya mengurangi imbal hasil bersih dari waktu ke waktu.', 'Tepat. Biaya pengelolaan dan transaksi memengaruhi hasil.', 'Biaya yang kecil per tahun bisa besar dampaknya dalam jangka panjang.', 'Mengabaikan biaya.', 'Bandingkan biaya sebelum memilih reksa dana.'),
    ]),

  L(17, 'Lot dan Harga Saham', 'Menghitung modal pembelian saham dalam lot.',
    ['1 lot saham di BEI = 100 lembar.', 'Modal = jumlah lot × 100 × harga per lembar.', 'Biaya transaksi perlu diperhitungkan.'],
    [
      hit('L017-D1', 'Harga saham Rp2.500 per lembar. Modal untuk membeli 2 lot adalah...', 'Ingat 1 lot = 100 lembar.',
        [['Rp5.000', false, 'Itu harga untuk 2 lembar.'], ['Rp500.000', true, 'Benar. 2 lot = 200 lembar × Rp2.500.'], ['Rp5.000.000', false, 'Itu 20 lot.']],
        'Lembar = lot × 100. Modal = lembar × harga.', 'Salah menghitung jumlah lembar.', 'Selalu kalikan lot dengan 100 sebelum menghitung modal.'),
      bs('L017-D2', 'Dalam simulasi ini, saham dibeli dalam satuan lot, bukan per lembar.', true,
        'Benar. Order saham di simulasi memakai lot.', 'Salah. Satuan order saham adalah lot.', 'Perhatikan satuan order di tiket.', 'Tertukar antara lembar dan lot.', 'Cek satuan sebelum mengirim order.'),
    ]),

  L(18, 'Diversifikasi Sederhana', 'Memahami diversifikasi untuk mengurangi risiko.',
    ['Diversifikasi membagi dana ke beberapa aset agar risiko tidak terpusat.', 'Aset yang tidak selalu bergerak bersamaan memberi manfaat lebih besar.', 'Diversifikasi tidak menghilangkan risiko pasar.'],
    [
      pil('L018-D1', 'Anda hanya menaruh semua dana di satu saham. Risiko utamanya...',
        [['Risiko perusahaan tunggal yang besar', true, 'Benar. Jika perusahaan itu bermasalah, seluruh dana terdampak.'], ['Tidak ada risiko', false, 'Konsentrasi justru meningkatkan risiko.'], ['Risiko inflasi saja', false, 'Risiko konsentrasi jauh lebih besar.']],
        'Konsentrasi meningkatkan risiko spesifik perusahaan.', 'Menaruh semua dana di satu emiten.', 'Sebar dana ke beberapa aset.'),
      bs('L018-D2', 'Diversifikasi dapat menghilangkan seluruh risiko pasar.', false,
        'Diversifikasi mengurangi risiko spesifik, bukan risiko pasar secara keseluruhan.', 'Tepat. Risiko pasar tetap ada.', 'Ekspektasi berlebihan terhadap diversifikasi.', 'Menganggap diversifikasi sebagai jaminan.', 'Pahami dua jenis risiko: spesifik dan pasar.'),
    ]),

  L(19, 'Biaya Investasi', 'Mengenali biaya yang memotong imbal hasil.',
    ['Biaya bisa berupa fee transaksi, pengelolaan, dan pajak.', 'Biaya kecil per tahun bisa berdampak besar jangka panjang.', 'Bandingkan biaya dan imbal hasil bersih.'],
    [
      hit('L019-D1', 'Investasi Rp10 juta dengan imbal hasil kotor 8% dan biaya 2% per tahun. Imbal hasil bersih kira-kira...', 'Kurangi biaya dari imbal hasil kotor.',
        [['8%', false, 'Itu mengabaikan biaya.'], ['6%', true, 'Benar. 8% dikurangi 2%.'], ['10%', false, 'Biaya justru mengurangi imbal hasil.']],
        'Imbal hasil bersih = imbal hasil kotor - biaya.', 'Lupa mengurangi biaya.', 'Selalu cek imbal hasil setelah biaya.'),
      pil('L019-D2', 'Anda ragu memilih dua reksa dana dengan imbal hasil kotor sama. Yang dipilih...',
        [['Biaya yang lebih tinggi karena lebih bagus', false, 'Biaya tinggi memotong hasil bersih.'], ['Biaya yang lebih rendah dengan kualitas setara', true, 'Benar. Biaya rendah memperbesar hasil bersih.'], ['Yang paling banyak iklannya', false, 'Iklan bukan ukuran kualitas.']],
        'Biaya yang lebih rendah membuat hasil bersih lebih baik.', 'Menganggap biaya tinggi berarti kualitas tinggi.', 'Bandingkan biaya sebelum memilih.'),
    ]),

  L(20, 'Ujian Pemula II', 'Mengulang level 11 sampai 19.', ['Ujian ini mengulang deposito, emas, obligasi, saham, reksa dana, lot, diversifikasi, dan biaya.', 'Syarat lulus 70 persen.'],
    [
      pil('L020-D1', 'Mana yang paling tepat untuk dana yang dibutuhkan dalam 6 bulan?',
        [['Saham gorengan', false, 'Harga bisa turun saat dibutuhkan.'], ['Deposito atau tabungan yang aman', true, 'Benar. Sesuai horizon dan kebutuhan likuiditas.'], ['Kripto', false, 'Terlalu volatil.']],
        'Horizon pendek membutuhkan instrumen aman.', 'Mengambil risiko besar untuk dana jangka pendek.', 'Samakan horizon dan instrumen.'),
      hit('L020-D2', 'Anda membeli 3 lot saham Rp1.000 per lembar. Modal sebelum biaya adalah...', 'Hitung 3 × 100 × 1.000.',
        [['Rp30.000', false, 'Itu lupa mengalikan 100.'], ['Rp300.000', true, 'Benar. 300 lembar × Rp1.000.'], ['Rp3.000.000', false, 'Itu mengalikan 1.000 dua kali.']],
        'Lot dikalikan 100, lalu harga per lembar.', 'Salah konversi lot ke lembar.', 'Cek jumlah lembar sebelum menghitung.'),
    ], { tantangan: 'Ujian Pemula II' }),

  L(21, 'Profil Risiko Diri', 'Menilai profil risiko pribadi.',
    ['Profil risiko dipengaruhi usia, penghasilan, tanggungan, dan karakter.', 'Profil konservatif mengutamakan keamanan, agresif mengutamakan pertumbuhan.', 'Profil risiko perlu dinilai ulang berkala.'],
    [
      pil('L021-D1', 'Anda 25 tahun, penghasilan stabil, belum punya tanggungan. Profil risiko yang mungkin lebih sesuai...',
        [['Agresif, dengan porsi saham yang lebih besar', true, 'Benar. Horizon panjang memungkinkan menanggung volatilitas.'], ['Sangat konservatif', false, 'Bisa membatasi pertumbuhan dalam jangka panjang.'], ['Tidak perlu profil', false, 'Profil membantu memilih instrumen.']],
        'Horizon panjang dan stabilitas penghasilan mendukung risiko lebih tinggi.', 'Menyamakan profil dengan teman tanpa melihat kondisi sendiri.', 'Nilai profil dengan kuesioner dan kondisi nyata.'),
      bs('L021-D2', 'Profil risiko Anda sama sepanjang hidup dan tidak perlu dinilai ulang.', false,
        'Kondisi hidup berubah, sehingga profil perlu dievaluasi.', 'Tepat. Profil perlu dievaluasi saat kondisi berubah.', 'Profil yang tidak diperbarui bisa tidak sesuai.', 'Menganggap profil bersifat permanen.', 'Evaluasi profil setiap tahun atau saat ada perubahan besar.'),
    ]),

  L(22, 'Horizon Waktu dan Likuiditas', 'Menyesuaikan instrumen dengan horizon dan kebutuhan uang.',
    ['Horizon adalah jangka waktu sampai dana dibutuhkan.', 'Likuiditas adalah kemudahan mencairkan aset tanpa rugi besar.', 'Aset tidak likuid bisa sulit dijual saat butuh.'],
    [
      pil('L022-D1', 'Dana untuk DP rumah 3 tahun lagi. Pilihan yang masuk akal...',
        [['Campuran antara obligasi dan saham dengan porsi moderat', true, 'Benar. Horizon menengah memungkinkan sedikit risiko dengan penyesuaian.'], ['Seluruhnya kripto', false, 'Terlalu volatil untuk tenggat 3 tahun.'], ['Tabungan tanpa bunga', false, 'Tidak mengalahkan inflasi.']],
        'Horizon menengah cocok dengan portofolio campuran.', 'Memilih instrumen tanpa melihat tenggat.', 'Kaitkan tenggat dengan porsi risiko.'),
      dd('L022-D2', 'Pasangkan istilah dengan definisinya.',
        [['Horizon', 'Jangka waktu sampai dana dibutuhkan'], ['Likuiditas', 'Kemudahan mencairkan aset'], ['Tenggat', 'Batas waktu tujuan tercapai']],
        'Ketiga istilah membantu merencanakan dana.', 'Mengacaukan istilah waktu dan kemudahan jual.', 'Ingat tiga istilah ini sebelum memilih instrumen.'),
    ]),

  L(23, 'Waspada Skema Investasi Bodong', 'Mengenali ciri investasi bodong.',
    ['Ciri skema bodong: imbal hasil tinggi tetap, perekrutan anggota, dan tekanan cepat.', 'Cek izin otoritas sebelum menyetor dana.', 'Jangan menyetor berdasarkan janji tanpa dokumen.'],
    [
      pil('L023-D1', 'Investasi menjanjikan 3% per minggu dan mengharuskan mengajak teman. Ini...',
        [['Peluang bagus, segera ikut', false, 'Itu ciri skema piramida.'], ['Ciri skema bodong yang harus dihindari', true, 'Benar. Imbal hasil tidak wajar dan perekrutan adalah tanda bahaya.'], ['Investasi biasa', false, 'Tidak ada logika bisnis yang jelas.']],
        'Imbal hasil tetap tinggi dengan perekrutan adalah ciri skema piramida.', 'Terpancing janji untung cepat.', 'Cek legalitas dan logika bisnis, lalu menolak tekanan cepat.'),
      bs('L023-D2', 'Jika ada teman yang sudah untung dari skema itu, berarti skemanya pasti aman.', false,
        'Keuntungan awal sering dibayar dari setoran anggota baru, bukan dari usaha nyata.', 'Tepat. Keuntungan awal bisa berasal dari uang anggota baru.', 'Testimoni tidak membuktikan legalitas.', 'Percaya pada testimoni.', 'Verifikasi izin dan sumber keuntungan.'),
    ]),

  L(24, 'Pinjol dan Bahaya Leverage', 'Memahami risiko pinjaman online untuk investasi.',
    ['Pinjaman berbunga tinggi bisa menggerus hasil investasi.', 'Leverage memperbesar untung dan rugi.', 'Jangan berinvestasi dengan uang pinjaman yang harus segera dibayar.'],
    [
      pil('L024-D1', 'Anda meminjam pinjol berbunga tinggi untuk membeli saham. Risiko utamanya...',
        [['Beban bunga pasti, sementara harga saham bisa turun', true, 'Benar. Rugi bisa berlipat jika harga turun.'], ['Tidak ada risiko karena saham pasti naik', false, 'Tidak ada jaminan harga saham naik.'], ['Bunga tidak mempengaruhi hasil', false, 'Bunga mengurangi hasil bersih.']],
        'Investasi dengan utang menambah risiko.', 'Mengira saham pasti naik.', 'Hindari investasi dengan uang pinjaman.'),
      hit('L024-D2', 'Pinjaman Rp5 juta dengan bunga 3% per bulan selama 12 bulan. Bunga sederhana yang harus dibayar kira-kira...', 'Hitung 5 juta × 3% × 12.',
        [['Rp150 ribu', false, 'Itu bunga sebulan saja.'], ['Rp1,8 juta', true, 'Benar. 5 juta × 3% × 12 = 1,8 juta.'], ['Rp5 juta', false, 'Itu pokok pinjaman.']],
        'Bunga bulanan dikali jumlah bulan.', 'Lupa mengalikan jumlah bulan.', 'Hitung total biaya pinjaman sebelum memutuskan.'),
    ]),

  L(25, 'Asuransi dan Proteksi', 'Memahami asuransi sebagai proteksi, bukan investasi utama.',
    ['Asuransi melindungi dari risiko besar yang tidak terduga.', 'Asuransi jiwa dan kesehatan adalah proteksi dasar.', 'Produk investasi berbalut asuransi perlu dibandingkan biayanya.'],
    [
      pil('L025-D1', 'Prioritas proteksi yang paling mendasar bagi keluarga muda adalah...',
        [['Asuransi kesehatan dan jiwa yang memadai', true, 'Benar. Melindungi dari risiko besar yang bisa menghabiskan tabungan.'], ['Asuransi untuk barang mewah saja', false, 'Itu bukan prioritas utama.'], ['Tidak perlu proteksi', false, 'Risiko besar bisa menghancurkan rencana keuangan.']],
        'Proteksi melindungi rencana keuangan dari guncangan.', 'Mengabaikan proteksi dasar.', 'Pastikan proteksi kesehatan dan jiwa sebelum investasi besar.'),
      bs('L025-D2', 'Produk asuransi berbalut investasi selalu memberi imbal hasil lebih tinggi daripada reksa dana.', false,
        'Biaya dan struktur produk berbeda. Bandingkan biaya dan hasil bersih.', 'Tepat. Harus dibandingkan biaya dan hasil bersih.', 'Jangan percaya janji imbal hasil tanpa rincian biaya.', 'Membandingkan produk tanpa melihat biaya.', 'Minta rincian biaya dan hitung imbal hasil bersih.'),
    ]),

  L(26, 'Pajak Dasar Investasi', 'Memahami pajak dasar pada investasi.',
    ['Bunga deposito dikenai pajak final sesuai ketentuan.', 'Dividen dan kupon juga dapat dikenai pajak sesuai jenisnya.', 'Pajak mengurangi imbal hasil bersih.'],
    [
      pil('L026-D1', 'Mengapa imbal hasil bersih perlu dihitung setelah pajak?',
        [['Karena pajak mengurangi uang yang benar-benar Anda terima', true, 'Benar. Pajak mengurangi hasil.'], ['Karena pajak selalu nol', false, 'Pajak bisa berlaku pada beberapa instrumen.'], ['Karena pajak menambah keuntungan', false, 'Pajak tidak menambah keuntungan.']],
        'Hasil bersih adalah yang benar-benar diterima.', 'Mengabaikan pajak saat menghitung hasil.', 'Hitung hasil setelah pajak dan biaya.'),
      bs('L026-D2', 'Pajak investasi tidak perlu dipertimbangkan karena nominalnya kecil.', false,
        'Pajak tetap berpengaruh, dan akumulasinya dapat besar.', 'Tepat. Pajak tetap memotong hasil.', 'Pajak kecil per periode bisa besar jika diakumulasi.', 'Meremehkan pajak.', 'Cek ketentuan pajak tiap instrumen.'),
    ]),

  L(27, 'Membaca Berita Keuangan', 'Membedakan fakta dan opini dalam berita keuangan.',
    ['Fakta bisa diverifikasi, opini adalah penilaian.', 'Judul berita sering dilebih-lebihkan.', 'Bandingkan beberapa sumber dan data resmi.'],
    [
      pil('L027-D1', 'Judul "Saham ini pasti meroket" adalah...',
        [['Fakta yang terverifikasi', false, 'Itu prediksi dan belum tentu terjadi.'], ['Opini atau prediksi yang belum terbukti', true, 'Benar. Tidak ada kepastian harga di masa depan.'], ['Data resmi bursa', false, 'Bukan data resmi.']],
        'Kata pasti pada prediksi harga adalah tanda opini.', 'Menganggap prediksi sebagai fakta.', 'Cari data resmi dan bandingkan sumber.'),
      bs('L027-D2', 'Berita yang viral pasti lebih benar daripada laporan resmi.', false,
        'Viral tidak berarti benar. Laporan resmi lebih dapat diandalkan.', 'Tepat. Verifikasi sumber lebih penting daripada popularitas.', 'Berita viral sering dilebih-lebihkan.', 'Percaya berita viral.', 'Cek sumber asli dan tanggal.'),
    ]),

  L(28, 'Emosi dan Keputusan Pemula', 'Mengenali emosi yang memengaruhi keputusan investasi.',
    ['Takut ketinggalan (FOMO) mendorong pembelian impulsif.', 'Panik saat harga turun bisa membuat rugi terkunci.', 'Rencana tertulis membantu menahan emosi.'],
    [
      pil('L028-D1', 'Harga saham naik tajam dan Anda takut ketinggalan. Langkah terbaik...',
        [['Langsung membeli sebesar mungkin', false, 'Itu keputusan impulsif.'], ['Berhenti sejenak dan cek rencana serta alasannya', true, 'Benar. Jeda membantu keputusan lebih rasional.'], ['Meminjam uang untuk membeli', false, 'Menambah risiko besar.']],
        'FOMO sering membuat investor membeli di harga tinggi.', 'Membeli karena ikut-ikutan.', 'Tunda sejenak dan cek rencana.'),
      bs('L028-D2', 'Menjual saat harga turun sedikit adalah cara paling aman untuk menghindari kerugian besar.', false,
        'Menjual karena panik bisa mengunci kerugian yang sebenarnya belum terjadi.', 'Tepat. Panik sering membuat kerugian nyata.', 'Pertimbangkan alasan fundamental, bukan emosi sesaat.', 'Panik jual.', 'Tulis alasan sebelum menjual.'),
    ]),

  L(29, 'Rencana Investasi Pribadi', 'Menyusun rencana investasi sederhana.',
    ['Rencana berisi tujuan, horizon, profil risiko, nominal bulanan, dan instrumen.', 'Rencana ditinjau setiap tahun.', 'Otomatisasi setoran membantu konsistensi.'],
    [
      ur('L029-D1', 'Susun langkah membuat rencana investasi pribadi.',
        ['Tentukan tujuan dan horizon', 'Nilai profil risiko', 'Tentukan nominal setoran bulanan', 'Pilih instrumen dan tinjau setiap tahun'],
        'Rencana dimulai dari tujuan, lalu risiko, nominal, dan instrumen.', 'Memilih instrumen tanpa tujuan.', 'Gunakan urutan ini sebagai checklist.'),
      pil('L029-D2', 'Setoran bulanan Anda kecil. Sikap yang tepat...',
        [['Menunda sampai punya dana besar', false, 'Menunda mengurangi efek waktu.'], ['Mulai rutin dengan nominal kecil dan naikkan bertahap', true, 'Benar. Konsistensi lebih penting daripada nominal awal.'], ['Berhenti berinvestasi', false, 'Itu melewatkan manfaat waktu.']],
        'Konsistensi dan waktu membangun hasil jangka panjang.', 'Menunda karena merasa nominal terlalu kecil.', 'Mulai dengan nominal yang mampu dijalani.'),
    ]),

  L(30, 'Ujian Akhir Pemula', 'Mengulang seluruh level Pemula.', ['Ujian ini mengulang tujuan, inflasi, bunga majemuk, dana darurat, instrumen dasar, risiko, dan kebiasaan.', 'Syarat lulus 70 persen.'],
    [
      pil('L030-D1', 'Anda ingin mulai berinvestasi tetapi belum punya dana darurat. Langkah pertama yang tepat...',
        [['Membeli saham berisiko tinggi', false, 'Tanpa dana darurat, risiko menjadi lebih besar.'], ['Menyiapkan dana darurat lalu mulai investasi bertahap', true, 'Benar. Fondasi dulu, lalu investasi rutin.'], ['Meminjam pinjol untuk investasi', false, 'Leverage berisiko tinggi.']],
        'Fondasi keuangan mendahului investasi berisiko.', 'Melompat ke investasi tanpa fondasi.', 'Bangun dana darurat dan tujuan jelas.'),
      hit('L030-D2', 'Rp4 juta per bulan ditabung dengan imbal hasil 8% per tahun (sederhana) selama 1 tahun dengan setoran di awal tiap bulan. Perkiraan total nilai di akhir tahun mendekati...', 'Tanpa rumus rumit, pendekatan sederhana: 48 juta + bunga sekitar 8% dari rata-rata saldo.',
        [['Rp48 juta', false, 'Itu tanpa bunga.'], ['Sekitar Rp50 juta', true, 'Benar, mendekati hasil dengan bunga rata-rata saldo.'], ['Rp60 juta', false, 'Terlalu besar untuk bunga 8%.']],
        'Setoran rutin dengan bunga menghasilkan nilai di atas total setoran.', 'Lupa bunga atau mengira bunga terlalu besar.', 'Hitung dengan rumus atau simulasi.'),
    ], { tantangan: 'Ujian Akhir Pemula' }),
];

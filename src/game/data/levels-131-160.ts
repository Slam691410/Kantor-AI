import type { Level } from '../types';
import { L, pil, hit, bs, dd, ur } from './helpers';

// Tier 5 — Profesional (131–160): risiko terukur, derivatif dasar, makro, analisis perusahaan, dan mikrostruktur pasar.
export const LEVELS_131_160: Level[] = [
  L(131, 'Standar Deviasi dan Volatilitas', 'Mengukur sebaran return sebagai risiko.',
    ['Standar deviasi mengukur sebaran return terhadap rata-rata.', 'Volatilitas tahunan sering dihitung dari standar deviasi harian dikali akar 252.', 'Volatilitas tinggi berarti rentang hasil lebih lebar.'],
    [
      hit('L131-D1', 'Standar deviasi return harian 1%. Perkiraan volatilitas tahunan dengan 252 hari bursa adalah...', 'Kalikan dengan akar 252 (sekitar 15,9).',
        [['Sekitar 16%', true, 'Benar. 1% × 15,9 ≈ 16%.'], ['1%', false, 'Itu harian, bukan tahunan.'], ['252%', false, 'Itu menjumlahkan, bukan akar.']],
        'Volatilitas tahunan = harian × akar jumlah hari.', 'Mengalikan dengan 252 bukan akarnya.', 'Gunakan akar waktu untuk menyesuaikan horizon.'),
      bs('L131-D2', 'Volatilitas yang tinggi selalu berarti kerugian.', false,
        'Volatilitas berarti sebaran hasil, bisa ke atas maupun ke bawah.', 'Tepat. Volatilitas adalah sebaran.', 'Pahami dua arah risiko.', 'Mengira volatilitas hanya turun.', 'Ukur risiko dengan sebaran.'),
    ]),

  L(132, 'Sharpe Ratio', 'Menilai imbal hasil yang disesuaikan risiko.',
    ['Sharpe ratio = (return portofolio - return bebas risiko) / standar deviasi.', 'Sharpe lebih tinggi berarti imbal hasil per unit risiko lebih baik.', 'Bandingkan Sharpe dalam periode yang sama.'],
    [
      hit('L132-D1', 'Return portofolio 12%, bebas risiko 6%, standar deviasi 12%. Sharpe ratio adalah...', 'Selisih return dibagi standar deviasi.',
        [['0,5', true, 'Benar. (12% - 6%) / 12% = 0,5.'], ['2', false, 'Itu menggunakan return tanpa mengurangi bebas risiko.'], ['0,12', false, 'Itu hanya standar deviasi.']],
        'Sharpe adalah premi risiko dibagi risiko.', 'Lupa mengurangi bebas risiko.', 'Bandingkan Sharpe antar portofolio.'),
      pil('L132-D2', 'Portofolio A Sharpe 0,8, portofolio B Sharpe 0,4 dengan return lebih tinggi. Yang lebih efisien terhadap risiko...',
        [['B karena return lebih tinggi', false, 'Return tinggi bisa disertai risiko lebih besar.'], ['A karena imbal hasil per risiko lebih baik', true, 'Benar. Sharpe lebih tinggi.'], ['Keduanya sama', false, 'Sharpe berbeda.']],
        'Sharpe menilai efisiensi risiko.', 'Hanya melihat return.', 'Selalu bandingkan dengan risiko.'),
    ]),

  L(133, 'Maximum Drawdown', 'Mengukur penurunan terdalam dari puncak.',
    ['Drawdown adalah penurunan dari puncak nilai portofolio.', 'Maximum drawdown adalah penurunan terdalam dalam periode.', 'Pemulihan dari penurunan besar membutuhkan kenaikan lebih besar.'],
    [
      hit('L133-D1', 'Portofolio turun 50% dari puncak. Untuk kembali ke puncak, kenaikan yang dibutuhkan adalah...', 'Dari nilai 50 menuju 100.',
        [['100%', true, 'Benar. Dari 50 ke 100 perlu naik 100%.'], ['50%', false, 'Itu kenaikan yang belum cukup untuk kembali ke 100 dari 50.'], ['25%', false, 'Terlalu kecil.']],
        'Penurunan 50% memerlukan kenaikan 100% untuk pulih.', 'Menyamakan persen turun dan persen naik.', 'Hindari penurunan besar.'),
      bs('L133-D2', 'Penurunan 20% dan kenaikan 20% saling menghapus.', false,
        'Dari 100 turun 20% menjadi 80, lalu naik 20% menjadi 96.', 'Tepat. Tidak saling menghapus.', 'Hitung dengan nilai sebenarnya.', 'Salah hitung persen.', 'Gunakan nilai, bukan persen simetris.'),
    ]),

  L(134, 'Value at Risk', 'Memahami VaR sebagai estimasi kerugian.',
    ['VaR memperkirakan kerugian maksimal pada tingkat keyakinan tertentu dalam periode tertentu.', 'VaR tidak menggambarkan kerugian di luar batas tersebut.', 'VaR harus dilengkapi uji stres.'],
    [
      pil('L134-D1', 'VaR harian 95% sebesar Rp5 juta. Artinya...',
        [['Kerugian harian tidak akan pernah melebihi Rp5 juta', false, 'VaR tidak menjamin batas absolut.'], ['Dalam sekitar 95% hari, kerugian tidak melebihi Rp5 juta', true, 'Benar. Ada sekitar 5% hari yang bisa melebihi.'], ['Pasti rugi Rp5 juta tiap hari', false, 'Itu salah tafsir.']],
        'VaR adalah batas kerugian pada tingkat keyakinan tertentu.', 'Menafsirkan VaR sebagai batas mutlak.', 'Lengkapi VaR dengan uji stres.'),
      bs('L134-D2', 'VaR menghitung kerugian terburuk yang mungkin terjadi.', false,
        'VaR tidak menghitung kerugian ekstrem di luar tingkat keyakinan.', 'Tepat. Ekor kerugian bisa lebih besar.', 'Gunakan uji stres.', 'Salah paham VaR.', 'Tambah skenario ekstrem.'),
    ]),

  L(135, 'Risiko Spesifik vs Sistematis', 'Membedakan risiko yang bisa dan tidak bisa didiversifikasi.',
    ['Risiko spesifik perusahaan bisa dikurangi dengan diversifikasi.', 'Risiko sistematis atau pasar tidak bisa dihilangkan dengan diversifikasi.', 'Beta mengukur sensitivitas terhadap pasar.'],
    [
      pil('L135-D1', 'Saham dengan beta 1,5 berarti secara umum...',
        [['Bergerak 1,5 kali pasar, arah umum sama', true, 'Benar. Beta 1,5 berarti sensitivitas tinggi terhadap pasar.'], ['Tidak berkaitan dengan pasar', false, 'Beta mengukur keterkaitan dengan pasar.'], ['Selalu naik', false, 'Tidak ada jaminan.']],
        'Beta menunjukkan sensitivitas terhadap pasar.', 'Salah memahami beta.', 'Pakai beta untuk memahami risiko pasar.'),
      bs('L135-D2', 'Diversifikasi dapat menghilangkan risiko pasar.', false,
        'Risiko pasar tetap ada.', 'Tepat. Tidak bisa dihilangkan.', 'Bedakan dua jenis risiko.', 'Mengira diversifikasi menghapus semua risiko.', 'Atur porsi risiko pasar.'),
    ]),

  L(136, 'Efisiensi Portofolio', 'Memahami kurva efisien dan trade-off risiko.',
    ['Portofolio efisien memberi return maksimal untuk tingkat risiko tertentu.', 'Kurva efisien menggambarkan kombinasi optimal.', 'Pilihan investor bergantung pada toleransi risiko.'],
    [
      pil('L136-D1', 'Dua portofolio dengan risiko sama, return berbeda. Yang lebih efisien...',
        [['Return lebih rendah', false, 'Return lebih rendah pada risiko sama kurang efisien.'], ['Return lebih tinggi', true, 'Benar. Pada risiko sama, return tinggi lebih efisien.'], ['Tidak bisa dibandingkan', false, 'Bisa dibandingkan.']],
        'Pada risiko sama, return lebih tinggi lebih efisien.', 'Salah membandingkan efisiensi.', 'Bandingkan pada risiko sama.'),
      bs('L136-D2', 'Portofolio efisien selalu sama untuk semua investor.', false,
        'Setiap investor punya toleransi risiko berbeda.', 'Tepat. Berbeda untuk setiap investor.', 'Sesuaikan dengan toleransi.', 'Menyamakan semua investor.', 'Tentukan profil risiko.'),
    ]),

  L(137, 'Opsi: Call dan Put', 'Memahami dasar opsi call dan put.',
    ['Call memberi hak membeli pada harga strike sampai jatuh tempo.', 'Put memberi hak menjual pada harga strike sampai jatuh tempo.', 'Pembeli opsi membayar premi.'],
    [
      pil('L137-D1', 'Anda membeli call dengan strike Rp1.000. Keuntungan saat harga naik ke Rp1.200 di akhir...',
        [['Hak membeli di Rp1.000 dan dapat menjual di Rp1.200', true, 'Benar. Nilai intrinsik call adalah selisih harga pasar dan strike.'], ['Kewajiban menjual di Rp1.200', false, 'Itu kewajiban penjual.'], ['Tidak ada nilai', false, 'Ada nilai intrinsik.']],
        'Call menguntungkan saat harga di atas strike.', 'Salah memahami hak call.', 'Pahami hak dan kewajiban.'),
      bs('L137-D2', 'Pembeli opsi punya kewajiban untuk membeli atau menjual.', false,
        'Pembeli opsi punya hak, bukan kewajiban.', 'Tepat. Pembeli punya hak.', 'Ingat perbedaan pembeli dan penjual.', 'Salah paham opsi.', 'Pahami posisi pembeli dan penjual.'),
    ]),

  L(138, 'Opsi: Nilai Intrinsik dan Waktu', 'Memisahkan nilai intrinsik dan nilai waktu.',
    ['Nilai intrinsik call = max(0, harga pasar - strike).', 'Nilai waktu berkurang mendekati jatuh tempo.', 'Premi = nilai intrinsik + nilai waktu.'],
    [
      hit('L138-D1', 'Call strike Rp1.000, harga pasar Rp1.050, premi Rp80. Nilai waktu adalah...', 'Premi dikurangi nilai intrinsik.',
        [['Rp30', true, 'Benar. Intrinsik Rp50, premi Rp80, nilai waktu Rp30.'], ['Rp80', false, 'Itu premi total.'], ['Rp50', false, 'Itu nilai intrinsik.']],
        'Nilai waktu = premi - nilai intrinsik.', 'Salah memisahkan komponen premi.', 'Hitung intrinsik dulu.'),
      pil('L138-D2', 'Mendekati jatuh tempo, nilai waktu opsi cenderung...',
        [['Naik', false, 'Nilai waktu cenderung menyusut.'], ['Turun', true, 'Benar. Waktu yang tersisa berkurang.'], ['Tetap', false, 'Berkurang seiring waktu.']],
        'Nilai waktu menyusut seiring waktu.', 'Mengabaikan peluruhan waktu.', 'Ingat peluruhan waktu.'),
    ]),

  L(139, 'Opsi untuk Lindung Nilai', 'Menggunakan put untuk melindungi portofolio.',
    ['Protective put memberi batas kerugian dengan membayar premi.', 'Premi adalah biaya asuransi portofolio.', 'Strike menentukan level perlindungan.'],
    [
      pil('L139-D1', 'Anda memiliki saham dan khawatir penurunan. Membeli put dapat...',
        [['Membatasi kerugian di bawah strike dengan biaya premi', true, 'Benar. Seperti asuransi.'], ['Menghilangkan semua risiko', false, 'Ada biaya dan risiko lain.'], ['Membuat saham pasti naik', false, 'Tidak mengubah arah pasar.']],
        'Protective put menjadi asuransi dengan biaya premi.', 'Mengira lindung nilai gratis.', 'Hitung biaya premi.'),
      bs('L139-D2', 'Lindung nilai dengan opsi selalu tanpa biaya.', false,
        'Ada premi atau biaya lain.', 'Tepat. Ada biaya.', 'Hitung biaya lindung nilai.', 'Mengira lindung nilai gratis.', 'Bandingkan biaya dan manfaat.'),
    ]),

  L(140, 'Ujian Profesional I', 'Mengulang volatilitas, Sharpe, drawdown, dan opsi.',
    ['Ujian mengulang level 131 sampai 139.', 'Syarat lulus 70 persen.'],
    [
      hit('L140-D1', 'Drawdown 40%. Kenaikan yang dibutuhkan untuk pulih adalah...', 'Dari 60 ke 100.',
        [['Sekitar 67%', true, 'Benar. Dari 60 ke 100 perlu naik sekitar 66,7%.'], ['40%', false, 'Itu tidak cukup untuk pulih.'], ['100%', false, 'Itu untuk drawdown 50%.']],
        'Pemulihan dihitung dari nilai yang tersisa.', 'Menyamakan persen.', 'Hitung dari nilai sisa.'),
      pil('L140-D2', 'Anda memiliki opsi put dan saham. Harga pasar turun di bawah strike. Put...',
        [['Melindungi dari penurunan di bawah strike', true, 'Benar. Nilai put naik saat harga turun.'], ['Tidak berpengaruh', false, 'Put memberi perlindungan.'], ['Menambah kerugian', false, 'Put justru membantu.']],
        'Put memberi perlindungan di bawah strike.', 'Salah memahami put.', 'Pahami fungsi put.'),
    ], { tantangan: 'Ujian Profesional I' }),

  L(141, 'Kontrak Berjangka', 'Memahami futures sebagai kontrak masa depan.',
    ['Futures adalah kontrak membeli atau menjual aset pada harga dan tanggal tertentu.', 'Futures memakai margin.', 'Futures bisa dipakai untuk lindung nilai atau spekulasi.'],
    [
      pil('L141-D1', 'Produsen minyak ingin mengunci harga jual. Instrumen yang relevan...',
        [['Kontrak futures untuk menjual di harga tertentu', true, 'Benar. Mengunci harga untuk lindung nilai.'], ['Membeli saham acak', false, 'Tidak mengunci harga.'], ['Menyimpan minyak tanpa rencana', false, 'Tidak mengunci harga.']],
        'Futures dipakai untuk mengunci harga masa depan.', 'Salah memilih instrumen.', 'Cocokkan instrumen dengan tujuan.'),
      bs('L141-D2', 'Futures tanpa margin tidak mengandung risiko leverage.', false,
        'Futures menggunakan leverage melalui margin.', 'Tepat. Ada leverage.', 'Pahami risiko margin.', 'Salah paham margin.', 'Hitung risiko margin.'),
    ]),

  L(142, 'Margin dan Leverage', 'Memahami leverage dan risiko margin call.',
    ['Leverage memperbesar untung dan rugi.', 'Margin call terjadi saat dana tidak mencukupi.', 'Leverage tinggi mempersempit ruang kesalahan.'],
    [
      hit('L142-D1', 'Modal Rp10 juta, leverage 5 kali, harga naik 10%. Keuntungan terhadap modal kira-kira...', 'Posisi 50 juta naik 10% = 5 juta, dibagi modal.',
        [['50%', true, 'Benar. 5 juta / 10 juta = 50%.'], ['10%', false, 'Itu tanpa leverage.'], ['5%', false, 'Salah bagi.']],
        'Leverage memperbesar persentase terhadap modal.', 'Lupa leverage.', 'Hitung posisi dan modal.'),
      bs('L142-D2', 'Leverage tinggi aman jika arah harga sudah jelas.', false,
        'Arah bisa salah, dan leverage memperbesar kerugian.', 'Tepat. Tidak ada kepastian.', 'Batasi leverage.', 'Terlalu percaya arah.', 'Gunakan leverage rendah.'),
    ]),

  L(143, 'Lindung Nilai Mata Uang', 'Memahami risiko kurs pada aset luar negeri.',
    ['Aset luar negeri berisiko kurs.', 'Lindung nilai kurs bisa membatasi dampak tetapi punya biaya.', 'Pertimbangkan porsi aset valuta asing.'],
    [
      pil('L143-D1', 'Anda memiliki aset dolar yang besar dan takut rupiah menguat. Risikonya...',
        [['Hasil dalam rupiah turun jika rupiah menguat', true, 'Benar. Penguatan rupiah menurunkan nilai aset dolar dalam rupiah.'], ['Tidak ada', false, 'Ada risiko kurs.'], ['Hasil naik', false, 'Itu kebalikannya.']],
        'Penguatan rupiah menurunkan nilai aset dolar dalam rupiah.', 'Mengabaikan arah kurs.', 'Hitung dampak kurs.'),
      bs('L143-D2', 'Lindung nilai kurs selalu gratis.', false,
        'Lindung nilai biasanya memiliki biaya.', 'Tepat. Ada biaya.', 'Hitung biaya.', 'Mengira gratis.', 'Bandingkan biaya dan manfaat.'),
    ]),

  L(144, 'Inflasi dan Suku Bunga', 'Menganalisis hubungan inflasi dan suku bunga.',
    ['Bank sentral sering menaikkan suku bunga untuk meredam inflasi.', 'Kenaikan suku bunga menekan harga obligasi dan saham tertentu.', 'Dampak tiap sektor berbeda.'],
    [
      pil('L144-D1', 'Inflasi naik dan bank sentral diperkirakan menaikkan suku bunga. Dampak paling besar biasanya pada...',
        [['Obligasi tenor panjang', true, 'Benar. Durasi panjang paling sensitif terhadap yield.'], ['Deposito pendek', false, 'Dampaknya lebih kecil.'], ['Tidak ada aset', false, 'Banyak aset terdampak.']],
        'Obligasi tenor panjang paling sensitif terhadap kenaikan suku bunga.', 'Mengabaikan durasi.', 'Pantau ekspektasi suku bunga.'),
      bs('L144-D2', 'Kenaikan suku bunga selalu buruk untuk semua saham.', false,
        'Dampak tergantung sektor dan kondisi.', 'Tepat. Tidak semua buruk.', 'Analisis per sektor.', 'Menggeneralisasi.', 'Petakan dampak sektor.'),
    ]),

  L(145, 'Siklus Ekonomi', 'Membaca fase siklus ekonomi.',
    ['Siklus terdiri dari ekspansi, puncak, kontraksi, dan dasar.', 'Indikator ekonomi berubah sebelum harga pasar.', 'Sektor berbeda kinerjanya di tiap fase.'],
    [
      pil('L145-D1', 'Pengangguran turun, produksi naik, dan kredit tumbuh. Fase siklus yang paling mungkin...',
        [['Ekspansi', true, 'Benar. Ciri ekspansi.'], ['Kontraksi', false, 'Ciri kontraksi berbeda.'], ['Dasar krisis', false, 'Tidak sesuai data.']],
        'Data ketenagakerjaan dan produksi menunjukkan ekspansi.', 'Salah membaca indikator.', 'Gunakan beberapa indikator.'),
      bs('L145-D2', 'Harga saham selalu bergerak sejalan dengan data ekonomi terkini.', false,
        'Pasar sering bergerak lebih dulu mengantisipasi ekonomi.', 'Tepat. Pasar mengantisipasi.', 'Pantau ekspektasi.', 'Menganggap pasar terlambat.', 'Bandingkan harga dengan ekspektasi.'),
    ]),

  L(146, 'Rotasi Sektor', 'Memindahkan porsi antar sektor mengikuti siklus.',
    ['Rotasi sektor memindahkan alokasi ke sektor yang diuntungkan fase ekonomi.', 'Rotasi berisiko jika salah membaca fase.', 'Biaya transaksi perlu diperhitungkan.'],
    [
      pil('L146-D1', 'Ekonomi memasuki fase awal pemulihan. Rotasi yang paling masuk akal...',
        [['Menambah sektor siklikal bertahap', true, 'Benar. Sektor siklikal sering diuntungkan awal pemulihan.'], ['Menjual semua sektor', false, 'Tidak sesuai rotasi.'], ['Hanya defensif', false, 'Kurang sesuai fase awal.']],
        'Rotasi mengikuti fase dan dilakukan bertahap.', 'Rotasi total yang reaktif.', 'Lakukan rotasi bertahap.'),
      bs('L146-D2', 'Rotasi sektor pasti meningkatkan imbal hasil.', false,
        'Rotasi bisa salah waktu dan menambah biaya.', 'Tepat. Tidak pasti.', 'Uji strategi.', 'Mengira rotasi pasti.', 'Batasi porsi rotasi.'),
    ]),

  L(147, 'Analisis Laporan Arus Kas Lanjutan', 'Menilai kualitas laba melalui arus kas.',
    ['Rasio kualitas laba = arus kas operasi dibagi laba bersih.', 'Rasio di atas 1 umumnya lebih sehat.', 'Piutang yang naik lebih cepat dari penjualan perlu diwaspadai.'],
    [
      hit('L147-D1', 'Laba bersih Rp100 miliar, arus kas operasi Rp80 miliar. Rasio kualitas laba adalah...', 'Bagi arus kas dengan laba.',
        [['0,8 kali', true, 'Benar. 80 / 100 = 0,8.'], ['1,25 kali', false, 'Terbalik.'], ['180 kali', false, 'Menjumlahkan.']],
        'Rasio di bawah 1 menandakan laba belum sepenuhnya menjadi kas.', 'Membalik rumus.', 'Cek kualitas laba.'),
      pil('L147-D2', 'Piutang naik 60% sementara penjualan naik 10%. Yang perlu diwaspadai...',
        [['Kemungkinan piutang tidak tertagih', true, 'Benar. Pertumbuhan piutang jauh di atas penjualan.'], ['Tidak ada', false, 'Ada sinyal.'], ['Hanya kenaikan penjualan', false, 'Penjualan naik sedikit.']],
        'Piutang yang tumbuh cepat bisa menandakan masalah penagihan.', 'Mengabaikan piutang.', 'Telusuri umur piutang.'),
    ]),

  L(148, 'Pemodelan Laba Skenario', 'Membuat skenario laba untuk valuasi.',
    ['Skenario optimis, dasar, dan pesimis membantu menilai risiko.', 'Asumsi margin dan volume perlu dijelaskan.', 'Probabilitas memperkuat analisis.'],
    [
      hit('L148-D1', 'Skenario dasar laba Rp100 miliar (peluang 50%), optimis Rp150 miliar (25%), pesimis Rp50 miliar (25%). Nilai laba harapan adalah...', 'Jumlahkan probabilitas dikali nilai.',
        [['Rp100 miliar', true, 'Benar. 0,5×100 + 0,25×150 + 0,25×50 = 100.'], ['Rp150 miliar', false, 'Itu skenario optimis.'], ['Rp50 miliar', false, 'Itu skenario pesimis.']],
        'Nilai harapan adalah jumlah probabilitas dikali hasil.', 'Memilih satu skenario saja.', 'Gunakan probabilitas.'),
      bs('L148-D2', 'Skenario pesimis tidak perlu dianalisis jika perusahaan terlihat kuat.', false,
        'Skenario pesimis membantu mengukur risiko.', 'Tepat. Perlu dianalisis.', 'Uji skenario pesimis.', 'Mengabaikan pesimis.', 'Selalu buat skenario pesimis.'),
    ]),

  L(149, 'Event Study: Pengumuman Laba', 'Memahami reaksi pasar terhadap pengumuman.',
    ['Pasar sering bereaksi sebelum pengumuman.', 'Reaksi bisa berbeda dari angka laba karena ekspektasi.', 'Efek bisa berbalik setelah beberapa hari.'],
    [
      pil('L149-D1', 'Laba naik 20% tetapi harga turun setelah pengumuman. Kemungkinan penyebabnya...',
        [['Laba di bawah ekspektasi pasar', true, 'Benar. Ekspektasi lebih penting daripada angka mentah.'], ['Pasar tidak rasional selamanya', false, 'Terlalu sederhana.'], ['Tidak mungkin', false, 'Bisa terjadi.']],
        'Harga mencerminkan ekspektasi, bukan hanya angka.', 'Mengabaikan ekspektasi.', 'Bandingkan dengan ekspektasi konsensus.'),
      bs('L149-D2', 'Kenaikan laba selalu menaikkan harga saham.', false,
        'Harga bergantung pada ekspektasi.', 'Tepat. Tergantung ekspektasi.', 'Pantau ekspektasi.', 'Menganggap laba pasti menaikkan harga.', 'Bandingkan dengan ekspektasi.'),
    ]),

  L(150, 'Dividen dan Buyback', 'Memahami dividen dan pembelian kembali saham.',
    ['Dividen membagi kas kepada pemegang saham.', 'Buyback mengurangi jumlah saham beredar.', 'Keduanya bisa memberi sinyal manajemen.'],
    [
      pil('L150-D1', 'Perusahaan mengumumkan buyback besar saat harga saham turun. Sinyalnya bisa...',
        [['Manajemen menilai saham murah atau ingin menjaga kepercayaan', true, 'Benar. Sinyal bisa bervariasi.'], ['Pasti buruk', false, 'Tidak selalu.'], ['Tidak ada arti', false, 'Ada arti.']],
        'Buyback bisa menjadi sinyal manajemen, tetapi perlu konteks.', 'Mengartikan buyback secara tunggal.', 'Cek alasan dan kemampuan kas.'),
      bs('L150-D2', 'Buyback selalu meningkatkan nilai setiap pemegang saham.', false,
        'Buyback tergantung harga beli dan kondisi kas.', 'Tepat. Tergantung kondisi.', 'Cek harga buyback dan kas.', 'Mengira buyback selalu baik.', 'Analisis motif buyback.'),
    ]),

  L(151, 'Corporate Action: Right Issue dan Split', 'Memahami right issue dan stock split.',
    ['Right issue menawarkan saham baru ke pemegang saham lama.', 'Stock split membagi saham tanpa mengubah nilai total kepemilikan.', 'Right issue bisa menekan harga jika dilakukan murah.'],
    [
      pil('L151-D1', 'Saham dipecah 1 menjadi 2 (stock split). Kepemilikan Anda...',
        [['Jumlah lembar bertambah, nilai total secara teori sama', true, 'Benar. Nilai total tidak berubah secara teori.'], ['Nilai bertambah dua kali', false, 'Tidak secara teori.'], ['Hilang', false, 'Tidak hilang.']],
        'Stock split mengubah jumlah lembar, bukan nilai total.', 'Salah paham split.', 'Hitung nilai total setelah corporate action.'),
      bs('L151-D2', 'Right issue selalu menguntungkan pemegang saham lama.', false,
        'Tergantung harga dan rasio penawaran.', 'Tepat. Tergantung kondisi.', 'Hitung dampak harga.', 'Mengira selalu menguntungkan.', 'Bandingkan harga right issue.'),
    ]),

  L(152, 'Tata Kelola Perusahaan', 'Menilai kualitas tata kelola.',
    ['Tata kelola yang baik melindungi pemegang saham minoritas.', 'Struktur kepemilikan dan transparansi penting.', 'Konflik kepentingan adalah risiko tata kelola.'],
    [
      pil('L152-D1', 'Direksi memiliki transaksi besar dengan pihak terkait tanpa transparansi. Ini menandakan...',
        [['Risiko tata kelola yang perlu diwaspadai', true, 'Benar. Konflik kepentingan.'], ['Tata kelola sempurna', false, 'Itu tanda bahaya.'], ['Tidak relevan', false, 'Sangat relevan.']],
        'Transaksi pihak terkait tanpa transparansi adalah risiko.', 'Mengabaikan tata kelola.', 'Cek transparansi dan keterbukaan.'),
      bs('L152-D2', 'Tata kelola tidak memengaruhi nilai perusahaan.', false,
        'Tata kelola berdampak pada nilai dan risiko.', 'Tepat. Berdampak.', 'Nilai tata kelola.', 'Mengabaikan tata kelola.', 'Cek laporan dan kepemilikan.'),
    ]),

  L(153, 'Likuiditas dan Spread', 'Memahami likuiditas dan selisih bid-offer.',
    ['Spread adalah selisih harga beli dan jual terbaik.', 'Spread lebar menandakan likuiditas rendah.', 'Likuiditas rendah membuat sulit keluar dari posisi.'],
    [
      pil('L153-D1', 'Saham dengan spread lebar dan volume rendah. Risiko utamanya...',
        [['Sulit keluar dengan harga wajar', true, 'Benar. Likuiditas menentukan eksekusi.'], ['Tidak ada risiko', false, 'Ada risiko eksekusi.'], ['Harga pasti naik', false, 'Tidak ada kepastian.']],
        'Spread lebar dan volume rendah meningkatkan biaya keluar.', 'Mengabaikan likuiditas.', 'Gunakan limit order.'),
      bs('L153-D2', 'Spread tidak memengaruhi biaya transaksi.', false,
        'Spread adalah biaya tersembunyi.', 'Tepat. Spread adalah biaya.', 'Hitung spread sebelum order.', 'Mengabaikan spread.', 'Hitung spread dalam persen.'),
    ]),

  L(154, 'Mikrostruktur: Order Book', 'Membaca order book bid dan offer.',
    ['Bid adalah antrean beli, offer adalah antrean jual.', 'Kedalaman book menunjukkan jumlah lot di setiap level.', 'Ketidakseimbangan bid dan offer bisa memberi petunjuk tekanan.'],
    [
      pil('L154-D1', 'Bid di tiap level jauh lebih besar dari offer. Interpretasi awal...',
        [['Tekanan beli lebih besar dalam jangka pendek', true, 'Benar. Tetapi bisa berubah cepat.'], ['Pasti naik', false, 'Tidak ada kepastian.'], ['Tidak relevan', false, 'Relevan sebagai petunjuk.']],
        'Ketidakseimbangan book hanya petunjuk jangka pendek.', 'Menganggap book sebagai kepastian.', 'Kombinasikan dengan harga dan volume.'),
      bs('L154-D2', 'Order book menunjukkan seluruh investor di pasar.', false,
        'Order book hanya menampilkan order aktif, bukan semua pelaku.', 'Tepat. Hanya order aktif.', 'Pahami keterbatasan book.', 'Salah paham book.', 'Gunakan book sebagai satu sinyal.'),
    ]),

  L(155, 'Jenis Order dan Eksekusi', 'Memilih jenis order yang tepat.',
    ['Market order mengutamakan kepastian eksekusi.', 'Limit order mengutamakan kontrol harga.', 'Stop order terpicu saat level tercapai.'],
    [
      pil('L155-D1', 'Anda ingin masuk hanya jika harga turun ke Rp950 dan tidak mau membayar lebih. Order yang tepat...',
        [['Market order', false, 'Market order bisa membeli lebih mahal.'], ['Limit order di Rp950', true, 'Benar. Kontrol harga.'], ['Stop order di atas harga', false, 'Itu untuk kondisi berbeda.']],
        'Limit order mengendalikan harga masuk.', 'Market order saat ingin kontrol harga.', 'Pilih order sesuai tujuan harga.'),
      bs('L155-D2', 'Stop order selalu menjamin harga eksekusi sesuai level.', false,
        'Setelah terpicu, eksekusi bisa di harga berbeda.', 'Tepat. Bisa slippage.', 'Perhitungkan slippage.', 'Mengira harga pasti.', 'Pahami risiko slippage.'),
    ]),

  L(156, 'Slippage dan Biaya Transaksi', 'Menghitung dampak slippage.',
    ['Slippage adalah selisih harga yang diharapkan dan harga eksekusi.', 'Order besar di book tipis menimbulkan slippage besar.', 'Biaya dan slippage mengurangi hasil.'],
    [
      hit('L156-D1', 'Harga diharapkan Rp1.000, eksekusi rata-rata Rp1.008. Slippage dalam persen adalah...', 'Selisih dibagi harga yang diharapkan.',
        [['0,8%', true, 'Benar. 8 / 1.000 = 0,8%.'], ['8%', false, 'Salah desimal.'], ['0,08%', false, 'Salah desimal.']],
        'Slippage adalah selisih relatif terhadap harga yang diharapkan.', 'Salah desimal.', 'Hitung slippage dalam persen.'),
      bs('L156-D2', 'Slippage tidak perlu diperhitungkan jika menggunakan market order.', false,
        'Market order justru rawan slippage.', 'Tepat. Justru rawan.', 'Gunakan limit order.', 'Mengabaikan slippage.', 'Hitung slippage.'),
    ]),

  L(157, 'Pengujian Strategi (Backtest)', 'Menguji strategi pada data historis.',
    ['Backtest menguji aturan pada data masa lalu.', 'Backtest harus memperhitungkan biaya dan slippage.', 'Hasil backtest tidak menjamin masa depan.'],
    [
      pil('L157-D1', 'Backtest menunjukkan hasil luar biasa tanpa memasukkan biaya. Langkah berikutnya...',
        [['Memasukkan biaya dan slippage, lalu menguji ulang', true, 'Benar. Hasil realistis.'], ['Langsung trading besar', false, 'Belum realistis.'], ['Mempercayai hasil', false, 'Belum tentu realistis.']],
        'Backtest tanpa biaya cenderung terlalu optimis.', 'Menganggap backtest pasti benar.', 'Tambahkan biaya dan uji di data berbeda.'),
      bs('L157-D2', 'Backtest dengan data masa lalu menjamin hasil di masa depan.', false,
        'Tidak ada jaminan.', 'Tepat. Tidak menjamin.', 'Uji out-of-sample.', 'Percaya backtest.', 'Gunakan uji di data baru.'),
    ]),

  L(158, 'Overfitting', 'Mengenali strategi yang terlalu disesuaikan dengan data masa lalu.',
    ['Overfitting terjadi saat strategi cocok sempurna di data historis tetapi gagal di data baru.', 'Parameter terlalu banyak meningkatkan risiko overfitting.', 'Uji di periode berbeda membantu.'],
    [
      pil('L158-D1', 'Strategi dengan 15 parameter sangat cocok dengan data masa lalu tetapi gagal di data baru. Masalahnya...',
        [['Overfitting', true, 'Benar. Terlalu cocok dengan data historis.'], ['Kurang data', false, 'Masalah utamanya kelebihan penyesuaian.'], ['Biaya terlalu rendah', false, 'Bukan penyebab utama.']],
        'Terlalu banyak parameter membuat strategi tidak tangguh.', 'Mengoptimasi berlebihan.', 'Sederhanakan dan uji di data baru.'),
      bs('L158-D2', 'Strategi yang paling cocok dengan data masa lalu adalah yang terbaik.', false,
        'Bisa jadi overfitting.', 'Tepat. Perlu uji di data baru.', 'Gunakan validasi.', 'Mengoptimasi tanpa validasi.', 'Uji out-of-sample.'),
    ]),

  L(159, 'Simulasi Portofolio Lintas Aset', 'Menggabungkan saham, obligasi, emas, dan kas.',
    ['Portofolio lintas aset menyeimbangkan risiko dan imbal hasil.', 'Hitung kinerja tertimbang.', 'Evaluasi korelasi dan risiko.'],
    [
      hit('L159-D1', 'Saham 50% (return 10%), obligasi 30% (return 6%), emas 20% (return -2%). Return portofolio kira-kira...', 'Jumlahkan bobot dikali return.',
        [['6,4%', true, 'Benar. 50% × 10% = 5%; 30% × 6% = 1,8%; 20% × -2% = -0,4%; jumlahnya 6,4%.'], ['6,6%', false, 'Hitung ulang: emas menurunkan hasil sebesar 0,4%.'], ['10%', false, 'Itu hanya saham.']],
        'Return portofolio adalah jumlah bobot dikali return.', 'Tidak memberi bobot.', 'Hitung kinerja tertimbang.'),
      pil('L159-D2', 'Setelah simulasi, risiko portofolio terlalu tinggi. Langkah yang tepat...',
        [['Menambah saham', false, 'Menambah risiko.'], ['Mengurangi porsi aset berisiko sesuai batas', true, 'Benar. Sesuai toleransi.'], ['Mengabaikan risiko', false, 'Tidak bijak.']],
        'Penyesuaian risiko dilakukan dengan mengubah alokasi.', 'Menambah risiko saat sudah tinggi.', 'Tetapkan batas risiko.'),
    ]),

  L(160, 'Ujian Akhir Profesional', 'Mengulang seluruh level Profesional.', ['Ujian ini mengulang risiko terukur, opsi, makro, analisis perusahaan, dan mikrostruktur.', 'Syarat lulus 70 persen.'],
    [
      pil('L160-D1', 'Portofolio punya volatilitas tinggi dan drawdown besar. Langkah pertama yang paling tepat...',
        [['Mengukur risiko dan menetapkan batas', true, 'Benar. Ukur sebelum bertindak.'], ['Menambah posisi', false, 'Menambah risiko.'], ['Menutup semua tanpa analisis', false, 'Reaktif.']],
        'Pengukuran risiko mendahului keputusan.', 'Bertindak tanpa pengukuran.', 'Ukur, batasi, dan evaluasi.'),
      dd('L160-D2', 'Pasangkan istilah dengan definisinya.',
        [['Drawdown', 'Penurunan dari puncak nilai'], ['Slippage', 'Selisih harga eksekusi dan harapan'], ['Overfitting', 'Strategi terlalu cocok dengan data masa lalu']],
        'Istilah ini sering dipakai dalam manajemen risiko dan eksekusi.', 'Mengacaukan istilah risiko.', 'Pahami istilah sebelum mengambil keputusan.'),
    ], { tantangan: 'Ujian Akhir Profesional' }),
];

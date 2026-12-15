import type { Level } from '../types';
import { L, pil, hit, sen, bs, dd, ur } from './helpers';

// Tier 3 — Menengah (61–95): analisis top-down, teknikal lanjutan, manajemen risiko, dan psikologi.
export const LEVELS_061_095: Level[] = [
  L(61, 'Analisis Top-Down', 'Menganalisis investasi dari makro ke saham.',
    ['Top-down: makro (ekonomi) lalu sektor lalu perusahaan.', 'Bottom-up: mulai dari perusahaan lalu lihat konteks sektor.', 'Keduanya dipakai bersama oleh analis berpengalaman.'],
    [
      ur('L061-D1', 'Susun urutan analisis top-down yang benar.',
        ['Kondisi makro (BI-Rate, inflasi, pertumbuhan)', 'Kondisi sektor (siklus dan permintaan)', 'Kualitas perusahaan (laba, utang, manajemen)', 'Valuasi dan keputusan'],
        'Top-down dimulai dari gambaran besar lalu mengerucut ke saham tertentu.', 'Langsung memilih saham tanpa konteks makro dan sektor.', 'Tanyakan dulu kondisi makro dan sektor.'),
      pil('L061-D2', 'BI-Rate turun. Sektor yang biasanya terbantu adalah...',
        [['Perbankan dengan kredit berbunga floating', false, 'Margin bunga bisa tertekan, perlu dicermati.'], ['Properti dan konsumsi yang sensitif terhadap bunga pembiayaan', true, 'Benar. Bunga rendah menekan biaya KPR dan mendorong konsumsi.'], ['Deposito', false, 'Bunga turun membuat deposito kurang menarik.']],
        'Bunga turun biasanya membantu sektor yang bergantung pada pembiayaan.', 'Menganggap satu variabel makro berdampak sama ke semua sektor.', 'Petakan dampak tiap variabel makro ke sektor.'),
    ]),

  L(62, 'Economic Moat', 'Menilai keunggulan kompetitif yang sulit ditiru.',
    ['Moat adalah keunggulan yang sulit ditiru pesaing.', 'Contoh: merek kuat, skala, biaya rendah, jaringan, hambatan regulasi.', 'Moat yang kuat terlihat dari margin dan ROE yang konsisten.'],
    [
      pil('L062-D1', 'Mana yang paling menunjukkan moat?',
        [['Pertumbuhan laba satu kuartal', false, 'Satu kuartal belum membuktikan moat.'], ['Margin dan ROE tinggi yang konsisten bertahun-tahun', true, 'Benar. Keunggulan yang bertahan lama.'], ['Harga saham naik sebulan', false, 'Harga bisa naik karena spekulasi.']],
        'Moat terbukti dari kinerja yang konsisten.', 'Terkecoh lonjakan satu periode.', 'Periksa tren lima tahun.'),
      sen('L062-D2', 'Perusahaan A punya jaringan distribusi terluas dan biaya per unit terendah di sektornya. Anda menilai...',
        'Pesaing kecil kesulitan menyaingi harganya.',
        [['Tidak punya keunggulan', false, 'Biaya rendah dan jaringan luas adalah keunggulan.'], ['Memiliki moat berbasis skala dan biaya', true, 'Benar. Skala sulit ditiru.'], ['Pasti bangkrut', false, 'Tidak ada dasar untuk itu.']],
        'Skala dan biaya rendah membentuk moat.', 'Menganggap keunggulan biaya tidak penting.', 'Cek apakah keunggulan itu berkelanjutan.'),
    ]),

  L(63, 'Bottom-Up dan Valuasi Relatif', 'Membandingkan valuasi antar perusahaan sejenis.',
    ['Valuasi relatif membandingkan PER dan PBV dengan peer.', 'Peer harus sebanding dari sisi model bisnis dan ukuran.', 'Diskon valuasi bisa wajar atau jebakan.'],
    [
      hit('L063-D1', 'Saham A PER 8 kali, saham B PER 16 kali. Pertumbuhan laba A dan B sama. Secara relatif...', 'Bandingkan PER pada pertumbuhan sama.',
        [['A lebih murah relatif terhadap laba', true, 'Benar. Dengan pertumbuhan sama, PER lebih rendah berarti lebih murah.'], ['B lebih murah', false, 'PER lebih tinggi berarti lebih mahal.'], ['Keduanya sama', false, 'Kedua PER berbeda.']],
        'PER lebih rendah dengan pertumbuhan sama lebih menarik.', 'Membandingkan PER tanpa melihat pertumbuhan.', 'Selalu cek pertumbuhan saat membandingkan PER.'),
      bs('L063-D2', 'PER rendah selalu berarti saham murah.', false,
        'PER rendah bisa mencerminkan risiko atau laba yang akan turun.', 'Tepat. Perlu konteks.', 'Cek alasan PER rendah.', 'Menganggap PER rendah sebagai diskon pasti.', 'Bandingkan dengan peer dan prospek laba.'),
    ]),

  L(64, 'Siklus Ekonomi dan Sektor', 'Memetakan sektor pada fase siklus ekonomi.',
    ['Fase ekspansi: permintaan naik, sektor siklikal sering unggul.', 'Fase kontraksi: sektor defensif cenderung lebih tahan.', 'Pergeseran antar sektor sering mengikuti siklus.'],
    [
      pil('L064-D1', 'Ekonomi memasuki fase pemulihan kuat. Sektor yang biasanya unggul...',
        [['Konsumsi pokok defensif', false, 'Defensif cenderung unggul saat kontraksi.'], ['Siklikal seperti otomotif dan material', true, 'Benar. Permintaan membaik saat ekspansi.'], ['Tidak ada sektor', false, 'Ada sektor yang biasanya diuntungkan.']],
        'Sektor siklikal sensitif terhadap pertumbuhan ekonomi.', 'Memakai strategi defensif saat ekonomi tumbuh kuat.', 'Kaitkan sektor dengan fase siklus.'),
      dd('L064-D2', 'Pasangkan fase dengan karakter sektor yang lebih sering unggul.',
        [['Ekspansi', 'Siklikal'], ['Kontraksi', 'Defensif'], ['Pemulihan awal', 'Keuangan dan properti']],
        'Setiap fase memiliki sektor yang relatif diuntungkan.', 'Mengabaikan fase siklus.', 'Pantau indikator ekonomi.'),
    ]),

  L(65, 'Inflasi dan Saham', 'Memahami dampak inflasi pada margin dan valuasi.',
    ['Inflasi tinggi bisa menekan margin jika biaya tidak bisa diteruskan.', 'Perusahaan dengan daya tawar harga cenderung lebih tahan.', 'Suku bunga biasanya naik untuk meredam inflasi.'],
    [
      pil('L065-D1', 'Inflasi bahan baku naik tajam. Perusahaan yang paling tangguh biasanya...',
        [['Tidak mampu menaikkan harga sama sekali', false, 'Itu kelemahan.'], ['Punya daya tawar untuk meneruskan kenaikan biaya', true, 'Benar. Margin lebih terlindungi.'], ['Menaikkan utang secara besar-besaran', false, 'Menambah risiko.']],
        'Daya tawar harga melindungi margin saat inflasi.', 'Menganggap semua perusahaan terdampak sama.', 'Nilai pricing power perusahaan.'),
      bs('L065-D2', 'Inflasi tinggi selalu baik untuk semua saham.', false,
        'Dampaknya berbeda tiap sektor dan perusahaan.', 'Tepat. Tidak semua diuntungkan.', 'Analisis per sektor.', 'Generalisasi dampak inflasi.', 'Cek pricing power.'),
    ]),

  L(66, 'Pola Pembalikan', 'Mengenali pola pembalikan tren.',
    ['Double top menandakan potensi pembalikan turun setelah dua puncak sejajar.', 'Double bottom menandakan potensi pembalikan naik.', 'Pola butuh konfirmasi penembusan level kunci.'],
    [
      pil('L066-D1', 'Harga membentuk dua puncak di level sama, lalu menembus leher ke bawah dengan volume naik. Pola...',
        [['Double top, potensi pembalikan turun', true, 'Benar. Penembusan leher dengan volume mengonfirmasi.'], ['Double bottom, pasti naik', false, 'Pola berbeda dan arahnya terbalik.'], ['Tidak bermakna', false, 'Pola ini cukup dikenal.']],
        'Double top dikonfirmasi saat leher ditembus.', 'Masuk sebelum konfirmasi.', 'Tunggu penembusan dan volume.'),
      bs('L066-D2', 'Pola pembalikan selalu berhasil tanpa konfirmasi.', false,
        'Pola sering gagal tanpa konfirmasi.', 'Tepat. Perlu konfirmasi.', 'Gunakan stop loss.', 'Terlalu percaya pada pola.', 'Tunggu konfirmasi dan batasi risiko.'),
    ]),

  L(67, 'Breakout dan Konfirmasi', 'Memahami breakout yang valid.',
    ['Breakout adalah penembusan resistance dengan volume.', 'Breakout palsu sering terjadi.', 'Retest dapat memberi konfirmasi.'],
    [
      pil('L067-D1', 'Harga menembus resistance dengan volume rendah. Anda...',
        [['Langsung membeli penuh', false, 'Volume rendah melemahkan validitas.'], ['Menunggu konfirmasi volume atau retest', true, 'Benar. Mengurangi risiko breakout palsu.'], ['Menjual', false, 'Tidak ada dasar untuk itu.']],
        'Breakout tanpa volume bisa palsu.', 'Membeli saat breakout tanpa konfirmasi.', 'Tunggu volume dan retest.'),
      hit('L067-D2', 'Resistance Rp1.000. Harga menembus ke Rp1.030 lalu turun kembali ke Rp990 dalam sehari. Ini kemungkinan...', 'Harga kembali di bawah level tembus.',
        [['Breakout palsu', true, 'Benar. Harga kembali di bawah level.'], ['Breakout valid', false, 'Harga tidak bertahan di atas level.'], ['Support baru', false, 'Harga tidak bertahan.']],
        'Penembusan yang gagal bertahan adalah breakout palsu.', 'Tidak memperhatikan kembalinya harga.', 'Keluar cepat saat level tidak bertahan.'),
    ]),

  L(68, 'Bollinger Bands', 'Membaca lebar pita dan posisi harga.',
    ['Bollinger Bands terdiri dari MA20 dan dua pita standar deviasi.', 'Pita menyempit menandakan volatilitas rendah.', 'Harga menyentuh pita bukan sinyal beli atau jual otomatis.'],
    [
      pil('L068-D1', 'Pita Bollinger menyempit tajam. Interpretasi awal...',
        [['Volatilitas rendah, potensi gerak besar berikutnya', true, 'Benar. Penyempitan sering mendahului pergerakan.'], ['Pasti turun', false, 'Arah belum jelas.'], ['Pasti naik', false, 'Arah belum jelas.']],
        'Penyempitan menandakan periode tenang sebelum gerak besar.', 'Menebak arah dari penyempitan.', 'Tunggu arah dengan konfirmasi.'),
      bs('L068-D2', 'Harga yang menyentuh pita atas selalu harus dijual.', false,
        'Harga bisa tetap berada di pita atas saat tren kuat.', 'Tepat. Bukan sinyal jual otomatis.', 'Gunakan konteks tren.', 'Menjual otomatis.', 'Gabungkan dengan indikator lain.'),
    ]),

  L(69, 'MACD', 'Membaca MACD dan histogram.',
    ['MACD adalah selisih EMA 12 dan EMA 26.', 'Garis sinyal adalah EMA 9 dari MACD.', 'Histogram positif menandakan momentum naik.'],
    [
      pil('L069-D1', 'MACD memotong sinyal ke atas dan histogram membesar positif. Ini menandakan...',
        [['Momentum naik menguat', true, 'Benar. Persilangan dan histogram positif.'], ['Momentum turun', false, 'Itu kebalikannya.'], ['Pasti untung', false, 'Tidak ada kepastian.']],
        'Persilangan ke atas dan histogram positif menandakan momentum naik.', 'Membalik arti persilangan.', 'Konfirmasi dengan harga dan volume.'),
      bs('L069-D2', 'MACD selalu memberi sinyal tepat waktu tanpa tertinggal.', false,
        'MACD adalah indikator tertinggal dan bisa memberi sinyal terlambat.', 'Tepat. Indikator berbasis rata-rata tertinggal.', 'Terima keterlambatan sinyal.', 'Terlalu percaya indikator.', 'Gunakan manajemen risiko.'),
    ]),

  L(70, 'Ujian Menengah I', 'Mengulang analisis top-down, moat, siklus, dan teknikal.',
    ['Ujian mengulang level 61 sampai 69.', 'Syarat lulus 70 persen.'],
    [
      pil('L070-D1', 'Ekonomi melambat dan inflasi turun. Sektor yang paling mungkin lebih tahan adalah...',
        [['Siklikal berat', false, 'Biasanya terdampak perlambatan.'], ['Konsumsi pokok dan kesehatan', true, 'Benar. Permintaan relatif stabil.'], ['Properti mewah', false, 'Sensitif terhadap ekonomi.']],
        'Defensif lebih tahan saat ekonomi melambat.', 'Memilih siklikal saat perlambatan.', 'Kaitkan sektor dengan siklus.'),
      pil('L070-D2', 'Harga membentuk breakout dengan volume tipis dan MACD belum mengonfirmasi. Keputusan terbaik...',
        [['Membeli penuh', false, 'Banyak konfirmasi belum ada.'], ['Menunggu konfirmasi volume dan MACD', true, 'Benar. Konfirmasi ganda mengurangi risiko.'], ['Menjual seluruh posisi', false, 'Tidak ada dasar.']],
        'Konfirmasi ganda mengurangi keputusan prematur.', 'Bertindak berdasarkan satu sinyal.', 'Tunggu konfirmasi.'),
    ], { tantangan: 'Ujian Menengah I' }),

  L(71, 'Stochastic Oscillator', 'Membaca %K dan %D.',
    ['Stochastic membandingkan harga penutupan dengan rentang harga terakhir.', 'Nilai di atas 80 sering dianggap jenuh beli.', 'Nilai di bawah 20 sering dianggap jenuh jual.'],
    [
      pil('L071-D1', 'Stochastic %K 85 dan turun memotong %D. Ini sinyal...',
        [['Potensi pelemahan momentum', true, 'Benar. Jenuh beli dengan persilangan turun.'], ['Pasti naik', false, 'Tidak ada kepastian.'], ['Tidak relevan', false, 'Relevan sebagai konfirmasi.']],
        'Persilangan turun di area jenuh beli menandakan pelemahan.', 'Membeli di area jenuh beli.', 'Konfirmasi dengan tren.'),
      bs('L071-D2', 'Stochastic dan RSI selalu menghasilkan sinyal yang sama.', false,
        'Keduanya menghitung hal berbeda dan bisa berbeda sinyal.', 'Tepat. Mereka berbeda.', 'Pahami cara kerja tiap indikator.', 'Menganggap indikator sama.', 'Pilih indikator dengan tujuan jelas.'),
    ]),

  L(72, 'On-Balance Volume', 'Membaca volume untuk konfirmasi tren.',
    ['OBV menjumlahkan volume dengan tanda arah harga.', 'OBV naik saat harga naik dengan volume.', 'Divergensi OBV dan harga bisa menjadi peringatan.'],
    [
      pil('L072-D1', 'Harga turun perlahan tetapi OBV naik. Ini menandakan...',
        [['Potensi akumulasi tersembunyi', true, 'Benar. OBV naik saat harga belum naik, bisa menjadi tanda akumulasi.'], ['Pasti turun', false, 'Divergensi bukan kepastian.'], ['OBV tidak penting', false, 'OBV berguna sebagai konfirmasi.']],
        'Divergensi OBV bisa memberi petunjuk lebih awal.', 'Mengabaikan divergensi.', 'Konfirmasi dengan harga.'),
      bs('L072-D2', 'OBV menunjukkan nilai dalam rupiah.', false,
        'OBV adalah akumulasi volume, bukan nilai rupiah.', 'Tepat. OBV berbasis volume kumulatif.', 'Pahami satuan indikator.', 'Salah paham indikator.', 'Baca penjelasan indikator.'),
    ]),

  L(73, 'Pola Candlestick Pembalikan', 'Mengenali pola candle pembalikan.',
    ['Bullish engulfing: candle hijau menelan candle merah sebelumnya.', 'Hammer: sumbu bawah panjang setelah penurunan.', 'Pola butuh konteks tren dan konfirmasi.'],
    [
      pil('L073-D1', 'Setelah tren turun, candle hijau besar menelan candle merah sebelumnya. Pola ini...',
        [['Bullish engulfing, potensi pembalikan naik', true, 'Benar. Pembeli mengambil alih setelah penurunan.'], ['Bearish engulfing', false, 'Bearish terjadi setelah tren naik.'], ['Tidak bermakna', false, 'Pola ini bermakna.']],
        'Engulfing bullish setelah tren turun menandakan potensi pembalikan.', 'Salah konteks tren.', 'Konfirmasi di candle berikutnya.'),
      bs('L073-D2', 'Pola candle saja cukup untuk membeli tanpa stop loss.', false,
        'Pola tidak cukup tanpa manajemen risiko.', 'Tepat. Selalu gunakan stop loss.', 'Pasang stop loss di bawah pola.', 'Mengabaikan stop loss.', 'Batasi risiko setiap entry.'),
    ]),

  L(74, 'Korelasi Antar Aset', 'Memahami korelasi untuk diversifikasi.',
    ['Korelasi 1 berarti bergerak sama, -1 berlawanan, 0 tidak berhubungan.', 'Diversifikasi lebih efektif dengan korelasi rendah.', 'Korelasi bisa meningkat saat krisis.'],
    [
      pil('L074-D1', 'Dua aset memiliki korelasi 0,95. Menambahkan keduanya ke portofolio...',
        [['Memberi diversifikasi besar', false, 'Keduanya hampir bergerak bersama.'], ['Memberi diversifikasi kecil', true, 'Benar. Keduanya hampir selalu bergerak sama.'], ['Menghilangkan risiko', false, 'Tidak menghilangkan risiko pasar.']],
        'Korelasi tinggi membatasi manfaat diversifikasi.', 'Mengira dua aset berbeda nama berarti diversifikasi.', 'Cari aset dengan korelasi rendah.'),
      bs('L074-D2', 'Korelasi antar aset selalu tetap sepanjang waktu.', false,
        'Korelasi bisa berubah, terutama saat krisis.', 'Tepat. Korelasi dinamis.', 'Pantau korelasi berkala.', 'Menganggap korelasi tetap.', 'Uji diversifikasi di berbagai kondisi.'),
    ]),

  L(75, 'Stop Loss', 'Membatasi kerugian dengan stop loss.',
    ['Stop loss menutup posisi saat harga mencapai batas kerugian.', 'Stop loss berbasis persentase atau level teknikal.', 'Stop loss yang digeser menjauh menambah risiko.'],
    [
      pil('L075-D1', 'Anda membeli saham di Rp1.000. Stop loss yang masuk akal berdasarkan teknikal berada di bawah support Rp950. Stop loss sebaiknya...',
        [['Dipasang di sekitar Rp940 di bawah support', true, 'Benar. Memberi ruang namun tetap membatasi risiko.'], ['Dihapus', false, 'Tanpa stop loss, risiko tidak terbatas.'], ['Dipindahkan ke Rp1.100 karena takut', false, 'Stop di atas harga beli tidak masuk akal di awal.']],
        'Stop loss ditempatkan di bawah level teknikal kunci.', 'Menghapus stop loss.', 'Pasang stop saat entry, bukan setelah panik.'),
      bs('L075-D2', 'Menggeser stop loss ke bawah saat harga turun adalah disiplin yang baik.', false,
        'Menggeser stop ke bawah memperbesar kerugian.', 'Tepat. Itu melanggar rencana.', 'Jaga stop sesuai rencana.', 'Menggeser stop loss turun.', 'Tetapkan aturan dan patuhi.'),
    ]),

  L(76, 'Ukuran Posisi', 'Menghitung ukuran posisi dari risiko maksimal per transaksi.',
    ['Risiko per transaksi biasanya 1 sampai 2 persen modal.', 'Jumlah lot = risiko rupiah / jarak stop per lot.', 'Ukuran posisi lebih penting daripada tebakan arah.'],
    [
      hit('L076-D1', 'Modal Rp100 juta, risiko 1% per transaksi. Harga Rp2.000, stop di Rp1.900 (jarak Rp100 per lembar). Maksimal lembar yang boleh dibeli...', 'Risiko rupiah Rp1 juta dibagi jarak Rp100 per lembar.',
        [['10.000 lembar', true, 'Benar. Rp1 juta / Rp100 = 10.000 lembar, atau 100 lot.'], ['1.000 lembar', false, 'Itu hanya 10% dari yang diizinkan.'], ['50.000 lembar', false, 'Risiko terlalu besar.']],
        'Ukuran posisi dihitung dari risiko rupiah dibagi jarak stop.', 'Tidak menghitung jarak stop.', 'Selalu hitung posisi dari risiko, bukan dari keinginan.'),
      bs('L076-D2', 'Membeli dengan seluruh modal adalah cara paling efisien untuk memaksimalkan hasil.', false,
        'Konsentrasi penuh membuat satu kesalahan bisa menghapus modal.', 'Tepat. Ukuran posisi yang terkendali penting.', 'Batasi risiko per transaksi.', 'Konsentrasi penuh.', 'Gunakan aturan risiko tetap.'),
    ]),

  L(77, 'Risk Reward Ratio', 'Menilai rasio risiko terhadap imbal hasil.',
    ['Risk reward = jarak ke target / jarak ke stop.', 'Rasio 1:2 berarti potensi untung dua kali risiko.', 'Rasio baik tidak menjamin hasil jika peluang rendah.'],
    [
      hit('L077-D1', 'Entry Rp1.000, stop Rp950, target Rp1.100. Risk reward ratio adalah...', 'Target 100, stop 50.',
        [['1:2', true, 'Benar. 100 dibagi 50 = 2.'], ['1:1', false, 'Itu hanya jika jarak sama.'], ['2:1', false, 'Terbalik.']],
        'Rasio dihitung jarak ke target dibagi jarak ke stop.', 'Membalik rasio.', 'Tetapkan rasio sebelum entry.'),
      pil('L077-D2', 'Rasio 1:3 tetapi peluang sukses hanya 20%. Secara ekspektasi...',
        [['Pasti menguntungkan', false, 'Perlu hitung peluang dan rasio.'], ['Perlu dihitung expectancy-nya sebelum memutuskan', true, 'Benar. Gabungkan peluang dan rasio.'], ['Sia-sia', false, 'Bisa saja menguntungkan tergantung peluang.']],
        'Rasio harus dikombinasikan dengan peluang.', 'Menilai rasio tanpa peluang.', 'Hitung ekspektasi dari peluang dan rasio.'),
    ]),

  L(78, 'Take Profit', 'Mengunci untung dengan target yang jelas.',
    ['Take profit bisa dipasang di level resistance atau target yang sudah ditetapkan.', 'Mengunci sebagian untung mengurangi penyesalan.', 'Serakah bisa mengembalikan untung menjadi rugi.'],
    [
      pil('L078-D1', 'Saham naik sesuai target. Pilihan paling disiplin...',
        [['Menunggu lebih lama tanpa rencana', false, 'Keserakahan bisa membalik keuntungan.'], ['Mengunci sebagian sesuai rencana', true, 'Benar. Disiplin pada target.'], ['Membeli lagi tanpa analisis', false, 'Itu keputusan emosional.']],
        'Rencana target melindungi untung.', 'Menahan posisi karena serakah.', 'Tetapkan target sebelum entry.'),
      bs('L078-D2', 'Target harga harus selalu diubah sesuai perasaan saat harga naik.', false,
        'Mengubah target berdasarkan perasaan merusak disiplin.', 'Tepat. Target harus dari analisis.', 'Ubah target hanya dengan alasan teknikal atau fundamental.', 'Mengubah target karena emosi.', 'Catat alasan setiap perubahan.'),
    ]),

  L(79, 'Risiko Konsentrasi', 'Mengenali risiko satu sektor atau satu aset.',
    ['Konsentrasi pada satu sektor memperbesar risiko sistemik sektor.', 'Batasi porsi per aset dan per sektor.', 'Portofolio yang terlihat beragam bisa tetap terkonsentrasi.'],
    [
      pil('L079-D1', 'Portofolio Anda 70% saham perbankan. Risiko utamanya...',
        [['Risiko sektor perbankan yang besar', true, 'Benar. Satu sektor bisa turun bersama.'], ['Tidak ada risiko', false, 'Konsentrasi justru meningkatkan risiko.'], ['Risiko inflasi saja', false, 'Risiko sektor lebih relevan di sini.']],
        'Konsentrasi sektor menggandakan risiko satu arah.', 'Mengira banyak saham berarti beragam.', 'Batasi porsi per sektor.'),
      bs('L079-D2', 'Memiliki lima saham bank berarti portofolio sudah terdiversifikasi.', false,
        'Kelima saham bank bisa bergerak bersama.', 'Tepat. Sektor sama berarti risiko serupa.', 'Diversifikasi lintas sektor dan aset.', 'Mengira jumlah saham sama dengan diversifikasi.', 'Cek korelasi dan sektor.'),
    ]),

  L(80, 'Ujian Menengah II', 'Mengulang teknikal lanjutan dan manajemen risiko.',
    ['Ujian mengulang level 71 sampai 79.', 'Syarat lulus 70 persen.'],
    [
      hit('L080-D1', 'Modal Rp50 juta, risiko 2% per transaksi, jarak stop Rp200 per lembar. Maksimal lembar...', 'Risiko Rp1 juta dibagi Rp200.',
        [['5.000 lembar', true, 'Benar. Rp1 juta / Rp200 = 5.000.'], ['500 lembar', false, 'Itu 10 kali lebih kecil.'], ['50.000 lembar', false, 'Itu melebihi risiko.']],
        'Risiko rupiah dibagi jarak stop.', 'Salah menghitung risiko.', 'Hitung dengan rumus risiko.'),
      pil('L080-D2', 'Harga turun menembus support dengan volume besar, stop loss Anda belum tersentuh. Tindakan terbaik...',
        [['Menunggu tanpa batas', false, 'Kerugian bisa membesar.'], ['Mengikuti rencana dan mengevaluasi ulang alasan entry', true, 'Benar. Disiplin dan evaluasi.'], ['Membeli lebih banyak', false, 'Melawan tren tanpa dasar.']],
        'Disiplin pada rencana dan evaluasi alasan entry.', 'Menahan posisi tanpa rencana.', 'Evaluasi tesis setiap ada perubahan besar.'),
    ], { tantangan: 'Ujian Menengah II' }),

  L(81, 'Takut Ketinggalan (FOMO)', 'Mengenali FOMO dalam keputusan investasi.',
    ['FOMO mendorong pembelian saat harga sudah tinggi.', 'Tanda FOMO: keputusan cepat tanpa analisis.', 'Pendinginan dan rencana tertulis membantu.'],
    [
      pil('L081-D1', 'Saham naik 30% dalam seminggu dan media ramai membahasnya. Anda merasa harus ikut. Langkah yang tepat...',
        [['Langsung beli besar', false, 'Itu ciri FOMO.'], ['Jeda, cek valuasi dan rencana sebelum keputusan', true, 'Benar. Jeda mencegah keputusan impulsif.'], ['Pinjam untuk ikut', false, 'Risiko besar.']],
        'FOMO sering membuat pembelian di harga puncak.', 'Membeli karena ramai dibicarakan.', 'Tunda keputusan dan periksa rencana.'),
      bs('L081-D2', 'Membeli saham yang sedang ramai di media selalu aman.', false,
        'Ramai di media sering berarti harga sudah tinggi.', 'Tepat. Popularitas bukan jaminan.', 'Cek valuasi.', 'Mengikuti keramaian.', 'Analisis sebelum membeli.'),
    ]),

  L(82, 'Confirmation Bias', 'Mengenali bias konfirmasi dalam analisis.',
    ['Bias konfirmasi adalah mencari informasi yang mendukung keyakinan.', 'Mengabaikan data yang bertentangan merugikan.', 'Cari argumen yang menentang tesis Anda.'],
    [
      pil('L082-D1', 'Anda yakin saham naik dan hanya membaca berita positif. Ini adalah...',
        [['Bias konfirmasi', true, 'Benar. Hanya mencari yang mendukung.'], ['Analisis objektif', false, 'Objektif memeriksa kedua sisi.'], ['Diversifikasi', false, 'Tidak terkait.']],
        'Bias konfirmasi membuat kita mengabaikan risiko.', 'Membaca hanya yang sesuai keyakinan.', 'Baca juga argumen yang menentang.'),
      bs('L082-D2', 'Mencari argumen yang menentang tesis adalah membuang waktu.', false,
        'Argumen menentang membantu menemukan risiko.', 'Tepat. Itu berharga.', 'Tuliskan risiko tesis.', 'Menghindari kritik.', 'Buat daftar risiko.'),
    ]),

  L(83, 'Loss Aversion', 'Memahami penghindaran kerugian yang berlebihan.',
    ['Kerugian terasa lebih menyakitkan daripada untung yang setara.', 'Akibatnya investor menahan posisi rugi terlalu lama.', 'Dan menjual posisi untung terlalu cepat.'],
    [
      pil('L083-D1', 'Anda menahan saham rugi 40% karena enggan mengakui kerugian. Ini adalah...',
        [['Loss aversion', true, 'Benar. Enggan mengunci rugi.'], ['Strategi sabar', false, 'Tanpa alasan baru, itu bias.'], ['Diversifikasi', false, 'Tidak relevan.']],
        'Loss aversion membuat rugi dibiarkan membesar.', 'Menunggu impas tanpa alasan.', 'Evaluasi tesis, bukan harga impas.'),
      bs('L083-D2', 'Harga impas adalah alasan yang cukup untuk menahan saham.', false,
        'Harga impas tidak mengubah kondisi perusahaan.', 'Tepat. Itu bias.', 'Nilai ulang tesis.', 'Terpaku pada harga beli.', 'Tanya: jika baru membeli hari ini, apakah saya membelinya?'),
    ]),

  L(84, 'Overconfidence', 'Mengenali kepercayaan diri yang berlebihan.',
    ['Keberhasilan beberapa kali bisa membuat overconfidence.', 'Overconfidence mendorong ukuran posisi terlalu besar.', 'Catatan hasil membantu mengukur kemampuan nyata.'],
    [
      pil('L084-D1', 'Setelah tiga kali untung, Anda ingin menaikkan ukuran posisi dua kali lipat. Yang tepat...',
        [['Langsung menaikkan', false, 'Sampel kecil tidak membuktikan kemampuan.'], ['Cek catatan hasil dan batas risiko dulu', true, 'Benar. Bukti dari data, bukan perasaan.'], ['Menaikkan tanpa batas', false, 'Risiko tak terkendali.']],
        'Sampel kecil bisa menipu.', 'Menaikkan risiko setelah beberapa untung.', 'Gunakan catatan hasil dan batas risiko tetap.'),
      bs('L084-D2', 'Tiga kali untung berturut-turut membuktikan kemampuan Anda.', false,
        'Sampel tiga transaksi terlalu kecil untuk membuktikan kemampuan.', 'Tepat. Sampelnya terlalu kecil.', 'Gunakan sampel besar.', 'Overconfidence.', 'Catat dan evaluasi puluhan transaksi.'),
    ]),

  L(85, 'Disiplin dan Jurnal Investasi', 'Mencatat keputusan untuk evaluasi.',
    ['Jurnal mencatat alasan, harga, risiko, dan hasil.', 'Evaluasi berkala membantu memperbaiki proses.', 'Keputusan yang baik bisa menghasilkan rugi, dan sebaliknya.'],
    [
      ur('L085-D1', 'Susun langkah jurnal investasi yang baik.',
        ['Catat alasan dan tesis sebelum entry', 'Catat harga, ukuran, dan rencana keluar', 'Evaluasi hasil dan apakah prosesnya benar', 'Perbaiki aturan berdasarkan evaluasi'],
        'Jurnal fokus pada proses, bukan hanya hasil.', 'Hanya mencatat untung atau rugi.', 'Evaluasi proses secara berkala.'),
      bs('L085-D2', 'Hasil yang untung berarti keputusan Anda pasti benar.', false,
        'Keberuntungan bisa menghasilkan untung dari keputusan yang buruk.', 'Tepat. Evaluasi proses.', 'Pisahkan keberuntungan dan proses.', 'Menilai dari hasil saja.', 'Catat alasan keputusan.'),
    ]),

  L(86, 'Konsep Discounted Cash Flow', 'Memahami nilai kini arus kas masa depan.',
    ['Nilai kini = arus kas masa depan dibagi (1 + discount rate)^n.', 'Discount rate mencerminkan risiko dan alternatif.', 'Hasil valuasi sangat sensitif terhadap asumsi.'],
    [
      hit('L086-D1', 'Arus kas Rp110 juta setahun lagi, discount rate 10%. Nilai kini kira-kira...', 'Bagi 110 juta dengan 1,10.',
        [['Rp100 juta', true, 'Benar. 110 juta / 1,10 = 100 juta.'], ['Rp110 juta', false, 'Itu nilai nominal masa depan.'], ['Rp121 juta', false, 'Itu dikalikan, bukan didiskon.']],
        'Nilai kini diperoleh dengan mendiskonto arus kas masa depan.', 'Mengalikan alih-alih membagi.', 'Ingat: masa depan didiskon.'),
      bs('L086-D2', 'Discount rate yang lebih tinggi menaikkan nilai kini.', false,
        'Discount rate tinggi menurunkan nilai kini.', 'Tepat. Semakin tinggi discount rate, semakin rendah nilai kini.', 'Ingat hubungan terbalik.', 'Salah paham hubungan.', 'Uji sensitivitas asumsi.'),
    ]),

  L(87, 'Dividend Growth', 'Memahami pertumbuhan dividen.',
    ['Pertumbuhan dividen menunjukkan kemampuan perusahaan membagi lebih banyak.', 'Dividen yang tumbuh stabil lebih meyakinkan daripada dividen tinggi sesaat.', 'Periksa keberlanjutan laba.'],
    [
      pil('L087-D1', 'Dividen naik setiap tahun selama 10 tahun dengan laba yang juga stabil. Ini...',
        [['Tanda kuat, perlu dicek keberlanjutannya', true, 'Benar. Konsistensi dan keberlanjutan penting.'], ['Pasti selamanya naik', false, 'Tidak ada jaminan.'], ['Tidak relevan', false, 'Relevan sebagai indikator.']],
        'Dividen tumbuh stabil dengan laba stabil lebih meyakinkan.', 'Menganggap dividen selalu naik.', 'Periksa rasio pembayaran dividen.'),
      bs('L087-D2', 'Dividen yang dibayar lebih besar dari laba bersih selalu baik untuk investor.', false,
        'Membayar dividen lebih besar dari laba bisa tidak berkelanjutan.', 'Tepat. Bisa menggerus kas atau utang.', 'Cek rasio pembayaran dividen.', 'Mengira dividen besar selalu baik.', 'Bandingkan dividen dengan laba.'),
    ]),

  L(88, 'Peringkat Kredit Obligasi', 'Memahami rating kredit dan risiko gagal bayar.',
    ['Rating kredit menggambarkan kemampuan penerbit membayar.', 'Rating lebih rendah biasanya disertai yield lebih tinggi.', 'Rating bukan jaminan dan bisa berubah.'],
    [
      pil('L088-D1', 'Obligasi rating rendah menawarkan kupon jauh lebih tinggi. Sikap yang tepat...',
        [['Langsung beli karena kupon tinggi', false, 'Kupon tinggi sering mengimbangi risiko gagal bayar.'], ['Periksa risiko kredit dan porsinya dalam portofolio', true, 'Benar. Risiko harus dikelola.'], ['Pinjam untuk membeli', false, 'Risiko berlipat.']],
        'Yield tinggi sering mencerminkan risiko kredit.', 'Terpikat kupon tinggi.', 'Batasi porsi obligasi berisiko tinggi.'),
      bs('L088-D2', 'Rating obligasi tidak pernah berubah.', false,
        'Rating bisa berubah sesuai kondisi penerbit.', 'Tepat. Rating bisa berubah.', 'Pantau rating.', 'Menganggap rating permanen.', 'Cek perubahan rating berkala.'),
    ]),

  L(89, 'Biaya dan Kinerja Reksa Dana', 'Membandingkan kinerja bersih reksa dana.',
    ['Kinerja bersih adalah setelah biaya.', 'Bandingkan kinerja dengan tolok ukur yang sesuai.', 'Kinerja masa lalu tidak menjamin hasil ke depan.'],
    [
      hit('L089-D1', 'Reksa dana mencatat return kotor 9% setahun dengan biaya 1,5%. Return bersih adalah...', 'Kurangi biaya dari return kotor.',
        [['7,5%', true, 'Benar. 9% - 1,5% = 7,5%.'], ['9%', false, 'Itu mengabaikan biaya.'], ['10,5%', false, 'Biaya mengurangi, bukan menambah.']],
        'Return bersih dihitung setelah biaya.', 'Lupa mengurangi biaya.', 'Selalu cek return bersih.'),
      bs('L089-D2', 'Reksa dana yang kinerjanya terbaik tahun lalu pasti terbaik tahun depan.', false,
        'Kinerja masa lalu tidak menjamin masa depan.', 'Tepat. Tidak ada jaminan.', 'Lihat konsistensi jangka panjang.', 'Mengejar kinerja tahun lalu.', 'Bandingkan dengan tolok ukur.'),
    ]),

  L(90, 'Ujian Menengah III', 'Mengulang valuasi, obligasi, reksa dana, dan psikologi.',
    ['Ujian mengulang level 81 sampai 89.', 'Syarat lulus 70 persen.'],
    [
      pil('L090-D1', 'Anda ingin membeli saham karena temannya untung besar, tanpa analisis. Ini termasuk...',
        [['Bias dan FOMO', true, 'Benar. Keputusan tanpa analisis.'], ['Analisis fundamental', false, 'Tidak ada analisis.'], ['Diversifikasi', false, 'Tidak terkait.']],
        'Keputusan ikut-ikutan adalah bias.', 'Membeli tanpa analisis.', 'Buat analisis sendiri.'),
      hit('L090-D2', 'Obligasi kupon 8% dan yield pasar naik menjadi 9%. Perkiraan perubahan harga secara arah...', 'Yield naik berarti harga turun.',
        [['Harga turun', true, 'Benar. Yield naik membuat harga obligasi lama turun.'], ['Harga naik', false, 'Hubungannya terbalik.'], ['Tidak berubah', false, 'Harga berubah mengikuti yield.']],
        'Yield naik membuat harga turun.', 'Menyamakan arah yield dan harga.', 'Ingat hubungan terbalik.'),
    ], { tantangan: 'Ujian Menengah III' }),

  L(91, 'Target Dana Pensiun', 'Menghitung kebutuhan dana pensiun.',
    ['Hitung kebutuhan bulanan saat pensiun.', 'Perhitungkan inflasi hingga pensiun.', 'Hitung dana yang dibutuhkan dari imbal hasil.'],
    [
      hit('L091-D1', 'Kebutuhan Rp10 juta per bulan saat pensiun dalam 20 tahun dengan inflasi 4%. Kebutuhan nominal di masa depan kira-kira...', 'Tambahkan inflasi 20 tahun dengan 1,04^20 ≈ 2,19.',
        [['Rp10 juta', false, 'Itu tanpa inflasi.'], ['Sekitar Rp22 juta', true, 'Benar. 10 juta × 2,19 ≈ 22 juta.'], ['Rp40 juta', false, 'Terlalu besar untuk inflasi 4%.']],
        'Inflasi melipatgandakan kebutuhan nominal.', 'Lupa memasukkan inflasi.', 'Selalu hitung kebutuhan dalam nilai masa depan.'),
      bs('L091-D2', 'Dana pensiun cukup dihitung dari gaji terakhir saja.', false,
        'Kebutuhan pensiun harus dihitung dari pengeluaran, bukan gaji.', 'Tepat. Hitung dari pengeluaran.', 'Susun anggaran pensiun.', 'Menghitung dari penghasilan.', 'Gunakan pengeluaran pensiun sebagai dasar.'),
    ]),

  L(92, 'Pajak dan Biaya Investasi', 'Menghitung dampak pajak dan biaya terhadap hasil.',
    ['Pajak dan biaya mengurangi hasil bersih.', 'Bandingkan produk setelah pajak dan biaya.', 'Biaya kecil berulang bisa besar dampaknya.'],
    [
      hit('L092-D1', 'Bunga kotor Rp1 juta, pajak final 20%. Bunga bersih adalah...', 'Kurangi 20% dari bunga kotor.',
        [['Rp800 ribu', true, 'Benar. 1 juta - 200 ribu = 800 ribu.'], ['Rp1,2 juta', false, 'Pajak dikurangi, bukan ditambah.'], ['Rp200 ribu', false, 'Itu pajaknya.']],
        'Pajak dikurangi dari bunga kotor.', 'Menambah pajak.', 'Hitung hasil bersih selalu.'),
      pil('L092-D2', 'Dua produk sama bagusnya, biaya berbeda 1% per tahun. Anda memilih...',
        [['Biaya lebih tinggi', false, 'Biaya tinggi memotong hasil.'], ['Biaya lebih rendah', true, 'Benar. Hasil bersih lebih besar.'], ['Tidak peduli', false, 'Biaya berdampak besar.']],
        'Biaya rendah meningkatkan hasil bersih.', 'Mengabaikan biaya.', 'Bandingkan biaya sebelum memilih.'),
    ]),

  L(93, 'Rebalancing Portofolio', 'Menyeimbangkan kembali alokasi aset.',
    ['Rebalancing mengembalikan porsi aset ke target.', 'Rebalancing bisa dilakukan berkala atau saat deviasi melewati batas.', 'Rebalancing menjual yang naik dan membeli yang turun.'],
    [
      pil('L093-D1', 'Target saham 60%, sekarang 75% karena saham naik. Tindakan yang sesuai rencana...',
        [['Menambah saham lagi', false, 'Porsi saham makin besar dari target.'], ['Rebalancing dengan mengurangi saham ke target', true, 'Benar. Kembali ke alokasi.'], ['Tidak melakukan apa-apa selamanya', false, 'Porsi bisa melenceng.']],
        'Rebalancing menjaga risiko sesuai target.', 'Membiarkan porsi melenceng.', 'Tetapkan batas deviasi untuk rebalancing.'),
      bs('L093-D2', 'Rebalancing selalu menurunkan imbal hasil.', false,
        'Rebalancing bertujuan mengendalikan risiko, hasil bisa naik atau turun.', 'Tepat. Tujuannya mengelola risiko.', 'Fokus pada risiko.', 'Salah paham tujuan rebalancing.', 'Rebalance berkala.'),
    ]),

  L(94, 'Benchmark dan Evaluasi Kinerja', 'Membandingkan kinerja dengan tolok ukur.',
    ['Benchmark adalah pembanding yang sesuai, misalnya IHSG untuk saham domestik.', 'Kinerja relatif lebih penting daripada kinerja mutlak.', 'Evaluasi harus memperhitungkan risiko.'],
    [
      pil('L094-D1', 'Portofolio saham naik 5% sementara IHSG naik 10%. Secara relatif...',
        [['Portofolio mengungguli pasar', false, 'Lebih rendah dari IHSG.'], ['Portofolio tertinggal dari benchmark', true, 'Benar. 5% lebih rendah dari 10%.'], ['Tidak bisa dibandingkan', false, 'Bisa dibandingkan dengan benchmark yang sesuai.']],
        'Kinerja relatif dibandingkan dengan tolok ukur.', 'Menilai hanya dari kenaikan mutlak.', 'Pilih benchmark yang sesuai.'),
      bs('L094-D2', 'Kenaikan 5% selalu berarti kinerja yang baik.', false,
        'Harus dibandingkan dengan benchmark dan risiko.', 'Tepat. Konteks penting.', 'Bandingkan dengan tolok ukur.', 'Menilai tanpa pembanding.', 'Gunakan benchmark dan risiko.'),
    ]),

  L(95, 'Ujian Akhir Menengah', 'Mengulang seluruh level Menengah.', ['Ujian ini mengulang analisis top-down, teknikal lanjutan, manajemen risiko, psikologi, dan evaluasi.', 'Syarat lulus 70 persen.'],
    [
      pil('L095-D1', 'Anda memiliki 40% dana di satu saham teknologi yang sedang naik tajam. Langkah paling bijak...',
        [['Menambah porsinya karena naik', false, 'Konsentrasi makin besar.'], ['Menurunkan porsi ke batas risiko dan mendiversifikasi', true, 'Benar. Batasi konsentrasi.'], ['Menahan tanpa batas', false, 'Risiko tidak terkendali.']],
        'Konsentrasi berlebihan harus dikurangi.', 'Mengejar kenaikan dengan konsentrasi.', 'Terapkan batas risiko per aset.'),
      ur('L095-D2', 'Susun langkah pengambilan keputusan investasi yang disiplin.',
        ['Tentukan tujuan dan risiko', 'Analisis makro, sektor, dan perusahaan', 'Tentukan entry, stop loss, dan ukuran posisi', 'Catat di jurnal dan evaluasi berkala'],
        'Keputusan disiplin mengikuti proses yang jelas.', 'Memutuskan tanpa proses.', 'Gunakan proses yang sama setiap kali.'),
    ], { tantangan: 'Ujian Akhir Menengah' }),
];

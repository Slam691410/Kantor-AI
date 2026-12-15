import type { Level } from '../types';
import { L, pil, hit, bs, dd, ur } from './helpers';

// Tier 6 — Trading Kelas Expert (161–183): sistem trading, manajemen posisi, teknikal lanjutan, eksekusi, dan disiplin psikologis.
export const LEVELS_161_183: Level[] = [
  L(161, 'Sistem Trading: Aturan Masuk dan Keluar', 'Menyusun sistem trading tertulis yang bisa diuji.',
    ['Sistem trading adalah aturan tertulis untuk masuk, keluar, dan ukuran posisi.', 'Aturan harus objektif dan dapat diuji ulang.', 'Sistem tanpa aturan keluar tidak lengkap.'],
    [
      ur('L161-D1', 'Susun komponen sistem trading yang lengkap.',
        ['Kondisi masuk yang objektif', 'Aturan stop loss', 'Aturan target atau trailing', 'Ukuran posisi dan batas risiko harian'],
        'Sistem lengkap mencakup masuk, keluar, dan risiko.', 'Hanya mendefinisikan kondisi masuk.', 'Tulis setiap aturan sebelum trading.'),
      bs('L161-D2', 'Aturan masuk yang bagus cukup tanpa aturan keluar.', false,
        'Tanpa aturan keluar, kerugian bisa tidak terkendali.', 'Tepat. Aturan keluar wajib.', 'Tetapkan keluar sebelum masuk.', 'Mengabaikan aturan keluar.', 'Selalu tulis stop dan target.'),
    ]),

  L(162, 'Ekspektasi Matematis', 'Menghitung expectancy dari peluang dan rasio.',
    ['Expectancy = (peluang menang x rata-rata untung) - (peluang kalah x rata-rata rugi).', 'Expectancy positif diperlukan untuk sistem yang menguntungkan jangka panjang.', 'Jumlah sampel harus cukup besar.'],
    [
      hit('L162-D1', 'Peluang menang 40%, rata-rata untung Rp3 juta, rata-rata rugi Rp1 juta. Expectancy per transaksi adalah...', 'Hitung 0,4 x 3 - 0,6 x 1.',
        [['Rp600 ribu', true, 'Benar. 1,2 juta - 0,6 juta = 0,6 juta.'], ['Rp1,8 juta', false, 'Itu hanya bagian menang.'], ['-Rp200 ribu', false, 'Salah perhitungan.']],
        'Expectancy adalah jumlah menang dan kalah yang diboboti peluang.', 'Lupa mengalikan peluang kalah.', 'Hitung expectancy sebelum menilai sistem.'),
      pil('L162-D2', 'Sistem dengan 25% menang tetapi rasio untung rugi 4 banding 1. Penilaian awal...',
        [['Pasti rugi', false, 'Perlu dihitung expectancy-nya.'], ['Bisa positif, perlu dihitung dan diuji dengan sampel besar', true, 'Benar. Peluang rendah bisa diimbangi rasio.'], ['Pasti untung', false, 'Belum tentu.']],
        'Peluang dan rasio harus digabung.', 'Menilai dari satu komponen.', 'Hitung dan uji.'),
    ]),

  L(163, 'Position Sizing: Fixed Fractional', 'Menghitung ukuran posisi dari risiko tetap.',
    ['Fixed fractional: risiko tetap persentase modal per transaksi.', 'Ukuran = risiko rupiah / jarak stop per lembar.', 'Ukuran mengecil saat modal turun.'],
    [
      hit('L163-D1', 'Modal Rp200 juta, risiko 1% per transaksi, jarak stop Rp250 per lembar. Maksimal lembar...', 'Risiko Rp2 juta dibagi Rp250.',
        [['8.000 lembar', true, 'Benar. Rp2 juta / Rp250 = 8.000 lembar.'], ['800 lembar', false, 'Salah pembagian.'], ['80.000 lembar', false, 'Risiko terlalu besar.']],
        'Ukuran posisi dihitung dari risiko rupiah dibagi jarak stop.', 'Salah perhitungan.', 'Selalu hitung risiko rupiah.'),
      bs('L163-D2', 'Ukuran posisi sebaiknya dinaikkan setelah rugi untuk mengejar kerugian.', false,
        'Itu meningkatkan risiko kehancuran akun.', 'Tepat. Itu berbahaya.', 'Jaga risiko tetap konsisten.', 'Martingale.', 'Turunkan ukuran saat drawdown.'),
    ]),

  L(164, 'Batas Risiko Harian dan Drawdown', 'Menetapkan batas kerugian harian dan maksimal.',
    ['Batas kerugian harian menghentikan trading saat emosi tinggi.', 'Batas drawdown maksimal melindungi modal.', 'Aturan ditetapkan sebelum trading.'],
    [
      pil('L164-D1', 'Rugi harian sudah mencapai batas 2%. Tindakan terbaik...',
        [['Berhenti trading hari itu', true, 'Benar. Batas harian adalah aturan pelindung.'], ['Menambah posisi untuk mengejar', false, 'Itu revenge trading.'], ['Mengganti batas', false, 'Mengubah aturan saat rugi itu berbahaya.']],
        'Batas harian mencegah keputusan emosional.', 'Mengejar rugi.', 'Patuhi batas yang sudah ditetapkan.'),
      bs('L164-D2', 'Batas drawdown tidak perlu jika sistem sudah teruji.', false,
        'Sistem yang teruji pun bisa mengalami drawdown besar.', 'Tepat. Tetap perlu batas.', 'Tetapkan batas drawdown.', 'Mengabaikan batas.', 'Terapkan batas dan evaluasi.'),
    ]),

  L(165, 'Stop Loss Berbasis ATR', 'Menentukan stop berdasarkan volatilitas.',
    ['ATR mengukur rata-rata rentang harga (average true range).', 'Stop dua kali ATR di bawah harga beli adalah contoh umum.', 'Stop yang terlalu ketat sering terkena noise.'],
    [
      hit('L165-D1', 'Harga Rp1.000, ATR Rp25, stop dua kali ATR di bawah harga beli. Harga stop adalah...', 'Hitung 1.000 - 2 x 25.',
        [['Rp950', true, 'Benar. 1.000 - 50 = 950.'], ['Rp975', false, 'Itu satu kali ATR.'], ['Rp1.025', false, 'Itu di atas harga beli.']],
        'Stop ATR mengikuti volatilitas.', 'Salah menghitung kelipatan.', 'Hitung stop dari ATR.'),
      pil('L165-D2', 'Saham sangat volatil, stop Anda hanya 0,5% di bawah harga. Risikonya...',
        [['Terkena noise dan keluar terlalu cepat', true, 'Benar. Stop terlalu ketat.'], ['Tidak ada', false, 'Ada risiko stop tersentuh.'], ['Menguntungkan', false, 'Tidak selalu.']],
        'Stop harus memberi ruang sesuai volatilitas.', 'Membuat stop terlalu ketat.', 'Gunakan ATR.'),
    ]),

  L(166, 'Trailing Stop', 'Mengunci untung dengan stop yang mengikuti harga.',
    ['Trailing stop bergerak naik saat harga naik.', 'Trailing stop tidak pernah bergerak turun.', 'Trailing stop membantu membiarkan tren berjalan.'],
    [
      pil('L166-D1', 'Harga naik dari Rp1.000 ke Rp1.200. Trailing stop 5% di bawah harga tertinggi. Stop kini sekitar...',
        [['Rp1.140', true, 'Benar. 5% di bawah Rp1.200 adalah Rp1.140.'], ['Rp950', false, 'Itu stop awal.'], ['Rp1.200', false, 'Terlalu dekat.']],
        'Trailing stop mengikuti tertinggi baru.', 'Salah menghitung posisi stop.', 'Hitung dari harga tertinggi.'),
      bs('L166-D2', 'Trailing stop boleh diturunkan saat harga turun sedikit.', false,
        'Trailing stop tidak boleh turun.', 'Tepat. Itu melanggar aturan.', 'Jaga stop naik saja.', 'Menurunkan stop.', 'Patuhi aturan trailing.'),
    ]),

  L(167, 'Pyramiding', 'Menambah posisi pada posisi yang sudah untung.',
    ['Pyramiding menambah posisi saat tesis terkonfirmasi.', 'Penambahan lebih kecil dari posisi awal.', 'Stop harus diperbarui setiap menambah.'],
    [
      pil('L167-D1', 'Posisi awal sudah untung dan tesis terkonfirmasi. Menambah posisi yang tepat...',
        [['Dengan ukuran lebih kecil dan stop yang diperbarui', true, 'Benar. Risiko tetap terkendali.'], ['Dengan ukuran sangat besar', false, 'Konsentrasi berlebihan.'], ['Menambah saat rugi', false, 'Itu averaging down.']],
        'Pyramiding dilakukan bertahap dengan risiko terkendali.', 'Menambah saat rugi.', 'Tambah hanya saat untung dan tesis valid.'),
      bs('L167-D2', 'Pyramiding selalu aman karena sudah untung.', false,
        'Harga bisa berbalik cepat.', 'Tepat. Tidak selalu aman.', 'Pasang stop untuk seluruh posisi.', 'Terlalu percaya diri.', 'Hitung risiko total.'),
    ]),

  L(168, 'Trend Following dan Breakout', 'Mengikuti tren dan breakout dengan aturan jelas.',
    ['Trend following mengikuti arah harga yang sudah terbentuk.', 'Breakout dikonfirmasi dengan volume dan retest.', 'Win rate rendah bisa tetap menguntungkan jika rasio baik.'],
    [
      pil('L168-D1', 'Sistem trend following biasanya memiliki karakter...',
        [['Win rate rendah tetapi kerugian kecil dan untung besar pada tren', true, 'Benar. Umum pada trend following.'], ['Selalu menang', false, 'Tidak realistis.'], ['Tidak perlu stop', false, 'Stop wajib.']],
        'Trend following sering menang kecil dan rugi kecil dengan sesekali tren besar.', 'Mengharapkan win rate tinggi.', 'Terima karakter sistem.'),
      bs('L168-D2', 'Trend following tidak pernah menghasilkan rugi beruntun.', false,
        'Rugi beruntun sering terjadi saat pasar sideways.', 'Tepat. Rugi beruntun wajar.', 'Siapkan modal dan batas risiko.', 'Mengira tidak ada rugi beruntun.', 'Hitung risiko rugi beruntun.'),
    ]),

  L(169, 'Mean Reversion', 'Trading pembalikan ke rata-rata.',
    ['Mean reversion mengandalkan harga kembali ke rata-rata.', 'Risikonya saat tren kuat berlanjut.', 'Pasang batas waktu dan stop.'],
    [
      pil('L169-D1', 'Harga jauh di bawah rata-rata di pasar yang sedang trending turun kuat. Mean reversion...',
        [['Berisiko karena tren bisa berlanjut', true, 'Benar. Mean reversion gagal di tren kuat.'], ['Pasti berhasil', false, 'Tidak ada kepastian.'], ['Tidak relevan', false, 'Relevan.']],
        'Mean reversion lemah di tren kuat.', 'Melawan tren tanpa batas.', 'Gunakan filter tren.'),
      bs('L169-D2', 'Mean reversion bekerja baik di semua kondisi pasar.', false,
        'Strategi ini bergantung pada kondisi.', 'Tepat. Bergantung kondisi.', 'Gabungkan dengan filter.', 'Menganggap universal.', 'Uji di berbagai kondisi.'),
    ]),

  L(170, 'Ujian Expert I', 'Mengulang sistem trading, expectancy, sizing, dan stop.',
    ['Ujian mengulang level 161 sampai 169.', 'Syarat lulus 70 persen.'],
    [
      hit('L170-D1', 'Modal Rp100 juta, risiko 1%, stop jarak Rp500 per lembar. Maksimal lembar...', 'Risiko Rp1 juta dibagi Rp500.',
        [['2.000 lembar', true, 'Benar. Rp1 juta / Rp500 = 2.000.'], ['200 lembar', false, 'Salah pembagian.'], ['20.000 lembar', false, 'Terlalu besar.']],
        'Risiko rupiah dibagi jarak stop.', 'Salah pembagian.', 'Hitung dengan rumus.'),
      pil('L170-D2', 'Sistem Anda punya expectancy positif, tetapi drawdown mencapai batas maksimal. Langkah terbaik...',
        [['Berhenti sementara dan evaluasi sebelum melanjutkan', true, 'Benar. Batas drawdown adalah sinyal evaluasi.'], ['Menaikkan risiko', false, 'Itu memperburuk.'], ['Mengganti sistem tiap hari', false, 'Reaktif.']],
        'Batas drawdown memicu evaluasi, bukan balas dendam.', 'Menaikkan risiko saat drawdown.', 'Ikuti protokol drawdown.'),
    ], { tantangan: 'Ujian Expert I' }),

  L(171, 'Candle dan Konfirmasi Volume', 'Mengonfirmasi pola candle dengan volume.',
    ['Pola candle lebih kuat jika didukung volume.', 'Volume rendah membuat pola kurang meyakinkan.', 'Konfirmasi berikutnya penting.'],
    [
      pil('L171-D1', 'Candle engulfing bullish terbentuk dengan volume sangat tinggi di support. Interpretasi...',
        [['Konfirmasi yang lebih kuat', true, 'Benar. Pola didukung volume dan level.'], ['Tidak bermakna', false, 'Bermakna.'], ['Pasti naik', false, 'Tidak pasti.']],
        'Volume tinggi di level kunci memperkuat pola.', 'Mengabaikan volume.', 'Konfirmasi pola dengan volume.'),
      bs('L171-D2', 'Volume tidak relevan untuk pola candle.', false,
        'Volume membantu menilai kekuatan pola.', 'Tepat. Volume relevan.', 'Gabungkan candle dan volume.', 'Mengabaikan volume.', 'Selalu cek volume.'),
    ]),

  L(172, 'Divergensi RSI dan MACD', 'Mengenali divergensi sebagai peringatan.',
    ['Divergensi terjadi saat harga membuat puncak baru tetapi indikator tidak.', 'Divergensi bisa menandakan melemahnya momentum.', 'Divergensi bukan sinyal waktu pasti.'],
    [
      pil('L172-D1', 'Harga membuat puncak baru, tetapi RSI membuat puncak lebih rendah. Ini...',
        [['Divergensi bearish, peringatan melemahnya momentum', true, 'Benar. Momentum tidak mengikuti harga.'], ['Divergensi bullish', false, 'Itu untuk lembah baru.'], ['Tidak ada arti', false, 'Ada arti.']],
        'Divergensi bearish mengisyaratkan melemahnya momentum naik.', 'Salah membaca arah divergensi.', 'Tunggu konfirmasi harga.'),
      bs('L172-D2', 'Divergensi selalu langsung diikuti pembalikan.', false,
        'Divergensi bisa bertahan lama.', 'Tepat. Tidak langsung.', 'Gunakan stop.', 'Mengira langsung berbalik.', 'Tunggu konfirmasi.'),
    ]),

  L(173, 'Analisis Multi-Timeframe', 'Menyelaraskan arah tren pada beberapa periode.',
    ['Tren periode besar memberi arah utama.', 'Periode kecil dipakai untuk waktu entry.', 'Keselarasan beberapa periode meningkatkan peluang.'],
    [
      pil('L173-D1', 'Tren harian naik, tetapi jam-an sedang koreksi. Pendekatan yang selaras...',
        [['Menunggu koreksi berakhir di periode kecil lalu masuk searah tren harian', true, 'Benar. Arah dari periode besar, waktu dari periode kecil.'], ['Melawan tren harian', false, 'Melawan tren besar berisiko.'], ['Tidak entry', false, 'Itu bisa jadi terlalu pasif.']],
        'Periode besar menentukan arah, periode kecil menentukan waktu.', 'Melawan tren periode besar.', 'Selalu cek periode yang lebih besar.'),
      bs('L173-D2', 'Cukup melihat satu periode saja untuk trading.', false,
        'Multi-timeframe membantu konteks.', 'Tepat. Perlu konteks.', 'Gunakan dua periode minimal.', 'Melihat satu periode.', 'Gabungkan periode.'),
    ]),

  L(174, 'Market Breadth', 'Membaca lebar pasar untuk konteks.',
    ['Breadth mengukur berapa banyak saham naik dibanding turun.', 'Indeks naik dengan breadth lemah bisa rapuh.', 'Breadth membantu menilai kesehatan pasar.'],
    [
      pil('L174-D1', 'IHSG naik tetapi hanya sedikit saham yang menguat. Interpretasi...',
        [['Kenaikan rapuh karena hanya didorong sedikit saham', true, 'Benar. Breadth lemah.'], ['Pasar sangat sehat', false, 'Breadth lemah menandakan sebaliknya.'], ['Tidak relevan', false, 'Relevan.']],
        'Breadth lemah menandakan kenaikan yang rapuh.', 'Menilai dari indeks saja.', 'Cek breadth bersama indeks.'),
      bs('L174-D2', 'Indeks yang naik selalu menunjukkan semua saham naik.', false,
        'Indeks bisa naik karena beberapa saham besar.', 'Tepat. Tidak semua naik.', 'Lihat breadth.', 'Salah paham indeks.', 'Cek breadth.'),
    ]),

  L(175, 'Event Trading', 'Mengelola risiko saat ada pengumuman.',
    ['Pengumuman bisa menimbulkan gap dan volatilitas tinggi.', 'Posisi sebelum pengumuman meningkatkan risiko.', 'Ukuran posisi perlu dikurangi saat event.'],
    [
      pil('L175-D1', 'Pengumuman suku bunga besok pagi. Posisi besar Anda belum terlindungi. Langkah bijak...',
        [['Mengurangi ukuran posisi atau memasang stop sebelum event', true, 'Benar. Risiko gap bisa besar.'], ['Menambah posisi sebelum event', false, 'Tidak terkendali.'], ['Mengabaikan event', false, 'Event penting.']],
        'Event meningkatkan risiko gap.', 'Mengabaikan risiko event.', 'Kurangi risiko sebelum event.'),
      bs('L175-D2', 'Stop loss selalu melindungi dari gap.', false,
        'Gap bisa membuat eksekusi di harga jauh dari stop.', 'Tepat. Tidak selalu.', 'Pahami risiko gap.', 'Mengira stop melindungi sempurna.', 'Kurangi ukuran sebelum event.'),
    ]),

  L(176, 'Gap dan Pembukaan', 'Membaca gap harga saat pembukaan.',
    ['Gap adalah celah antara penutupan dan pembukaan berikutnya.', 'Gap bisa terisi atau menjadi tren baru.', 'Konteks volume dan berita penting.'],
    [
      pil('L176-D1', 'Saham gap naik dengan volume besar akibat berita kuat. Gap seperti ini sering disebut...',
        [['Gap breakaway atau kelanjutan tren, perlu konfirmasi', true, 'Benar. Konteks menentukan.'], ['Pasti terisi', false, 'Tidak selalu.'], ['Tidak ada arti', false, 'Ada arti.']],
        'Gap dengan volume besar bisa menandakan tren baru.', 'Menganggap gap pasti terisi.', 'Konfirmasi dengan volume.'),
      bs('L176-D2', 'Gap selalu terisi dalam satu hari.', false,
        'Gap bisa bertahan lama.', 'Tepat. Tidak selalu.', 'Tunggu konfirmasi.', 'Mengira gap pasti terisi.', 'Pantau volume.'),
    ]),

  L(177, 'Revenge Trading', 'Mengenali dan menghentikan revenge trading.',
    ['Revenge trading adalah membalas rugi dengan keputusan impulsif.', 'Tanda: ukuran naik dan aturan dilanggar.', 'Jeda dan batas harian mencegahnya.'],
    [
      pil('L177-D1', 'Setelah rugi, Anda langsung masuk lagi dengan ukuran dua kali lipat. Ini adalah...',
        [['Revenge trading', true, 'Benar. Keputusan emosional.'], ['Strategi pemulihan', false, 'Itu berisiko.'], ['Disiplin', false, 'Tidak disiplin.']],
        'Revenge trading menggandakan risiko secara emosional.', 'Menggandakan ukuran setelah rugi.', 'Patuhi batas harian dan jeda.'),
      bs('L177-D2', 'Setelah rugi, menambah ukuran adalah cara paling cepat untuk pulih.', false,
        'Itu sering memperbesar kerugian.', 'Tepat. Itu berbahaya.', 'Jaga ukuran tetap.', 'Mengejar rugi.', 'Gunakan batas harian.'),
    ]),

  L(178, 'Jurnal dan Evaluasi Performa', 'Mengevaluasi performa dengan metrik proses.',
    ['Metrik proses: kepatuhan aturan, kualitas entry, disiplin stop.', 'Metrik hasil: untung rugi.', 'Evaluasi berkala memperbaiki sistem.'],
    [
      ur('L178-D1', 'Susun langkah evaluasi performa.',
        ['Hitung metrik proses dan hasil', 'Pisahkan kesalahan proses dari hasil acak', 'Identifikasi pola kesalahan', 'Perbarui aturan dengan bukti'],
        'Evaluasi memisahkan proses dari keberuntungan.', 'Hanya melihat untung rugi.', 'Evaluasi berkala.'),
      bs('L178-D2', 'Hasil positif selama sebulan berarti proses sudah benar.', false,
        'Keberuntungan bisa menutupi proses buruk.', 'Tepat. Bisa keberuntungan.', 'Evaluasi proses.', 'Menilai dari hasil saja.', 'Catat kepatuhan aturan.'),
    ]),

  L(179, 'Circuit Breaker Pribadi', 'Menetapkan aturan berhenti otomatis.',
    ['Circuit breaker pribadi berhenti trading saat batas tercapai.', 'Batas bisa berupa rugi harian, jumlah transaksi, atau rugi beruntun.', 'Aturan dibuat saat tenang.'],
    [
      pil('L179-D1', 'Anda sudah tiga kali rugi beruntun hari ini. Circuit breaker Anda menyatakan berhenti. Tindakan...',
        [['Berhenti dan evaluasi besok', true, 'Benar. Aturan melindungi dari emosi.'], ['Lanjut sampai untung', false, 'Itu melanggar aturan.'], ['Mengganti aturan', false, 'Mengubah aturan saat tertekan berbahaya.']],
        'Circuit breaker mencegah keputusan saat emosi tinggi.', 'Melanggar aturan berhenti.', 'Patuhi circuit breaker.'),
      bs('L179-D2', 'Circuit breaker hanya dibutuhkan pemula.', false,
        'Trader berpengalaman juga perlu.', 'Tepat. Semua perlu.', 'Pasang batas untuk semua.', 'Merasa kebal.', 'Gunakan batas tetap.'),
    ]),

  L(180, 'Eksekusi dan Bid-Offer', 'Mengeksekusi order dengan biaya spread minimal.',
    ['Spread adalah biaya tersembunyi setiap transaksi.', 'Limit order di sisi antrean bisa mengurangi biaya.', 'Order besar perlu dipecah bila likuiditas tipis.'],
    [
      pil('L180-D1', 'Anda perlu membeli 500 lot di saham dengan book tipis. Eksekusi yang lebih baik...',
        [['Dipecah bertahap dengan limit order', true, 'Benar. Mengurangi dampak pasar.'], ['Satu market order besar', false, 'Slippage besar.'], ['Menunda terus', false, 'Peluang bisa hilang.']],
        'Memecah order mengurangi dampak pasar.', 'Market order besar di book tipis.', 'Pecah order dan gunakan limit.'),
      bs('L180-D2', 'Spread tidak perlu diperhitungkan untuk trader aktif.', false,
        'Spread justru paling penting untuk trader aktif.', 'Tepat. Sangat penting.', 'Hitung biaya spread.', 'Mengabaikan spread.', 'Ukur spread tiap transaksi.'),
    ]),

  L(181, 'Rencana Trading Nyata', 'Menyusun rencana trading lengkap.',
    ['Rencana berisi tujuan, pasar, sistem, risiko, dan evaluasi.', 'Rencana ditinjau berkala.', 'Rencana harus realistis terhadap modal.'],
    [
      ur('L181-D1', 'Susun langkah rencana trading nyata.',
        ['Tetapkan tujuan dan modal', 'Pilih pasar dan sistem yang sudah diuji', 'Tetapkan batas risiko dan circuit breaker', 'Mulai kecil dan evaluasi berkala'],
        'Rencana dimulai dari tujuan, risiko, dan skala kecil.', 'Langsung skala besar.', 'Mulai kecil.'),
      pil('L181-D2', 'Modal Anda kecil tetapi ingin hasil besar dengan cepat. Pendekatan realistis...',
        [['Menaikkan leverage', false, 'Risiko berlipat.'], ['Menetapkan target realistis dan mengutamakan bertahan', true, 'Benar. Bertahan adalah prioritas.'], ['Trading tanpa stop', false, 'Berbahaya.']],
        'Target realistis melindungi modal.', 'Mengejar hasil cepat.', 'Tetapkan ekspektasi realistis.'),
    ]),

  L(182, 'Simulasi Kondisi Tidak Pasti', 'Menguji rencana pada skenario tidak pasti.',
    ['Pasar bisa berubah tiba-tiba karena berita atau kebijakan.', 'Rencana harus memiliki skenario cadangan.', 'Uji rencana dengan skenario ekstrem.'],
    [
      pil('L182-D1', 'Pasar tiba-tiba turun tajam di luar perkiraan. Rencana Anda sudah memiliki stop dan batas harian. Langkah berikutnya...',
        [['Mengikuti rencana dan mengevaluasi setelah tenang', true, 'Benar. Rencana dirancang untuk kondisi ini.'], ['Membeli besar untuk memanfaatkan', false, 'Melawan rencana.'], ['Panik menjual semua tanpa dasar', false, 'Reaktif.']],
        'Rencana dengan batas risiko melindungi dalam kondisi ekstrem.', 'Keluar dari rencana saat panik.', 'Latih rencana dengan skenario ekstrem.'),
      bs('L182-D2', 'Skenario ekstrem tidak perlu diuji karena jarang terjadi.', false,
        'Kejadian jarang bisa sangat merugikan.', 'Tepat. Perlu diuji.', 'Uji skenario ekstrem.', 'Mengabaikan ekor risiko.', 'Buat skenario terburuk.'),
    ]),

  L(183, 'Ujian Akhir Trading Kelas Expert', 'Mengulang seluruh level Expert dan merangkum kompetensi trading.',
    ['Ujian ini mengulang sistem trading, sizing, stop, konfirmasi, psikologi, eksekusi, dan rencana.', 'Syarat lulus 70 persen.', 'Kelulusan menandakan kesiapan mempraktikkan proses, bukan jaminan keuntungan.'],
    [
      pil('L183-D1', 'Sistem Anda menghasilkan untung rata-rata, tetapi drawdown melebihi batas. Keputusan yang paling tepat...',
        [['Menurunkan ukuran dan mengevaluasi sistem sebelum melanjutkan', true, 'Benar. Proteksi modal didahulukan.'], ['Menambah ukuran agar cepat pulih', false, 'Berbahaya.'], ['Mengabaikan drawdown', false, 'Itu risiko besar.']],
        'Drawdown melebihi batas memerlukan penurunan risiko dan evaluasi.', 'Memperbesar risiko untuk mengejar.', 'Patuhi batas drawdown.'),
      hit('L183-D2', 'Peluang menang 50%, untung rata-rata Rp2 juta, rugi rata-rata Rp1 juta. Expectancy per transaksi adalah...', 'Hitung 0,5 x 2 - 0,5 x 1.',
        [['Rp500 ribu', true, 'Benar. 1 juta - 0,5 juta = 0,5 juta.'], ['Rp1,5 juta', false, 'Salah perhitungan.'], ['-Rp500 ribu', false, 'Tandanya salah.']],
        'Expectancy positif menunjukkan sistem menguntungkan dalam sampel besar.', 'Salah perhitungan expectancy.', 'Hitung expectancy dengan rumus.'),
      ur('L183-D3', 'Susun rencana trading yang disiplin dari awal hingga evaluasi.',
        ['Tulis aturan masuk dan keluar yang objektif', 'Tentukan ukuran posisi dari risiko tetap', 'Pasang stop dan batas harian', 'Catat jurnal dan evaluasi proses'],
        'Kompetensi Expert adalah proses disiplin yang berulang.', 'Melewati langkah risiko.', 'Gunakan urutan ini setiap hari.'),
    ], { tantangan: 'Ujian Akhir Expert' }),
];

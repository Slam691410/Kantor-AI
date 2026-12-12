import type { Level } from '../types';
import { L, pil, hit, bs, dd, ur } from './helpers';

// Tier 2 — Dasar Investasi (31–60): laporan keuangan dasar, analisis teknikal awal, instrumen, dan pasar modal.
export const LEVELS_031_060: Level[] = [
  L(31, 'Membaca Neraca', 'Memahami komponen neraca: aset, liabilitas, dan ekuitas.',
    ['Neraca menunjukkan posisi keuangan pada satu titik waktu.', 'Aset = liabilitas + ekuitas.', 'Utang tinggi dibanding ekuitas menandakan risiko keuangan.'],
    [
      hit('L031-D1', 'Aset Rp500 miliar, liabilitas Rp300 miliar. Ekuitas adalah...', 'Gunakan Aset = Liabilitas + Ekuitas.',
        [['Rp200 miliar', true, 'Benar. 500 - 300 = 200.'], ['Rp800 miliar', false, 'Itu menjumlahkan aset dan liabilitas.'], ['Rp300 miliar', false, 'Itu liabilitas.']],
        'Ekuitas adalah aset dikurangi liabilitas.', 'Menjumlahkan padahal harus dikurangi.', 'Ingat persamaan dasar neraca.'),
      pil('L031-D2', 'Rasio utang terhadap ekuitas (DER) 5 kali. Artinya...',
        [['Perusahaan sangat rendah utang', false, 'DER 5 kali termasuk tinggi.'], ['Utang jauh lebih besar dari ekuitas, risiko keuangan tinggi', true, 'Benar. Beban bunga dan risiko refinancing meningkat.'], ['Perusahaan bebas utang', false, 'Justru punya utang besar.']],
        'DER tinggi berarti ketergantungan pada utang besar.', 'Menganggap DER tinggi selalu baik.', 'Bandingkan DER dengan sektor sejenis.'),
    ]),

  L(32, 'Laporan Laba Rugi', 'Membaca pendapatan, beban, dan laba bersih.',
    ['Laba bersih = pendapatan - beban.', 'Laba operasi menunjukkan kinerja usaha inti.', 'Satu periode yang baik belum tentu berkelanjutan.'],
    [
      hit('L032-D1', 'Pendapatan Rp100 miliar, beban Rp85 miliar. Laba bersih (sederhana) adalah...', 'Pendapatan dikurangi beban.',
        [['Rp15 miliar', true, 'Benar. 100 - 85 = 15.'], ['Rp185 miliar', false, 'Itu menjumlahkan.'], ['Rp85 miliar', false, 'Itu beban.']],
        'Laba sederhana adalah pendapatan dikurangi beban.', 'Menjumlahkan pendapatan dan beban.', 'Pastikan operasi dan non-operasi dipisahkan.'),
      bs('L032-D2', 'Laba bersih yang naik satu kali belum membuktikan kinerja berkelanjutan.', true,
        'Benar. Perlu tren beberapa periode dan sumber laba yang jelas.', 'Salah. Satu kenaikan belum cukup sebagai bukti.', 'Lihat tren beberapa tahun dan kualitas laba.', 'Menilai perusahaan dari satu periode.', 'Analisis tren, bukan satu angka.'),
    ]),

  L(33, 'Laporan Arus Kas', 'Membedakan arus kas operasi, investasi, dan pendanaan.',
    ['Arus kas operasi berasal dari kegiatan usaha inti.', 'Laba bisa positif tetapi arus kas operasi negatif.', 'Arus kas memperlihatkan uang yang benar-benar masuk dan keluar.'],
    [
      pil('L033-D1', 'Laba bersih naik tetapi arus kas operasi terus negatif. Anda perlu...',
        [['Mengabaikannya karena laba naik', false, 'Laba bisa dipengaruhi pencatatan.'], ['Menelusuri sumber laba dan kualitas arus kas', true, 'Benar. Laba tanpa arus kas bisa menjadi tanda masalah.'], ['Langsung membeli saham', false, 'Keputusan belum didukung analisis.']],
        'Kualitas laba diuji lewat arus kas operasi.', 'Terkecoh laba bersih tanpa melihat arus kas.', 'Bandingkan laba bersih dengan arus kas operasi.'),
      bs('L033-D2', 'Arus kas operasi selalu sama dengan laba bersih.', false,
        'Keduanya bisa berbeda karena penyusutan, piutang, dan persediaan.', 'Tepat. Keduanya memiliki dasar pencatatan berbeda.', 'Jangan menganggap laba sama dengan kas.', 'Menyamakan laba dan kas.', 'Bandingkan keduanya secara berkala.'),
    ]),

  L(34, 'Rasio PER', 'Memahami price to earnings ratio.',
    ['PER = harga saham / laba per saham.', 'PER tinggi bisa berarti pertumbuhan tinggi atau harga mahal.', 'PER harus dibandingkan dengan sektor dan sejarah perusahaan.'],
    [
      hit('L034-D1', 'Harga saham Rp2.000, laba per saham Rp200. PER-nya adalah...', 'PER = harga / EPS.',
        [['5 kali', false, 'Hitung kembali: 2.000 dibagi 200.'], ['10 kali', true, 'Benar. 2.000 / 200 = 10.'], ['20 kali', false, 'Itu hasil yang salah.']],
        'PER adalah harga dibagi laba per saham.', 'Terbalik antara pembilang dan penyebut.', 'Pastikan harga dibagi laba, bukan sebaliknya.'),
      pil('L034-D2', 'PER satu saham 40 kali, sementara rata-rata sektornya 12 kali. Anda menyimpulkan...',
        [['Saham itu pasti murah', false, 'PER tinggi tidak berarti murah.'], ['Harga mahal dibanding sektor, perlu alasan pertumbuhan yang jelas', true, 'Benar. Perlu cek apakah pertumbuhan laba membenarkan PER tinggi.'], ['PER tidak berguna', false, 'PER berguna jika dibandingkan dengan konteks.']],
        'PER harus dibandingkan dengan konteks sektor dan pertumbuhan.', 'Menilai PER tanpa pembanding.', 'Cek pertumbuhan laba dan sektor.'),
    ]),

  L(35, 'Rasio PBV', 'Memahami price to book value ratio.',
    ['PBV = harga saham / nilai buku per saham.', 'PBV di bawah 1 berarti harga di bawah nilai buku.', 'PBV rendah bisa menjadi jebakan jika laba terus menurun.'],
    [
      hit('L035-D1', 'Harga Rp1.500, nilai buku per saham Rp2.000. PBV-nya adalah...', 'PBV = harga / nilai buku.',
        [['0,75 kali', true, 'Benar. 1.500 / 2.000 = 0,75.'], ['1,33 kali', false, 'Itu kebalikannya.'], ['3.500 kali', false, 'Itu menjumlahkan.']],
        'PBV dihitung dengan membagi harga dengan nilai buku.', 'Terbalik saat menghitung.', 'Periksa pembilang dan penyebut.'),
      bs('L035-D2', 'Saham dengan PBV di bawah 1 selalu murah dan pasti naik.', false,
        'PBV rendah bisa mencerminkan masalah usaha. Harus dianalisis lebih lanjut.', 'Tepat. PBV rendah tidak menjamin kenaikan.', 'Value trap: harga murah yang terus turun.', 'Percaya PBV rendah sebagai jaminan.', 'Periksa penyebab PBV rendah.'),
    ]),

  L(36, 'ROE dan ROA', 'Mengukur efisiensi perusahaan menghasilkan laba.',
    ['ROE = laba bersih / ekuitas.', 'ROA = laba bersih / total aset.', 'ROE tinggi karena utang besar perlu diwaspadai.'],
    [
      hit('L036-D1', 'Laba bersih Rp50 miliar, ekuitas Rp500 miliar. ROE-nya adalah...', 'ROE = laba / ekuitas.',
        [['10%', true, 'Benar. 50 / 500 = 0,10.'], ['1%', false, 'Itu salah desimal.'], ['100%', false, 'Itu terlalu besar.']],
        'ROE adalah laba dibagi ekuitas.', 'Menggunakan aset sebagai penyebut.', 'Pastikan penyebut adalah ekuitas.'),
      pil('L036-D2', 'ROE tinggi tetapi utangnya sangat besar. Anda perlu...',
        [['Langsung percaya pada ROE tinggi', false, 'ROE bisa terdongkrak utang.'], ['Cek DER dan kemampuan membayar utang', true, 'Benar. Leverage bisa meningkatkan ROE sekaligus risiko.'], ['Mengabaikan utang', false, 'Utang adalah risiko penting.']],
        'ROE harus dibaca bersama tingkat utang.', 'Terkecoh ROE tinggi tanpa melihat leverage.', 'Bandingkan ROE dengan DER.'),
    ]),

  L(37, 'Dividend Yield', 'Menghitung imbal hasil dividen.',
    ['Dividend yield = dividen per saham / harga saham.', 'Dividen tinggi tidak selalu berarti saham bagus.', 'Dividen dapat dipotong jika laba turun.'],
    [
      hit('L037-D1', 'Dividen per saham Rp300, harga saham Rp6.000. Dividend yield adalah...', 'Dividen dibagi harga.',
        [['5%', true, 'Benar. 300 / 6.000 = 0,05.'], ['20%', false, 'Itu 1.200 / 6.000.'], ['0,5%', false, 'Salah desimal.']],
        'Dividend yield dihitung dari dividen dibagi harga.', 'Membagi dengan dividen sebagai penyebut.', 'Ingat dividen dibagi harga.'),
      bs('L037-D2', 'Dividend yield tinggi selalu lebih baik daripada pertumbuhan harga.', false,
        'Dividen tinggi bisa menandakan pertumbuhan rendah. Total imbal hasil perlu dilihat.', 'Tepat. Total return mencakup dividen dan kenaikan harga.', 'Yield tinggi bisa jebakan jika laba turun.', 'Hanya melihat yield.', 'Hitung total return.'),
    ]),

  L(38, 'Fundamental vs Teknikal', 'Membedakan analisis fundamental dan teknikal.',
    ['Analisis fundamental menilai nilai perusahaan dari laporan dan ekonomi.', 'Analisis teknikal membaca pola harga dan volume.', 'Keduanya bisa digunakan bersama.'],
    [
      pil('L038-D1', 'Analisis yang mempelajari laba, utang, dan prospek usaha disebut...',
        [['Analisis teknikal', false, 'Teknikal membaca harga dan volume.'], ['Analisis fundamental', true, 'Benar. Fokus pada nilai dan kondisi perusahaan.'], ['Analisis gelombang', false, 'Itu bagian teknikal lanjutan.']],
        'Fundamental fokus pada nilai dan kinerja usaha.', 'Mencampur kedua pendekatan.', 'Pilih pendekatan sesuai tujuan dan horizon.'),
      dd('L038-D2', 'Pasangkan pendekatan dengan fokus utamanya.',
        [['Fundamental', 'Laba, utang, dan prospek usaha'], ['Teknikal', 'Pola harga dan volume'], ['Makro', 'Suku bunga dan inflasi']],
        'Setiap pendekatan melihat sisi berbeda.', 'Menganggap satu pendekatan selalu cukup.', 'Gabungkan sesuai kebutuhan.'),
    ]),

  L(39, 'Candlestick Dasar', 'Membaca candle harga: buka, tinggi, rendah, dan tutup.',
    ['Candle hijau: harga tutup di atas harga buka.', 'Candle merah: harga tutup di bawah harga buka.', 'Sumbu menunjukkan harga tertinggi dan terendah dalam periode.'],
    [
      pil('L039-D1', 'Candle merah dengan sumbu bawah panjang menunjukkan...',
        [['Penjual sangat dominan sepanjang periode', false, 'Sumbu bawah panjang menunjukkan penolakan harga turun.'], ['Harga sempat turun jauh tetapi didorong kembali oleh pembeli', true, 'Benar. Ada penolakan di level bawah.'], ['Pasti turun seterusnya', false, 'Candle tunggal tidak memastikan arah.']],
        'Sumbu menunjukkan penolakan pada level tertentu.', 'Menyimpulkan arah dari satu candle.', 'Tunggu konfirmasi candle berikutnya.'),
      hit('L039-D2', 'Buka Rp1.000, tinggi Rp1.080, rendah Rp970, tutup Rp1.050. Candle ini berwarna...', 'Bandingkan tutup dengan buka.',
        [['Merah', false, 'Tutup lebih tinggi dari buka.'], ['Hijau', true, 'Benar. Tutup Rp1.050 di atas buka Rp1.000.'], ['Abu-abu', false, 'Tidak ada warna abu-abu pada aturan dasar.']],
        'Hijau jika tutup lebih tinggi dari buka.', 'Membandingkan harga tertinggi dengan buka.', 'Selalu bandingkan tutup dengan buka.'),
    ]),

  L(40, 'Ujian Dasar I', 'Mengulang laporan keuangan dasar dan rasio.',
    ['Ujian ini mengulang neraca, laba rugi, arus kas, PER, PBV, ROE, dan dividen.', 'Syarat lulus 70 persen.'],
    [
      hit('L040-D1', 'EPS Rp500, harga Rp7.500. PER-nya adalah...', 'PER = harga / EPS.',
        [['15 kali', true, 'Benar. 7.500 / 500 = 15.'], ['5 kali', false, 'Hitung ulang.'], ['1,5 kali', false, 'Salah.']],
        'PER adalah harga dibagi EPS.', 'Terbalik saat menghitung.', 'Periksa rumus sebelum menghitung.'),
      pil('L040-D2', 'Laba naik, arus kas operasi negatif, dan utang meningkat. Kesimpulan paling hati-hati...',
        [['Saham ini pasti bagus', false, 'Sinyal ini justru perlu diperiksa.'], ['Perlu analisis lebih dalam sebelum memutuskan', true, 'Benar. Kualitas laba dan utang perlu ditelusuri.'], ['Harus langsung dijual', false, 'Keputusan tanpa analisis juga berisiko.']],
        'Kombinasi sinyal ini perlu analisis lanjutan.', 'Menilai dari satu sinyal positif saja.', 'Telusuri penyebab setiap sinyal.'),
    ], { tantangan: 'Ujian Dasar I' }),

  L(41, 'Support dan Resistance', 'Mengenali level harga penting.',
    ['Support adalah level harga yang sering menahan penurunan.', 'Resistance adalah level yang sering menahan kenaikan.', 'Level yang ditembus bisa berbalik fungsi.'],
    [
      pil('L041-D1', 'Harga beberapa kali memantul di Rp1.000 lalu turun ke sana lagi. Rp1.000 disebut...',
        [['Resistance', false, 'Resistance adalah level atas.'], ['Support', true, 'Benar. Level bawah yang sering menahan penurunan.'], ['Target pasti', false, 'Level itu tidak memberi kepastian.']],
        'Support adalah area permintaan yang menahan harga.', 'Mengira support pasti menahan.', 'Gunakan stop loss di bawah support.'),
      bs('L041-D2', 'Support dan resistance adalah jaminan harga akan memantul.', false,
        'Level itu hanya area probabilistik. Bisa ditembus.', 'Tepat. Level dapat ditembus dan tidak menjamin pantulan.', 'Jangan bertaruh penuh pada satu level.', 'Terlalu percaya pada level.', 'Gunakan konfirmasi dan stop loss.'),
    ]),

  L(42, 'Tren', 'Mengenali tren naik, turun, dan sideways.',
    ['Tren naik: puncak dan lembah yang lebih tinggi.', 'Tren turun: puncak dan lembah yang lebih rendah.', 'Sideways: harga bergerak dalam rentang.'],
    [
      pil('L042-D1', 'Harga membentuk puncak dan lembah yang semakin rendah. Tren-nya...',
        [['Naik', false, 'Itu tanda tren naik.'], ['Turun', true, 'Benar. Puncak dan lembah makin rendah.'], ['Sideways', false, 'Sideways berarti rentang datar.']],
        'Urutan lebih rendah menandakan tren turun.', 'Salah membaca urutan puncak dan lembah.', 'Gambar garis tren untuk memperjelas.'),
      bs('L042-D2', 'Melawan tren turun dengan membeli saja bisa selalu berhasil.', false,
        'Melawan tren berisiko tinggi tanpa konfirmasi.', 'Tepat. Melawan tren sering merugikan.', 'Ikuti tren atau tunggu konfirmasi pembalikan.', 'Menebak pembalikan.', 'Tunggu konfirmasi sebelum melawan tren.'),
    ]),

  L(43, 'Volume Perdagangan', 'Memahami volume sebagai konfirmasi.',
    ['Volume menunjukkan jumlah transaksi.', 'Kenaikan harga dengan volume tinggi lebih meyakinkan.', 'Volume rendah membuat harga mudah bergerak liar.'],
    [
      pil('L043-D1', 'Harga naik tetapi volume sangat rendah. Interpretasi yang paling hati-hati...',
        [['Kenaikan kuat dan dapat dipercaya penuh', false, 'Volume rendah melemahkan kekuatan kenaikan.'], ['Kenaikan belum dikonfirmasi volume', true, 'Benar. Perlu konfirmasi dari volume.'], ['Pasti turun', false, 'Volume rendah tidak memastikan arah.']],
        'Volume memperkuat atau melemahkan gerakan harga.', 'Mengabaikan volume.', 'Tunggu volume mendukung arah harga.'),
      bs('L043-D2', 'Volume tinggi selalu berarti harga akan naik.', false,
        'Volume tinggi bisa juga terjadi saat harga turun tajam.', 'Tepat. Arah ditentukan konteks harga.', 'Volume bukan arah.', 'Menyamakan volume dengan arah.', 'Baca volume bersama arah harga.'),
    ]),

  L(44, 'Moving Average', 'Menggunakan rata-rata bergerak untuk melihat tren.',
    ['MA20 adalah rata-rata harga penutupan 20 periode.', 'Harga di atas MA menandakan momentum positif secara umum.', 'Persilangan MA sering dipakai sebagai sinyal.'],
    [
      pil('L044-D1', 'Harga berada di atas MA20 dan MA50. Secara umum ini menandakan...',
        [['Momentum positif relatif', true, 'Benar. Harga berada di atas rata-rata periode pendek dan menengah.'], ['Pasti naik besok', false, 'MA tidak memberi kepastian.'], ['Harus dijual', false, 'Itu bukan kesimpulan dari MA.']],
        'MA membantu membaca arah umum harga.', 'Menganggap MA sebagai kepastian.', 'Gabungkan MA dengan volume dan manajemen risiko.'),
      hit('L044-D2', 'Harga penutupan 5 periode: 100, 102, 104, 106, 108. MA5 saat ini adalah...', 'Jumlahkan lalu bagi 5.',
        [['104', true, 'Benar. (100+102+104+106+108)/5 = 104.'], ['108', false, 'Itu harga terakhir.'], ['100', false, 'Itu harga pertama.']],
        'Rata-rata sederhana adalah jumlah dibagi jumlah periode.', 'Salah menghitung rata-rata.', 'Periksa dengan menjumlahkan semua nilai.'),
    ]),

  L(45, 'RSI: Jenuh Beli dan Jenuh Jual', 'Memahami indikator RSI.',
    ['RSI berkisar 0 sampai 100.', 'RSI di atas 70 sering disebut jenuh beli.', 'RSI di bawah 30 sering disebut jenuh jual.'],
    [
      pil('L045-D1', 'RSI 78 selama beberapa hari. Interpretasi yang hati-hati...',
        [['Jenuh beli, rawan koreksi, tunggu konfirmasi', true, 'Benar. Tanda kenaikan yang sudah panjang.'], ['Harga pasti naik', false, 'RSI tinggi tidak menjamin kenaikan.'], ['RSI tidak relevan', false, 'RSI bisa membantu membaca momentum.']],
        'RSI tinggi menandakan potensi koreksi.', 'Membeli hanya karena RSI tinggi.', 'Tunggu konfirmasi sebelum bertindak.'),
      bs('L045-D2', 'RSI rendah selalu berarti harga pasti naik.', false,
        'RSI rendah bisa berlanjut saat tren turun kuat.', 'Tepat. RSI tidak memberi kepastian.', 'Gunakan konfirmasi.', 'Menganggap indikator sebagai kepastian.', 'Gabungkan indikator dengan konteks.'),
    ]),

  L(46, 'Pasar Perdana dan Sekunder', 'Membedakan IPO dan perdagangan di pasar sekunder.',
    ['Pasar perdana: saham baru dijual pertama kali (IPO).', 'Pasar sekunder: saham diperdagangkan antar investor.', 'Harga IPO bisa naik atau turun setelah listing.'],
    [
      pil('L046-D1', 'Anda membeli saham saat IPO. Itu termasuk...',
        [['Pasar sekunder', false, 'Pasar sekunder adalah perdagangan antar investor setelah listing.'], ['Pasar perdana', true, 'Benar. Saham pertama kali dijual ke publik.'], ['Pasar derivatif', false, 'Itu jenis instrumen turunan.']],
        'IPO adalah pasar perdana.', 'Menyamakan IPO dengan pasar sekunder.', 'Pahami prospektus sebelum IPO.'),
      bs('L046-D2', 'Harga saham IPO selalu naik pada hari pertama.', false,
        'Tidak selalu. Harga bisa turun.', 'Tepat. Tidak ada jaminan.', 'Jangan berharap cuan cepat dari IPO.', 'Berharap untung cepat dari IPO.', 'Baca prospektus dan rencana penggunaan dana.'),
    ]),

  L(47, 'Jenis Order Dasar', 'Membedakan order market dan limit.',
    ['Market order dieksekusi di harga terbaik saat ini.', 'Limit order dieksekusi di harga tertentu atau lebih baik.', 'Limit order bisa tidak terisi jika harga tidak mencapai level.'],
    [
      pil('L047-D1', 'Saham tipis dengan spread lebar. Jenis order yang lebih aman...',
        [['Market order besar', false, 'Bisa terisi di harga buruk.'], ['Limit order di harga yang diinginkan', true, 'Benar. Kontrol harga lebih baik.'], ['Tidak perlu order', false, 'Tetap perlu keputusan dan eksekusi.']],
        'Limit order mengendalikan harga eksekusi.', 'Market order di saham tipis.', 'Gunakan limit order di saham kurang likuid.'),
      bs('L047-D2', 'Limit order selalu pasti terisi.', false,
        'Limit order hanya terisi jika harga mencapai level dan ada lawan.', 'Tepat. Tidak selalu terisi.', 'Pantau order yang belum terisi.', 'Mengira limit order pasti terisi.', 'Cek status order secara berkala.'),
    ]),

  L(48, 'Rekening Efek dan Broker', 'Memahami rekening efek dan peran broker.',
    ['Investor membutuhkan rekening efek di perusahaan sekuritas.', 'Broker menerima dan meneruskan order.', 'Pastikan broker berizin dan diawasi.'],
    [
      pil('L048-D1', 'Sebelum membeli saham, Anda perlu...',
        [['Rekening efek di sekuritas berizin', true, 'Benar. Order diteruskan melalui sekuritas.'], ['Memberi PIN ATM ke orang lain', false, 'Jangan pernah membagikan kredensial.'], ['Membayar tunai ke orang di pinggir jalan', false, 'Itu risiko penipuan.']],
        'Investasi saham dilakukan melalui sekuritas berizin.', 'Transaksi lewat pihak tidak resmi.', 'Pastikan izin dan dana disetor ke rekening resmi.'),
      bs('L048-D2', 'Anda boleh membagikan kata sandi akun investasi kepada teman yang bisa membantu transaksi.', false,
        'Kredensial tidak boleh dibagikan.', 'Tepat. Jangan bagikan kredensial.', 'Pencurian akun sering berawal dari berbagi kata sandi.', 'Berbagi kata sandi.', 'Jaga kredensial dan aktifkan verifikasi dua langkah.'),
    ]),

  L(49, 'Kurs dan Dampaknya', 'Memahami dampak kurs terhadap investasi dan perusahaan.',
    ['Rupiah melemah membuat aset dalam dolar bernilai lebih besar dalam rupiah.', 'Perusahaan dengan utang dolar atau bahan baku impor bisa tertekan.', 'Kurs memengaruhi imbal hasil investasi luar negeri.'],
    [
      pil('L049-D1', 'Rupiah melemah dari Rp15.000 ke Rp16.000 per USD. Dampak pada investasi USD Anda dalam rupiah...',
        [['Turun', false, 'Nilai USD dalam rupiah justru naik.'], ['Naik, sebelum memperhitungkan harga aset dalam USD', true, 'Benar. Nilai dalam rupiah bertambah bila kurs melemah.'], ['Tetap', false, 'Kurs berubah, nilai rupiah ikut berubah.']],
        'Pelemahan rupiah menaikkan nilai aset dalam USD saat dikonversi.', 'Lupa efek kurs pada hasil.', 'Hitung hasil dalam dua mata uang.'),
      bs('L049-D2', 'Investasi dalam negeri sepenuhnya bebas dari risiko kurs.', false,
        'Perusahaan domestik dengan utang atau impor dolar tetap terdampak kurs.', 'Tepat. Eksposur kurs bisa tidak langsung.', 'Periksa eksposur kurs perusahaan.', 'Mengira domestik berarti tanpa kurs.', 'Cek utang dan bahan baku perusahaan.'),
    ]),

  L(50, 'Obligasi: Harga dan Yield', 'Memahami hubungan harga dan yield obligasi.',
    ['Saat yield naik, harga obligasi yang ada biasanya turun.', 'Saat yield turun, harga obligasi biasanya naik.', 'Hubungan ini terbalik.'],
    [
      pil('L050-D1', 'Suku bunga pasar naik tajam. Obligasi lama dengan kupon tetap...',
        [['Harganya cenderung turun', true, 'Benar. Kupon lama kurang menarik dibanding yield baru.'], ['Harganya pasti naik', false, 'Hubungannya terbalik.'], ['Tidak berubah', false, 'Harga pasar obligasi berubah mengikuti yield.']],
        'Harga obligasi bergerak berlawanan dengan yield.', 'Menyamakan naik suku bunga dengan naik harga obligasi.', 'Ingat hubungan harga dan yield terbalik.'),
      bs('L050-D2', 'Obligasi yang dipegang sampai jatuh tempo tidak terpengaruh perubahan harga pasar.', true,
        'Benar bahwa pemegang sampai jatuh tempo menerima pokok dan kupon, selama penerbit membayar.', 'Salah. Pemegang sampai jatuh tempo lebih terlindungi dari fluktuasi harga, tetapi tetap ada risiko gagal bayar.', 'Pahami risiko yang tetap ada.', 'Mengabaikan risiko gagal bayar.', 'Pegang sampai jatuh tempo untuk mengurangi dampak harga.'),
    ]),

  L(51, 'Obligasi: Kupon dan Jatuh Tempo', 'Menghitung kupon dan memahami jatuh tempo.',
    ['Kupon dibayar periodik, biasanya per semester atau tahun.', 'Pokok dikembalikan saat jatuh tempo.', 'Tenor adalah jangka waktu sampai jatuh tempo.'],
    [
      hit('L051-D1', 'Obligasi nominal Rp20 juta, kupon 7% per tahun dibayar semesteran. Kupon per semester adalah...', 'Kupon tahunan dibagi dua.',
        [['Rp700 ribu', true, 'Benar. 7% × Rp20 juta = Rp1,4 juta per tahun, dibagi dua.'], ['Rp1,4 juta', false, 'Itu kupon setahun.'], ['Rp70 ribu', false, 'Salah desimal.']],
        'Kupon semesteran adalah setengah kupon tahunan.', 'Lupa membagi frekuensi pembayaran.', 'Cek frekuensi kupon di prospektus.'),
      pil('L051-D2', 'Anda ingin dana kembali dalam 2 tahun. Pilihan tenor yang sesuai...',
        [['Obligasi tenor 15 tahun', false, 'Pokok kembali terlalu lama.'], ['Obligasi tenor 2 tahun', true, 'Benar. Sesuai horizon.'], ['Saham tanpa batas waktu', false, 'Tidak ada tanggal kembali yang pasti.']],
        'Tenor sebaiknya sesuai horizon.', 'Mengabaikan tenor saat memilih.', 'Samakan tenor dengan tujuan.'),
    ]),

  L(52, 'SBN Ritel', 'Mengenal Surat Berharga Negara ritel.',
    ['SBN ritel dapat dibeli masyarakat dengan nominal relatif kecil.', 'Kupon tetap dibayar sesuai jadwal.', 'SBN dianggap risiko kredit relatif rendah.'],
    [
      pil('L052-D1', 'Keunggulan utama SBN ritel bagi investor pemula adalah...',
        [['Risiko gagal bayar yang sangat rendah dan kupon tetap', true, 'Benar. Diterbitkan negara dengan jadwal kupon.'], ['Imbal hasil selalu lebih tinggi dari saham', false, 'Tidak selalu benar.'], ['Harga tidak pernah berubah', false, 'Harga pasar tetap bisa berubah jika diperdagangkan.']],
        'SBN ritel menawarkan kepastian kupon dengan risiko kredit rendah.', 'Mengira imbal hasil selalu tertinggi.', 'Bandingkan dengan deposito dan pajak.'),
      bs('L052-D2', 'SBN bebas risiko sama sekali.', false,
        'Tidak ada aset bebas risiko mutlak. SBN tetap punya risiko suku bunga dan likuiditas.', 'Tepat. Risiko suku bunga dan likuiditas tetap ada.', 'Pahami risiko meskipun kredit rendah.', 'Mengatakan SBN bebas risiko mutlak.', 'Cek durasi dan kebutuhan likuiditas.'),
    ]),

  L(53, 'Reksa Dana Pasar Uang', 'Memahami reksa dana pasar uang.',
    ['Reksa dana pasar uang berinvestasi di instrumen jangka pendek.', 'Risikonya rendah dan NAB bergerak relatif stabil.', 'Cocok untuk dana jangka sangat pendek.'],
    [
      pil('L053-D1', 'Dana yang dibutuhkan dalam beberapa bulan. Reksa dana yang cocok...',
        [['Reksa dana saham', false, 'Terlalu fluktuatif untuk horizon pendek.'], ['Reksa dana pasar uang', true, 'Benar. Risiko rendah dan likuid.'], ['Saham gorengan', false, 'Risiko tinggi.']],
        'Horizon pendek membutuhkan instrumen stabil.', 'Memilih reksa saham untuk dana pendek.', 'Sesuaikan jenis reksa dengan horizon.'),
      bs('L053-D2', 'Reksa dana pasar uang tidak memiliki biaya.', false,
        'Reksa dana umumnya memiliki biaya pengelolaan.', 'Tepat. Ada biaya pengelolaan.', 'Baca fact sheet untuk biaya.', 'Mengira reksa bebas biaya.', 'Cek biaya di fact sheet.'),
    ]),

  L(54, 'Reksa Dana Saham dan Campuran', 'Membandingkan reksa dana saham, campuran, dan obligasi.',
    ['Reksa saham berinvestasi mayoritas di saham.', 'Reksa campuran memadukan saham dan obligasi.', 'Porsi menentukan volatilitas.'],
    [
      pil('L054-D1', 'Investor yang ingin keseimbangan antara pertumbuhan dan stabilitas memilih...',
        [['Reksa dana saham penuh', false, 'Volatilitas bisa tinggi.'], ['Reksa dana campuran', true, 'Benar. Memadukan dua aset.'], ['Reksa pasar uang saja', false, 'Pertumbuhannya terbatas.']],
        'Campuran menyeimbangkan risiko dan imbal hasil.', 'Memilih berdasarkan nama saja.', 'Lihat komposisi portofolio.'),
      hit('L054-D2', 'Reksa campuran 60% saham dan 40% obligasi. Jika saham turun 10% dan obligasi naik 2%, kira-kira kinerja portofolio...', 'Hitung 60% × -10% + 40% × 2%.',
        [['-5,2%', true, 'Benar. -6% + 0,8% = -5,2%.'], ['-10%', false, 'Itu hanya saham.'], ['+2%', false, 'Itu hanya obligasi.']],
        'Kinerja portofolio adalah jumlah bobot dikali return.', 'Tidak memberi bobot pada setiap aset.', 'Hitung kinerja tertimbang.'),
    ]),

  L(55, 'Saham Berdasarkan Sektor', 'Memahami perbedaan karakter sektor.',
    ['Sektor siklikal sensitif terhadap ekonomi.', 'Sektor defensif cenderung stabil.', 'Perbankan sensitif terhadap suku bunga dan kredit.'],
    [
      pil('L055-D1', 'Saat ekonomi melambat, sektor yang cenderung lebih tahan adalah...',
        [['Properti mewah', false, 'Sektor ini cenderung sensitif terhadap ekonomi.'], ['Konsumsi kebutuhan pokok', true, 'Benar. Permintaan relatif stabil.'], ['Komoditas tanpa batas', false, 'Harga komoditas fluktuatif.']],
        'Sektor defensif memiliki permintaan yang relatif stabil.', 'Memilih sektor siklikal saat ekonomi melambat.', 'Petakan sensitivitas sektor terhadap siklus.'),
      bs('L055-D2', 'Semua sektor bergerak sama dalam setiap kondisi ekonomi.', false,
        'Sektor berbeda sensitivitasnya terhadap ekonomi dan suku bunga.', 'Tepat. Setiap sektor berbeda.', 'Diversifikasi sektor.', 'Menganggap semua sektor sama.', 'Pelajari karakter sektor.'),
    ]),

  L(56, 'Indeks Harga Saham Gabungan', 'Memahami IHSG sebagai cermin pasar.',
    ['IHSG adalah indeks tertimbang kapitalisasi pasar.', 'Pergerakan IHSG mencerminkan kinerja banyak saham.', 'Indeks bukan jaminan kinerja setiap saham.'],
    [
      pil('L056-D1', 'IHSG naik 1% hari ini. Artinya...',
        [['Semua saham pasti naik 1%', false, 'Indeks adalah rata-rata tertimbang, tidak semua saham sama.'], ['Secara umum pasar lebih tinggi, tetapi tiap saham bisa berbeda', true, 'Benar. Indeks mencerminkan rata-rata tertimbang.'], ['Harga saham tidak akan turun', false, 'Ada saham yang tetap turun.']],
        'IHSG merangkum pergerakan pasar, bukan setiap saham.', 'Mengira semua saham bergerak sama dengan indeks.', 'Lihat saham secara individual.'),
      bs('L056-D2', 'Indeks menunjukkan rata-rata sederhana dari semua harga saham.', false,
        'IHSG tertimbang kapitalisasi pasar, bukan rata-rata sederhana.', 'Tepat. IHSG tertimbang kapitalisasi.', 'Perhatikan metode penghitungan.', 'Salah paham metode indeks.', 'Pahami bobot kapitalisasi.'),
    ]),

  L(57, 'Kebijakan Dividen', 'Memahami kebijakan dividen perusahaan.',
    ['Perusahaan dapat membagi dividen atau menahan laba.', 'Laba ditahan bisa dipakai untuk ekspansi.', 'Kebijakan dividen dinyatakan dalam keterbukaan.'],
    [
      pil('L057-D1', 'Perusahaan yang sedang ekspansi besar mungkin...',
        [['Menahan laba untuk ekspansi', true, 'Benar. Laba ditahan membiayai pertumbuhan.'], ['Membagi seluruh laba tanpa sisa', false, 'Bisa membatasi kemampuan ekspansi.'], ['Tidak punya laba', false, 'Tidak selalu benar.']],
        'Laba ditahan sering dipakai untuk pertumbuhan.', 'Menganggap dividen kecil berarti buruk.', 'Baca alasan kebijakan dividen.'),
      bs('L057-D2', 'Dividen yang diumumkan selalu dibayar sesuai jadwal tanpa risiko.', false,
        'Dividen bisa dikurangi atau ditunda jika kinerja berubah.', 'Tepat. Tidak ada jaminan dividen.', 'Pantau kinerja perusahaan.', 'Menganggap dividen pasti.', 'Cek laporan keuangan dan rencana perusahaan.'),
    ]),

  L(58, 'Keterbukaan Informasi', 'Memanfaatkan sumber informasi resmi.',
    ['Keterbukaan informasi berisi informasi material perusahaan.', 'Sumber resmi lebih dapat diandalkan daripada rumor.', 'Keputusan harus berdasarkan data yang bisa diverifikasi.'],
    [
      pil('L058-D1', 'Informasi paling andal untuk menilai perusahaan adalah...',
        [['Pesan berantai di media sosial', false, 'Belum tentu benar.'], ['Laporan keuangan dan keterbukaan informasi resmi', true, 'Benar. Sumber resmi dan dapat diverifikasi.'], ['Komentar anonim', false, 'Tidak dapat diverifikasi.']],
        'Sumber resmi menjadi dasar analisis.', 'Mempercayai rumor.', 'Cek sumber resmi sebelum keputusan.'),
      bs('L058-D2', 'Rumor dari grup chat selalu cukup untuk membeli saham.', false,
        'Rumor tidak dapat diverifikasi dan berisiko.', 'Tepat. Rumor tidak cukup.', 'Verifikasi data.', 'Mengikuti rumor.', 'Cek sumber resmi.'),
    ]),

  L(59, 'Investasi vs Trading', 'Membedakan investasi jangka panjang dan trading jangka pendek.',
    ['Investasi fokus pada nilai dan pertumbuhan jangka panjang.', 'Trading fokus pada pergerakan harga jangka pendek.', 'Trading membutuhkan disiplin, waktu, dan manajemen risiko yang ketat.'],
    [
      pil('L059-D1', 'Anda ingin dana bertumbuh untuk pensiun 20 tahun lagi. Pendekatan yang lebih sesuai...',
        [['Trading harian', false, 'Biaya dan risiko emosi bisa besar.'], ['Investasi jangka panjang yang terdiversifikasi', true, 'Benar. Sesuai horizon panjang.'], ['Spekulasi kripto', false, 'Risiko tinggi.']],
        'Horizon panjang cocok dengan investasi terdiversifikasi.', 'Memakai trading untuk tujuan jangka panjang.', 'Samakan pendekatan dengan horizon.'),
      bs('L059-D2', 'Trading harian selalu lebih menguntungkan daripada investasi jangka panjang.', false,
        'Trading banyak yang merugi karena biaya dan emosi.', 'Tepat. Tidak ada jaminan.', 'Bandingkan hasil bersih setelah biaya.', 'Mengira trading mudah.', 'Catat dan evaluasi hasil nyata.'),
    ]),

  L(60, 'Ujian Akhir Dasar', 'Mengulang seluruh level Dasar.', ['Ujian ini mengulang laporan keuangan, rasio, analisis teknikal dasar, instrumen, dan pasar.', 'Syarat lulus 70 persen.'],
    [
      pil('L060-D1', 'Saham dengan PER tinggi, arus kas operasi negatif, dan utang meningkat. Sikap terbaik...',
        [['Langsung membeli karena PER tinggi berarti pertumbuhan', false, 'PER tinggi tidak membuktikan pertumbuhan.'], ['Menelusuri penyebab dan membandingkan dengan sektor', true, 'Benar. Analisis lebih dalam dulu.'], ['Membeli dengan utang', false, 'Risiko berlipat.']],
        'Sinyal gabungan harus dianalisis sebelum keputusan.', 'Memutuskan dari satu rasio.', 'Pakai beberapa rasio dan konteks.'),
      ur('L060-D2', 'Susun langkah analisis sederhana sebelum membeli saham.',
        ['Tentukan tujuan dan horizon', 'Baca laporan keuangan dan rasio', 'Cek tren harga dan volume', 'Tentukan ukuran posisi dan stop loss'],
        'Tujuan dulu, lalu fundamental, teknikal, dan manajemen risiko.', 'Membeli tanpa rencana risiko.', 'Gunakan urutan ini sebagai checklist.'),
    ], { tantangan: 'Ujian Akhir Dasar' }),
];

import type { Level } from '../types';
import { L, pil, hit, bs, dd, ur } from './helpers';

// Tier 4 — Mahir (96–130): strategi portofolio, valuasi lanjutan, obligasi, multi-aset, perencanaan, psikologi.
export const LEVELS_096_130: Level[] = [
  L(96, 'Alokasi Aset Berdasarkan Tujuan', 'Menyusun alokasi aset dari tujuan dan horizon.',
    ['Alokasi aset adalah pembagian dana antar kelas aset.', 'Horizon panjang mendukung porsi saham lebih besar.', 'Alokasi harus sesuai toleransi risiko.'],
    [
      pil('L096-D1', 'Tujuan pensiun 25 tahun lagi, toleransi risiko menengah. Alokasi yang wajar...',
        [['100% kripto', false, 'Risiko konsentrasi sangat tinggi.'], ['Campuran saham dan obligasi dengan porsi saham lebih besar', true, 'Benar. Horizon panjang mendukung saham, sementara obligasi menstabilkan.'], ['100% deposito', false, 'Pertumbuhan terbatas dibanding inflasi jangka panjang.']],
        'Alokasi mengikuti horizon dan toleransi risiko.', 'Mengalokasikan tanpa melihat tujuan.', 'Tulis tujuan dan horizon sebelum mengalokasikan.'),
      hit('L096-D2', 'Portofolio 70% saham dan 30% obligasi. Jika saham turun 15% dan obligasi naik 3%, kinerja portofolio kira-kira...', 'Hitung 70% × -15% + 30% × 3%.',
        [['-9,6%', true, 'Benar. 70% × -15% = -10,5%; 30% × 3% = 0,9%; jumlahnya -9,6%.'], ['-15%', false, 'Itu hanya saham.'], ['+3%', false, 'Itu hanya obligasi.']],
        'Kinerja portofolio adalah jumlah bobot dikali return setiap aset.', 'Lupa memberi bobot.', 'Hitung kinerja tertimbang.'),
    ]),

  L(97, 'Korelasi dan Diversifikasi Lanjutan', 'Memilih aset dengan korelasi rendah.',
    ['Diversifikasi efektif bila aset tidak bergerak bersamaan.', 'Korelasi bisa meningkat pada krisis.', 'Diversifikasi lintas kelas aset lebih kuat dibanding lintas emiten.'],
    [
      pil('L097-D1', 'Anda ingin menurunkan risiko portofolio saham domestik. Penambahan yang paling membantu...',
        [['Saham bank lain yang sangat mirip', false, 'Korelasinya tinggi.'], ['Obligasi atau emas dengan korelasi rendah terhadap saham', true, 'Benar. Korelasi lebih rendah memberi diversifikasi.'], ['Saham dengan sektor sama', false, 'Risiko sektor tetap tinggi.']],
        'Diversifikasi lintas kelas aset mengurangi risiko.', 'Mengira banyak saham sejenis sudah diversifikasi.', 'Cari aset dengan korelasi rendah.'),
      bs('L097-D2', 'Korelasi aset selalu sama di semua kondisi pasar.', false,
        'Korelasi berubah, sering naik saat krisis.', 'Tepat. Korelasi dinamis.', 'Uji portofolio pada skenario krisis.', 'Menganggap korelasi tetap.', 'Pantau korelasi dan uji stres.'),
    ]),

  L(98, 'Rebalancing Berkala', 'Menerapkan rebalancing dengan aturan jelas.',
    ['Rebalancing berkala misalnya setiap 6 atau 12 bulan.', 'Rebalancing berbasis ambang deviasi misalnya lebih dari 5 persen.', 'Biaya transaksi perlu dipertimbangkan.'],
    [
      pil('L098-D1', 'Target saham 60%, saat ini 68%. Ambang rebalancing 5%. Tindakan...',
        [['Rebalancing karena melewati ambang', true, 'Benar. Deviasi 8% melewati ambang 5%.'], ['Tidak perlu karena di bawah 10%', false, 'Ambang Anda 5%.'], ['Menambah saham', false, 'Itu memperbesar deviasi.']],
        'Aturan ambang membantu disiplin rebalancing.', 'Rebalancing tanpa aturan.', 'Tetapkan aturan tertulis.'),
      bs('L098-D2', 'Rebalancing terlalu sering selalu menguntungkan.', false,
        'Rebalancing terlalu sering menambah biaya.', 'Tepat. Biaya perlu dipertimbangkan.', 'Seimbangkan frekuensi dan biaya.', 'Mengabaikan biaya.', 'Pilih frekuensi wajar.'),
    ]),

  L(99, 'DCA vs Lump Sum', 'Membandingkan investasi bertahap dan sekaligus.',
    ['Dollar-cost averaging adalah setoran tetap berkala.', 'Lump sum adalah investasi sekaligus.', 'Lump sum sering unggul saat pasar naik, DCA mengurangi risiko waktu masuk.'],
    [
      pil('L099-D1', 'Anda menerima bonus besar dan ragu soal waktu masuk pasar. Pendekatan yang mengurangi risiko waktu...',
        [['DCA bertahap', true, 'Benar. Memecah waktu masuk mengurangi risiko salah momen.'], ['Menunggu pasar jatuh sempurna', false, 'Sulit ditebak.'], ['Tidak berinvestasi', false, 'Dana menganggur kehilangan nilai karena inflasi.']],
        'DCA mengurangi risiko waktu masuk yang buruk.', 'Mencoba menebak titik terbaik.', 'Gunakan jadwal setoran tetap.'),
      bs('L099-D2', 'DCA selalu menghasilkan hasil lebih baik daripada lump sum.', false,
        'Secara historis lump sum sering unggul saat pasar naik. DCA mengurangi penyesalan.', 'Tepat. Tidak selalu lebih baik.', 'Pilih sesuai toleransi risiko.', 'Mengira DCA selalu unggul.', 'Bandingkan kedua pendekatan sesuai kondisi.'),
    ]),

  L(100, 'Ujian Mahir I: Strategi Portofolio', 'Mengulang alokasi, korelasi, rebalancing, dan DCA.',
    ['Ujian mengulang level 96 sampai 99.', 'Syarat lulus 70 persen.'],
    [
      pil('L100-D1', 'Portofolio Anda terlalu banyak di satu sektor. Langkah paling tepat...',
        [['Menambah sektor yang sama', false, 'Konsentrasi bertambah.'], ['Menyeimbangkan sektor dan aset sesuai alokasi target', true, 'Benar. Diversifikasi dan rebalancing.'], ['Menjual semuanya', false, 'Reaktif dan mahal.']],
        'Diversifikasi dan rebalancing mengendalikan konsentrasi.', 'Membiarkan konsentrasi.', 'Tetapkan batas sektor.'),
      hit('L100-D2', 'Target 60% saham, 40% obligasi. Modal Rp100 juta. Nilai saham yang seharusnya adalah...', 'Hitung 60% × Rp100 juta.',
        [['Rp60 juta', true, 'Benar. 60% dari Rp100 juta.'], ['Rp40 juta', false, 'Itu porsi obligasi.'], ['Rp100 juta', false, 'Itu seluruh modal.']],
        'Nilai target dihitung dari bobot dikali modal.', 'Tertukar bobot.', 'Cek bobot sebelum menghitung.'),
    ], { tantangan: 'Ujian Mahir I' }),

  L(101, 'Valuasi PER dan PBV Lanjutan', 'Menggunakan PER dan PBV dengan konteks.',
    ['PER dan PBV harus dibandingkan dengan peer dan sejarah.', 'Perusahaan dengan ROE tinggi bisa layak PBV lebih tinggi.', 'Siklus industri memengaruhi PER.'],
    [
      hit('L101-D1', 'ROE 20%, nilai buku per saham Rp1.000. Secara teori sederhana, PBV wajar mendekati...', 'Gunakan pendekatan sederhana: ROE tinggi mendukung PBV di atas 1, misalnya sekitar 2 kali.',
        [['Sekitar 2 kali', true, 'Benar sebagai perkiraan kasar. Setiap kasus tetap perlu konteks.'], ['0,2 kali', false, 'Itu terlalu rendah untuk ROE 20%.'], ['20 kali', false, 'Itu terlalu tinggi sebagai perkiraan kasar.']],
        'ROE tinggi mendukung PBV lebih tinggi.', 'Menganggap PBV wajar selalu di bawah 1.', 'Bandingkan dengan peer dan pertumbuhan.'),
      bs('L101-D2', 'PER yang rendah pada puncak siklus laba bisa menipu.', true,
        'Benar. Laba puncak membuat PER tampak rendah, padahal laba bisa turun.', 'Salah. Laba puncak membuat PER rendah tetapi laba bisa turun.', 'Gunakan laba normal.', 'Menilai dari PER di puncak siklus.', 'Pertimbangkan laba normalisasi.'),
    ]),

  L(102, 'EV/EBITDA dan Dividend Yield', 'Menggunakan rasio nilai perusahaan.',
    ['EV/EBITDA membandingkan nilai perusahaan dengan laba operasi sebelum penyusutan.', 'Rasio ini berguna untuk membandingkan perusahaan dengan struktur utang berbeda.', 'Dividend yield memperlihatkan imbal hasil kas.'],
    [
      hit('L102-D1', 'Nilai perusahaan Rp500 miliar, EBITDA Rp100 miliar. EV/EBITDA adalah...', 'Bagi nilai perusahaan dengan EBITDA.',
        [['5 kali', true, 'Benar. 500 / 100 = 5.'], ['0,2 kali', false, 'Terbalik.'], ['600 kali', false, 'Menjumlahkan.']],
        'EV/EBITDA adalah nilai perusahaan dibagi EBITDA.', 'Membalik rumus.', 'Pastikan pembilang dan penyebut benar.'),
      pil('L102-D2', 'Dua perusahaan dengan PER sama tetapi utang berbeda jauh. Rasio yang membantu membandingkan...',
        [['EV/EBITDA', true, 'Benar. Memasukkan utang dalam nilai perusahaan.'], ['Harga saham saja', false, 'Tidak memperhitungkan struktur utang.'], ['Volume', false, 'Bukan rasio valuasi.']],
        'EV memasukkan utang dalam perbandingan.', 'Membandingkan hanya harga saham.', 'Gunakan rasio yang memperhitungkan utang.'),
    ]),

  L(103, 'Discounted Cash Flow Dasar', 'Menghitung nilai wajar dari arus kas.',
    ['DCA dari sisi valuasi: arus kas masa depan didiskon.', 'Pertumbuhan dan discount rate sangat memengaruhi hasil.', 'Hasil sensitif terhadap asumsi.'],
    [
      hit('L103-D1', 'Arus kas tahun depan Rp200 juta, tumbuh stabil 0% dan discount rate 10%. Nilai perpetuitas sederhana adalah...', 'Nilai = arus kas / discount rate.',
        [['Rp2 miliar', true, 'Benar. 200 juta / 0,10 = 2 miliar.'], ['Rp20 juta', false, 'Salah desimal.'], ['Rp200 juta', false, 'Itu arus kas, bukan nilai.']],
        'Perpetuitas sederhana: arus kas dibagi discount rate.', 'Salah rumus.', 'Ingat rumus perpetuitas.'),
      bs('L103-D2', 'Hasil DCF tidak sensitif terhadap discount rate.', false,
        'DCF sangat sensitif terhadap discount rate dan pertumbuhan.', 'Tepat. Sangat sensitif.', 'Uji sensitivitas.', 'Mengabaikan sensitivitas.', 'Gunakan rentang asumsi.'),
    ]),

  L(104, 'Margin of Safety', 'Membeli dengan selisih aman dari nilai wajar.',
    ['Margin of safety adalah selisih antara harga dan nilai wajar.', 'Selisih besar melindungi dari kesalahan estimasi.', 'Nilai wajar hanya perkiraan.'],
    [
      pil('L104-D1', 'Nilai wajar estimasi Rp1.000, harga pasar Rp950. Margin of safety...',
        [['Hanya 5%', true, 'Benar. (1.000 - 950) / 1.000 = 5%, relatif tipis.'], ['50%', false, 'Hitung ulang.'], ['Tidak ada', false, 'Ada selisih.']],
        'Margin of safety dihitung sebagai selisih relatif.', 'Mengabaikan ketidakpastian estimasi.', 'Tuntut margin yang lebih lebar.'),
      bs('L104-D2', 'Margin of safety tidak diperlukan jika estimasi nilai sudah pasti.', false,
        'Estimasi selalu tidak pasti.', 'Tepat. Estimasi tidak pernah pasti.', 'Gunakan margin.', 'Terlalu yakin pada estimasi.', 'Tuntut margin aman.'),
    ]),

  L(105, 'Analisis Arus Kas', 'Membaca arus kas operasi, investasi, dan pendanaan.',
    ['Arus kas operasi sehat jika positif dan tumbuh.', 'Arus kas investasi negatif bisa berarti ekspansi.', 'Arus kas pendanaan menunjukkan utang dan dividen.'],
    [
      pil('L105-D1', 'Arus kas operasi positif, investasi negatif, pendanaan positif besar karena utang baru. Interpretasi...',
        [['Ekspansi dibiayai utang, perlu cek kemampuan bayar', true, 'Benar. Pendanaan utang perlu diwaspadai.'], ['Pasti sehat', false, 'Perlu analisis utang.'], ['Pasti bangkrut', false, 'Tidak ada kepastian.']],
        'Pendanaan dari utang harus diwaspadai.', 'Menganggap arus kas positif selalu sehat.', 'Cek utang dan kemampuan bayar.'),
      bs('L105-D2', 'Arus kas bebas adalah arus kas operasi dikurangi belanja modal.', true,
        'Benar. Arus kas bebas mengukur kas yang tersisa setelah investasi aset.', 'Salah. Arus kas bebas memang operasi dikurangi belanja modal.', 'Pahami definisi arus kas bebas.', 'Salah definisi.', 'Hitung arus kas bebas secara rutin.'),
    ]),

  L(106, 'Rasio Likuiditas dan Solvabilitas', 'Menilai kemampuan membayar kewajiban.',
    ['Current ratio = aset lancar / liabilitas lancar.', 'Solvabilitas dinilai dari utang dibanding ekuitas dan aset.', 'Rasio di atas 1 untuk current ratio menandakan likuiditas cukup.'],
    [
      hit('L106-D1', 'Aset lancar Rp300 miliar, liabilitas lancar Rp200 miliar. Current ratio adalah...', 'Bagi aset lancar dengan liabilitas lancar.',
        [['1,5 kali', true, 'Benar. 300 / 200 = 1,5.'], ['0,67 kali', false, 'Terbalik.'], ['500 kali', false, 'Menjumlahkan.']],
        'Current ratio adalah aset lancar dibagi liabilitas lancar.', 'Terbalik saat menghitung.', 'Cek rumus.'),
      pil('L106-D2', 'Current ratio 0,7 dan utang jangka pendek jatuh tempo besar bulan depan. Risikonya...',
        [['Tidak ada', false, 'Ada risiko likuiditas.'], ['Risiko likuiditas yang perlu diwaspadai', true, 'Benar. Kewajiban jangka pendek bisa tidak terpenuhi.'], ['Hanya risiko pajak', false, 'Risiko utamanya likuiditas.']],
        'Likuiditas rendah dan jatuh tempo dekat adalah kombinasi berbahaya.', 'Mengabaikan jadwal jatuh tempo.', 'Cek kewajiban jangka pendek.'),
    ]),

  L(107, 'Analisis Sensitivitas', 'Menguji dampak perubahan asumsi.',
    ['Analisis sensitivitas mengubah satu asumsi dalam satu waktu.', 'Asumsi kunci: pertumbuhan, margin, dan discount rate.', 'Hasil ekstrem menunjukkan risiko.'],
    [
      pil('L107-D1', 'Valuasi berubah drastis jika pertumbuhan berubah 1%. Interpretasi...',
        [['Valuasi rapuh terhadap asumsi pertumbuhan', true, 'Benar. Perlu margin of safety lebih besar.'], ['Valuasi kuat', false, 'Sensitivitas tinggi berarti rapuh.'], ['Tidak relevan', false, 'Sangat relevan.']],
        'Sensitivitas tinggi menunjukkan ketergantungan pada asumsi.', 'Mengabaikan sensitivitas.', 'Uji rentang asumsi.'),
      bs('L107-D2', 'Cukup membuat satu skenario valuasi tanpa uji alternatif.', false,
        'Skenario tunggal membuat keputusan rapuh.', 'Tepat. Uji beberapa skenario.', 'Gunakan skenario optimis, dasar, dan pesimis.', 'Skenario tunggal.', 'Buat tiga skenario.'),
    ]),

  L(108, 'Growth vs Value', 'Membedakan gaya investasi growth dan value.',
    ['Growth fokus pertumbuhan laba tinggi dengan valuasi lebih mahal.', 'Value fokus harga murah relatif terhadap nilai.', 'Gaya bergantian kinerjanya sesuai siklus.'],
    [
      pil('L108-D1', 'Anda mencari perusahaan berkembang cepat meski valuasinya tinggi. Gaya yang sesuai...',
        [['Growth', true, 'Benar. Fokus pertumbuhan laba.'], ['Value murni', false, 'Value fokus harga murah.'], ['Tidak ada gaya', false, 'Ada banyak gaya.']],
        'Growth mengutamakan pertumbuhan.', 'Mengira semua gaya sama.', 'Pahami gaya sebelum memilih.'),
      bs('L108-D2', 'Gaya growth selalu mengungguli value dalam semua kondisi.', false,
        'Keunggulan gaya bergantung pada siklus dan suku bunga.', 'Tepat. Tidak selalu unggul.', 'Diversifikasi gaya.', 'Mengejar gaya yang sedang naik.', 'Pertimbangkan dua gaya.'),
    ]),

  L(109, 'Faktor Momentum', 'Memahami momentum harga sebagai faktor.',
    ['Momentum berarti saham yang naik cenderung masih naik dalam jangka tertentu.', 'Momentum bisa berbalik tajam.', 'Momentum perlu manajemen risiko.'],
    [
      pil('L109-D1', 'Saham dengan kinerja 12 bulan terkuat di pasar. Strategi momentum mungkin...',
        [['Membeli dengan manajemen risiko', true, 'Benar. Momentum memberi peluang, tetapi berbalik bisa tajam.'], ['Membeli tanpa stop', false, 'Berisiko.'], ['Menjual semua saham', false, 'Tidak sesuai strategi momentum.']],
        'Momentum butuh disiplin dan pembatasan risiko.', 'Membeli tanpa stop.', 'Pasang stop dan rebalance.'),
      bs('L109-D2', 'Momentum tidak pernah berbalik.', false,
        'Momentum bisa berbalik tajam saat pasar berubah.', 'Tepat. Bisa berbalik.', 'Pantau perubahan tren.', 'Mengira momentum selamanya.', 'Gunakan stop.'),
    ]),

  L(110, 'Ujian Mahir II: Valuasi Saham', 'Mengulang PER, PBV, DCF, dan margin of safety.',
    ['Ujian mengulang level 101 sampai 109.', 'Syarat lulus 70 persen.'],
    [
      hit('L110-D1', 'Arus kas Rp150 juta, discount rate 15%, pertumbuhan 0%. Nilai perpetuitas kira-kira...', 'Arus kas dibagi discount rate.',
        [['Rp1 miliar', true, 'Benar. 150 juta / 0,15 = 1 miliar.'], ['Rp150 juta', false, 'Itu arus kas.'], ['Rp15 juta', false, 'Salah.']],
        'Perpetuitas sederhana adalah arus kas dibagi discount rate.', 'Salah rumus.', 'Gunakan rumus perpetuitas.'),
      pil('L110-D2', 'Nilai wajar Rp1.200, harga Rp1.100. Anda ingin margin of safety 20%. Sikap...',
        [['Membeli karena margin sudah ada', false, 'Margin hanya sekitar 8%.'], ['Menunggu harga turun ke sekitar Rp960', true, 'Benar. 20% di bawah nilai wajar Rp1.200 adalah Rp960.'], ['Membeli penuh sekarang', false, 'Tidak memenuhi kriteria.']],
        'Margin 20% berarti harga maksimal 80% dari nilai wajar.', 'Menurunkan standar margin.', 'Tetapkan batas margin sebelum menilai.'),
    ], { tantangan: 'Ujian Mahir II' }),

  L(111, 'Obligasi: Durasi dan Sensitivitas', 'Memahami durasi sebagai ukuran sensitivitas harga.',
    ['Durasi mengukur seberapa besar harga obligasi berubah saat yield berubah.', 'Durasi lebih tinggi berarti sensitivitas lebih besar.', 'Obligasi tenor panjang biasanya durasinya lebih tinggi.'],
    [
      pil('L111-D1', 'Durasi obligasi A 2 tahun, B 8 tahun. Yield naik 1%. Obligasi yang lebih terdampak...',
        [['A', false, 'Durasinya lebih pendek.'], ['B', true, 'Benar. Durasi lebih panjang, sensitivitas lebih besar.'], ['Keduanya sama', false, 'Durasi berbeda.']],
        'Durasi lebih panjang berarti sensitivitas lebih tinggi.', 'Mengabaikan durasi.', 'Sesuaikan durasi dengan ekspektasi suku bunga.'),
      hit('L111-D2', 'Durasi 5 tahun, yield naik 0,5%. Perkiraan perubahan harga...', 'Perkiraan kasar: durasi × perubahan yield.',
        [['sekitar -2,5%', true, 'Benar sebagai perkiraan kasar.'], ['sekitar +2,5%', false, 'Arahnya terbalik.'], ['sekitar -0,5%', false, 'Itu tidak mengalikan durasi.']],
        'Perubahan harga kira-kira durasi dikali perubahan yield, berlawanan arah.', 'Lupa mengalikan durasi.', 'Ingat hubungan terbalik dan durasi.'),
    ]),

  L(112, 'Kurva Imbal Hasil', 'Membaca kurva yield.',
    ['Kurva normal: yield tenor panjang lebih tinggi dari tenor pendek.', 'Kurva terbalik bisa menandakan kekhawatiran ekonomi.', 'Kurva membantu membaca ekspektasi suku bunga.'],
    [
      pil('L112-D1', 'Yield tenor pendek lebih tinggi daripada tenor panjang. Kurva ini disebut...',
        [['Kurva normal', false, 'Kurva normal menanjak.'], ['Kurva terbalik', true, 'Benar. Sering dianggap sinyal perlambatan.'], ['Kurva datar pasti', false, 'Ini kurva terbalik.']],
        'Kurva terbalik tidak wajar dibanding kurva normal.', 'Salah membaca bentuk kurva.', 'Gunakan kurva sebagai indikator, bukan kepastian.'),
      bs('L112-D2', 'Kurva terbalik selalu memastikan resesi.', false,
        'Kurva terbalik adalah indikator, bukan kepastian.', 'Tepat. Bukan kepastian.', 'Gabungkan dengan indikator lain.', 'Menganggap indikator sebagai kepastian.', 'Gunakan beberapa sinyal.'),
    ]),

  L(113, 'Risiko Kredit Obligasi', 'Menilai risiko gagal bayar penerbit.',
    ['Risiko kredit adalah kemungkinan penerbit gagal membayar.', 'Analisis laporan keuangan penerbit membantu menilai.', 'Diversifikasi penerbit mengurangi risiko.'],
    [
      pil('L113-D1', 'Obligasi penerbit dengan arus kas negatif dan utang jatuh tempo besar. Risiko...',
        [['Tinggi, perlu dikurangi porsinya', true, 'Benar. Kemampuan membayar meragukan.'], ['Rendah', false, 'Data menunjukkan sebaliknya.'], ['Tidak ada', false, 'Ada risiko gagal bayar.']],
        'Arus kas negatif dan utang jatuh tempo meningkatkan risiko kredit.', 'Mengabaikan kondisi penerbit.', 'Analisis penerbit sebelum membeli.'),
      bs('L113-D2', 'Kupon yang tinggi selalu berarti penerbit kuat.', false,
        'Kupon tinggi sering karena risiko tinggi.', 'Tepat. Kupon tinggi bukan jaminan kekuatan.', 'Cek laporan keuangan.', 'Menilai kekuatan dari kupon.', 'Periksa rating dan laporan.'),
    ]),

  L(114, 'Strategi Laddering Obligasi', 'Menyusun obligasi dengan jatuh tempo bertahap.',
    ['Laddering membagi dana ke beberapa tenor.', 'Obligasi yang jatuh tempo bertahap memberi likuiditas berkala.', 'Strategi ini mengurangi risiko suku bunga.'],
    [
      pil('L114-D1', 'Dana Rp100 juta untuk obligasi. Anda ingin likuiditas berkala. Strategi yang tepat...',
        [['Semua di satu tenor', false, 'Likuiditas hanya di satu waktu.'], ['Laddering dengan tenor bertahap', true, 'Benar. Jatuh tempo berkala dan risiko suku bunga lebih tersebar.'], ['Semua di saham', false, 'Tidak sesuai tujuan.']],
        'Laddering menyebar jatuh tempo.', 'Memusatkan jatuh tempo.', 'Bagi dana ke beberapa tenor.'),
      ur('L114-D2', 'Susun langkah laddering obligasi.',
        ['Tentukan kebutuhan likuiditas per tahun', 'Bagi dana ke beberapa tenor', 'Beli obligasi sesuai tenor', 'Reinvestasikan saat jatuh tempo'],
        'Laddering dimulai dari kebutuhan likuiditas.', 'Membeli tanpa rencana tenor.', 'Rencanakan jadwal jatuh tempo.'),
    ]),

  L(115, 'Reksa Dana Indeks vs Aktif', 'Membandingkan reksa dana indeks dan aktif.',
    ['Reksa indeks mengikuti indeks dengan biaya umumnya lebih rendah.', 'Reksa aktif mencoba mengungguli pasar dengan biaya lebih tinggi.', 'Tidak semua reksa aktif berhasil mengungguli pasar.'],
    [
      pil('L115-D1', 'Anda ingin biaya rendah dan kinerja sejalan dengan pasar. Pilihan yang sesuai...',
        [['Reksa indeks', true, 'Benar. Biaya rendah dan mengikuti indeks.'], ['Reksa aktif dengan biaya tinggi', false, 'Biaya bisa memotong hasil.'], ['Mengandalkan tebakan', false, 'Tidak terukur.']],
        'Reksa indeks menawarkan biaya rendah dan pasar.', 'Mengabaikan biaya.', 'Bandingkan biaya dan kinerja bersih.'),
      bs('L115-D2', 'Semua reksa dana aktif pasti mengungguli indeks.', false,
        'Tidak semua berhasil, dan biaya bisa menjadi penghalang.', 'Tepat. Tidak pasti.', 'Cek kinerja jangka panjang.', 'Percaya janji manajer.', 'Bandingkan dengan indeks.'),
    ]),

  L(116, 'Dampak Biaya Jangka Panjang', 'Menghitung dampak biaya terhadap hasil.',
    ['Biaya 1 persen per tahun bisa mengurangi nilai akhir secara besar.', 'Efek majemuk berlaku juga pada biaya.', 'Bandingkan biaya dengan teliti.'],
    [
      hit('L116-D1', 'Investasi Rp100 juta, return 8% per tahun, selama 20 tahun. Dengan biaya 1% per tahun, return bersih menjadi 7%. Selisih nilai akhir kira-kira...', 'Bandingkan 1,08^20 dengan 1,07^20.',
        [['Sekitar Rp80 juta', true, 'Benar. 1,08^20 ≈ 4,66 sehingga ≈ Rp466 juta; 1,07^20 ≈ 3,87 sehingga ≈ Rp387 juta; selisihnya sekitar Rp80 juta.'], ['Rp1 juta', false, 'Terlalu kecil untuk selisih 20 tahun.'], ['Rp10 juta', false, 'Terlalu kecil untuk selisih 20 tahun.']],
        'Biaya kecil per tahun bisa menghasilkan selisih besar dalam jangka panjang.', 'Meremehkan dampak biaya.', 'Hitung dampak biaya dalam jangka panjang.'),
      bs('L116-D2', 'Biaya 1% per tahun tidak banyak berpengaruh dalam jangka panjang.', false,
        'Efek majemuk membuat biaya berdampak besar.', 'Tepat. Dampaknya besar.', 'Pilih biaya rendah.', 'Meremehkan biaya.', 'Hitung dampak jangka panjang.'),
    ]),

  L(117, 'Forex: Pip dan Nilai per Pip', 'Menghitung pergerakan dan nilai pip.',
    ['Pip adalah satuan kecil pergerakan kurs, umumnya 0,0001 untuk EUR/USD.', 'Nilai per pip bergantung pada ukuran lot.', 'Stop loss dalam pip perlu dikalikan nilai per pip.'],
    [
      hit('L117-D1', 'EUR/USD naik dari 1,0800 ke 1,0850. Pergerakan dalam pip adalah...', 'Selisih dikali 10.000.',
        [['50 pip', true, 'Benar. (1,0850 - 1,0800) × 10.000 = 50.'], ['5 pip', false, 'Salah desimal.'], ['500 pip', false, 'Terlalu besar.']],
        'Pip untuk EUR/USD dihitung dengan mengalikan selisih dengan 10.000.', 'Salah skala pip.', 'Hitung pip dengan skala yang benar.'),
      pil('L117-D2', 'Anda ingin risiko Rp1 juta per trade dengan stop 50 pip. Menghitung ukuran posisi memerlukan...',
        [['Nilai per pip dan jarak stop', true, 'Benar. Risiko dibagi nilai per pip dikali jarak stop.'], ['Hanya tebakan', false, 'Tidak terukur.'], ['Nilai saham', false, 'Tidak relevan.']],
        'Ukuran posisi forex dihitung dari risiko dan nilai pip.', 'Melewatkan perhitungan nilai pip.', 'Hitung risiko sebelum membuka posisi.'),
    ]),

  L(118, 'Forex: Kebijakan Bank Sentral', 'Memahami dampak suku bunga antar negara terhadap kurs.',
    ['Selisih suku bunga memengaruhi aliran modal.', 'Data inflasi dan kebijakan memengaruhi ekspektasi.', 'Kurs bisa bergerak cepat saat pengumuman.'],
    [
      pil('L118-D1', 'Bank sentral AS menaikkan suku bunga lebih cepat dari negara lain. Dolar cenderung...',
        [['Menguat', true, 'Benar. Selisih bunga menarik modal ke dolar.'], ['Melemah pasti', false, 'Arah tidak pasti tetapi cenderung menguat.'], ['Tidak berpengaruh', false, 'Berpengaruh besar.']],
        'Selisih suku bunga biasanya mendukung mata uang dengan bunga lebih tinggi.', 'Mengabaikan kebijakan bank sentral.', 'Pantau pengumuman kebijakan.'),
      bs('L118-D2', 'Kurs hanya dipengaruhi oleh sentimen dan tidak pernah dipengaruhi suku bunga.', false,
        'Suku bunga adalah faktor utama kurs.', 'Tepat. Suku bunga berpengaruh.', 'Pelajari faktor makro.', 'Mengabaikan suku bunga.', 'Pantau bank sentral.'),
    ]),

  L(119, 'Komoditas: Siklus dan Persediaan', 'Memahami siklus komoditas.',
    ['Harga komoditas dipengaruhi permintaan, persediaan, dan produksi.', 'Siklus harga bisa panjang dan berulang.', 'Komoditas tidak memberi arus kas.'],
    [
      pil('L119-D1', 'Persediaan minyak naik tajam dan permintaan melemah. Harga cenderung...',
        [['Tertekan', true, 'Benar. Surplus menekan harga.'], ['Naik tajam', false, 'Itu kebalikannya.'], ['Tidak berubah', false, 'Harga merespons persediaan.']],
        'Persediaan tinggi dan permintaan rendah menekan harga.', 'Mengabaikan data persediaan.', 'Pantau data persediaan.'),
      bs('L119-D2', 'Komoditas memberi pendapatan rutin seperti dividen.', false,
        'Komoditas tidak memberi arus kas rutin.', 'Tepat. Tidak ada arus kas rutin.', 'Pahami sumber imbal hasil komoditas.', 'Mengira komoditas memberi arus kas.', 'Pantau harga dan persediaan.'),
    ]),

  L(120, 'Ujian Mahir III: Multi-Aset', 'Mengulang obligasi, forex, komoditas, dan biaya.',
    ['Ujian mengulang level 111 sampai 119.', 'Syarat lulus 70 persen.'],
    [
      pil('L120-D1', 'Durasi obligasi 6 tahun. Anda memperkirakan suku bunga naik. Strategi yang lebih defensif...',
        [['Memperpendek durasi', true, 'Benar. Durasi pendek mengurangi sensitivitas.'], ['Memperpanjang durasi', false, 'Memperbesar risiko saat yield naik.'], ['Menambah tenor saja', false, 'Tenor panjang berarti durasi lebih besar.']],
        'Durasi pendek lebih defensif saat yield naik.', 'Memperpanjang durasi saat yield naik.', 'Sesuaikan durasi dengan ekspektasi bunga.'),
      hit('L120-D2', 'Pip EUR/USD naik 30 pip, nilai per pip Rp150 ribu. Keuntungan kotor adalah...', 'Pip dikali nilai per pip.',
        [['Rp4,5 juta', true, 'Benar. 30 × Rp150 ribu = Rp4,5 juta.'], ['Rp450 ribu', false, 'Salah kali.'], ['Rp45 juta', false, 'Terlalu besar.']],
        'Keuntungan forex dihitung dari pip dikali nilai per pip.', 'Salah perkalian.', 'Hitung dengan nilai per pip.'),
    ], { tantangan: 'Ujian Mahir III' }),

  L(121, 'Kripto: Volatilitas dan Ukuran Posisi', 'Mengelola risiko volatilitas kripto.',
    ['Kripto bisa turun atau naik puluhan persen dalam waktu singkat.', 'Ukuran posisi perlu kecil dibanding modal.', 'Aset kripto tidak memiliki arus kas seperti obligasi.'],
    [
      pil('L121-D1', 'Anda ingin masuk kripto dengan 10% portofolio. Keputusan yang bijak...',
        [['Porsi kecil sesuai toleransi risiko', true, 'Benar. Porsi terbatas membatasi kerugian.'], ['Seluruh portofolio', false, 'Risiko konsentrasi ekstrem.'], ['Meminjam untuk membeli', false, 'Risiko berlipat.']],
        'Porsi kripto dibatasi sesuai toleransi risiko.', 'Konsentrasi besar pada kripto.', 'Tetapkan batas porsi kripto.'),
      bs('L121-D2', 'Kripto selalu naik dalam jangka panjang.', false,
        'Tidak ada jaminan; banyak aset kripto yang turun permanen.', 'Tepat. Tidak ada jaminan.', 'Gunakan ukuran kecil.', 'Percaya kenaikan pasti.', 'Hitung risiko penurunan total.'),
    ]),

  L(122, 'Kripto: Custody dan Risiko Platform', 'Memahami risiko penyimpanan dan platform.',
    ['Kustodi adalah cara menyimpan aset kripto.', 'Platform bisa diretas atau bangkrut.', 'Kehilangan kunci berarti kehilangan aset.'],
    [
      pil('L122-D1', 'Anda menyimpan kripto di platform yang tidak diawasi. Risiko utamanya...',
        [['Risiko platform gagal atau diretas', true, 'Benar. Aset bisa hilang.'], ['Tidak ada risiko', false, 'Ada risiko.'], ['Hanya risiko pajak', false, 'Risiko utama lain.']],
        'Platform dan kunci adalah risiko kustodi.', 'Menyimpan semua aset di satu tempat.', 'Pilih platform berizin dan diversifikasi tempat simpan.'),
      bs('L122-D2', 'Membagikan kunci pribadi ke teman untuk keamanan adalah praktik baik.', false,
        'Kunci pribadi tidak boleh dibagikan.', 'Tepat. Jangan bagikan kunci.', 'Simpan kunci dengan aman.', 'Berbagi kunci.', 'Gunakan penyimpanan aman.'),
    ]),

  L(123, 'Dana Darurat dalam Perencanaan', 'Menghubungkan dana darurat dengan rencana keuangan.',
    ['Dana darurat menjadi bantalan sebelum investasi berisiko.', 'Ukuran dana darurat mengikuti kondisi pekerjaan.', 'Dana darurat perlu dipisahkan dari investasi.'],
    [
      pil('L123-D1', 'Pekerjaan Anda tidak stabil. Dana darurat yang disarankan...',
        [['Lebih besar, misalnya 6 sampai 12 bulan', true, 'Benar. Ketidakstabilan membutuhkan bantalan lebih besar.'], ['Tidak perlu', false, 'Justru perlu.'], ['Di saham', false, 'Harus aman dan likuid.']],
        'Penghasilan tidak stabil memerlukan dana darurat lebih besar.', 'Mengabaikan dana darurat.', 'Sesuaikan dengan kondisi.'),
      bs('L123-D2', 'Dana darurat sebaiknya digabung dengan dana investasi.', false,
        'Dipisahkan lebih baik agar tidak tersentuh untuk investasi.', 'Tepat. Pisahkan.', 'Gunakan rekening terpisah.', 'Mencampur dana.', 'Pisahkan dana darurat.'),
    ]),

  L(124, 'Perencanaan Pensiun', 'Menyusun rencana pensiun bertahap.',
    ['Rencana pensiun dimulai dari kebutuhan bulanan.', 'Hitung dana yang dibutuhkan dengan imbal hasil dan inflasi.', 'Evaluasi rencana setiap beberapa tahun.'],
    [
      ur('L124-D1', 'Susun langkah rencana pensiun.',
        ['Tentukan kebutuhan bulanan saat pensiun', 'Perhitungkan inflasi hingga pensiun', 'Hitung dana yang dibutuhkan', 'Tentukan setoran rutin dan alokasi'],
        'Rencana pensiun dimulai dari kebutuhan nyata.', 'Menabung tanpa target.', 'Gunakan langkah ini setiap tahun.'),
      hit('L124-D2', 'Dana pensiun Rp1 miliar dengan imbal hasil 6% per tahun. Penghasilan per tahun sebelum pajak kira-kira...', 'Hitung 6% dari Rp1 miliar.',
        [['Rp60 juta', true, 'Benar. 6% × Rp1 miliar.'], ['Rp6 juta', false, 'Salah desimal.'], ['Rp600 juta', false, 'Salah desimal.']],
        'Penghasilan tahunan dari dana adalah imbal hasil dikali dana.', 'Salah menghitung persen.', 'Pastikan persen dihitung benar.'),
    ]),

  L(125, 'Pajak Investasi Lanjutan', 'Memahami pajak pada bunga, dividen, dan kupon.',
    ['Pajak bisa berbeda tiap instrumen.', 'Pajak final dan pajak tahunan memiliki perlakuan berbeda.', 'Selalu cek ketentuan terbaru.'],
    [
      pil('L125-D1', 'Anda ingin tahu hasil bersih investasi setelah pajak. Langkah yang tepat...',
        [['Mengecek ketentuan pajak tiap instrumen', true, 'Benar. Aturan berbeda tiap instrumen.'], ['Mengasumsikan pajak nol', false, 'Asumsi yang salah.'], ['Mengabaikan pajak', false, 'Hasil bersih berkurang.']],
        'Pajak mengikuti aturan tiap instrumen.', 'Mengabaikan pajak.', 'Konsultasi atau cek aturan resmi.'),
      bs('L125-D2', 'Semua instrumen investasi dikenai pajak dengan tarif yang sama.', false,
        'Tarif dan perlakuan berbeda antar instrumen.', 'Tepat. Berbeda.', 'Cek aturan tiap instrumen.', 'Menyamakan pajak.', 'Pelajari aturan pajak.'),
    ]),

  L(126, 'Rencana Keuangan Keluarga', 'Menyusun rencana keuangan keluarga.',
    ['Rencana keluarga memuat tujuan bersama dan pembagian peran.', 'Komunikasi terbuka mengurangi konflik keuangan.', 'Dana keluarga perlu dipisah untuk tujuan berbeda.'],
    [
      pil('L126-D1', 'Pasangan berbeda pendapat soal risiko investasi. Langkah terbaik...',
        [['Menyusun tujuan bersama dan toleransi risiko masing-masing', true, 'Benar. Kesepakatan berbasis tujuan.'], ['Satu pihak memutuskan sendiri', false, 'Menimbulkan konflik.'], ['Menghindari pembicaraan', false, 'Masalah menumpuk.']],
        'Kesepakatan keluarga berbasis tujuan.', 'Keputusan sepihak.', 'Diskusikan tujuan dan risiko bersama.'),
      bs('L126-D2', 'Keuangan keluarga tidak perlu dibicarakan jika satu orang mengelolanya.', false,
        'Transparansi dan kesepakatan tetap penting.', 'Tepat. Transparansi penting.', 'Libatkan pasangan.', 'Mengabaikan komunikasi.', 'Lakukan pertemuan keuangan rutin.'),
    ]),

  L(127, 'Bias Konfirmasi dalam Keputusan', 'Mengulang bias konfirmasi dalam konteks lanjutan.',
    ['Bias konfirmasi memengaruhi riset dan evaluasi.', 'Membuat argumen lawan membantu.', 'Catat asumsi dan hasilnya.'],
    [
      pil('L127-D1', 'Anda sudah yakin dengan satu saham dan hanya mencari berita pendukung. Yang perlu dilakukan...',
        [['Cari data yang menentang tesis', true, 'Benar. Uji tesis dari sisi lawan.'], ['Menambah porsi', false, 'Keputusan belum diuji.'], ['Menutup riset', false, 'Riset yang tidak lengkap berisiko.']],
        'Tesis perlu diuji dari sisi lawan.', 'Mengabaikan data menentang.', 'Buat daftar risiko tesis.'),
      bs('L127-D2', 'Bias konfirmasi hanya dialami pemula.', false,
        'Semua investor bisa mengalaminya.', 'Tepat. Semua orang bisa mengalaminya.', 'Gunakan proses riset yang terstruktur.', 'Merasa kebal bias.', 'Gunakan checklist.'),
    ]),

  L(128, 'Loss Aversion dalam Portofolio', 'Mengelola kerugian dengan rencana.',
    ['Loss aversion membuat investor menahan posisi rugi terlalu lama.', 'Rencana keluar yang ditulis mengurangi dampak bias.', 'Batas kerugian harus disepakati sebelum entry.'],
    [
      pil('L128-D1', 'Posisi rugi 25% dan tesis sudah berubah. Keputusan yang sesuai proses...',
        [['Menahan sambil berharap', false, 'Harapan bukan strategi.'], ['Keluar sesuai aturan dan mencatat pelajaran', true, 'Benar. Proses mengalahkan emosi.'], ['Menambah posisi', false, 'Menambah risiko.']],
        'Keluar sesuai rencana mengurangi kerugian.', 'Menahan karena enggan rugi.', 'Tetapkan aturan keluar sebelum entry.'),
      bs('L128-D2', 'Menambah posisi saat rugi selalu menurunkan harga rata-rata dengan aman.', false,
        'Menambah posisi rugi bisa memperbesar kerugian jika tesis salah.', 'Tepat. Bisa memperbesar risiko.', 'Evaluasi tesis sebelum menambah.', 'Averaging down tanpa analisis.', 'Tambah posisi hanya jika tesis masih valid.'),
    ]),

  L(129, 'Jurnal Investasi Lanjutan', 'Mengevaluasi keputusan dengan jurnal terstruktur.',
    ['Jurnal mencatat tesis, risiko, rencana, dan hasil.', 'Evaluasi per kuartal membantu melihat pola.', 'Fokus pada kualitas proses.'],
    [
      ur('L129-D1', 'Susun langkah evaluasi jurnal.',
        ['Bandingkan hasil dengan rencana', 'Pisahkan keputusan baik dan hasil baik', 'Identifikasi pola kesalahan', 'Perbarui aturan'],
        'Evaluasi memisahkan proses dari hasil.', 'Hanya menghitung untung rugi.', 'Evaluasi berkala.'),
      bs('L129-D2', 'Jurnal hanya perlu dibuat saat rugi.', false,
        'Jurnal berguna untuk untung dan rugi.', 'Tepat. Harus untuk semua keputusan.', 'Catat semua keputusan.', 'Mencatat hanya saat rugi.', 'Catat setiap keputusan.'),
    ]),

  L(130, 'Ujian Akhir Mahir', 'Mengulang seluruh level Mahir.', ['Ujian ini mengulang alokasi, valuasi, obligasi, forex, kripto, perencanaan, dan psikologi.', 'Syarat lulus 70 persen.'],
    [
      pil('L130-D1', 'Dana Rp200 juta untuk tujuan 3 tahun dan dana darurat belum ada. Prioritas...',
        [['Membangun dana darurat dan tujuan 3 tahun dengan instrumen sesuai horizon', true, 'Benar. Fondasi dan horizon.'], ['Seluruhnya di saham', false, 'Horizon pendek.'], ['Seluruhnya kripto', false, 'Risiko ekstrem.']],
        'Fondasi dan horizon menentukan alokasi.', 'Mengabaikan dana darurat.', 'Susun prioritas tujuan.'),
      hit('L130-D2', 'Obligasi dengan durasi 4 tahun, yield turun 0,5%. Perkiraan perubahan harga kira-kira...', 'Durasi dikali perubahan yield, arah berlawanan.',
        [['sekitar +2%', true, 'Benar. Yield turun membuat harga naik sekitar 2%.'], ['sekitar -2%', false, 'Arahnya terbalik.'], ['sekitar 0%', false, 'Ada perubahan.']],
        'Yield turun membuat harga naik.', 'Membalik arah.', 'Ingat hubungan terbalik.'),
    ], { tantangan: 'Ujian Akhir Mahir' }),
];

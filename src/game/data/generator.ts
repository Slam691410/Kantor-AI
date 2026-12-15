// Generator tes: setiap tes dihitung dari parameter acak atau dari data pasar live,
// sehingga jawaban benar selalu dapat diverifikasi secara matematis.
// Dipakai untuk melengkapi tiap level menjadi 8 tes (total 1461 tes di 183 level).
import type { Decision, DecisionOption, Level } from '../types';
import type { Instrument } from '../engine/market';
import { fxToIdr, nilaiLot } from '../engine/market';
import { mulberry32 } from '../engine/rng';

type R = () => number;
type Ctx = { list?: Instrument[]; seed: number };
type Fam = (r: R, id: string, ctx: Ctx) => Decision | null;
type Cand = [string, string]; // [nilai yang ditampilkan, penjelasan jika salah]

const ri = (r: R, a: number, b: number) => a + Math.floor(r() * (b - a + 1));
const shuffle = <T,>(r: R, arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const rp = (n: number) => 'Rp' + Math.round(n).toLocaleString('id-ID');
const dec = (n: number, d: number) => n.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (n: number, d = 1) => `${dec(n, d)}%`;
const juta = (n: number) => `Rp${(n / 1e6).toLocaleString('id-ID')} juta`;

/** Bangun tes pilihan angka: 1 jawaban benar + 3 pengecoh unik. */
function tes(id: string, r: R, prompt: string, konteks: string, benar: Cand, salah: Cand[], pembahasan: string, kesalahanUmum: string, mitigasi: string): Decision | null {
  const seen = new Set<string>([benar[0]]);
  const sal: Cand[] = [];
  for (const c of salah) if (!seen.has(c[0])) { seen.add(c[0]); sal.push(c); }
  if (sal.length < 3) return null;
  const opsi: DecisionOption[] = shuffle(r, [
    { teks: benar[0], benar: true, umpanBalik: `Benar. ${benar[1]}` },
    ...sal.slice(0, 3).map(([t, u]) => ({ teks: t, benar: false, umpanBalik: `Belum tepat. ${u}` })),
  ]);
  return { id, jenis: 'hitung', prompt, konteks, opsi, pembahasan, kesalahanUmum, mitigasi, poin: 10 };
}

// ---------- Keluarga tes statis (tidak butuh data pasar) ----------

const compounding: Fam = (r, id) => {
  const P = ri(r, 1, 50) * 1e6, rate = ri(r, 4, 15), n = ri(r, 2, 15);
  const v = P * (1 + rate / 100) ** n;
  return tes(id, r, `Dana ${juta(P)} ditanam dengan bunga majemuk ${rate}% per tahun selama ${n} tahun. Nilai akhirnya mendekati…`,
    'Rumus: nilai akhir = pokok × (1 + r)^n.',
    [rp(Math.round(v / 1000) * 1000), 'Bunga majemuk dihitung atas pokok ditambah bunga sebelumnya.'],
    [[rp(P * (1 + (rate / 100) * n)), 'Itu bunga sederhana, bukan majemuk.'], [rp(P * (1 + rate / 100) ** (n - 1)), 'Periode yang dihitung kurang satu tahun.'], [rp(P * (1 + rate / 100) ** (n + 1)), 'Periode yang dihitung kelebihan satu tahun.']],
    'Bunga majemuk berlipat setiap periode.', 'Menghitung bunga sederhana atau salah jumlah periode.', 'Gunakan rumus pangkat dan cek jumlah periode.');
};

const inflasiRiil: Fam = (r, id) => {
  const nom = ri(r, 6, 12), inf = ri(r, 2, 6);
  const real = ((1 + nom / 100) / (1 + inf / 100) - 1) * 100;
  return tes(id, r, `Deposito memberi bunga ${nom}% per tahun dan inflasi ${inf}%. Imbal hasil riil kira-kira…`,
    'Imbal hasil riil = (1 + nominal) / (1 + inflasi) - 1.',
    [pct(real, 2), 'Riil dihitung dengan pembagian, bukan pengurangan sederhana.'],
    [[pct(nom - inf, 2), 'Pengurangan sederhana sedikit melebihkan hasil riil.'], [pct(nom + inf, 2), 'Inflasi justru mengurangi daya beli.'], [pct(nom / inf, 2), 'Pembagian nominal dengan inflasi tidak memiliki arti.']],
    'Imbal hasil riil menunjukkan pertumbuhan daya beli.', 'Menjumlahkan atau salah membagi.', 'Selalu bandingkan imbal hasil dengan inflasi.');
};

const danaDarurat: Fam = (r, id) => {
  const P = ri(r, 3, 15) * 1e6, bln = ri(r, 3, 6);
  return tes(id, r, `Pengeluaran rutin Anda ${juta(P)} per bulan. Target dana darurat ${bln} bulan adalah…`,
    'Dana darurat = pengeluaran rutin bulanan × jumlah bulan.',
    [rp(P * bln), 'Dikalikan jumlah bulan yang ditargetkan.'],
    [[rp(P), 'Itu baru satu bulan.'], [rp(P * bln * 12), 'Itu dihitung setahun, terlalu besar untuk dana darurat.'], [rp(P * (bln + 3)), 'Menambah bulan tanpa dasar.']],
    'Dana darurat dihitung dari pengeluaran, bukan penghasilan.', 'Menghitung dari penghasilan atau salah jumlah bulan.', 'Hitung dari pengeluaran nyata.');
};

const budget: Fam = (r, id) => {
  const G = ri(r, 5, 20) * 1e6;
  return tes(id, r, `Gaji bersih Anda ${juta(G)}. Dengan alokasi tabungan dan investasi 20%, setoran bulanan adalah…`,
    'Tabungan dan investasi = 20% dari penghasilan bersih.',
    [rp(G * 0.2), 'Porsi 20% dari penghasilan.'],
    [[rp(G * 0.3), 'Itu porsi keinginan dalam metode 50/30/20.'], [rp(G * 0.5), 'Itu porsi kebutuhan.'], [rp(G * 0.1), 'Itu terlalu kecil untuk 20%.']],
    'Porsi tabungan adalah 20% dari penghasilan.', 'Salah memilih persentase.', 'Otomatiskan setoran di awal bulan.');
};

const dividenYield: Fam = (r, id) => {
  const dps = ri(r, 10, 60) * 10, h = ri(r, 50, 400) * 10;
  const y = (dps / h) * 100;
  return tes(id, r, `Dividen per saham ${rp(dps)}, harga saham ${rp(h)}. Dividend yield-nya adalah…`,
    'Dividend yield = dividen per saham / harga saham × 100%.',
    [pct(y, 2), 'Dividen dibagi harga, lalu dikali 100%.'],
    [[pct((h / dps) * 100, 2), 'Pembilang dan penyebut tertukar.'], [pct(y * 2, 2), 'Salah pengali.'], [pct(dps / h, 2), 'Lupa dikali 100%.']],
    'Yield menunjukkan dividen sebagai persentase harga.', 'Membalik rumus atau lupa satuan persen.', 'Pastikan dividen dibagi harga.');
};

const perTest: Fam = (r, id) => {
  const h = ri(r, 20, 400) * 50, eps = ri(r, 5, 100) * 10;
  return tes(id, r, `Harga saham ${rp(h)}, laba per saham ${rp(eps)}. PER-nya adalah…`,
    'PER = harga / laba per saham.',
    [dec(h / eps, 1) + ' kali', 'Harga dibagi laba per saham.'],
    [[dec(eps / h, 2) + ' kali', 'Pembilang dan penyebut tertukar.'], [dec((h / eps) * 2, 1) + ' kali', 'Salah pengali.'], [dec((h / eps) / 2, 1) + ' kali', 'Salah pembagi.']],
    'PER menunjukkan berapa kali laba dihargai pasar.', 'Membalik rumus PER.', 'Ingat PER = harga / laba.');
};

const pbvTest: Fam = (r, id) => {
  const h = ri(r, 20, 300) * 50, bv = ri(r, 10, 200) * 10;
  return tes(id, r, `Harga saham ${rp(h)}, nilai buku per saham ${rp(bv)}. PBV-nya adalah…`,
    'PBV = harga / nilai buku per saham.',
    [dec(h / bv, 2) + ' kali', 'Harga dibagi nilai buku.'],
    [[dec(bv / h, 2) + ' kali', 'Pembilang dan penyebut tertukar.'], [dec(h - bv, 2) + ' kali', 'Mengurangi, bukan membagi.'], [dec((h / bv) * 100, 2) + ' kali', 'Salah pengali.']],
    'PBV membandingkan harga dengan nilai buku.', 'Membalik rumus atau mengurangi.', 'Hitung PBV = harga / nilai buku.');
};

const roeTest: Fam = (r, id) => {
  const laba = ri(r, 10, 300), eq = ri(r, 100, 1000);
  return tes(id, r, `Laba bersih Rp${laba} miliar, ekuitas Rp${eq.toLocaleString('id-ID')} miliar. ROE-nya adalah…`,
    'ROE = laba bersih / ekuitas × 100%.',
    [pct((laba / eq) * 100, 1), 'Laba dibagi ekuitas.'],
    [[pct((eq / laba) * 100, 1), 'Pembilang dan penyebut tertukar.'], [pct((laba / eq) * 50, 1), 'Salah pengali.'], [pct((laba / (eq + laba)) * 100, 1), 'Menggunakan total modal, bukan ekuitas.']],
    'ROE mengukur efisiensi ekuitas menghasilkan laba.', 'Memakai penyebut yang salah.', 'Pastikan penyebut adalah ekuitas.');
};

const derTest: Fam = (r, id) => {
  const u = ri(r, 100, 900), eq = ri(r, 100, 600);
  return tes(id, r, `Total utang Rp${u} miliar, ekuitas Rp${eq} miliar. Rasio utang terhadap ekuitas (DER) adalah…`,
    'DER = total utang / ekuitas.',
    [dec(u / eq, 2) + ' kali', 'Utang dibagi ekuitas.'],
    [[dec(eq / u, 2) + ' kali', 'Terbalik.'], [dec((u + eq) / eq, 2) + ' kali', 'Memakai total aset, bukan utang.'], [dec(u / (u + eq), 2) + ' kali', 'Menggunakan total aset sebagai penyebut.']],
    'DER menunjukkan ketergantungan pada utang.', 'Membalik rumus.', 'Gunakan utang / ekuitas.');
};

const biayaLot: Fam = (r, id) => {
  const h = ri(r, 50, 5000) * 5, lot = ri(r, 1, 20);
  return tes(id, r, `Harga saham ${rp(h)} per lembar. Anda membeli ${lot} lot. Nilai pembelian sebelum fee adalah…`,
    '1 lot = 100 lembar. Nilai = harga × lembar.',
    [rp(h * lot * 100), 'Lot dikalikan 100 lembar.'],
    [[rp(h * lot), 'Lupa mengalikan 100 lembar.'], [rp(h * lot * 10), 'Salah pengali.'], [rp(h * lot * 1000), 'Salah pengali.']],
    'Satu lot berisi 100 lembar.', 'Lupa konversi lot ke lembar.', 'Selalu kalikan lot dengan 100.');
};

const feeTest: Fam = (r, id) => {
  const N = ri(r, 10, 100) * 1e6, g = ri(r, 8, 15), f = ri(r, 1, 3);
  return tes(id, r, `Investasi awal ${juta(N)} memberi return kotor ${g}% setahun dengan biaya ${f}% setahun. Nilai setahun kemudian adalah…`,
    'Nilai akhir = pokok × (1 + return kotor − biaya).',
    [rp(Math.round((N * (1 + (g - f) / 100)) / 1000) * 1000), 'Biaya dikurangi dari return kotor.'],
    [[rp(N * (1 + g / 100)), 'Biaya diabaikan.'], [rp(N * (1 + (g + f) / 100)), 'Biaya justru ditambahkan.'], [rp(N * (1 + f / 100)), 'Memakai biaya sebagai return.']],
    'Biaya menurunkan imbal hasil bersih.', 'Mengabaikan atau menambahkan biaya.', 'Hitung hasil bersih setelah biaya.');
};

const kuponSemester: Fam = (r, id) => {
  const nom = ri(r, 1, 50) * 1e6, k = ri(r, 5, 9);
  return tes(id, r, `Obligasi nominal ${juta(nom)} dengan kupon ${k}% per tahun dibayar semesteran. Kupon per semester adalah…`,
    'Kupon semester = nominal × kupon tahunan / 2.',
    [rp(Math.round((nom * k) / 200 / 1000) * 1000), 'Dibagi dua karena semesteran.'],
    [[rp((nom * k) / 100), 'Itu kupon setahun.'], [rp((nom * k) / 100 * 2), 'Dikali dua, bukan dibagi.'], [rp((nom * k) / 1000), 'Salah desimal.']],
    'Kupon semesteran adalah setengah kupon tahunan.', 'Lupa membagi frekuensi.', 'Cek frekuensi pembayaran kupon.');
};

const dcaRata: Fam = (r, id) => {
  const h1 = ri(r, 10, 50) * 100, h2 = ri(r, 10, 50) * 100, h3 = ri(r, 10, 50) * 100;
  const hm = 3 / (1 / h1 + 1 / h2 + 1 / h3);
  return tes(id, r, `Anda membeli Rp1 juta saham setiap bulan selama 3 bulan pada harga ${rp(h1)}, ${rp(h2)}, dan ${rp(h3)}. Harga rata-rata per lembar adalah…`,
    'Dengan nominal sama, harga rata-rata adalah rata-rata harmonik: 3 / (1/h1 + 1/h2 + 1/h3).',
    [rp(hm), 'Rata-rata harmonik, karena nominal sama.'],
    [[rp((h1 + h2 + h3) / 3), 'Rata-rata sederhana keliru untuk nominal sama.'], [rp(Math.min(h1, h2, h3)), 'Itu harga terendah.'], [rp(Math.max(h1, h2, h3)), 'Itu harga tertinggi.']],
    'DCA dengan nominal sama menghasilkan harga rata-rata harmonik.', 'Memakai rata-rata sederhana.', 'Hitung rata-rata sesuai metode setoran.');
};

const kurs: Fam = (r, id) => {
  const usd = ri(r, 100, 5000) * 10, rate = ri(r, 15000, 17000);
  return tes(id, r, `Anda memiliki ${usd.toLocaleString('id-ID')} USD. Kurs USD/IDR ${rate.toLocaleString('id-ID')}. Nilainya dalam rupiah adalah…`,
    'Nilai rupiah = jumlah USD × kurs.',
    [rp(usd * rate), 'Dikalikan kurs.'],
    [[rp(usd / rate), 'Dibagi, bukan dikali.'], [rp((usd * rate) / 1000), 'Salah skala.'], [rp(usd * rate * 10), 'Salah pengali.']],
    'Kurs menghubungkan dolar dengan rupiah.', 'Membagi alih-alih mengalikan.', 'Cek arah kurs.');
};

const sizing: Fam = (r, id) => {
  const M = ri(r, 50, 500) * 1e6, risk = ri(r, 1, 2), e = ri(r, 50, 500) * 10, d = ri(r, 2, 40) * 10;
  if (d >= e) return null;
  const lembar = Math.floor((M * risk) / 100 / d);
  const lot = Math.floor(lembar / 100);
  if (lot < 1) return null;
  return tes(id, r, `Modal ${juta(M)}, risiko maksimal ${risk}% per transaksi. Harga ${rp(e)}, stop loss berjarak ${rp(d)} di bawah entry. Jumlah maksimal yang boleh dibeli adalah…`,
    'Lembar = (modal × risiko%) / jarak stop per lembar. Dibulatkan ke lot penuh.',
    [`${lot} lot`, 'Risiko rupiah dibagi jarak stop, lalu dibulatkan ke lot.'],
    [[`${lot * 2} lot`, 'Risiko dihitung dua kali lipat.'], [`${Math.floor(lembar)} lembar`, 'Hasilnya lembar, belum dikonversi ke lot.'], [`${lot + 1} lot`, 'Dibulatkan ke atas melebihi risiko.']],
    'Ukuran posisi dibatasi oleh risiko rupiah per transaksi.', 'Lupa membatasi risiko atau salah satuan.', 'Hitung ukuran dari risiko, bukan dari keinginan.');
};

const rrTest: Fam = (r, id) => {
  const e = ri(r, 50, 500) * 10, s = e - ri(r, 1, 10) * 10, t = e + ri(r, 2, 30) * 10;
  return tes(id, r, `Entry ${rp(e)}, stop loss ${rp(s)}, target ${rp(t)}. Rasio risk reward-nya adalah…`,
    'Risk reward = jarak ke target / jarak ke stop.',
    [dec((t - e) / (e - s), 2), 'Untung potensial dibagi risiko.'],
    [[dec((e - s) / (t - e), 2), 'Terbalik.'], [dec((t - e) / e, 2), 'Dibagi harga, bukan risiko.'], [dec(((t - e) / (e - s)) * 2, 2), 'Salah pengali.']],
    'Rasio menunjukkan imbal hasil per unit risiko.', 'Membalik rasio.', 'Tetapkan rasio sebelum entry.');
};

const ekspektasi: Fam = (r, id) => {
  const p = ri(r, 30, 70), W = ri(r, 2, 8), Lo = ri(r, 1, 5);
  const v = (p / 100) * W - (1 - p / 100) * Lo;
  return tes(id, r, `Peluang menang ${p}%, rata-rata untung Rp${W} juta, rata-rata rugi Rp${Lo} juta. Expectancy per transaksi adalah…`,
    'Expectancy = p × untung − (1 − p) × rugi.',
    [`Rp${dec(v, 2)} juta`, 'Menang dikurangi kalah yang diboboti peluang.'],
    [[`Rp${dec((p / 100) * W, 2)} juta`, 'Lupa mengurangi bagian kalah.'], [`Rp${dec((p / 100) * W + (1 - p / 100) * Lo, 2)} juta`, 'Tanda bagian kalah keliru.'], [`Rp${dec(W - Lo, 2)} juta`, 'Mengabaikan peluang.']],
    'Expectancy positif berarti sistem menguntungkan dalam jangka panjang.', 'Lupa memboboti dengan peluang.', 'Hitung expectancy sebelum memakai sistem.');
};

const stopPersen: Fam = (r, id) => {
  const e = ri(r, 100, 2000) * 5, x = ri(r, 3, 10);
  const s = e * (1 - x / 100);
  return tes(id, r, `Harga beli ${rp(e)}. Stop loss ${x}% di bawah harga beli. Harga stop loss adalah…`,
    'Harga stop = harga beli × (1 − persen stop).',
    [rp(s), 'Harga dikurangi persen stop.'],
    [[rp(e * (1 + x / 100)), 'Arah keliru, di atas harga beli.'], [rp((e * x) / 100), 'Hanya selisih, bukan harga stop.'], [rp(e * (1 - x / 10)), 'Salah desimal.']],
    'Stop loss dihitung dari harga beli.', 'Salah arah atau salah desimal.', 'Hitung harga stop dengan benar.');
};

const trailing: Fam = (r, id) => {
  const H = ri(r, 100, 1000) * 10, x = ri(r, 5, 10);
  return tes(id, r, `Harga tertinggi sejak entry ${rp(H)}. Trailing stop ${x}% di bawah tertinggi. Harga trailing stop adalah…`,
    'Trailing stop mengikuti harga tertinggi baru.',
    [rp(H * (1 - x / 100)), 'Dikurangi persen dari tertinggi.'],
    [[rp((H * x) / 100), 'Hanya selisih.'], [rp(H * (1 + x / 100)), 'Arah keliru.'], [rp(H - x), 'Mengurangi rupiah, bukan persen.']],
    'Trailing stop naik bersama harga tertinggi.', 'Salah menghitung posisi stop.', 'Hitung dari tertinggi, bukan dari harga entry.');
};

const tertimbang: Fam = (r, id) => {
  const w = ri(r, 3, 7) * 10, r1 = ri(r, -5, 15), r2 = ri(r, -5, 15);
  const v = (w / 100) * r1 + ((100 - w) / 100) * r2;
  return tes(id, r, `Portofolio ${w}% aset A (return ${r1}%) dan ${100 - w}% aset B (return ${r2}%). Return portofolio adalah…`,
    'Return portofolio = jumlah bobot × return masing-masing aset.',
    [pct(v, 2), 'Setiap return dikali bobotnya.'],
    [[pct((r1 + r2) / 2, 2), 'Rata-rata sederhana mengabaikan bobot.'], [pct(r1, 2), 'Hanya aset A.'], [pct(w * r1 + (100 - w) * r2, 2), 'Bobot tidak dibagi 100.']],
    'Return portofolio adalah rata-rata tertimbang.', 'Mengabaikan bobot.', 'Selalu gunakan bobot.');
};

const rebalancing: Fam = (r, id) => {
  const T = ri(r, 50, 300) * 1e6, w = ri(r, 4, 7) * 10, cur = Math.round((T * ri(r, 40, 85)) / 100 / 1000) * 1000;
  const d = T * (w / 100) - cur;
  if (Math.abs(d) < 1000) return null;
  const aksi = d > 0 ? 'beli' : 'jual';
  const oppo = d > 0 ? 'jual' : 'beli';
  return tes(id, r, `Total portofolio ${juta(T)}, target saham ${w}%, nilai saham saat ini ${rp(cur)}. Rebalancing yang diperlukan adalah…`,
    'Nilai target = total × target%. Selisih terhadap nilai saat ini menentukan aksi.',
    [`${aksi} ${rp(Math.abs(d))}`, 'Selisih target dan nilai saat ini.'],
    [[`${oppo} ${rp(Math.abs(d))}`, 'Arah aksi terbalik.'], [`${aksi} ${rp(T * (w / 100))}`, 'Membeli seluruh nilai target, bukan selisihnya.'], [`${aksi} ${rp(cur)}`, 'Memakai nilai saat ini sebagai jumlah.']],
    'Rebalancing hanya memindahkan selisih ke target.', 'Salah arah atau salah dasar hitung.', 'Hitung selisih terhadap target.');
};

const drawdown: Fam = (r, id) => {
  const d = ri(r, 10, 70), need = (d / (100 - d)) * 100;
  return tes(id, r, `Portofolio turun ${d}% dari puncak. Kenaikan yang dibutuhkan untuk kembali ke puncak adalah…`,
    'Kenaikan = penurunan / (1 − penurunan) × 100%.',
    [pct(need, 1), 'Dari nilai sisa, perlu naik lebih besar dari penurunannya.'],
    [[pct(d, 1), 'Menyamakan persen turun dan naik.'], [pct(d * 2, 1), 'Terlalu besar.'], [pct(100 - d, 1), 'Itu nilai sisa, bukan kenaikan.']],
    'Penurunan besar memerlukan kenaikan yang jauh lebih besar untuk pulih.', 'Menyamakan persen turun dan naik.', 'Hindari penurunan besar sejak awal.');
};

const sharpe: Fam = (r, id) => {
  const R_ = ri(r, 8, 20), rf = ri(r, 4, 6), sd = ri(r, 8, 25);
  return tes(id, r, `Return portofolio ${R_}%, bebas risiko ${rf}%, standar deviasi ${sd}%. Sharpe ratio-nya adalah…`,
    'Sharpe = (return − bebas risiko) / standar deviasi.',
    [dec((R_ - rf) / sd, 2), 'Selisih dengan bebas risiko dibagi risiko.'],
    [[dec(R_ / sd, 2), 'Lupa mengurangi bebas risiko.'], [dec((R_ - rf) * sd, 2), 'Dikali, bukan dibagi.'], [dec((R_ + rf) / sd, 2), 'Menambah bebas risiko.']],
    'Sharpe mengukur imbal hasil per unit risiko.', 'Lupa mengurangi bebas risiko.', 'Bandingkan Sharpe dalam periode sama.');
};

const volTahunan: Fam = (r, id) => {
  const s = ri(r, 5, 30) / 10;
  return tes(id, r, `Standar deviasi return harian ${dec(s, 1)}%. Perkiraan volatilitas tahunan (252 hari bursa) adalah…`,
    'Volatilitas tahunan = harian × √252.',
    [pct(s * Math.sqrt(252), 1), 'Dikalikan akar jumlah hari.'],
    [[pct(s * 252, 1), 'Mengalikan jumlah hari, bukan akarnya.'], [pct(s / Math.sqrt(252), 1), 'Membagi, bukan mengalikan.'], [pct(s * Math.sqrt(12), 1), 'Memakai basis bulan, bukan hari bursa.']],
    'Volatilitas tahunan memakai akar waktu.', 'Salah memakai akar atau basis.', 'Sesuaikan basis waktu.');
};

const rugiMaks: Fam = (r, id) => {
  const M = ri(r, 50, 500) * 1e6, risk = ri(r, 1, 3);
  return tes(id, r, `Modal ${juta(M)} dengan batas risiko ${risk}% per transaksi. Kerugian maksimal per transaksi adalah…`,
    'Kerugian maksimal = modal × risiko%.',
    [rp((M * risk) / 100), 'Modal dikali persentase risiko.'],
    [[rp((M * risk) / 1000), 'Salah desimal.'], [rp((M * (risk + 1)) / 100), 'Menambah satu persen tanpa dasar.'], [rp(M * risk), 'Lupa membagi 100.']],
    'Batas risiko melindungi modal.', 'Salah desimal atau lupa membagi.', 'Tetapkan batas sebelum entry.');
};

const dcfPerpetuitas: Fam = (r, id) => {
  const cf = ri(r, 20, 200), rr = ri(r, 10, 16), g = ri(r, 2, 6);
  const v = (cf * (1 + g / 100)) / (rr / 100 - g / 100) / 1000;
  return tes(id, r, `Arus kas tahun depan Rp${cf} juta, tumbuh ${g}% per tahun selamanya, discount rate ${rr}%. Nilai perusahaan (Gordon) kira-kira…`,
    'Nilai = CF × (1 + g) / (r − g). Hasil dalam miliar.',
    [`Rp${dec(v, 2)} miliar`, 'Arus kas berikutnya didiskon dengan selisih r dan g.'],
    [[`Rp${dec(cf / (rr / 100) / 1000, 2)} miliar`, 'Mengabaikan pertumbuhan.'], [`Rp${dec((cf * (1 + g / 100)) / (rr / 100 + g / 100) / 1000, 2)} miliar`, 'Tanda g keliru di penyebut.'], [`Rp${dec((cf * (1 + g / 100)) / (rr / 100) / 1000, 2)} miliar`, 'Lupa mengurangi g dari r.']],
    'Model Gordon menghargai arus kas yang tumbuh stabil.', 'Salah menandai pertumbuhan atau mengabaikannya.', 'Pastikan r lebih besar dari g.');
};

const durasiTest: Fam = (r, id) => {
  const D = ri(r, 20, 80) / 10, dy = ri(r, 10, 100);
  const chg = -D * (dy / 100);
  return tes(id, r, `Obligasi berdurasi ${dec(D, 1)} tahun. Yield naik ${dy} basis poin. Perkiraan perubahan harga adalah…`,
    'Perubahan harga ≈ −durasi × perubahan yield (dalam %).',
    [pct(chg, 2), 'Harga turun karena yield naik.'],
    [[pct(-chg, 2), 'Tanda terbalik.'], [pct(-D * dy, 2), 'Satuan basis poin tidak dikonversi.'], [pct(-D / dy * 100, 2), 'Membagi, bukan mengalikan.']],
    'Durasi mengukur sensitivitas harga obligasi terhadap yield.', 'Salah tanda atau satuan.', 'Ingat hubungan harga dan yield terbalik.');
};

const pipValue: Fam = (r, id) => {
  const k = ri(r, 15000, 17000);
  return tes(id, r, `Pasangan EUR/USD, satu lot 1.000 unit, pip 0,0001. Kurs USD/IDR ${k.toLocaleString('id-ID')}. Nilai per pip dalam rupiah adalah…`,
    'Nilai per pip (USD) = unit × 0,0001. Dikali kurs untuk rupiah.',
    [rp(0.1 * k), 'Unit × pip × kurs.'],
    [[rp(1 * k), 'Lupa skala pip.'], [rp(0.01 * k), 'Salah desimal.'], [rp(10 * k), 'Salah pengali.']],
    'Nilai per pip bergantung pada ukuran lot dan kurs.', 'Salah skala pip.', 'Hitung nilai pip sebelum membuka posisi.');
};

const evEbitda: Fam = (r, id) => {
  const mc = ri(r, 10, 50) * 1000, debt = ri(r, 2, 20) * 1000, cash = ri(r, 1, 5) * 1000, e = ri(r, 1, 6) * 1000;
  const ev = mc + debt - cash;
  return tes(id, r, `Kapitalisasi pasar Rp${mc.toLocaleString('id-ID')} miliar, utang Rp${debt.toLocaleString('id-ID')} miliar, kas Rp${cash.toLocaleString('id-ID')} miliar, EBITDA Rp${e.toLocaleString('id-ID')} miliar. EV/EBITDA adalah…`,
    'EV = kapitalisasi + utang − kas. EV/EBITDA = EV / EBITDA.',
    [dec(ev / e, 1) + ' kali', 'EV dibagi EBITDA.'],
    [[dec(mc / e, 1) + ' kali', 'Lupa memasukkan utang dan kas.'], [dec((mc + debt) / e, 1) + ' kali', 'Lupa mengurangi kas.'], [dec(debt / e, 1) + ' kali', 'Hanya utang.']],
    'EV/EBITDA membandingkan nilai perusahaan keseluruhan dengan laba operasi.', 'Lupa komponen EV.', 'Gunakan EV yang lengkap.');
};

const marginSafety: Fam = (r, id) => {
  const V = ri(r, 10, 50) * 100, m = ri(r, 10, 30);
  return tes(id, r, `Nilai wajar estimasi ${rp(V)}. Anda hanya ingin membeli dengan margin of safety ${m}%. Harga maksimal beli adalah…`,
    'Harga maksimal = nilai wajar × (1 − margin).',
    [rp(V * (1 - m / 100)), 'Dikurangi margin dari nilai wajar.'],
    [[rp(V * (1 + m / 100)), 'Arah keliru.'], [rp((V * m) / 100), 'Hanya selisih.'], [rp(V * (1 - m / 10)), 'Salah desimal.']],
    'Margin of safety melindungi dari kesalahan estimasi.', 'Salah arah atau salah desimal.', 'Hitung harga maksimal sebelum membeli.');
};

const leverageTest: Fam = (r, id) => {
  const L_ = ri(r, 2, 10), x = ri(r, 2, 12);
  return tes(id, r, `Anda memakai leverage ${L_}x. Aset yang dibeli naik ${x}%, dan biaya diabaikan. Kenaikan terhadap modal sendiri adalah…`,
    'Return modal ≈ leverage × return aset.',
    [pct(L_ * x, 1), 'Leverage memperbesar persentase terhadap modal.'],
    [[pct(x, 1), 'Lupa leverage.'], [pct(x / L_, 1), 'Dibagi leverage.'], [pct(L_ + x, 1), 'Menjumlahkan, bukan mengalikan.']],
    'Leverage memperbesar untung dan rugi.', 'Lupa mengalikan leverage.', 'Hitung dampak leverage pada modal sendiri.');
};

const marginFuture: Fam = (r, id) => {
  const V = ri(r, 100, 500) * 1e6, m = ri(r, 5, 15);
  return tes(id, r, `Nilai kontrak berjangka ${juta(V)}, initial margin ${m}%. Margin yang harus disetor adalah…`,
    'Margin = nilai kontrak × persen margin.',
    [rp((V * m) / 100), 'Nilai kontrak dikali persen margin.'],
    [[rp((V * m) / 1000), 'Salah desimal.'], [rp(V * (1 - m / 100)), 'Itu bukan margin.'], [rp((V / m) * 100), 'Dibagi, bukan dikali.']],
    'Margin adalah jaminan awal, bukan seluruh nilai kontrak.', 'Salah memahami margin.', 'Cek margin sebelum membuka posisi.');
};

const opsiNilaiWaktu: Fam = (r, id) => {
  const K = ri(r, 100, 300) * 10, S = ri(r, 90, 330) * 10, prem = ri(r, 5, 40) * 10;
  const intr = Math.max(0, S - K);
  if (prem - intr <= 0) return null;
  return tes(id, r, `Call strike ${rp(K)}, harga pasar ${rp(S)}, premi ${rp(prem)}. Nilai waktunya adalah…`,
    'Nilai intrinsik = max(0, harga − strike). Nilai waktu = premi − intrinsik.',
    [rp(prem - intr), 'Premi dikurangi nilai intrinsik.'],
    [[rp(prem), 'Itu premi total.'], [rp(intr), 'Itu nilai intrinsik.'], [rp(prem + intr), 'Menambah intrinsik ke premi.']],
    'Premi terdiri dari nilai intrinsik dan nilai waktu.', 'Salah memisahkan komponen premi.', 'Hitung intrinsik dulu.');
};

const putMaxLoss: Fam = (r, id) => {
  const B = ri(r, 50, 200) * 10, K = B - ri(r, 0, 5) * 10, prem = ri(r, 1, 5) * 10;
  return tes(id, r, `Anda membeli saham ${rp(B)} dan put strike ${rp(K)} dengan premi ${rp(prem)} per lembar. Kerugian maksimal per lembar adalah…`,
    'Kerugian maksimal = harga beli − strike + premi.',
    [rp(B - K + prem), 'Selisih harga beli dengan strike, ditambah premi.'],
    [[rp(B - K), 'Lupa premi.'], [rp(prem), 'Itu hanya premi.'], [rp(B - K - prem), 'Tanda premi keliru.']],
    'Put membatasi kerugian, tetapi premi adalah biayanya.', 'Lupa memasukkan premi.', 'Hitung kerugian maksimal sebelum membeli put.');
};

const varTest: Fam = (r, id) => {
  const V = ri(r, 100, 500) * 1e6, sd = ri(r, 1, 4) / 100;
  return tes(id, r, `Nilai portofolio ${juta(V)}, volatilitas harian ${dec(sd * 100, 0)}%. VaR harian 95% parametrik (z ≈ 1,65) adalah…`,
    'VaR = nilai × volatilitas × z.',
    [rp(V * sd * 1.65), 'Dikali z 1,65 untuk tingkat keyakinan 95%.'],
    [[rp(V * sd), 'Lupa faktor z.'], [rp(V * sd * 2.33), 'Itu z untuk 99%.'], [rp(V * sd * 1.28), 'Itu z untuk 90%.']],
    'VaR memperkirakan kerugian pada tingkat keyakinan tertentu.', 'Memakai z yang salah.', 'Pilih z sesuai tingkat keyakinan.');
};

const kelly: Fam = (r, id) => {
  const p = ri(r, 40, 65) / 100, b = ri(r, 1, 3);
  const f = p - (1 - p) / b;
  if (f <= 0) return null;
  return tes(id, r, `Peluang menang ${p * 100}%, rasio untung rugi 1:${b}. Fraksi Kelly (persentase modal) adalah…`,
    'Kelly = p − (1 − p) / b.',
    [pct(f * 100, 1), 'Peluang dikurangi peluang kalah dibagi rasio.'],
    [[pct(p * 100, 1), 'Itu peluang menang saja.'], [pct(((1 - p) / b) * 100, 1), 'Hanya bagian kalah.'], [pct((p / b) * 100, 1), 'Membagi peluang dengan rasio.']],
    'Kelly memberi ukuran taruhan optimal secara matematis, meski dalam praktik sering dibatasi.', 'Salah rumus Kelly.', 'Gunakan fraksi Kelly yang dipangkas.');
};

const currentRatio: Fam = (r, id) => {
  const ca = ri(r, 100, 400), cl = ri(r, 80, 400);
  return tes(id, r, `Aset lancar Rp${ca} miliar, liabilitas lancar Rp${cl} miliar. Current ratio adalah…`,
    'Current ratio = aset lancar / liabilitas lancar.',
    [dec(ca / cl, 2) + ' kali', 'Aset lancar dibagi liabilitas lancar.'],
    [[dec(cl / ca, 2) + ' kali', 'Terbalik.'], [dec(ca / (ca + cl), 2) + ' kali', 'Memakai total aset.'], [dec((ca - cl) / ca, 2) + ' kali', 'Rumus selisih, bukan rasio.']],
    'Current ratio di atas 1 menandakan likuiditas yang cukup.', 'Membalik rasio.', 'Cek likuiditas jangka pendek.');
};

const breakEven: Fam = (r, id) => {
  const b = ri(r, 1, 4);
  return tes(id, r, `Sistem dengan rasio untung rugi 1:${b}. Peluang menang minimal agar impas (tanpa biaya) adalah…`,
    'Impas: p = 1 / (1 + b).',
    [pct((1 / (1 + b)) * 100, 1), 'Rasio 1:b impas pada 1/(1+b).'],
    [[pct((1 / b) * 100, 1), 'Lupa menambah satu.'], [pct((b / (1 + b)) * 100, 1), 'Terbalik.'], [pct(50, 1), 'Mengasumsikan 50% untuk semua rasio.']],
    'Rasio yang lebih besar menurunkan peluang menang yang dibutuhkan.', 'Salah rumus impas.', 'Hitung peluang impas sebelum memakai sistem.');
};

const spreadPersen: Fam = (r, id) => {
  const bid = ri(r, 1000, 2000), ask = bid + ri(r, 2, 20), mid = (ask + bid) / 2;
  return tes(id, r, `Harga bid ${rp(bid)}, offer ${rp(ask)}. Spread terhadap harga tengah adalah…`,
    'Spread % = (offer − bid) / harga tengah × 100%.',
    [pct(((ask - bid) / mid) * 100, 2), 'Selisih dibagi harga tengah.'],
    [[pct(((ask - bid) / bid) * 100, 2), 'Memakai bid sebagai pembagi.'], [rp(ask - bid), 'Itu selisih rupiah, bukan persen.'], [pct(((ask - bid) / ask) * 100, 2), 'Memakai offer sebagai pembagi.']],
    'Spread adalah biaya tersembunyi setiap transaksi.', 'Salah pembagi.', 'Gunakan harga tengah.');
};

const slippage: Fam = (r, id) => {
  const p = ri(r, 1000, 2000), q = p + ri(r, 1, 15);
  return tes(id, r, `Harga yang diharapkan ${rp(p)}, harga eksekusi rata-rata ${rp(q)}. Slippage dalam persen adalah…`,
    'Slippage % = (eksekusi − diharapkan) / diharapkan × 100%.',
    [pct(((q - p) / p) * 100, 2), 'Selisih dibagi harga yang diharapkan.'],
    [[rp(q - p), 'Selisih rupiah, bukan persen.'], [pct(((q - p) / q) * 100, 2), 'Pembagi keliru.'], [pct(((q - p) / p) * 10, 2), 'Salah pengali.']],
    'Slippage meningkat pada order besar dan likuiditas tipis.', 'Salah satuan atau pembagi.', 'Gunakan limit order.');
};

const sirkuit: Fam = (r, id) => {
  const M = ri(r, 50, 500) * 1e6;
  return tes(id, r, `Modal ${juta(M)}. Batas kerugian harian pribadi 2%. Nilai rupiah batas tersebut adalah…`,
    'Batas = modal × 2%.',
    [rp((M * 2) / 100), 'Modal dikali 2%.'],
    [[rp((M * 2) / 1000), 'Salah desimal.'], [rp((M * 2) / 10), 'Salah desimal.'], [rp(M * 2), 'Lupa membagi 100.']],
    'Batas harian menghentikan keputusan emosional.', 'Salah desimal.', 'Tetapkan batas sebelum trading.');
};

const atrStatis: Fam = (r, id) => {
  const e = ri(r, 100, 1000) * 5, atr = ri(r, 10, 60);
  return tes(id, r, `Harga ${rp(e)}, ATR ${rp(atr)}. Stop loss dua kali ATR di bawah harga beli berada di…`,
    'Stop = harga − 2 × ATR.',
    [rp(e - 2 * atr), 'Dua kali ATR dikurangkan dari harga.'],
    [[rp(e - atr), 'Hanya satu kali ATR.'], [rp(e + 2 * atr), 'Arah keliru.'], [rp(e * 0.98), 'Persen tetap, mengabaikan volatilitas.']],
    'Stop berbasis ATR mengikuti volatilitas.', 'Mengabaikan volatilitas.', 'Gunakan ATR untuk stop.');
};

// ---------- Keluarga tes live (membaca snapshot pasar saat level dibuka) ----------

const tradableLive = (list: Instrument[]) =>
  list.filter((x) => ['saham', 'komoditas', 'kripto', 'forex'].includes(x.kind) && x.candles.length >= 20 && x.bid.length > 0 && x.offer.length > 0);
const pickLive = (r: R, list: Instrument[]) => {
  const ls = tradableLive(list);
  return ls.length ? ls[Math.floor(r() * ls.length)] : null;
};
const desim = (tick: number) => (tick >= 1 ? 0 : tick >= 0.1 ? 1 : tick >= 0.01 ? 2 : tick >= 0.001 ? 3 : 4);
const hargaFmt = (x: Instrument, v: number) => {
  const angka = v.toLocaleString('id-ID', { minimumFractionDigits: desim(x.tick), maximumFractionDigits: desim(x.tick) });
  if (x.unit === 'Rp') return `Rp${angka}`;
  return x.unit && x.unit !== '-' ? `${angka} ${x.unit}` : angka;
};
const atr14 = (x: Instrument) => {
  const c = x.candles.slice(-14);
  return c.reduce((a, k) => a + (k.h - k.l), 0) / c.length;
};
const support20 = (x: Instrument) => Math.min(...x.candles.slice(-20).map((k) => k.l));
const resist20 = (x: Instrument) => Math.max(...x.candles.slice(-20).map((k) => k.h));
const ma20 = (x: Instrument) => x.candles.slice(-20).reduce((a, k) => a + k.c, 0) / 20;

const liveStop: Fam = (r, id, ctx) => {
  const x = ctx.list && pickLive(r, ctx.list); if (!x) return null;
  const a = atr14(x), s = x.harga - 2 * a;
  if (s <= 0) return null;
  const sT = Math.round(s / x.tick) * x.tick;
  // Tolak bila ATR terlalu kecil dibanding tick: stop akan jatuh di harga yang sama.
  if (2 * a < 3 * x.tick || sT >= x.harga) return null;
  return tes(id, r, `Pasar sekarang (${x.kode}): harga terakhir ${hargaFmt(x, x.harga)}. Rata-rata rentang 14 candle (ATR) ${hargaFmt(x, a)}. Stop loss dua kali ATR di bawah harga adalah…`,
    `Data ${x.kode} diambil saat level dibuka. Stop = harga − 2 × ATR, dibulatkan ke tick ${x.tick}.`,
    [hargaFmt(x, sT), 'Dua kali ATR di bawah harga terakhir.'],
    [[hargaFmt(x, x.harga - a), 'Hanya satu kali ATR.'], [hargaFmt(x, x.harga + 2 * a), 'Arah keliru.'], [hargaFmt(x, x.harga * 0.98), 'Persen tetap, mengabaikan volatilitas.']],
    'Stop berbasis ATR mengikuti kondisi pasar saat ini.', 'Stop terlalu ketat di pasar volatil.', 'Hitung stop dari ATR terbaru.');
};

const liveMA: Fam = (r, id, ctx) => {
  const x = ctx.list && pickLive(r, ctx.list); if (!x) return null;
  const m = ma20(x);
  return tes(id, r, `${x.kode} harga ${hargaFmt(x, x.harga)}, rata-rata 20 periode ${hargaFmt(x, m)}. Harga berada dari MA20 sebesar…`,
    'Jarak = (harga / MA20 − 1) × 100%.',
    [pct(((x.harga / m) - 1) * 100, 2), 'Selisih harga dengan MA20 dibagi MA20.'],
    [[pct(((m / x.harga) - 1) * 100, 2), 'Pembilang dan penyebut tertukar.'], [pct((x.harga / m) * 100, 2), 'Lupa dikurangi 100%.'], [pct(((x.harga - m)) / x.harga * 100, 2), 'Memakai harga sebagai pembagi.']],
    'Jarak dari MA menunjukkan seberapa jauh harga menyimpang dari rata-rata.', 'Pembagi keliru.', 'Hitung jarak dari MA sebagai acuan.');
};

const liveSupport: Fam = (r, id, ctx) => {
  const x = ctx.list && pickLive(r, ctx.list); if (!x) return null;
  const s = support20(x);
  return tes(id, r, `${x.kode} harga ${hargaFmt(x, x.harga)}, support 20 candle terakhir ${hargaFmt(x, s)}. Jarak harga ke support adalah…`,
    'Jarak = (harga / support − 1) × 100%.',
    [pct(((x.harga / s) - 1) * 100, 2), 'Harga dibagi support lalu dikurangi satu.'],
    [[pct(((s / x.harga) - 1) * 100, 2), 'Tanda terbalik.'], [pct(((resist20(x) / x.harga) - 1) * 100, 2), 'Itu jarak ke resistance.'], [pct(((x.harga - s) / 1) * 1, 2), 'Selisih mentah, bukan persen.']],
    'Jarak ke support membantu menentukan risiko entry.', 'Tertukar dengan resistance.', 'Hitung jarak risiko sebelum entry.');
};

const liveSpread: Fam = (r, id, ctx) => {
  const x = ctx.list && pickLive(r, ctx.list); if (!x) return null;
  const b = x.bid[0].harga, o = x.offer[0].harga, mid = (b + o) / 2;
  if (!(o > b) || mid <= 0) return null;
  return tes(id, r, `Book ${x.kode} saat ini: bid terbaik ${hargaFmt(x, b)}, offer terbaik ${hargaFmt(x, o)}. Spread terhadap harga tengah adalah…`,
    'Spread % = (offer − bid) / harga tengah × 100%.',
    [pct(((o - b) / mid) * 100, 3), 'Selisih bid dan offer dibagi harga tengah.'],
    [[pct(((o - b) / b) * 100, 3), 'Memakai bid sebagai pembagi.'], [pct(((o - b) / o) * 100, 3), 'Memakai offer sebagai pembagi.'], [hargaFmt(x, o - b), 'Selisih rupiah, bukan persen.']],
    'Spread lebar berarti likuiditas rendah dan biaya keluar tinggi.', 'Pembagi keliru.', 'Gunakan limit order di spread lebar.');
};

const livePosisi: Fam = (r, id, ctx) => {
  const x = ctx.list && pickLive(r, ctx.list); if (!x) return null;
  const s = support20(x), dist = x.harga - s;
  if (dist <= 0) return null;
  const fx = fxToIdr(ctx.list!, x);
  const lot = Math.floor(1e6 / (dist * x.mult * fx));
  if (lot < 1) return null;
  return tes(id, r, `Modal Rp100 juta, risiko 1% (Rp1 juta). Entry ${x.kode} di ${hargaFmt(x, x.harga)}, stop di support ${hargaFmt(x, s)}. Jumlah lot maksimal adalah…`,
    'Lot = risiko rupiah / (jarak harga × nilai per unit × kurs). Satu lot memakai satuan dari instrumen.',
    [`${lot} lot`, 'Risiko rupiah dibagi nilai per lot untuk jarak stop.'],
    [[`${lot * 2} lot`, 'Risiko dihitung dua kali.'], [`${Math.max(1, Math.floor(lot / 2))} lot`, 'Setengah dari yang diizinkan.'], [`${lot + 3} lot`, 'Melebihi batas risiko.']],
    'Ukuran posisi dari stop nyata menjaga risiko tetap konsisten.', 'Lupa mengonversi jarak harga ke rupiah.', 'Hitung posisi dari jarak stop, bukan dari harga.');
};

const liveNilai: Fam = (r, id, ctx) => {
  const x = ctx.list && pickLive(r, ctx.list); if (!x) return null;
  const N = ri(r, 1, 20);
  const v = nilaiLot(ctx.list!, x, x.harga, N);
  return tes(id, r, `${x.kode} harga terakhir ${hargaFmt(x, x.harga)}. Nilai rupiah dari ${N} lot (${x.satuanLot}) adalah…`,
    'Nilai = harga × jumlah per lot × lot × kurs ke rupiah (bila kuotasi asing).',
    [rp(v), 'Memakai ukuran lot instrumen.'],
    [[rp(x.harga * N), 'Lupa mengalikan ukuran per lot.'], [rp(v / 2), 'Salah pembagi.'], [rp(v * 2), 'Salah pengali.']],
    'Satuan lot berbeda untuk setiap instrumen.', 'Lupa ukuran per lot.', 'Cek satuan sebelum menghitung nilai.');
};

// ---------- Pemetaan keluarga per tier ----------

const STATIS_DASAR: Fam[] = [compounding, inflasiRiil, danaDarurat, budget, dividenYield, perTest, pbvTest, roeTest, derTest, biayaLot, feeTest, kuponSemester, dcaRata, kurs];
const STATIS_MENENGAH: Fam[] = [sizing, rrTest, ekspektasi, stopPersen, trailing, tertimbang, rebalancing, drawdown, sharpe, volTahunan, rugiMaks, spreadPersen, dcaRata, feeTest];
const STATIS_MAHIR: Fam[] = [dcfPerpetuitas, durasiTest, pipValue, evEbitda, marginSafety, leverageTest, marginFuture, currentRatio, pbvTest, tertimbang, rebalancing, drawdown, kuponSemester, feeTest];
const STATIS_PROF: Fam[] = [varTest, sharpe, volTahunan, drawdown, opsiNilaiWaktu, putMaxLoss, marginFuture, leverageTest, pipValue, evEbitda, durasiTest, kelly, spreadPersen, slippage];
const STATIS_EXPERT: Fam[] = [kelly, breakEven, sizing, rrTest, ekspektasi, atrStatis, sirkuit, slippage, spreadPersen, rugiMaks, trailing, drawdown, sharpe, dcaRata];
const LIVE: Fam[] = [liveStop, liveMA, liveSupport, liveSpread, livePosisi, liveNilai];

const statisUntuk = (n: number): Fam[] =>
  n <= 60 ? STATIS_DASAR : n <= 95 ? STATIS_MENENGAH : n <= 130 ? STATIS_MAHIR : n <= 160 ? STATIS_PROF : STATIS_EXPERT;

/**
 * Jumlah tes generator per level. Total naratif + generator = 1461:
 * L1–3 = 7 tes, L4–182 = 8 tes, L183 = 8 tes (183×8 − 3 = 1461).
 */
export const JUMLAH_GENERATOR = (n: number) => (n <= 3 || n === 183 ? 5 : 6);
const LIVE_PER_LEVEL = 2;

/**
 * Lengkapi level dengan tes generator. `list` = snapshot pasar (opsional).
 * Tanpa snapshot, slot live diisi tes statis sehingga jumlah tetap.
 */
export function lengkapiLevel(level: Level, list?: Instrument[], tick = 0): Level {
  const n = level.nomor;
  const total = JUMLAH_GENERATOR(n);
  const ctx: Ctx = { list, seed: 0 };
  const hasil: Decision[] = [];
  const statis = statisUntuk(n);
  const liveAktif = n >= 61 && !!list && tradableLive(list).length > 0;
  let r = mulberry32(n * 7919 + (liveAktif ? tick * 31 + 17 : 13));
  let k = 0;
  let coba = 0;
  while (hasil.length < total) {
    coba++;
    if (coba > 400) throw new Error(`Generator gagal melengkapi L${n}`);
    const wantLive = liveAktif && hasil.filter((d) => d.id.includes('-GL')).length < LIVE_PER_LEVEL;
    const pool = wantLive ? LIVE : statis;
    const fam = pool[Math.floor(r() * pool.length)];
    const idBase = `L${String(n).padStart(3, '0')}-G${wantLive ? 'L' : ''}${hasil.length + 1}`;
    let d: Decision | null = null;
    try {
      d = fam(r, idBase, ctx);
    } catch {
      d = null;
    }
    if (d) {
      k++;
      hasil.push(d);
    }
  }
  return { ...level, keputusan: [...level.keputusan, ...hasil] };
}

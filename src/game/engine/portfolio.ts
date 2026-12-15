// Portofolio simulasi pemain lintas kelas aset: eksekusi terhadap order book live + umpan balik instan.
import type { BookLevel, Instrument, Kind } from './market';
import { fxToIdr, isTradable, nilaiLot, tickSize } from './market';
import { sma } from './indicators';

export const LOT = 100; // label lot saham (1 lot = 100 lembar)

export function feeBeli(kind: Kind): number {
  return ({ saham: 0.0015, obligasi: 0.001, reksa: 0.005, komoditas: 0.002, kripto: 0.0025, forex: 0.0005 } as Partial<Record<Kind, number>>)[kind] ?? 0.002;
}
export function feeJual(kind: Kind): number {
  return ({ saham: 0.0025, obligasi: 0.001, reksa: 0, komoditas: 0.002, kripto: 0.0025, forex: 0.0005 } as Partial<Record<Kind, number>>)[kind] ?? 0.002;
}

export interface Catatan {
  tipe: 'ok' | 'peringatan' | 'bahaya' | 'info';
  teks: string;
  kesalahan?: string;
  mitigasi?: string;
}
export interface Posisi {
  kode: string;
  quote: 'IDR' | 'USD' | 'JPY';
  lot: number;
  avg: number;
  stop?: number;
  target?: number;
}
export interface Order {
  id: number;
  kode: string;
  quote: 'IDR' | 'USD' | 'JPY';
  sisi: 'beli' | 'jual';
  lot: number;
  tipe: 'limit' | 'stop';
  harga: number;
  status: 'aktif' | 'terisi' | 'batal';
  tick: number;
  sumber: string;
  stop?: number;
  unit: string;
}
export interface Trade {
  id: number;
  tick: number;
  kode: string;
  quote: 'IDR' | 'USD' | 'JPY';
  sisi: 'beli' | 'jual';
  lot: number;
  harga: number;
  nilai: number;
  fee: number;
  slipPct: number;
  realisasi?: number;
  sumber: string;
  catatan: Catatan[];
  unit: string;
}
export interface Port {
  modalAwal: number;
  kas: number;
  posisi: Record<string, Posisi>;
  orders: Order[];
  trades: Trade[];
  realisasi: number;
  nextId: number;
}

export function buatPortofolio(modal = 100_000_000): Port {
  return { modalAwal: modal, kas: modal, posisi: {}, orders: [], trades: [], realisasi: 0, nextId: 1 };
}

/** Format harga sesuai mata uang kuotasi. */
export function fmtHarga(q: 'IDR' | 'USD' | 'JPY', v: number, unit = ''): string {
  const id = (d: number) => v.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
  if (unit.includes('% par')) return `${id(2)}% par`;
  if (unit === '%') return `${id(2)}%`;
  if (unit === 'poin') return id(2);
  if (unit === 'Rp/unit') return `Rp${id(2)}`;
  if (q === 'IDR') return rp(v);
  const sym = q === 'USD' ? '$' : '¥';
  return `${sym}${v.toLocaleString('id-ID', { maximumFractionDigits: 4 })}`;
}

export function rp(n: number): string {
  if (!Number.isFinite(n)) return 'Rp0';
  const v = Math.round(n);
  return (v < 0 ? '-Rp' : 'Rp') + Math.abs(v).toLocaleString('id-ID');
}

export function nilaiPosisi(list: Instrument[], pos: Posisi): number {
  const x = list.find((i) => i.kode === pos.kode);
  return x ? nilaiLot(list, x, x.harga, pos.lot) : 0;
}
/** Nilai seluruh posisi terbuka (Rp). */
export function nilaiSaham(list: Instrument[], p: Port): number {
  return Object.values(p.posisi).reduce((a, pos) => a + nilaiPosisi(list, pos), 0);
}
export const ekuitas = (list: Instrument[], p: Port) => p.kas + nilaiSaham(list, p);

/** Isi order dari levels (salinan) — mengembalikan lot terisi dan harga rata-rata. */
export function isiBook(levels: BookLevel[], sisi: 'beli' | 'jual', lot: number, batas?: number) {
  const lv = levels.map((l) => ({ ...l }));
  if (!lv.length) return { lot: 0, avg: 0, slipPct: 0, sisa: lot, levels: lv };
  const ref = lv[0].harga;
  let sisa = lot;
  let cost = 0;
  let got = 0;
  for (const l of lv) {
    if (sisa <= 0) break;
    if (batas !== undefined && (sisi === 'beli' ? l.harga > batas : l.harga < batas)) break;
    const take = Math.min(sisa, l.lot);
    l.lot -= take;
    sisa -= take;
    got += take;
    cost += take * l.harga;
  }
  if (sisa > 0 && batas === undefined && got > 0) {
    const last = lv[lv.length - 1].harga;
    cost += sisa * (sisi === 'beli' ? last * 1.01 : last * 0.99);
    got += sisa;
    sisa = 0;
  }
  if (got === 0) return { lot: 0, avg: 0, slipPct: 0, sisa, levels: lv };
  const avg = cost / got;
  return { lot: got, avg, slipPct: Math.abs(avg / ref - 1) * 100, sisa, levels: lv };
}

export interface InputOrder {
  kode: string;
  sisi: 'beli' | 'jual';
  lot: number;
  tipe: 'market' | 'limit' | 'stop';
  harga?: number;
  stop?: number;
  target?: number;
}
export interface HasilOrder {
  ok: boolean;
  pesan: string;
  catatan: Catatan[];
  trade?: Trade;
  order?: Order;
}

function eksekusi(list: Instrument[], p: Port, kode: string, sisi: 'beli' | 'jual', lot: number, batas: number | undefined, sumber: string, stop?: number, target?: number): { trade?: Trade; pesan: string } {
  const x = list.find((i) => i.kode === kode);
  if (!x) return { pesan: 'Instrumen tidak ditemukan' };
  const res = isiBook(sisi === 'beli' ? x.offer : x.bid, sisi, lot, batas);
  if (res.lot === 0) return { pesan: 'Tidak ada lawan (book kosong) atau harga tidak tercapai.' };
  const nilai = nilaiLot(list, x, res.avg, res.lot);
  const tick = x.candles.at(-1)?.t ?? 0;
  if (sisi === 'beli') {
    const fee = nilai * feeBeli(x.kind);
    const total = nilai + fee;
    if (total > p.kas) return { pesan: `Dana tidak cukup. Butuh ${rp(total)}, kas ${rp(p.kas)}.` };
    p.kas -= total;
    const pos = p.posisi[kode] ?? { kode, quote: x.quote, lot: 0, avg: 0 };
    const baru = pos.lot + res.lot;
    pos.avg = (pos.avg * pos.lot + res.avg * res.lot) / baru;
    pos.lot = baru;
    if (stop !== undefined) pos.stop = stop;
    if (target !== undefined) pos.target = target;
    p.posisi[kode] = pos;
    const t: Trade = { id: p.nextId++, tick, kode, quote: x.quote, sisi, lot: res.lot, harga: res.avg, nilai, fee, slipPct: res.slipPct, sumber, catatan: [], unit: x.unit };
    p.trades.unshift(t);
    return { trade: t, pesan: `Beli ${res.lot} lot ${kode} @ ${fmtHarga(x.quote, res.avg, x.unit)}` };
  } else {
    const pos = p.posisi[kode];
    if (!pos || pos.lot < res.lot) return { pesan: 'Lot tidak cukup untuk dijual.' };
    const fee = nilai * feeJual(x.kind);
    const real = (res.avg - pos.avg) * res.lot * x.mult * fxToIdr(list, x) - fee;
    p.kas += nilai - fee;
    p.realisasi += real;
    pos.lot -= res.lot;
    if (pos.lot === 0) delete p.posisi[kode];
    const t: Trade = { id: p.nextId++, tick, kode, quote: x.quote, sisi, lot: res.lot, harga: res.avg, nilai, fee, slipPct: res.slipPct, realisasi: real, sumber, catatan: [], unit: x.unit };
    p.trades.unshift(t);
    return { trade: t, pesan: `Jual ${res.lot} lot ${kode} @ ${fmtHarga(x.quote, res.avg, x.unit)}` };
  }
}

/** Pemeriksaan pra-order khusus setiap kelas aset: kesalahan + mitigasi sebelum order dikirim. */
export function periksaPra(list: Instrument[], p: Port, o: InputOrder): Catatan[] {
  const out: Catatan[] = [];
  const x = list.find((i) => i.kode === o.kode);
  if (!x || !isTradable(x)) return out;
  const equity = ekuitas(list, p);

  if (o.sisi === 'beli') {
    const pos = p.posisi[o.kode];
    const lotBaru = (pos?.lot ?? 0) + o.lot;
    const nilaiBaru = nilaiLot(list, x, x.harga, lotBaru);
    const pct = equity > 0 ? nilaiBaru / equity : 0;
    const batasKonsentrasi = x.kind === 'kripto' || x.kind === 'forex' ? 0.15 : 0.25;
    if (pct > batasKonsentrasi)
      out.push({ tipe: 'bahaya', teks: `Konsentrasi ${(pct * 100).toFixed(0)}% pada ${o.kode}.`, kesalahan: 'Menaruh sebagian besar modal pada satu instrumen: satu kabar buruk bisa menghapus portofolio.', mitigasi: `Batasi maksimal ${(batasKonsentrasi * 100).toFixed(0)}% per instrumen dan diversifikasi lintas kelas aset.` });
    if (o.stop === undefined && x.kind !== 'reksa' && x.kind !== 'obligasi')
      out.push({ tipe: 'peringatan', teks: 'Belum ada stop loss.', kesalahan: 'Membeli tanpa batas kerugian: keputusan bisa berubah menjadi kerugian tak terkendali.', mitigasi: 'Pasang stop loss sebelum membeli (saham/kripto 5–8%, forex 0,5–1% di bawah harga entry).' });

    if (x.kind === 'saham') {
      const closes = x.candles.map((c) => c.c);
      const ma50 = sma(closes, 50).at(-1);
      if (x.candles.length > 6 && x.harga > x.candles[x.candles.length - 6].c * 1.05)
        out.push({ tipe: 'peringatan', teks: 'Harga sudah naik >5% dalam 5 periode terakhir (mengejar harga / FOMO).', kesalahan: 'Membeli di puncak kenaikan karena takut ketinggalan.', mitigasi: 'Tunggu pullback ke MA20 atau support, lalu beli dengan stop di bawahnya.' });
      if (ma50 != null && x.harga < ma50)
        out.push({ tipe: 'peringatan', teks: 'Harga di bawah MA50 (tren cenderung turun).', kesalahan: 'Melawan tren dengan harapan harga akan segera naik lagi.', mitigasi: 'Tunggu harga kembali di atas MA50, atau kecilkan ukuran posisi.' });
      const spreadPct = x.offer.length && x.bid.length ? ((x.offer[0].harga - x.bid[0].harga) / x.harga) * 100 : 0;
      if (o.tipe === 'market' && spreadPct > 1)
        out.push({ tipe: 'peringatan', teks: `Spread lebar (${spreadPct.toFixed(2)}%): market order berisiko slippage besar.`, kesalahan: 'Market order di instrumen kurang likuid membeli di harga terburuk.', mitigasi: 'Gunakan limit order di atau dekat harga bid/offer yang diinginkan.' });
    }
    if (x.kind === 'kripto') {
      const c = x.candles.slice(-30);
      const maxMove = c.reduce((a, k) => Math.max(a, Math.abs(k.c / k.o - 1)), 0);
      out.push({ tipe: 'info', teks: 'Kripto aktif 24 jam dan volatil; kenaikan/penurunan 5–10% dalam hitungan jam itu wajar.', kesalahan: 'Ukuran posisi terlalu besar untuk aset yang bisa bergerak cepat.', mitigasi: 'Gunakan ukuran kecil dan simpan dana darurat di luar kripto.' });
      if (maxMove > 0.05) out.push({ tipe: 'peringatan', teks: `Pergerakan candle terakhir mencapai ${(maxMove * 100).toFixed(1)}%.`, kesalahan: 'Masuk saat volatilitas sedang ekstrem (FOMO atau panic buy).', mitigasi: 'Tunggu volatilitas mereda; beli bertahap (DCA) bila tesis kuat.' });
    }
    if (x.kind === 'forex') {
      out.push({ tipe: 'info', teks: `Forex spot: pergerakan kecil (pip) pada lot ${x.mult.toLocaleString('id-ID')} unit bernilai besar.`, kesalahan: 'Tidak menghitung nilai per pip sebelum membuka posisi.', mitigasi: 'Hitung risiko: (jarak stop dalam pip) × nilai per pip ≤ 1% modal.' });
      out.push({ tipe: 'info', teks: 'Kurs dipengaruhi kebijakan dua bank sentral dan data inflasi kedua negara.', kesalahan: 'Membeli pasangan mata uang tanpa memahami arah kebijakan.', mitigasi: 'Bandingkan suku bunga dan ekspektasi kebijakan kedua negara.' });
    }
    if (x.kind === 'komoditas') {
      out.push({ tipe: 'info', teks: 'Komoditas dipengaruhi siklus permintaan, geopolitik, dan cuaca; harga bisa melonjak tanpa peringatan.', kesalahan: 'Mengira harga komoditas hanya naik karena tren media.', mitigasi: 'Pantau persediaan, permintaan, dan kebijakan produksi sebelum membeli.' });
    }
    if (x.kind === 'obligasi') {
      const dur = x.dur ?? 0;
      if (dur > 5)
        out.push({ tipe: 'peringatan', teks: `Durasi ${dur.toFixed(1)} tahun: harga sangat sensitif terhadap kenaikan yield.`, kesalahan: 'Membeli obligasi berdurasi panjang saat BI-Rate berpotensi naik.', mitigasi: 'Sesuaikan durasi dengan horizon; pegang sampai jatuh tempo mengurangi dampak harga.' });
      if ((x.spread ?? 0) > 2)
        out.push({ tipe: 'peringatan', teks: 'Yield tinggi dibanding SBN: ada premi risiko gagal bayar.', kesalahan: 'Tergiur kupon tinggi tanpa memeriksa rating penerbit.', mitigasi: 'Utamakan rating idA ke atas untuk porsi besar; cek laporan keuangan penerbit.' });
      out.push({ tipe: 'info', teks: `Kupon ${(x.kupon ?? 0).toFixed(2)}% per tahun. Harga obligasi turun saat yield naik.`, mitigasi: 'Bandingkan imbal hasil setelah pajak (10%) dengan deposito.' });
    }
    if (x.kind === 'reksa') {
      out.push({ tipe: 'info', teks: 'Reksa dana: NAB dihitung harian dan ada biaya pengelolaan tahunan.', kesalahan: 'Mengira reksa dana bebas biaya atau pasti untung.', mitigasi: 'Baca fact sheet: biaya, komposisi, dan kinerja 3–5 tahun sebelum membeli.' });
      if (x.beta > 0.8) out.push({ tipe: 'info', teks: 'Reksa saham mengikuti IHSG: tetap berisiko saat pasar turun.', mitigasi: 'Kombinasikan dengan reksa pasar uang atau obligasi untuk menyeimbangkan risiko.' });
    }
  } else {
    const pos = p.posisi[o.kode];
    if (pos) {
      const pnl = (x.harga / pos.avg - 1) * 100;
      if (pnl < 0)
        out.push({ tipe: 'info', teks: `Menjual dalam rugi ${Math.abs(pnl).toFixed(1)}%.`, kesalahan: 'Realisasi rugi bisa berasal dari panik, bukan dari perubahan fundamental.', mitigasi: 'Tinjau tesis: apakah fundamental berubah? Catat alasan di jurnal sebelum menjual.' });
    }
  }
  return out;
}

export function kirimOrder(list: Instrument[], p: Port, o: InputOrder): HasilOrder {
  const x = list.find((i) => i.kode === o.kode);
  if (!x) return { ok: false, pesan: 'Instrumen tidak ditemukan.', catatan: [] };
  if (!Number.isInteger(o.lot) || o.lot <= 0) return { ok: false, pesan: 'Jumlah lot harus bilangan bulat > 0.', catatan: [] };
  if (!isTradable(x)) return { ok: false, pesan: 'Instrumen ini hanya untuk pengamatan (tidak dapat diperdagangkan).', catatan: [] };
  const pra = periksaPra(list, p, o);

  if (o.tipe === 'market') {
    const r = eksekusi(list, p, o.kode, o.sisi, o.lot, undefined, 'market', o.stop, o.target);
    if (!r.trade) return { ok: false, pesan: r.pesan, catatan: pra };
    r.trade.catatan = [...pra, ...postCatatan(r.trade, o)];
    return { ok: true, pesan: r.pesan, catatan: r.trade.catatan, trade: r.trade };
  }

  const harga = o.harga ?? 0;
  if (!(harga > 0)) return { ok: false, pesan: 'Harga limit/stop wajib diisi.', catatan: [] };
  const langsung = o.tipe === 'limit' ? (o.sisi === 'beli' ? x.harga <= harga : x.harga >= harga) : o.sisi === 'beli' ? x.harga >= harga : x.harga <= harga;
  if (langsung) {
    const r = eksekusi(list, p, o.kode, o.sisi, o.lot, o.sisi === 'beli' ? harga * 1.02 : harga * 0.98, `${o.tipe} langsung`, o.stop, o.target);
    if (r.trade) {
      r.trade.catatan = [...pra, ...postCatatan(r.trade, o)];
      return { ok: true, pesan: r.pesan, catatan: r.trade.catatan, trade: r.trade };
    }
  }
  const order: Order = { id: p.nextId++, kode: o.kode, quote: x.quote, sisi: o.sisi, lot: o.lot, tipe: o.tipe === 'limit' ? 'limit' : 'stop', harga, status: 'aktif', tick: x.candles.at(-1)?.t ?? 0, sumber: o.tipe, unit: x.unit };
  if (o.sisi === 'beli' && o.stop !== undefined) order.stop = o.stop;
  p.orders.unshift(order);
  return {
    ok: true,
    pesan: `Order ${o.tipe} ${o.sisi} ${o.lot} lot ${o.kode} @ ${fmtHarga(x.quote, harga, x.unit)} dipasang (tertunda).`,
    catatan: [...pra, { tipe: 'info', teks: 'Order tertunda: akan terisi bila harga mencapai level Anda.', mitigasi: 'Pantau order; batalkan bila tesis berubah.' }],
    order,
  };
}

function postCatatan(t: Trade, o: InputOrder): Catatan[] {
  const out: Catatan[] = [];
  if (t.slipPct > 0.5)
    out.push({ tipe: 'peringatan', teks: `Slippage ${t.slipPct.toFixed(2)}% dari harga terbaik.`, kesalahan: 'Order menghabiskan kedalaman book dan menerima harga lebih buruk.', mitigasi: 'Gunakan limit order dan pecah order pada instrumen kurang likuid.' });
  if (t.sisi === 'beli') {
    if (o.stop !== undefined) out.push({ tipe: 'ok', teks: `Disiplin: stop loss dipasang di ${fmtHarga(t.quote, o.stop, t.unit)}.`, mitigasi: 'Biarkan stop bekerja; jangan dihapus saat harga turun.' });
    if (o.target !== undefined) out.push({ tipe: 'ok', teks: `Target jual dipasang di ${fmtHarga(t.quote, o.target, t.unit)}.`, mitigasi: 'Rencanakan kapan mengunci untung sebagian.' });
  } else if (t.realisasi !== undefined) {
    out.push({ tipe: t.realisasi >= 0 ? 'ok' : 'info', teks: `Realisasi ${t.realisasi >= 0 ? 'untung' : 'rugi'} ${rp(t.realisasi)} (setelah fee).`, kesalahan: t.realisasi < 0 ? 'Rugi sudah terkunci; sering kali karena stop loss tidak dipasang sejak awal.' : undefined, mitigasi: t.realisasi < 0 ? 'Catat di jurnal: sinyal apa yang salah dan aturan apa yang perlu ditambahkan.' : 'Catat alasan jual untuk evaluasi berikutnya.' });
  }
  return out;
}

/** Dipanggil setiap tick: isi order tertunda & jalankan stop loss / take profit. */
export function prosesTick(list: Instrument[], p: Port): Trade[] {
  const fired: Trade[] = [];
  for (const o of [...p.orders]) {
    if (o.status !== 'aktif') continue;
    const x = list.find((i) => i.kode === o.kode);
    if (!x) continue;
    const cond = o.tipe === 'limit' ? (o.sisi === 'beli' ? x.harga <= o.harga : x.harga >= o.harga) : o.sisi === 'beli' ? x.harga >= o.harga : x.harga <= o.harga;
    if (!cond) continue;
    const r = eksekusi(list, p, o.kode, o.sisi, o.lot, o.sisi === 'beli' ? o.harga * 1.02 : o.harga * 0.98, `${o.tipe} tertunda terpicu`);
    if (r.trade) {
      o.status = 'terisi';
      if (o.sisi === 'beli' && o.stop !== undefined && p.posisi[o.kode]) p.posisi[o.kode].stop = o.stop;
      r.trade.catatan = [{ tipe: 'info', teks: `Order tertunda terisi @ ${fmtHarga(x.quote, r.trade.harga, x.unit)}.`, mitigasi: 'Periksa ulang alokasi setelah order terisi.' }];
      fired.push(r.trade);
    }
  }
  for (const pos of Object.values(p.posisi)) {
    const x = list.find((i) => i.kode === pos.kode);
    if (!x) continue;
    if (pos.stop !== undefined && (x.kind === 'saham' || x.kind === 'kripto' || x.kind === 'forex' || x.kind === 'komoditas') && x.harga <= pos.stop) {
      const r = eksekusi(list, p, pos.kode, 'jual', pos.lot, undefined, 'stop loss');
      if (r.trade) {
        const rugi = r.trade.realisasi ?? 0;
        r.trade.catatan = [{ tipe: 'bahaya', teks: `Stop loss tereksekusi di ${fmtHarga(x.quote, r.trade.harga, x.unit)}. Rugi ${rp(rugi)}.`, kesalahan: 'Harga menembus batas kerugian yang sudah Anda tetapkan.', mitigasi: 'Ini tujuan stop loss: kerugian terbatas. Evaluasi tesis dan catat di jurnal.' }];
        fired.push(r.trade);
      }
    } else if (pos.target !== undefined && x.harga >= pos.target) {
      const r = eksekusi(list, p, pos.kode, 'jual', pos.lot, undefined, 'take profit');
      if (r.trade) {
        r.trade.catatan = [{ tipe: 'ok', teks: `Take profit tereksekusi di ${fmtHarga(x.quote, r.trade.harga, x.unit)}. Untung ${rp(r.trade.realisasi ?? 0)}.`, mitigasi: 'Disiplin target: untung dikunci sesuai rencana.' }];
        fired.push(r.trade);
      }
    }
  }
  p.orders = p.orders.filter((o) => o.status === 'aktif').concat(p.orders.filter((o) => o.status !== 'aktif')).slice(0, 60);
  return fired;
}

export function batalkanOrder(p: Port, id: number) {
  const o = p.orders.find((x) => x.id === id);
  if (o && o.status === 'aktif') o.status = 'batal';
}

export { tickSize };

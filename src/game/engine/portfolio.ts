// Portofolio simulasi pemain: eksekusi order terhadap order book live + umpan balik instan.
import type { BookLevel, Instrument } from './market';
import { metrik, tickSize } from './market';
import { sma } from './indicators';

export const FEE_BELI = 0.0015; // estimasi fee beli
export const FEE_JUAL = 0.0025; // estimasi fee + PPh final jual
export const LOT = 100; // 1 lot = 100 lembar

export interface Catatan {
  tipe: 'ok' | 'peringatan' | 'bahaya' | 'info';
  teks: string;
  kesalahan?: string;
  mitigasi?: string;
}
export interface Posisi {
  kode: string;
  lot: number;
  avg: number;
  stop?: number; // harga stop loss
  target?: number; // harga take profit
}
export interface Order {
  id: number;
  kode: string;
  sisi: 'beli' | 'jual';
  lot: number;
  tipe: 'limit' | 'stop';
  harga: number;
  status: 'aktif' | 'terisi' | 'batal';
  tick: number;
  sumber: string;
  stop?: number;
}
export interface Trade {
  id: number;
  tick: number;
  kode: string;
  sisi: 'beli' | 'jual';
  lot: number;
  harga: number;
  nilai: number;
  fee: number;
  slipPct: number;
  realisasi?: number;
  sumber: string;
  catatan: Catatan[];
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

export function nilaiSaham(list: Instrument[], p: Port): number {
  return Object.values(p.posisi).reduce((a, pos) => {
    const x = list.find((i) => i.kode === pos.kode);
    return a + (x ? x.harga * pos.lot * LOT : 0);
  }, 0);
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
  harga?: number; // limit/stop
  stop?: number; // stop loss yang dipasang bersama pembelian (harga)
  target?: number; // take profit (harga)
}
export interface HasilOrder {
  ok: boolean;
  pesan: string;
  catatan: Catatan[];
  trade?: Trade;
  order?: Order;
}

function eksekusi(list: Instrument[], p: Port, kode: string, sisi: 'beli' | 'jual', lot: number, batas: number | undefined, sumber: string, stop?: number, target?: number): { trade?: Trade; pesan: string; catatanEks: Catatan[] } {
  const x = list.find((i) => i.kode === kode);
  if (!x) return { pesan: 'Instrumen tidak ditemukan', catatanEks: [] };
  const res = isiBook(sisi === 'beli' ? x.offer : x.bid, sisi, lot, batas);
  if (res.lot === 0) return { pesan: 'Tidak ada lawan (book kosong) atau harga tidak tercapai.', catatanEks: [] };
  // Terapkan perubahan book ke salinan state (kedalaman terpakai)
  const nilai = res.avg * res.lot * LOT;
  const catatan: Catatan[] = [];
  if (sisi === 'beli') {
    const fee = nilai * FEE_BELI;
    const total = nilai + fee;
    if (total > p.kas) return { pesan: `Dana tidak cukup. Butuh ${rp(total)}, kas ${rp(p.kas)}.`, catatanEks: [] };
    p.kas -= total;
    const pos = p.posisi[kode] ?? { kode, lot: 0, avg: 0 };
    const baru = pos.lot + res.lot;
    pos.avg = (pos.avg * pos.lot + res.avg * res.lot) / baru;
    pos.lot = baru;
    if (stop !== undefined) pos.stop = stop;
    if (target !== undefined) pos.target = target;
    p.posisi[kode] = pos;
    const t: Trade = { id: p.nextId++, tick: x.candles.at(-1)?.t ?? 0, kode, sisi, lot: res.lot, harga: res.avg, nilai, fee, slipPct: res.slipPct, sumber, catatan };
    p.trades.unshift(t);
    return { trade: t, pesan: `Beli ${res.lot} lot ${kode} @ ${rp(res.avg)}`, catatanEks: catatan };
  } else {
    const pos = p.posisi[kode];
    if (!pos || pos.lot < res.lot) return { pesan: 'Lot tidak cukup untuk dijual.', catatanEks: [] };
    const fee = nilai * FEE_JUAL;
    const netto = nilai - fee;
    const real = (res.avg - pos.avg) * res.lot * LOT - fee;
    p.kas += netto;
    p.realisasi += real;
    pos.lot -= res.lot;
    if (pos.lot === 0) delete p.posisi[kode];
    const t: Trade = { id: p.nextId++, tick: x.candles.at(-1)?.t ?? 0, kode, sisi, lot: res.lot, harga: res.avg, nilai, fee, slipPct: res.slipPct, realisasi: real, sumber, catatan };
    p.trades.unshift(t);
    return { trade: t, pesan: `Jual ${res.lot} lot ${kode} @ ${rp(res.avg)}`, catatanEks: catatan };
  }
}

export function rp(n: number): string {
  if (!Number.isFinite(n)) return 'Rp0';
  const v = Math.round(n);
  return (v < 0 ? '-Rp' : 'Rp') + Math.abs(v).toLocaleString('id-ID');
}

/** Pemeriksaan pra-order: menghasilkan kesalahan + mitigasi sebelum/saat order dikirim. */
export function periksaPra(list: Instrument[], p: Port, o: InputOrder): Catatan[] {
  const out: Catatan[] = [];
  const x = list.find((i) => i.kode === o.kode);
  if (!x || x.kind !== 'saham') return out;
  const closes = x.candles.map((c) => c.c);
  const ma20 = sma(closes, 20).at(-1);
  const ma50 = sma(closes, 50).at(-1);
  const hargaRef = o.tipe === 'market' ? x.harga : o.harga ?? x.harga;
  const equity = ekuitas(list, p);

  if (o.sisi === 'beli') {
    const pos = p.posisi[o.kode];
    const lotBaru = (pos?.lot ?? 0) + o.lot;
    const nilaiBaru = lotBaru * LOT * x.harga;
    const pct = equity > 0 ? nilaiBaru / equity : 0;
    if (pct > 0.25)
      out.push({ tipe: 'bahaya', teks: `Konsentrasi ${(pct * 100).toFixed(0)}% pada satu saham (${o.kode}).`, kesalahan: 'Menaruh sebagian besar modal pada satu emiten: satu kabar buruk bisa menghapus portofolio.', mitigasi: 'Batasi maksimal 10–20% per saham dan diversifikasi lintas sektor.' });
    if (o.stop === undefined)
      out.push({ tipe: 'peringatan', teks: 'Belum ada stop loss.', kesalahan: 'Membeli tanpa batas kerugian: keputusan bisa berubah menjadi kerugian tak terkendali.', mitigasi: 'Pasang stop loss 5–8% di bawah harga beli sebelum membeli.' });
    if (x.candles.length > 6 && x.harga > x.candles[x.candles.length - 6].c * 1.05)
      out.push({ tipe: 'peringatan', teks: 'Harga sudah naik >5% dalam 5 periode terakhir (mengejar harga / FOMO).', kesalahan: 'Membeli di puncak kenaikan karena takut ketinggalan.', mitigasi: 'Tunggu pullback ke MA20 atau support, lalu beli dengan stop di bawahnya.' });
    if (ma50 != null && x.harga < ma50)
      out.push({ tipe: 'peringatan', teks: 'Harga di bawah MA50 (tren cenderung turun).', kesalahan: 'Melawan tren dengan harapan harga akan segera naik lagi.', mitigasi: 'Tunggu harga kembali di atas MA50, atau kecilkan ukuran posisi.' });
    const spreadPct = x.offer.length && x.bid.length ? ((x.offer[0].harga - x.bid[0].harga) / x.harga) * 100 : 0;
    if (o.tipe === 'market' && spreadPct > 1)
      out.push({ tipe: 'peringatan', teks: `Spread lebar (${spreadPct.toFixed(2)}%): market order berisiko slippage besar.`, kesalahan: 'Market order di saham kurang likuid membeli di harga terburuk.', mitigasi: 'Gunakan limit order di atau dekat harga bid/offer yang diinginkan.' });
    const depth = x.offer.slice(0, 5).reduce((a, l) => a + l.lot, 0);
    if (depth > 0 && o.lot / depth > 0.2)
      out.push({ tipe: 'bahaya', teks: `Order ${o.lot} lot = ${(o.lot / depth * 100).toFixed(0)}% kedalaman book 5 level. Harga akan bergerak.`, kesalahan: 'Order besar terhadap likuiditas menggerakkan harga melawan Anda.', mitigasi: 'Pecah order menjadi beberapa bagian dan beli bertahap (DCA).' });
    void hargaRef;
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
  if (x.kind !== 'saham') return { ok: false, pesan: 'Perdagangan simulasi tersedia untuk saham. Instrumen lain hanya untuk pengamatan.', catatan: [] };
  const pra = periksaPra(list, p, o);

  if (o.tipe === 'market') {
    const r = eksekusi(list, p, o.kode, o.sisi, o.lot, undefined, 'market', o.stop, o.target);
    if (!r.trade) return { ok: false, pesan: r.pesan, catatan: pra };
    const post = postCatatan(r.trade, x, o);
    r.trade.catatan = [...pra, ...post];
    return { ok: true, pesan: r.pesan, catatan: r.trade.catatan, trade: r.trade };
  }

  // limit / stop: eksekusi bila sudah memenuhi syarat, selain itu jadi order tertunda
  const harga = o.harga ?? 0;
  if (!(harga > 0)) return { ok: false, pesan: 'Harga limit/stop wajib diisi.', catatan: [] };
  const langsung = o.tipe === 'limit' ? (o.sisi === 'beli' ? x.harga <= harga : x.harga >= harga) : o.sisi === 'beli' ? x.harga >= harga : x.harga <= harga;
  if (langsung) {
    const r = eksekusi(list, p, o.kode, o.sisi, o.lot, o.sisi === 'beli' ? harga * 1.02 : harga * 0.98, `${o.tipe} langsung`, o.stop, o.target);
    if (r.trade) {
      r.trade.catatan = [...pra, ...postCatatan(r.trade, x, o)];
      return { ok: true, pesan: r.pesan, catatan: r.trade.catatan, trade: r.trade };
    }
  }
  const order: Order = { id: p.nextId++, kode: o.kode, sisi: o.sisi, lot: o.lot, tipe: o.tipe === 'limit' ? 'limit' : 'stop', harga, status: 'aktif', tick: x.candles.at(-1)?.t ?? 0, sumber: o.tipe };
  // stop loss/take profit terpasang sebagai pengaman untuk pembelian tertunda
  if (o.sisi === 'beli' && o.stop !== undefined) order.stop = o.stop;
  p.orders.unshift(order);
  return {
    ok: true,
    pesan: `Order ${o.tipe} ${o.sisi} ${o.lot} lot ${o.kode} @ ${rp(harga)} dipasang (tertunda).`,
    catatan: [...pra, { tipe: 'info', teks: 'Order tertunda: akan terisi bila harga mencapai level Anda.', mitigasi: 'Pantau order; batalkan bila tesis berubah.' }],
    order,
  };
}

function postCatatan(t: Trade, x: Instrument, o: InputOrder): Catatan[] {
  const out: Catatan[] = [];
  if (t.slipPct > 0.5)
    out.push({ tipe: 'peringatan', teks: `Slippage ${t.slipPct.toFixed(2)}% dari harga terbaik.`, kesalahan: 'Order menghabiskan kedalaman book dan menerima harga lebih buruk.', mitigasi: 'Gunakan limit order dan pecah order pada saham kurang likuid.' });
  if (t.sisi === 'beli') {
    if (o.stop !== undefined) out.push({ tipe: 'ok', teks: `Disiplin: stop loss dipasang di ${rp(o.stop)}.`, mitigasi: 'Biarkan stop bekerja; jangan dihapus saat harga turun.' });
    if (o.target !== undefined) out.push({ tipe: 'ok', teks: `Target jual dipasang di ${rp(o.target)}.`, mitigasi: 'Rencanakan kapan mengunci untung sebagian.' });
  } else if (t.realisasi !== undefined) {
    out.push({ tipe: t.realisasi >= 0 ? 'ok' : 'info', teks: `Realisasi ${t.realisasi >= 0 ? 'untung' : 'rugi'} ${rp(t.realisasi)} (setelah fee).`, kesalahan: t.realisasi < 0 ? 'Rugi sudah terkunci; sering kali karena stop loss tidak dipasang sejak awal.' : undefined, mitigasi: t.realisasi < 0 ? 'Catat di jurnal: sinyal apa yang salah dan aturan apa yang perlu ditambahkan.' : 'Catat alasan jual untuk evaluasi berikutnya.' });
  }
  void tickSize;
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
      r.trade.catatan = [{ tipe: 'info', teks: `Order tertunda terisi @ ${rp(r.trade.harga)}.`, mitigasi: 'Periksa ulang alokasi setelah order terisi.' }];
      fired.push(r.trade);
    }
  }
  for (const pos of Object.values(p.posisi)) {
    const x = list.find((i) => i.kode === pos.kode);
    if (!x) continue;
    if (pos.stop !== undefined && x.harga <= pos.stop) {
      const r = eksekusi(list, p, pos.kode, 'jual', pos.lot, undefined, 'stop loss');
      if (r.trade) {
        const rugi = r.trade.realisasi ?? 0;
        r.trade.catatan = [{ tipe: 'bahaya', teks: `Stop loss tereksekusi di ${rp(r.trade.harga)}. Rugi ${rp(rugi)}.`, kesalahan: 'Harga menembus batas kerugian yang sudah Anda tetapkan.', mitigasi: 'Ini tujuan stop loss: kerugian terbatas. Evaluasi tesis dan catat di jurnal.' }];
        fired.push(r.trade);
      }
    } else if (pos.target !== undefined && x.harga >= pos.target) {
      const r = eksekusi(list, p, pos.kode, 'jual', pos.lot, undefined, 'take profit');
      if (r.trade) {
        r.trade.catatan = [{ tipe: 'ok', teks: `Take profit tereksekusi di ${rp(r.trade.harga)}. Untung ${rp(r.trade.realisasi ?? 0)}.`, mitigasi: 'Disiplin target: untung dikunci sesuai rencana.' }];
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

export { metrik };

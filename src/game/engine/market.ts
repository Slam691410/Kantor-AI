// Simulasi pasar hidup: saham BEI fiktif, obligasi/SBN, reksa dana, komoditas, kripto, forex,
// indeks, sektor global, dan makro. Data SIMULASI untuk pembelajaran (bukan harga pasar nyata).
import { clamp, gauss, mulberry32 } from './rng';

export type SektorId = 'perbankan' | 'konsumen' | 'tambang' | 'properti' | 'teknologi' | 'energi' | 'kesehatan' | 'infrastruktur';
export const SEKTOR: Record<SektorId, string> = {
  perbankan: 'Perbankan',
  konsumen: 'Konsumsi',
  tambang: 'Pertambangan',
  properti: 'Properti',
  teknologi: 'Teknologi',
  energi: 'Energi',
  kesehatan: 'Kesehatan',
  infrastruktur: 'Infrastruktur & Telko',
};
export type Kind = 'saham' | 'obligasi' | 'reksa' | 'komoditas' | 'kripto' | 'forex' | 'indeks' | 'global' | 'makro';
export const KIND_LABEL: Record<Kind, string> = {
  saham: 'Saham',
  obligasi: 'Obligasi / SBN',
  reksa: 'Reksa Dana',
  komoditas: 'Komoditas',
  kripto: 'Kripto',
  forex: 'Forex',
  indeks: 'Indeks',
  global: 'Sektor Global',
  makro: 'Makro',
};
/** Instrumen yang bisa dibeli/dijual pemain. */
export const TRADABLE: Kind[] = ['saham', 'obligasi', 'reksa', 'komoditas', 'kripto', 'forex'];
export const isTradable = (x: { kind: Kind }) => TRADABLE.includes(x.kind);
const ORDER: Kind[] = ['makro', 'indeks', 'global', 'komoditas', 'kripto', 'forex', 'saham', 'obligasi', 'reksa'];

export interface Candle { t: number; o: number; h: number; l: number; c: number; v: number }
export interface Laporan {
  periode: string;
  pendapatan: number; // Rp miliar
  labaBersih: number; // Rp miliar
  asetLancar: number;
  asetTotal: number;
  liabilitasLancar: number;
  liabilitasTotal: number;
  ekuitas: number;
  arusKasOperasi: number;
  capex: number;
}
export interface BookLevel { harga: number; lot: number }
export interface Instrument {
  kode: string;
  nama: string;
  kind: Kind;
  sektor?: SektorId;
  unit: string; // satuan harga (Rp, USD, JPY, %, poin)
  satuanLot: string; // mis. "1 lot = 100 lembar"
  quote: 'IDR' | 'USD' | 'JPY'; // mata uang kuotasi
  mult: number; // unit dasar per lot
  desk: string;
  harga: number;
  buka: number;
  prevClose: number;
  hi: number;
  lo: number;
  volTotal: number;
  candles: Candle[];
  vol: number;
  beta: number;
  likuid: number;
  shock: number;
  anchor: number;
  volBase: number; // rata-rata kedalaman book (lot)
  tick: number;
  ret: number; // return periode terakhir
  shares?: number;
  dps?: number;
  laporan?: Laporan[];
  kupon?: number; // obligasi: kupon %
  dur?: number; // obligasi: durasi
  spread?: number; // obligasi: spread terhadap SBN10 (%)
  yld?: number; // obligasi: yield saat ini (%)
  bid: BookLevel[];
  offer: BookLevel[];
}
export interface MarketEvent {
  id: number;
  tick: number;
  judul: string;
  detail: string;
  dampak: string;
  kesalahan: string;
  mitigasi: string;
  tone: 'naik' | 'turun' | 'netral';
}

const MAX_CANDLES = 320;
const SHOCK_RATE = 0.07; // peluruhan guncangan per tick (efek total = pct)
// Skala volatilitas per tick: ~300 tick = 1 hari simulasi, sehingga rentang harian wajar.
const VOL_SCALE = 0.22;
const MAKRO_BASE: Record<string, number> = { BIRATE: 4.75, SBN10: 6.9 };

/** Fraksi harga BEI (aturan tick size) */
export function tickSize(p: number): number {
  if (p < 200) return 1;
  if (p < 500) return 2;
  if (p < 2000) return 5;
  if (p < 5000) return 10;
  return 25;
}
const roundTo = (v: number, t: number) => Math.round(v / t) * t;

/** Nilai rupiah per 1 unit harga (harga × unit per lot × kurs ke IDR). */
export function fxToIdr(list: Instrument[], x: Instrument): number {
  const get = (k: string) => list.find((i) => i.kode === k)?.harga ?? 1;
  if (x.quote === 'IDR') return 1;
  if (x.quote === 'USD') return get('USDIDR');
  if (x.quote === 'JPY') return get('USDIDR') / get('USDJPY');
  return 1;
}
/** Nilai rupiah untuk `lot` lot pada harga tertentu. */
export function nilaiLot(list: Instrument[], x: Instrument, harga: number, lot: number): number {
  return harga * lot * x.mult * fxToIdr(list, x);
}

// ---------- Data semesta ----------
interface SahamSeed {
  kode: string; nama: string; sektor: SektorId; harga: number; beta: number; vol: number; likuid: number;
  pe: number; roe: number; der: number; shares: number; dps: number;
}
const SAHAM: SahamSeed[] = [
  { kode: 'BNKM', nama: 'Bank Nusantara Makmur', sektor: 'perbankan', harga: 9200, beta: 1.0, vol: 0.0035, likuid: 1.0, pe: 11, roe: 0.19, der: 4.8, shares: 9000, dps: 420 },
  { kode: 'BKRS', nama: 'Bank Kreasi Sejahtera', sektor: 'perbankan', harga: 3400, beta: 1.1, vol: 0.0042, likuid: 0.85, pe: 9, roe: 0.16, der: 5.5, shares: 6200, dps: 130 },
  { kode: 'TLKP', nama: 'Telekomunikasi Pesisir', sektor: 'infrastruktur', harga: 4100, beta: 0.8, vol: 0.0030, likuid: 0.9, pe: 14, roe: 0.14, der: 1.1, shares: 4500, dps: 180 },
  { kode: 'MNUM', nama: 'Mineral Nusa Utama', sektor: 'tambang', harga: 1850, beta: 1.4, vol: 0.0060, likuid: 0.8, pe: 7, roe: 0.22, der: 0.9, shares: 7800, dps: 95 },
  { kode: 'BATB', nama: 'Batubara Tanjung Bara', sektor: 'tambang', harga: 2600, beta: 1.3, vol: 0.0055, likuid: 0.75, pe: 6, roe: 0.28, der: 0.6, shares: 3100, dps: 310 },
  { kode: 'NKLX', nama: 'Nikel Lestari Xtra', sektor: 'tambang', harga: 720, beta: 1.7, vol: 0.0090, likuid: 0.55, pe: 18, roe: 0.09, der: 1.6, shares: 12500, dps: 0 },
  { kode: 'PRPT', nama: 'Properti Pratama Tiga', sektor: 'properti', harga: 480, beta: 1.5, vol: 0.0075, likuid: 0.4, pe: 25, roe: 0.05, der: 1.9, shares: 4200, dps: 0 },
  { kode: 'SMDN', nama: 'Semen Medan Nusantara', sektor: 'infrastruktur', harga: 6100, beta: 1.0, vol: 0.0038, likuid: 0.8, pe: 16, roe: 0.12, der: 0.8, shares: 2200, dps: 260 },
  { kode: 'KNSM', nama: 'Konsumsi Nusa Makmur', sektor: 'konsumen', harga: 3150, beta: 0.6, vol: 0.0025, likuid: 0.9, pe: 19, roe: 0.24, der: 0.4, shares: 5600, dps: 150 },
  { kode: 'MIND', nama: 'Mie Indah', sektor: 'konsumen', harga: 1120, beta: 0.7, vol: 0.0032, likuid: 0.6, pe: 12, roe: 0.13, der: 0.7, shares: 1900, dps: 45 },
  { kode: 'TKNO', nama: 'Teknologi Nusantara Digital', sektor: 'teknologi', harga: 2250, beta: 1.6, vol: 0.0085, likuid: 0.7, pe: 45, roe: 0.07, der: 0.3, shares: 2800, dps: 0 },
  { kode: 'FRMA', nama: 'Farma Sehat', sektor: 'kesehatan', harga: 1560, beta: 0.7, vol: 0.0030, likuid: 0.7, pe: 22, roe: 0.15, der: 0.5, shares: 3600, dps: 40 },
  { kode: 'ENRG', nama: 'Energi Samudra', sektor: 'energi', harga: 880, beta: 1.2, vol: 0.0055, likuid: 0.5, pe: 8, roe: 0.18, der: 1.3, shares: 6800, dps: 35 },
];

interface Seed2 {
  kode: string; nama: string; kind: Kind; unit: string; satuanLot: string; quote: 'IDR' | 'USD' | 'JPY'; mult: number;
  harga: number; vol: number; beta: number; tick: number; likuid: number; volBase: number; desk: string;
  sektor?: SektorId; kupon?: number; dur?: number; spread?: number;
}
const NON_SAHAM: Seed2[] = [
  // Indeks & sektor global (pengamatan)
  { kode: 'IHSG', nama: 'Indeks Harga Saham Gabungan (sim)', kind: 'indeks', unit: 'poin', satuanLot: '-', quote: 'IDR', mult: 1, harga: 7200, vol: 0.0016, beta: 1, tick: 0.01, likuid: 1, volBase: 0, desk: 'Cermin pasar saham Indonesia (tertimbang kapitalisasi).' },
  { kode: 'IDX80', nama: 'Indeks 80 Saham Likuid (sim)', kind: 'indeks', unit: 'poin', satuanLot: '-', quote: 'IDR', mult: 1, harga: 980, vol: 0.0018, beta: 1, tick: 0.01, likuid: 1, volBase: 0, desk: '80 saham paling likuid dan berkapitalisasi besar.' },
  { kode: 'G-TEK', nama: 'Sektor Teknologi Global', kind: 'global', sektor: 'teknologi', unit: 'poin', satuanLot: '-', quote: 'IDR', mult: 1, harga: 1200, vol: 0.0075, beta: 1.2, tick: 0.01, likuid: 1, volBase: 0, desk: 'Perusahaan teknologi besar dunia; sensitif suku bunga dan sentimen AI.' },
  { kode: 'G-ENG', nama: 'Sektor Energi Global', kind: 'global', sektor: 'energi', unit: 'poin', satuanLot: '-', quote: 'IDR', mult: 1, harga: 540, vol: 0.005, beta: 0.9, tick: 0.01, likuid: 1, volBase: 0, desk: 'Produsen minyak dan gas; mengikuti harga Brent.' },
  { kode: 'G-BANK', nama: 'Sektor Perbankan Global', kind: 'global', sektor: 'perbankan', unit: 'poin', satuanLot: '-', quote: 'IDR', mult: 1, harga: 310, vol: 0.0045, beta: 1.0, tick: 0.01, likuid: 1, volBase: 0, desk: 'Bank global; sensitif kurva imbal hasil dan kredit.' },
  { kode: 'G-CONS', nama: 'Sektor Konsumen Global', kind: 'global', sektor: 'konsumen', unit: 'poin', satuanLot: '-', quote: 'IDR', mult: 1, harga: 760, vol: 0.0028, beta: 0.6, tick: 0.01, likuid: 1, volBase: 0, desk: 'Barang konsumsi defensif global.' },
  { kode: 'G-HEALTH', nama: 'Sektor Kesehatan Global', kind: 'global', sektor: 'kesehatan', unit: 'poin', satuanLot: '-', quote: 'IDR', mult: 1, harga: 1480, vol: 0.003, beta: 0.5, tick: 0.01, likuid: 1, volBase: 0, desk: 'Farmasi dan alat kesehatan; cenderung defensif.' },
  { kode: 'SPX-SIM', nama: 'Indeks Saham AS (sim)', kind: 'global', unit: 'poin', satuanLot: '-', quote: 'IDR', mult: 1, harga: 5800, vol: 0.004, beta: 1, tick: 0.01, likuid: 1, volBase: 0, desk: 'Acuan saham Amerika Serikat.' },
  // Komoditas
  { kode: 'XAU', nama: 'Emas (XAU, USD per ons)', kind: 'komoditas', unit: 'USD', satuanLot: '1 lot = 0,1 ons', quote: 'USD', mult: 0.1, harga: 2400, vol: 0.004, beta: 0, tick: 0.5, likuid: 0.95, volBase: 300, desk: 'Aset lindung nilai; cenderung naik saat risiko global meningkat.' },
  { kode: 'BRENT', nama: 'Minyak Brent (USD per barel)', kind: 'komoditas', unit: 'USD', satuanLot: '1 lot = 1 barel', quote: 'USD', mult: 1, harga: 80, vol: 0.011, beta: 0, tick: 0.05, likuid: 0.9, volBase: 300, desk: 'Acuan minyak mentah; memengaruhi sektor energi.' },
  { kode: 'COAL', nama: 'Batu Bara (USD per ton)', kind: 'komoditas', unit: 'USD', satuanLot: '1 lot = 10 ton', quote: 'USD', mult: 10, harga: 130, vol: 0.012, beta: 0, tick: 0.05, likuid: 0.85, volBase: 200, desk: 'Komoditas energi; sensitif permintaan Asia.' },
  { kode: 'NICKEL', nama: 'Nikel (USD per ton)', kind: 'komoditas', unit: 'USD', satuanLot: '1 lot = 0,1 ton', quote: 'USD', mult: 0.1, harga: 16000, vol: 0.013, beta: 0, tick: 5, likuid: 0.8, volBase: 200, desk: 'Bahan baku baterai; sangat volatil.' },
  // Kripto
  { kode: 'BTC', nama: 'Bitcoin (USD)', kind: 'kripto', unit: 'USD', satuanLot: '1 lot = 0,01 BTC', quote: 'USD', mult: 0.01, harga: 90000, vol: 0.018, beta: 0, tick: 1, likuid: 0.9, volBase: 200, desk: 'Aset kripto: volatilitas sangat tinggi, diperdagangkan 24 jam.' },
  { kode: 'ETH', nama: 'Ethereum (USD)', kind: 'kripto', unit: 'USD', satuanLot: '1 lot = 0,1 ETH', quote: 'USD', mult: 0.1, harga: 3500, vol: 0.02, beta: 0, tick: 0.5, likuid: 0.85, volBase: 200, desk: 'Platform kontrak pintar; volatilitas tinggi.' },
  { kode: 'SOL', nama: 'Solana (USD)', kind: 'kripto', unit: 'USD', satuanLot: '1 lot = 1 SOL', quote: 'USD', mult: 1, harga: 150, vol: 0.024, beta: 0, tick: 0.05, likuid: 0.7, volBase: 300, desk: 'Jaringan kripto berkecepatan tinggi; risiko sangat besar.' },
  // Forex (spot, tanpa leverage)
  { kode: 'USDIDR', nama: 'Kurs USD/IDR', kind: 'forex', unit: 'Rp', satuanLot: '1 lot = 1.000 USD', quote: 'IDR', mult: 1000, harga: 16200, vol: 0.0017, beta: 0, tick: 1, likuid: 1, volBase: 300, desk: 'Nilai rupiah per dolar AS.' },
  { kode: 'EURUSD', nama: 'EUR/USD', kind: 'forex', unit: 'USD', satuanLot: '1 lot = 1.000 EUR', quote: 'USD', mult: 1000, harga: 1.085, vol: 0.0008, beta: 0, tick: 0.0001, likuid: 1, volBase: 300, desk: 'Pasangan mata uang paling likuid: euro terhadap dolar.' },
  { kode: 'GBPUSD', nama: 'GBP/USD', kind: 'forex', unit: 'USD', satuanLot: '1 lot = 1.000 GBP', quote: 'USD', mult: 1000, harga: 1.27, vol: 0.0009, beta: 0, tick: 0.0001, likuid: 0.95, volBase: 250, desk: 'Poundsterling terhadap dolar; sensitif data inflasi Inggris.' },
  { kode: 'AUDUSD', nama: 'AUD/USD', kind: 'forex', unit: 'USD', satuanLot: '1 lot = 1.000 AUD', quote: 'USD', mult: 1000, harga: 0.66, vol: 0.0009, beta: 0, tick: 0.0001, likuid: 0.9, volBase: 250, desk: 'Dolar Australia; sensitif harga komoditas.' },
  { kode: 'USDJPY', nama: 'USD/JPY', kind: 'forex', unit: 'JPY', satuanLot: '1 lot = 1.000 USD', quote: 'JPY', mult: 1000, harga: 150.5, vol: 0.0009, beta: 0, tick: 0.01, likuid: 0.95, volBase: 250, desk: 'Dolar terhadap yen; sensitif kebijakan Bank of Japan & Fed.' },
  // Obligasi / SBN (harga % par; yield = SBN10 + spread)
  { kode: 'SBN-ST2', nama: 'SBN ST (tenor 2 tahun)', kind: 'obligasi', unit: '% par', satuanLot: '1 lot = Rp10 juta nominal', quote: 'IDR', mult: 100000, harga: 100, vol: 0.0006, beta: 0, tick: 0.05, likuid: 0.8, volBase: 60, desk: 'Surat berharga negara tenor pendek; durasi rendah, sensitif kecil terhadap bunga.', kupon: 6.0, dur: 1.9, spread: -1.0 },
  { kode: 'SBN-FR10', nama: 'SBN FR (tenor 10 tahun)', kind: 'obligasi', unit: '% par', satuanLot: '1 lot = Rp10 juta nominal', quote: 'IDR', mult: 100000, harga: 100, vol: 0.0009, beta: 0, tick: 0.05, likuid: 0.8, volBase: 60, desk: 'SBN tenor panjang; durasi tinggi, harga sangat sensitif terhadap kenaikan yield.', kupon: 6.9, dur: 7.4, spread: 0 },
  { kode: 'SBN-SR', nama: 'Sukuk Ritel SR (tenor 5 tahun)', kind: 'obligasi', unit: '% par', satuanLot: '1 lot = Rp10 juta nominal', quote: 'IDR', mult: 100000, harga: 100, vol: 0.0007, beta: 0, tick: 0.05, likuid: 0.8, volBase: 60, desk: 'Sukuk negara ritel dengan kupon tetap; cocok untuk investor ritel.', kupon: 6.5, dur: 3.9, spread: -0.4 },
  { kode: 'OBL-TLKP', nama: 'Obligasi TLKP (rating AAA)', kind: 'obligasi', unit: '% par', satuanLot: '1 lot = Rp10 juta nominal', quote: 'IDR', mult: 100000, harga: 100, vol: 0.0008, beta: 0, tick: 0.05, likuid: 0.6, volBase: 40, desk: 'Obligasi korporasi peringkat tinggi; spread di atas SBN.', kupon: 8.9, dur: 3.2, spread: 0.8 },
  { kode: 'OBL-PRPT', nama: 'Obligasi PRPT (rating BBB)', kind: 'obligasi', unit: '% par', satuanLot: '1 lot = Rp10 juta nominal', quote: 'IDR', mult: 100000, harga: 100, vol: 0.0014, beta: 0, tick: 0.05, likuid: 0.4, volBase: 25, desk: 'Obligasi korporasi peringkat menengah; imbal hasil tinggi, risiko gagal bayar lebih besar.', kupon: 10.5, dur: 2.6, spread: 2.6 },
  // Reksa dana (NAB per unit, satu lot = 1.000 unit)
  { kode: 'RD-PU', nama: 'RD Pasar Uang', kind: 'reksa', unit: 'Rp/unit', satuanLot: '1 lot = 1.000 unit', quote: 'IDR', mult: 1000, harga: 1250, vol: 0.00002, beta: 0, tick: 0.1, likuid: 1, volBase: 200, desk: 'Reksa dana pasar uang: risiko rendah, NAB bergerak pelan.' },
  { kode: 'RD-SAHAM', nama: 'RD Saham Indonesia', kind: 'reksa', unit: 'Rp/unit', satuanLot: '1 lot = 1.000 unit', quote: 'IDR', mult: 1000, harga: 2100, vol: 0.001, beta: 1.0, tick: 0.5, likuid: 0.9, volBase: 150, desk: 'Reksa dana saham: mengikuti IHSG dengan biaya pengelolaan tahunan.' },
  { kode: 'RD-CAMPURAN', nama: 'RD Campuran', kind: 'reksa', unit: 'Rp/unit', satuanLot: '1 lot = 1.000 unit', quote: 'IDR', mult: 1000, harga: 1480, vol: 0.0006, beta: 0.5, tick: 0.5, likuid: 0.9, volBase: 150, desk: 'Campuran saham dan obligasi: keseimbangan risiko dan imbal hasil.' },
  // Makro (pengamatan)
  { kode: 'BIRATE', nama: 'BI-Rate (%)', kind: 'makro', unit: '%', satuanLot: '-', quote: 'IDR', mult: 1, harga: 4.75, vol: 0, beta: 0, tick: 0.01, likuid: 1, volBase: 0, desk: 'Suku bunga acuan Bank Indonesia.' },
  { kode: 'SBN10', nama: 'Imbal Hasil SBN 10 Tahun (%)', kind: 'makro', unit: '%', satuanLot: '-', quote: 'IDR', mult: 1, harga: 6.9, vol: 0, beta: 0, tick: 0.01, likuid: 1, volBase: 0, desk: 'Yield acuan obligasi pemerintah tenor 10 tahun; naik = harga obligasi turun.' },
];

// ---------- Laporan keuangan ----------
function quarterLabel(idx: number): string {
  const q = (idx % 4) + 1;
  const y = 2025 + Math.floor(idx / 4);
  return `TW${q} ${y}`;
}

function buatLaporanAwal(rnd: () => number, s: SahamSeed, harga: number, n: number, lastIdx: number): Laporan[] {
  const eps = harga / s.pe;
  const laba4 = (eps * s.shares) / 1000; // Rp miliar setahun
  const lq = laba4 / 4;
  const ekuitas0 = laba4 / s.roe;
  const liab0 = ekuitas0 * s.der;
  const out: Laporan[] = [];
  for (let i = 0; i < n; i++) {
    const idx = lastIdx - (n - 1 - i);
    const g = 1 + (i - n / 2) * 0.015;
    const noise = () => 1 + gauss(rnd) * 0.06;
    const laba = lq * g * noise();
    const npm = 0.08 + rnd() * 0.17;
    const pend = laba / npm;
    const ekuitas = ekuitas0 * (1 + (i - n / 2) * 0.01);
    const liab = liab0 * noise();
    const aset = ekuitas + liab;
    out.push({
      periode: quarterLabel(idx),
      pendapatan: Math.round(pend),
      labaBersih: Math.round(laba),
      asetLancar: Math.round(aset * (0.3 + rnd() * 0.3)),
      asetTotal: Math.round(aset),
      liabilitasLancar: Math.round(liab * (0.25 + rnd() * 0.3)),
      liabilitasTotal: Math.round(liab),
      ekuitas: Math.round(ekuitas),
      arusKasOperasi: Math.round(laba * (0.7 + rnd() * 0.6)),
      capex: Math.round(laba * (0.1 + rnd() * 0.3)),
    });
  }
  return out;
}

// ---------- Metrik turunan ----------
export interface Metrik {
  eps: number; bvps: number; pe: number; pb: number; roe: number; roa: number; der: number; cr: number;
  npm: number; fcf: number; dy: number; mcapT: number;
}
export function metrik(x: Instrument): Metrik | null {
  const L = x.laporan;
  if (!L || L.length < 4 || !x.shares) return null;
  const last = L[L.length - 1];
  const l4 = L.slice(-4);
  const sum = (f: (r: Laporan) => number) => l4.reduce((a, r) => a + f(r), 0);
  const laba4 = sum((r) => r.labaBersih);
  const pend4 = sum((r) => r.pendapatan);
  const sh = x.shares;
  const eps = (laba4 * 1000) / sh;
  const bvps = (last.ekuitas * 1000) / sh;
  return {
    eps,
    bvps,
    pe: eps > 0 ? x.harga / eps : NaN,
    pb: bvps > 0 ? x.harga / bvps : NaN,
    roe: laba4 / last.ekuitas,
    roa: laba4 / last.asetTotal,
    der: last.liabilitasTotal / last.ekuitas,
    cr: last.asetLancar / last.liabilitasLancar,
    npm: laba4 / pend4,
    fcf: sum((r) => r.arusKasOperasi) - sum((r) => r.capex),
    dy: (x.dps ?? 0) / x.harga,
    mcapT: (x.harga * sh) / 1e6,
  };
}

// ---------- Engine pasar ----------
export interface Snapshot {
  tick: number;
  hariKe: number;
  instrumen: Instrument[];
  events: MarketEvent[];
  sektorIdx: Record<SektorId, number>;
}

type Tone = MarketEvent['tone'];
interface Tpl {
  run: (m: Market) => { judul: string; detail: string; dampak: string; kesalahan: string; mitigasi: string; tone: Tone };
}

const TEMPLATES: Tpl[] = [
  {
    run: (m) => {
      m.shockSektor('properti', -0.012);
      m.shockSektor('perbankan', -0.004);
      m.shockKode('USDIDR', 0.004);
      m.shockKode('OBL-PRPT', -0.01);
      m.setMakro('BIRATE', 0.25);
      m.setMakro('SBN10', 0.2);
      return {
        judul: 'Bank Indonesia menaikkan BI-Rate 25 bps',
        detail: 'Suku bunga acuan naik. Yield SBN ikut naik, harga obligasi lama turun, KPR makin mahal.',
        dampak: 'Properti dan obligasi berdurasi panjang tertekan; rupiah cenderung melemah.',
        kesalahan: 'Membeli obligasi berdurasi panjang atau properti tanpa mempertimbangkan kenaikan bunga.',
        mitigasi: 'Pendekkan durasi obligasi dan kurangi porsi sektor sensitif bunga saat bunga naik.',
        tone: 'turun',
      };
    },
  },
  {
    run: (m) => {
      m.shockKode('NICKEL', 0.07);
      m.shockSektor('tambang', 0.015);
      return {
        judul: 'Harga nikel global melonjak 7%',
        detail: 'Permintaan baterai kendaraan listrik mendorong harga nikel.',
        dampak: 'Emiten nikel naik; kenaikan komoditas yang tajam sering berbalik.',
        kesalahan: 'Mengejar saham atau kontrak komoditas setelah kenaikan besar (FOMO).',
        mitigasi: 'Tunggu pullback ke MA20 dan pasang stop loss sebelum membeli.',
        tone: 'naik',
      };
    },
  },
  {
    run: (m) => {
      m.shockSektor('teknologi', -0.02);
      m.shockKode('SPX-SIM', -0.02);
      m.shockKode('G-TEK', -0.025);
      m.shockKode('XAU', 0.03);
      m.shockKode('BTC', -0.05);
      m.shockKode('ETH', -0.06);
      m.shockKode('SOL', -0.08);
      return {
        judul: 'Risk-off global: saham AS & kripto turun, emas naik',
        detail: 'Investor global mengurangi risiko. Aset aman seperti emas dan obligasi pemerintah diburu.',
        dampak: 'Saham growth dan kripto turun tajam; emas dan SBN sering menguat.',
        kesalahan: 'Menambah posisi aset berisiko saat sentimen global memburuk.',
        mitigasi: 'Pastikan diversifikasi lintas kelas aset dan simpan porsi aman sebelum krisis.',
        tone: 'turun',
      };
    },
  },
  {
    run: (m) => {
      m.shockKode('COAL', -0.06);
      m.shockSektor('tambang', -0.02);
      return {
        judul: 'Harga batu bara turun karena permintaan Asia melemah',
        detail: 'Pembeli utama mengurangi impor. Margin emiten batu bara tertekan.',
        dampak: 'Emiten batu bara dan energi melemah; pendapatan siklikal menurun.',
        kesalahan: 'Menganggap laba tinggi tahun lalu akan berulang selamanya.',
        mitigasi: 'Analisis saham siklikal dengan laba normal (rata-rata siklus), bukan laba puncak.',
        tone: 'turun',
      };
    },
  },
  {
    run: (m) => {
      m.shockKode('USDIDR', 0.01);
      m.shockSektor('konsumen', -0.008);
      return {
        judul: 'Rupiah melemah ke level baru terhadap USD',
        detail: 'Kurs melemah. Perusahaan dengan bahan baku impor dan utang USD tertekan.',
        dampak: 'Konsumen berbahan impor tertekan; aset berdenominasi USD naik nilainya dalam rupiah.',
        kesalahan: 'Mengabaikan risiko kurs pada perusahaan berutang USD.',
        mitigasi: 'Periksa eksposur kurs dan rasio utang USD perusahaan sebelum membeli.',
        tone: 'netral',
      };
    },
  },
  {
    run: (m) => {
      const s = m.randomSaham();
      m.shockKode(s.kode, 0.035);
      return {
        judul: `${s.kode}: pengumuman dividen tunai`,
        detail: 'Perusahaan mengumumkan dividen tunai di atas perkiraan analis.',
        dampak: 'Harga cenderung naik; ingat tanggal cum dan ex dividen.',
        kesalahan: 'Membeli hanya karena dividen, tanpa memeriksa payout ratio dan keberlanjutan.',
        mitigasi: 'Cek apakah dividen didukung arus kas bebas (FCF), bukan utang.',
        tone: 'naik',
      };
    },
  },
  {
    run: (m) => {
      const s = m.randomSaham();
      m.shockKode(s.kode, -0.07);
      return {
        judul: `${s.kode}: arus kas operasi negatif, piutang menumpuk`,
        detail: 'Laba membaik di atas kertas, tetapi kas operasi kosong dan piutang naik tajam.',
        dampak: 'Harga turun karena investor membaca kualitas laba yang buruk.',
        kesalahan: 'Hanya melihat laba bersih tanpa memeriksa arus kas.',
        mitigasi: 'Bandingkan laba bersih dengan arus kas operasi dan FCF setiap kuartal.',
        tone: 'turun',
      };
    },
  },
  {
    run: (m) => {
      const s = m.randomSaham();
      m.shockKode(s.kode, 0.06);
      m.pendingShock(s.kode, -0.075, 40);
      return {
        judul: `${s.kode} viral di media sosial tanpa berita fundamental`,
        detail: 'Ajakan beli bertebaran di grup chat. Volume melonjak, berita fundamental nihil.',
        dampak: 'Kenaikan semu yang sering berbalik tajam setelah euforia reda.',
        kesalahan: 'Ikut membeli karena takut ketinggalan (FOMO) dan herd behavior.',
        mitigasi: 'Tunggu data fundamental dan konfirmasi volume; jangan beli di puncak euforia.',
        tone: 'netral',
      };
    },
  },
  {
    run: (m) => {
      m.shockSektor('kesehatan', 0.018);
      m.shockKode('G-HEALTH', 0.015);
      return {
        judul: 'Sektor kesehatan mendapat kontrak pengadaan baru',
        detail: 'Permintaan obat dan alat kesehatan meningkat dari program pemerintah.',
        dampak: 'Sektor kesehatan menguat; cenderung defensif saat ekonomi melambat.',
        kesalahan: 'Mengira sektor defensif bebas risiko sama sekali.',
        mitigasi: 'Tetap cek valuasi (P/E) dan kualitas laba, meski sektornya defensif.',
        tone: 'naik',
      };
    },
  },
  {
    run: (m) => {
      m.shockKode('BTC', 0.07);
      m.shockKode('ETH', 0.08);
      m.shockKode('SOL', 0.09);
      return {
        judul: 'Euforia kripto: kabar produk ETF baru beredar',
        detail: 'Harapan arus dana baru membuat kripto melonjak dalam hitungan jam.',
        dampak: 'Kripto naik tajam; koreksi besar sering menyusul setelah euforia.',
        kesalahan: 'Membeli kripto di puncak euforia karena takut ketinggalan.',
        mitigasi: 'Batasi kripto maksimal 5–10% portofolio dan gunakan stop loss lebar.',
        tone: 'naik',
      };
    },
  },
  {
    run: (m) => {
      m.shockKode('BTC', -0.1);
      m.shockKode('ETH', -0.12);
      m.shockKode('SOL', -0.14);
      return {
        judul: 'Regulator memperketat aturan perdagangan kripto',
        detail: 'Aturan baru menekan minat beli. Likuidasi berantai terjadi di bursa kripto.',
        dampak: 'Kripto turun tajam dalam waktu singkat; spread melebar.',
        kesalahan: 'Membiarkan posisi kripto tanpa stop loss saat berita buruk datang.',
        mitigasi: 'Pasang stop loss dan simpan dana darurat di luar aset kripto.',
        tone: 'turun',
      };
    },
  },
  {
    run: (m) => {
      m.shockKode('EURUSD', -0.006);
      m.shockKode('GBPUSD', -0.005);
      m.shockKode('AUDUSD', -0.007);
      m.shockKode('USDJPY', 0.008);
      m.shockKode('USDIDR', 0.004);
      return {
        judul: 'The Fed menahan suku bunga; dolar AS menguat',
        detail: 'Dolar menguat terhadap mayoritas mata uang utama karena sinyal suku bunga tinggi lebih lama.',
        dampak: 'EUR/USD, GBP/USD, dan AUD/USD melemah; USD/JPY dan USD/IDR menguat.',
        kesalahan: 'Membeli pasangan mata uang tanpa memahami arah kebijakan dua bank sentral.',
        mitigasi: 'Bandingkan kebijakan moneter kedua negara sebelum mengambil posisi forex.',
        tone: 'netral',
      };
    },
  },
  {
    run: (m) => {
      m.shockKode('USDJPY', -0.02);
      m.shockKode('EURUSD', 0.004);
      return {
        judul: 'Bank sentral Jepang menaikkan suku bunga; yen menguat',
        detail: 'Selisih bunga yen menyempit. Pelaku carry trade menutup posisi.',
        dampak: 'USD/JPY turun tajam dalam waktu singkat; posisi jual yen bisa rugi besar.',
        kesalahan: 'Mengambil posisi carry trade besar tanpa memantau perubahan kebijakan bank sentral.',
        mitigasi: 'Pasang stop loss pada pasangan forex dan batasi ukuran lot.',
        tone: 'turun',
      };
    },
  },
  {
    run: (m) => {
      m.shockKode('OBL-TLKP', 0.005);
      m.shockKode('OBL-PRPT', -0.02);
      return {
        judul: 'Peringkat obligasi PRPT diturunkan satu tingkat',
        detail: 'Lembaga pemeringkat menilai arus kas emiten melemah. Yield obligasi PRPT naik.',
        dampak: 'Harga obligasi berisiko turun; investor minta imbal hasil lebih tinggi.',
        kesalahan: 'Membeli obligasi hanya karena kupon tinggi tanpa memeriksa rating.',
        mitigasi: 'Pilih rating tinggi (idA ke atas) untuk porsi besar; cek rating secara berkala.',
        tone: 'turun',
      };
    },
  },
  {
    run: (m) => {
      m.setMakro('SBN10', -0.25);
      m.setMakro('BIRATE', -0.25);
      return {
        judul: 'Lelang SBN laris; imbal hasil 10 tahun turun',
        detail: 'Permintaan obligasi negara kuat. Yield turun, harga SBN naik.',
        dampak: 'Obligasi berdurasi panjang menguat; deposito berpotensi menurun bunganya.',
        kesalahan: 'Mengunci dana di tenor panjang saat bunga sedang turun tanpa rencana likuiditas.',
        mitigasi: 'Sesuaikan tenor dengan kebutuhan dana; bunga bisa berbalik arah.',
        tone: 'naik',
      };
    },
  },
  {
    run: (m) => {
      m.shockKode('RD-SAHAM', 0.0);
      m.shockSektor('perbankan', 0.01);
      m.shockKode('BNKM', 0.02);
      return {
        judul: 'Dana kelolaan reksa dana saham mencatat arus masuk',
        detail: 'Investor ritel menambah dana ke reksa dana saham. Saham bank besar jadi incaran.',
        dampak: 'Reksa dana saham mengikuti IHSG; NAB naik bila saham-saham besar menguat.',
        kesalahan: 'Mengira reksa dana saham bebas risiko karena dikelola manajer investasi.',
        mitigasi: 'Baca fact sheet: komposisi, biaya, dan risiko sebelum membeli reksa dana.',
        tone: 'netral',
      };
    },
  },
];

export class Market {
  rnd: () => number;
  tick = 0;
  list: Instrument[] = [];
  map = new Map<string, Instrument>();
  events: MarketEvent[] = [];
  private ordered: Instrument[] = [];
  private sektorF = {} as Record<SektorId, number>;
  private mf = 0;
  private glob = 0;
  private evId = 0;
  private delayed: Array<{ at: number; kode: string; pct: number }> = [];

  constructor(seed = 20261212) {
    this.rnd = mulberry32(seed);
    for (const s of SEKTOR_IDS) this.sektorF[s] = 0;
    this.build();
    for (let i = 0; i < 260; i++) this.step(true);
    this.events = [];
  }

  get(kode: string): Instrument | undefined {
    return this.map.get(kode);
  }

  randomSaham(): Instrument {
    const saham = this.list.filter((x) => x.kind === 'saham');
    return saham[Math.floor(this.rnd() * saham.length)];
  }

  private build() {
    const add = (x: Instrument) => {
      this.list.push(x);
      this.map.set(x.kode, x);
    };
    const base = (p: Partial<Instrument> & Pick<Instrument, 'kode' | 'nama' | 'kind' | 'harga'>): Instrument =>
      ({
        unit: 'Rp', satuanLot: '-', quote: 'IDR', mult: 1, desk: '', buka: p.harga, prevClose: p.harga, hi: p.harga, lo: p.harga,
        volTotal: 0, candles: [], vol: 0, beta: 0, likuid: 1, shock: 0, anchor: p.harga, volBase: 0, tick: 0.01, ret: 0,
        bid: [], offer: [], ...p,
      }) as Instrument;

    for (const s of SAHAM) {
      const laporan = buatLaporanAwal(this.rnd, s, s.harga, 8, 7);
      add(base({
        kode: s.kode, nama: s.nama, kind: 'saham', sektor: s.sektor, unit: 'Rp', satuanLot: '1 lot = 100 lembar',
        desk: `Emiten sektor ${SEKTOR[s.sektor]} (fiktif, simulasi).`, harga: s.harga, vol: s.vol * VOL_SCALE, beta: s.beta,
        likuid: s.likuid, mult: 100, volBase: Math.round(20000 * s.likuid), tick: tickSize(s.harga),
        shares: s.shares, dps: s.dps, laporan,
      }));
    }
    for (const g of NON_SAHAM) {
      add(base({
        kode: g.kode, nama: g.nama, kind: g.kind, sektor: g.sektor, unit: g.unit, satuanLot: g.satuanLot, quote: g.quote,
        mult: g.mult, desk: g.desk, harga: g.harga, vol: g.vol * (g.kind === 'makro' ? 0 : VOL_SCALE), beta: g.beta,
        likuid: g.likuid, volBase: g.volBase, tick: g.tick, kupon: g.kupon, dur: g.dur, spread: g.spread,
      }));
    }
    // Obligasi: yield awal = SBN10 + spread; harga = 100 + (kupon − yield) × durasi
    const sbn10 = this.get('SBN10')!.harga;
    for (const x of this.list.filter((i) => i.kind === 'obligasi')) {
      x.yld = sbn10 + (x.spread ?? 0);
      x.harga = Math.round((100 + ((x.kupon ?? 0) - x.yld) * (x.dur ?? 0)) * 20) / 20;
      x.buka = x.prevClose = x.hi = x.lo = x.anchor = x.harga;
    }
    this.ordered = [...this.list].sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind));
    for (const x of this.list) this.computeBook(x);
  }

  shockSektor(s: SektorId, pct: number) {
    this.sektorF[s] += pct * (1 - 0.96);
  }
  /** Guncangan berita: total efek kumulatif = pct (peluruhan 7% per tick). */
  shockKode(kode: string, pct: number) {
    const x = this.map.get(kode);
    if (x) x.shock += pct * SHOCK_RATE;
  }
  pendingShock(kode: string, pct: number, delay: number) {
    this.delayed.push({ at: this.tick + delay, kode, pct });
  }
  setMakro(kode: string, delta: number) {
    const x = this.map.get(kode);
    if (x) x.harga = clamp(x.harga + delta, 0, 30);
  }

  /** Indeks sektor saham = rata-rata perubahan harga vs pembukaan sesi. */
  sektorIdx(): Record<SektorId, number> {
    const out = {} as Record<SektorId, number>;
    for (const s of SEKTOR_IDS) {
      const xs = this.list.filter((x) => x.kind === 'saham' && x.sektor === s);
      out[s] = xs.length ? xs.reduce((a, x) => a + (x.harga / x.buka - 1), 0) / xs.length : 0;
    }
    return out;
  }

  step(warm = false) {
    const r = this.rnd;
    this.tick++;
    this.mf = gauss(r) * 0.0005;
    this.glob = gauss(r) * 0.0007;
    for (const s of SEKTOR_IDS) this.sektorF[s] = this.sektorF[s] * 0.96 + gauss(r) * 0.00002;

    this.delayed = this.delayed.filter((d) => {
      if (d.at <= this.tick) {
        this.shockKode(d.kode, d.pct);
        return false;
      }
      return true;
    });

    const newDay = this.tick % 300 === 0;
    for (const x of this.ordered) this.stepInst(x, newDay);
    if (!warm) {
      if (r() < 0.07) this.spawnEvent();
      if (r() < 0.02) this.releaseReport();
    }
  }

  private stepInst(x: Instrument, newDay: boolean) {
    const r = this.rnd;
    if (newDay) {
      x.prevClose = x.harga;
      x.buka = x.harga;
      x.hi = x.harga;
      x.lo = x.harga;
    }
    const prev = x.harga;
    let ret = 0;
    switch (x.kind) {
      case 'saham':
        ret = x.beta * this.mf + this.sektorF[x.sektor!] + x.beta * 0.3 * this.glob + gauss(r) * x.vol + x.shock - 0.004 * Math.log(x.harga / x.anchor);
        break;
      case 'indeks':
        ret = this.mf + gauss(r) * x.vol * 0.6 + x.shock - 0.003 * Math.log(x.harga / x.anchor);
        break;
      case 'global':
        ret = x.beta * this.glob + gauss(r) * x.vol + x.shock + (x.sektor ? this.sektorF[x.sektor] * 0.8 : 0) - 0.004 * Math.log(x.harga / x.anchor);
        break;
      case 'komoditas':
      case 'kripto':
        ret = gauss(r) * x.vol + x.shock - 0.003 * Math.log(x.harga / x.anchor) + (x.kind === 'kripto' ? 0.0001 : 0);
        break;
      case 'forex': {
        const kappa = x.kode === 'USDIDR' ? 0.004 : 0.002;
        ret = gauss(r) * x.vol + x.shock - kappa * Math.log(x.harga / x.anchor);
        break;
      }
      case 'makro': {
        const base = MAKRO_BASE[x.kode] ?? x.harga;
        x.harga = clamp(x.harga + (base - x.harga) * 0.002 + gauss(r) * 0.01 + x.shock * 0.3, 0, 30);
        x.shock *= 0.93;
        this.pushCandle(x, prev, Math.abs(gauss(r)) * 0.01, 0, 0);
        x.ret = 0;
        return;
      }
      case 'obligasi': {
        // yield mengikuti SBN10 + spread (mean reversion), harga = 100 + (kupon − yield) × durasi
        const target = this.get('SBN10')!.harga + (x.spread ?? 0);
        const y = x.yld ?? target;
        x.yld = y + (target - y) * 0.02 + gauss(r) * 0.004 + x.shock * 0.3;
        x.shock *= 0.93;
        x.harga = Math.round((100 + ((x.kupon ?? 0) - x.yld) * (x.dur ?? 0)) * 20) / 20;
        ret = x.harga / prev - 1;
        x.ret = ret;
        this.pushCandle(x, prev, Math.abs(gauss(r)) * x.vol * 0.5, Math.abs(gauss(r)) * x.vol * 0.5, Math.round(x.volBase * (0.5 + r())));
        this.computeBook(x);
        return;
      }
      case 'reksa': {
        // NAB = return IHSG × beta + bagian obligasi + drift kecil + noise
        const ihsg = this.get('IHSG')?.ret ?? 0;
        const bonds = this.list.filter((i) => i.kind === 'obligasi');
        const bondRet = bonds.reduce((a, b) => a + b.ret, 0) / Math.max(1, bonds.length);
        const w = x.kode === 'RD-CAMPURAN' ? 0.5 : 0;
        const drift = x.kode === 'RD-PU' ? 0.00002 : 0;
        ret = x.beta * ihsg + w * bondRet + drift + gauss(r) * x.vol + x.shock;
        x.shock *= 0.93;
        x.harga = Math.round(prev * (1 + ret) * 10) / 10;
        break;
      }
    }
    if (x.kind !== 'reksa') x.shock *= 0.93;
    let p = prev * (1 + ret);
    if (x.kind === 'saham') {
      const t = tickSize(p);
      p = Math.max(t, roundTo(p, t));
    } else if (x.kind !== 'reksa') {
      p = Number((roundTo(p, x.tick)).toFixed(6));
    }
    if (x.kind !== 'reksa') x.harga = p;
    x.ret = x.harga / prev - 1;
    const wick = Math.abs(gauss(r)) * x.vol * 0.5;
    const wickLo = Math.abs(gauss(r)) * x.vol * 0.5;
    const vol = x.volBase > 0 ? Math.round(x.volBase * (0.5 + r()) * (1 + Math.abs(x.ret) * 80)) : 0;
    this.pushCandle(x, prev, wick, wickLo, vol);
    this.computeBook(x);
  }

  private pushCandle(x: Instrument, o: number, wickHi: number, wickLo: number, v: number) {
    const c = x.harga;
    let h = Math.max(o, c) * (1 + wickHi);
    let l = Math.min(o, c) * (1 - wickLo);
    if (x.kind === 'saham') {
      const t = tickSize(c);
      h = roundTo(h, t);
      l = Math.max(t, roundTo(l, t));
    } else {
      h = Number(h.toFixed(6));
      l = Number(l.toFixed(6));
    }
    x.candles.push({ t: this.tick, o, h, l, c, v });
    if (x.candles.length > MAX_CANDLES) x.candles.splice(0, x.candles.length - MAX_CANDLES);
    x.hi = Math.max(x.hi, h);
    x.lo = Math.min(x.lo, l);
    x.volTotal += v;
  }

  /** Order book 5 level bid & offer. Spread melebar pada instrumen kurang likuid. */
  private computeBook(x: Instrument) {
    if (x.kind === 'makro') {
      x.bid = [];
      x.offer = [];
      return;
    }
    const t = x.kind === 'saham' ? tickSize(x.harga) : x.tick;
    const spreadTicks = 1 + Math.round((1 - x.likuid) * 6);
    const bestOffer = roundTo(x.harga + Math.ceil(spreadTicks / 2) * t, t);
    const bestBid = bestOffer - spreadTicks * t;
    const fix = (v: number) => Number(v.toFixed(6));
    x.offer = [];
    x.bid = [];
    for (let i = 0; i < 5; i++) {
      const depth = x.volBase > 0 ? Math.max(1, Math.round(x.volBase * 0.04 * (0.4 + this.rnd()) * (1 - i * 0.15))) : 1;
      x.offer.push({ harga: fix(bestOffer + i * t), lot: depth });
      x.bid.push({ harga: fix(bestBid - i * t), lot: depth });
    }
  }

  /** Simulasi eksekusi market order terhadap order book. Mengurangi kedalaman book. */
  fill(kode: string, sisi: 'beli' | 'jual', lot: number, batas?: number): { lot: number; avg: number; slipPct: number; sisa: number } {
    const x = this.map.get(kode);
    if (!x || !x.offer.length) return { lot: 0, avg: 0, slipPct: 0, sisa: lot };
    const levels = sisi === 'beli' ? x.offer : x.bid;
    const ref = levels[0].harga;
    let sisa = lot;
    let cost = 0;
    let got = 0;
    for (const lv of levels) {
      if (sisa <= 0) break;
      if (batas !== undefined && (sisi === 'beli' ? lv.harga > batas : lv.harga < batas)) break;
      const take = Math.min(sisa, lv.lot);
      lv.lot -= take;
      sisa -= take;
      got += take;
      cost += take * lv.harga;
    }
    if (sisa > 0 && batas === undefined && got > 0) {
      const last = levels[levels.length - 1].harga;
      const worse = sisi === 'beli' ? last * 1.01 : last * 0.99;
      cost += sisa * worse;
      got += sisa;
      sisa = 0;
    }
    if (got === 0) return { lot: 0, avg: 0, slipPct: 0, sisa };
    const avg = cost / got;
    return { lot: got, avg, slipPct: Math.abs(avg / ref - 1) * 100, sisa };
  }

  // ---------- Peristiwa & laporan ----------
  private spawnEvent() {
    const tpl = TEMPLATES[Math.floor(this.rnd() * TEMPLATES.length)];
    const info = tpl.run(this);
    this.evId++;
    this.events.unshift({ id: this.evId, tick: this.tick, ...info });
    if (this.events.length > 40) this.events.length = 40;
  }

  private releaseReport() {
    const s = this.randomSaham();
    if (!s.laporan || !s.shares) return;
    const last = s.laporan[s.laporan.length - 1];
    const m = /TW(\d) (\d{4})/.exec(last.periode);
    const lastIdx = m ? (Number(m[2]) - 2025) * 4 + Number(m[1]) - 1 : 7;
    const seed = SAHAM.find((z) => z.kode === s.kode)!;
    const next = buatLaporanAwal(this.rnd, { ...seed, pe: seed.pe, shares: s.shares, dps: s.dps ?? 0 }, s.harga, 1, lastIdx + 1)[0];
    const yoy = next.labaBersih / last.labaBersih - 1;
    s.laporan.push(next);
    if (s.laporan.length > 16) s.laporan.shift();
    this.evId++;
    this.events.unshift({
      id: this.evId,
      tick: this.tick,
      judul: `Laporan keuangan ${s.kode} ${next.periode} dirilis`,
      detail: `Laba bersih Rp${next.labaBersih} miliar (${yoy >= 0 ? '+' : ''}${(yoy * 100).toFixed(1)}% vs kuartal sebelumnya). Arus kas operasi Rp${next.arusKasOperasi} miliar.`,
      dampak: yoy >= 0 ? 'Laba membaik; P/E otomatis berubah mengikuti harga dan EPS terbaru.' : 'Laba menurun; cek apakah penurunan bersifat sementara.',
      kesalahan: 'Bereaksi hanya pada angka laba tanpa membaca arus kas dan utang.',
      mitigasi: 'Baca ketiga laporan (laba rugi, neraca, arus kas) sebelum mengambil keputusan.',
      tone: yoy >= 0 ? 'naik' : 'turun',
    });
  }

  snapshot(): Snapshot {
    return {
      tick: this.tick,
      hariKe: Math.floor(this.tick / 300) + 1,
      instrumen: this.list,
      events: this.events,
      sektorIdx: this.sektorIdx(),
    };
  }
}

const SEKTOR_IDS = Object.keys(SEKTOR) as SektorId[];
export { SEKTOR_IDS };

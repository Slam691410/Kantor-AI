// Simulasi pasar hidup: saham BEI fiktif, indeks, sektor & komoditas global, kurs, makro.
// Catatan: data adalah SIMULASI untuk pembelajaran (bukan harga pasar nyata).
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
export type Kind = 'saham' | 'indeks' | 'global' | 'komoditas' | 'kripto' | 'kurs' | 'makro';
export const KIND_LABEL: Record<Kind, string> = {
  saham: 'Saham',
  indeks: 'Indeks',
  global: 'Sektor/Indeks Global',
  komoditas: 'Komoditas',
  kripto: 'Kripto',
  kurs: 'Kurs',
  makro: 'Makro',
};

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
  unit: string;
  desk: string;
  harga: number;
  buka: number;
  prevClose: number;
  hi: number;
  lo: number;
  volTotal: number;
  candles: Candle[];
  vol: number; // volatilitas per tick
  beta: number;
  likuid: number; // 0..1
  shock: number;
  anchor: number; // harga acuan untuk mean reversion
  volBase: number; // rata-rata lot per tick
  tick: number; // fraksi harga (saham: aturan BEI)
  shares?: number; // juta lembar
  dps?: number; // dividen per saham tahunan (Rp)
  laporan?: Laporan[];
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
// Skala volatilitas per tick: ~300 tick = 1 hari simulasi, sehingga rentang harian wajar (±1–5%).
const VOL_SCALE = 0.4;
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

// ---------- Data semesta ----------
interface SahamSeed {
  kode: string;
  nama: string;
  sektor: SektorId;
  harga: number;
  beta: number;
  vol: number;
  likuid: number;
  pe: number;
  roe: number;
  der: number;
  shares: number; // juta lembar
  dps: number;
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

interface GlobalSeed { kode: string; nama: string; kind: Kind; sektor?: SektorId; unit: string; harga: number; vol: number; beta: number; desk: string; likuid?: number }
const GLOBAL: GlobalSeed[] = [
  { kode: 'IHSG', nama: 'Indeks Harga Saham Gabungan (sim)', kind: 'indeks', unit: 'poin', harga: 7200, vol: 0.0016, beta: 1, desk: 'Cermin pasar saham Indonesia (tertimbang kapitalisasi).' },
  { kode: 'IDX80', nama: 'Indeks 80 Saham Likuid (sim)', kind: 'indeks', unit: 'poin', harga: 980, vol: 0.0018, beta: 1, desk: '80 saham paling likuid & besar.' },
  { kode: 'G-TEK', nama: 'Sektor Teknologi Global', kind: 'global', sektor: 'teknologi', unit: 'poin', harga: 1200, vol: 0.0075, beta: 1.2, desk: 'Perusahaan teknologi besar dunia; sensitif suku bunga dan sentimen AI.' },
  { kode: 'G-ENG', nama: 'Sektor Energi Global', kind: 'global', sektor: 'energi', unit: 'poin', harga: 540, vol: 0.0050, beta: 0.9, desk: 'Produsen minyak & gas; mengikuti harga Brent.' },
  { kode: 'G-BANK', nama: 'Sektor Perbankan Global', kind: 'global', sektor: 'perbankan', unit: 'poin', harga: 310, vol: 0.0045, beta: 1.0, desk: 'Bank global; sensitif kurva imbal hasil dan kredit.' },
  { kode: 'G-CONS', nama: 'Sektor Konsumen Global', kind: 'global', sektor: 'konsumen', unit: 'poin', harga: 760, vol: 0.0028, beta: 0.6, desk: 'Barang konsumsi defensif global.' },
  { kode: 'G-HEALTH', nama: 'Sektor Kesehatan Global', kind: 'global', sektor: 'kesehatan', unit: 'poin', harga: 1480, vol: 0.0030, beta: 0.5, desk: 'Farmasi & alat kesehatan; cenderung defensif.' },
  { kode: 'SPX-SIM', nama: 'Indeks Saham AS (sim)', kind: 'global', unit: 'poin', harga: 5800, vol: 0.0040, beta: 1, desk: 'Acuan saham Amerika Serikat.' },
  { kode: 'XAU', nama: 'Emas (USD per ons)', kind: 'komoditas', unit: 'USD', harga: 2400, vol: 0.0040, beta: 0, desk: 'Aset lindung nilai; naik saat risiko global meningkat.' },
  { kode: 'BRENT', nama: 'Minyak Brent (USD per barel)', kind: 'komoditas', unit: 'USD', harga: 80, vol: 0.0110, beta: 0, desk: 'Acuan minyak mentah; memengaruhi sektor energi.' },
  { kode: 'COAL', nama: 'Batu Bara (USD per ton)', kind: 'komoditas', unit: 'USD', harga: 130, vol: 0.0120, beta: 0, desk: 'Komoditas energi; sensitif permintaan Asia.' },
  { kode: 'NICKEL', nama: 'Nikel (USD per ton)', kind: 'komoditas', unit: 'USD', harga: 16000, vol: 0.0130, beta: 0, desk: 'Bahan baku baterai; sangat volatil.' },
  { kode: 'BTC', nama: 'Bitcoin (USD)', kind: 'kripto', unit: 'USD', harga: 90000, vol: 0.0180, beta: 0, desk: 'Aset kripto: volatilitas sangat tinggi.' },
  { kode: 'USDIDR', nama: 'Kurs USD/IDR', kind: 'kurs', unit: 'Rp', harga: 16200, vol: 0.0007, beta: 0, desk: 'Nilai rupiah per dolar AS.' },
  { kode: 'BIRATE', nama: 'BI-Rate (%)', kind: 'makro', unit: '%', harga: 4.75, vol: 0, beta: 0, desk: 'Suku bunga acuan Bank Indonesia.' },
  { kode: 'SBN10', nama: 'Imbal Hasil SBN 10 Tahun (%)', kind: 'makro', unit: '%', harga: 6.9, vol: 0, beta: 0, desk: 'Yield obligasi pemerintah tenor 10 tahun; naik = harga obligasi turun.' },
];

export const SEKTOR_IDS = Object.keys(SEKTOR) as SektorId[];

// ---------- Laporan keuangan ----------
function quarterLabel(idx: number): string {
  // idx 0 = TW1 2025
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
    const g = 1 + (i - n / 2) * 0.015; // tren pelan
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

// ---------- Metrik turunan (dihitung dari harga & laporan terbaru) ----------
export interface Metrik {
  eps: number;
  bvps: number;
  pe: number;
  pb: number;
  roe: number;
  roa: number;
  der: number;
  cr: number;
  npm: number;
  fcf: number; // Rp miliar
  dy: number; // dividend yield (fraksi)
  mcapT: number; // kapitalisasi pasar, Rp triliun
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
      m.setMakro('BIRATE', 0.25);
      return {
        judul: 'Bank Indonesia menaikkan BI-Rate 25 bps',
        detail: 'Suku bunga acuan naik. Biaya pinjaman naik, permintaan KPR melemah.',
        dampak: 'Properti dan obligasi berdurasi panjang tertekan; rupiah cenderung melemah.',
        kesalahan: 'Membeli properti atau obligasi lama tanpa mempertimbangkan kenaikan bunga.',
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
        dampak: 'Emiten nikel naik; tetapi harga komoditas yang melonjak sering berbalik.',
        kesalahan: 'Mengejar saham tambang setelah kenaikan besar (FOMO).',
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
      m.shockKode('XAU', 0.015);
      return {
        judul: 'Risk-off global: saham AS & teknologi turun, emas naik',
        detail: 'Investor global mengurangi risiko. Aset aman seperti emas diburu.',
        dampak: 'Saham growth turun tajam; emas dan obligasi pemerintah sering menguat.',
        kesalahan: 'Menambah posisi saham teknologi saat sentimen global memburuk.',
        mitigasi: 'Pastikan diversifikasi dan simpan porsi aset defensif sebelum krisis.',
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
];

export class Market {
  rnd: () => number;
  tick = 0;
  list: Instrument[] = [];
  map = new Map<string, Instrument>();
  events: MarketEvent[] = [];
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
    for (const s of SAHAM) {
      const laporan = buatLaporanAwal(this.rnd, s, s.harga, 8, 7);
      const x: Instrument = {
        kode: s.kode,
        nama: s.nama,
        kind: 'saham',
        sektor: s.sektor,
        unit: 'Rp',
        desk: `Emiten sektor ${SEKTOR[s.sektor]} (fiktif, simulasi).`,
        harga: s.harga,
        buka: s.harga,
        prevClose: s.harga,
        hi: s.harga,
        lo: s.harga,
        volTotal: 0,
        candles: [],
        vol: s.vol * VOL_SCALE,
        beta: s.beta,
        likuid: s.likuid,
        shock: 0,
        anchor: s.harga,
        volBase: Math.round(20000 * s.likuid),
        tick: tickSize(s.harga),
        shares: s.shares,
        dps: s.dps,
        laporan,
        bid: [],
        offer: [],
      };
      add(x);
    }
    for (const g of GLOBAL) {
      add({
        kode: g.kode,
        nama: g.nama,
        kind: g.kind,
        sektor: g.sektor,
        unit: g.unit,
        desk: g.desk,
        harga: g.harga,
        buka: g.harga,
        prevClose: g.harga,
        hi: g.harga,
        lo: g.harga,
        volTotal: 0,
        candles: [],
        vol: g.vol * VOL_SCALE,
        beta: g.beta,
        likuid: g.likuid ?? 1,
        shock: 0,
        anchor: g.harga,
        volBase: 0,
        tick: g.kind === 'makro' ? 0.01 : g.harga * 0.0005,
        bid: [],
        offer: [],
      });
    }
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

  /** Indeks sektor = rata-rata perubahan harga saham di sektor tsb (%) vs harga pembukaan sesi. */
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
    this.mf = gauss(r) * 0.0008;
    this.glob = gauss(r) * 0.0014;
    for (const s of SEKTOR_IDS) this.sektorF[s] = this.sektorF[s] * 0.96 + gauss(r) * 0.00008;

    this.delayed = this.delayed.filter((d) => {
      if (d.at <= this.tick) {
        this.shockKode(d.kode, d.pct);
        return false;
      }
      return true;
    });

    const newDay = this.tick % 300 === 0;
    for (const x of this.list) this.stepInst(x, newDay);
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
        ret = x.beta * this.mf + this.sektorF[x.sektor!] + x.beta * 0.3 * this.glob + gauss(r) * x.vol + x.shock - 0.0008 * Math.log(x.harga / x.anchor);
        break;
      case 'indeks':
        ret = this.mf + gauss(r) * x.vol * 0.6 + x.shock - 0.0005 * Math.log(x.harga / x.anchor);
        break;
      case 'global':
        ret = x.beta * this.glob + gauss(r) * x.vol + x.shock + (x.sektor ? this.sektorF[x.sektor] * 0.8 : 0) - 0.001 * Math.log(x.harga / x.anchor);
        break;
      case 'komoditas':
      case 'kripto':
      case 'kurs':
        ret = gauss(r) * x.vol + x.shock - (x.kind === 'kurs' ? 0.004 : 0.0008) * Math.log(x.harga / x.anchor) + (x.kind === 'kripto' ? 0.0001 : 0);
        break;
      case 'makro': {
        // yield & suku bunga: kembali ke level acuan, dipengaruhi guncangan
        const base = MAKRO_BASE[x.kode] ?? x.harga;
        x.harga = clamp(x.harga + (base - x.harga) * 0.002 + gauss(r) * 0.01 + x.shock * 0.3, 0, 30);
        x.shock *= 0.93;
        this.pushCandle(x, prev, Math.abs(gauss(r)) * 0.01, 0, 0);
        return;
      }
    }
    x.shock *= 0.93;
    let p = prev * (1 + ret);
    if (x.kind === 'saham') {
      const t = tickSize(p);
      p = Math.max(t, roundTo(p, t));
    } else {
      p = Math.round(p * 10000) / 10000;
    }
    x.harga = p;
    const wick = Math.abs(gauss(r)) * x.vol * 0.5;
    const wickLo = Math.abs(gauss(r)) * x.vol * 0.5;
    const vol = x.kind === 'saham' || x.kind === 'indeks'
      ? Math.round(x.volBase * (0.5 + r()) * (1 + Math.abs(ret) * 80))
      : Math.round(1000 * (0.5 + r()) * (1 + Math.abs(ret) * 60));
    this.pushCandle(x, prev, wick, wickLo, vol, ret);
    this.computeBook(x);
  }

  private pushCandle(x: Instrument, o: number, wickHi: number, wickLo: number, v: number, _ret = 0) {
    const c = x.harga;
    let h = Math.max(o, c) * (1 + wickHi);
    let l = Math.min(o, c) * (1 - wickLo);
    if (x.kind === 'saham') {
      const t = tickSize(c);
      h = roundTo(h, t);
      l = Math.max(t, roundTo(l, t));
    }
    x.candles.push({ t: this.tick, o, h, l, c, v });
    if (x.candles.length > MAX_CANDLES) x.candles.splice(0, x.candles.length - MAX_CANDLES);
    x.hi = Math.max(x.hi, h);
    x.lo = Math.min(x.lo, l);
    x.volTotal += v;
  }

  /** Order book 5 level bid & offer. Spread melebar pada saham kurang likuid. */
  private computeBook(x: Instrument) {
    const t = x.tick;
    if (x.kind !== 'saham' && x.kind !== 'indeks' && x.kind !== 'komoditas' && x.kind !== 'kripto' && x.kind !== 'kurs' && x.kind !== 'global') {
      x.bid = [];
      x.offer = [];
      return;
    }
    const spreadTicks = 1 + Math.round((1 - x.likuid) * 6);
    const bestOffer = roundTo(x.harga + Math.ceil(spreadTicks / 2) * t, t);
    const bestBid = bestOffer - spreadTicks * t;
    x.offer = [];
    x.bid = [];
    for (let i = 0; i < 5; i++) {
      const depth = Math.max(1, Math.round(x.volBase * 0.04 * (0.4 + this.rnd()) * (1 - i * 0.15)));
      const lotDepth = x.kind === 'saham' ? depth : Math.max(1, Math.round(depth / 10));
      x.offer.push({ harga: Math.round((bestOffer + i * t) * 10000) / 10000, lot: lotDepth });
      x.bid.push({ harga: Math.round((bestBid - i * t) * 10000) / 10000, lot: lotDepth });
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
      // kedalaman habis: sisa diisi dengan harga memburuk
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
    if (!s.laporan) return;
    const last = s.laporan[s.laporan.length - 1];
    const lastIdx = (() => {
      const m = /TW(\d) (\d{4})/.exec(last.periode);
      return m ? (Number(m[2]) - 2025) * 4 + Number(m[1]) - 1 : 7;
    })();
    const next = buatLaporanAwal(this.rnd, { kode: s.kode, nama: s.nama, sektor: s.sektor!, harga: s.harga, beta: s.beta, vol: s.vol, likuid: s.likuid, pe: s.harga / (metrik(s)?.eps || 1), roe: 0.12, der: 1, shares: s.shares!, dps: s.dps! }, s.harga, 1, lastIdx + 1)[0];
    const yoy = next.labaBersih / last.labaBersih - 1;
    s.laporan.push(next);
    if (s.laporan.length > 16) s.laporan.shift();
    this.evId++;
    this.events.unshift({
      id: this.evId,
      tick: this.tick,
      judul: `Laporan keuangan ${s.kode} ${next.periode} dirilis`,
      detail: `Laba bersih Rp${next.labaBersih} miliar (${yoy >= 0 ? '+' : ''}${(yoy * 100).toFixed(1)}% vs kuartal sebelumnya). Arus kas operasi Rp${next.arusKasOperasi} miliar.`,
      dampak: yoy >= 0 ? 'Laba membaik; P/E otomatis berubah mengikuti harga & EPS terbaru.' : 'Laba menurun; cek apakah penurunan bersifat sementara.',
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

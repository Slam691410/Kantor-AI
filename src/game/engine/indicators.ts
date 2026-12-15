// Indikator teknikal murni (tanpa state) untuk grafik dan penilaian keputusan.
import type { Candle } from './market';

export function sma(v: number[], n: number): Array<number | null> {
  const out: Array<number | null> = [];
  let sum = 0;
  for (let i = 0; i < v.length; i++) {
    sum += v[i];
    if (i >= n) sum -= v[i - n];
    out.push(i >= n - 1 ? sum / n : null);
  }
  return out;
}

export function ema(v: number[], n: number): number[] {
  const k = 2 / (n + 1);
  const out: number[] = [];
  let prev = v[0] ?? 0;
  for (let i = 0; i < v.length; i++) {
    prev = i === 0 ? v[0] : v[i] * k + prev * (1 - k);
    out.push(prev);
  }
  return out;
}

export function rsi(v: number[], n = 14): Array<number | null> {
  const out: Array<number | null> = Array(v.length).fill(null);
  if (v.length <= n) return out;
  let gain = 0;
  let loss = 0;
  for (let i = 1; i <= n; i++) {
    const d = v[i] - v[i - 1];
    if (d >= 0) gain += d;
    else loss -= d;
  }
  gain /= n;
  loss /= n;
  out[n] = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
  for (let i = n + 1; i < v.length; i++) {
    const d = v[i] - v[i - 1];
    gain = (gain * (n - 1) + Math.max(d, 0)) / n;
    loss = (loss * (n - 1) + Math.max(-d, 0)) / n;
    out[i] = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
  }
  return out;
}

export function macd(v: number[]) {
  const f = ema(v, 12);
  const s = ema(v, 26);
  const line = v.map((_, i) => f[i] - s[i]);
  const signal = ema(line, 9);
  const hist = line.map((x, i) => x - signal[i]);
  return { line, signal, hist };
}

export function bollinger(v: number[], n = 20, k = 2) {
  const mid = sma(v, n);
  const up: Array<number | null> = [];
  const lo: Array<number | null> = [];
  for (let i = 0; i < v.length; i++) {
    const m = mid[i];
    if (m === null) {
      up.push(null);
      lo.push(null);
      continue;
    }
    let s = 0;
    for (let j = i - n + 1; j <= i; j++) s += (v[j] - m) ** 2;
    const sd = Math.sqrt(s / n);
    up.push(m + k * sd);
    lo.push(m - k * sd);
  }
  return { mid, up, lo };
}

export function stochastic(c: Candle[], n = 14, d = 3) {
  const kArr: Array<number | null> = [];
  for (let i = 0; i < c.length; i++) {
    if (i < n - 1) {
      kArr.push(null);
      continue;
    }
    const win = c.slice(i - n + 1, i + 1);
    const hi = Math.max(...win.map((x) => x.h));
    const lo = Math.min(...win.map((x) => x.l));
    kArr.push(hi === lo ? 50 : ((c[i].c - lo) / (hi - lo)) * 100);
  }
  const dArr = sma(kArr.map((x) => x ?? 0), d).map((x, i) => (kArr[i] === null ? null : x));
  return { k: kArr, d: dArr };
}

export function obv(c: Candle[]): number[] {
  const out: number[] = [];
  let acc = 0;
  for (let i = 0; i < c.length; i++) {
    if (i > 0) {
      if (c[i].c > c[i - 1].c) acc += c[i].v;
      else if (c[i].c < c[i - 1].c) acc -= c[i].v;
    }
    out.push(acc);
  }
  return out;
}

export interface PolaCandle {
  nama: string;
  arti: string;
  tipe: 'bullish' | 'bearish' | 'netral';
}

/** Deteksi pola candlestick pada 2 candle terakhir. */
export function deteksiPola(c: Candle[]): PolaCandle[] {
  if (c.length < 3) return [];
  const x = c[c.length - 1];
  const p = c[c.length - 2];
  const range = Math.max(x.h - x.l, 1e-9);
  const body = Math.abs(x.c - x.o);
  const upper = x.h - Math.max(x.o, x.c);
  const lower = Math.min(x.o, x.c) - x.l;
  const out: PolaCandle[] = [];
  const turunSebelumnya = c[c.length - 4]?.c > x.c;
  if (body / range <= 0.1) out.push({ nama: 'Doji', arti: 'Ketidakpastian: pembeli dan penjual seimbang. Tunggu konfirmasi.', tipe: 'netral' });
  if (body / range >= 0.9) out.push({ nama: x.c > x.o ? 'Marubozu hijau' : 'Marubozu merah', arti: 'Dorongan kuat satu arah dalam periode ini.', tipe: x.c > x.o ? 'bullish' : 'bearish' });
  if (body / range <= 0.35 && lower >= body * 2 && upper <= body * 0.5 && turunSebelumnya)
    out.push({ nama: 'Hammer', arti: 'Setelah turun, sumbu bawah panjang: penolakan harga rendah. Potensi naik bila dikonfirmasi.', tipe: 'bullish' });
  if (body / range <= 0.35 && upper >= body * 2 && lower <= body * 0.5 && !turunSebelumnya)
    out.push({ nama: 'Shooting star', arti: 'Setelah naik, sumbu atas panjang: penolakan harga tinggi. Potensi turun bila dikonfirmasi.', tipe: 'bearish' });
  const pBody = Math.abs(p.c - p.o);
  if (p.c < p.o && x.c > x.o && x.o <= p.c && x.c >= p.o && body > pBody)
    out.push({ nama: 'Bullish engulfing', arti: 'Candle hijau menelan candle merah sebelumnya: pembeli mengambil alih.', tipe: 'bullish' });
  if (p.c > p.o && x.c < x.o && x.o >= p.c && x.c <= p.o && body > pBody)
    out.push({ nama: 'Bearish engulfing', arti: 'Candle merah menelan candle hijau sebelumnya: penjual mengambil alih.', tipe: 'bearish' });
  return out;
}

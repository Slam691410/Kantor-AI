import type React from 'react';
import { useMemo } from 'react';
import type { Candle } from '../engine/market';
import { bollinger, macd, obv, rsi, sma, stochastic } from '../engine/indicators';

export type SubPanel = 'volume' | 'rsi' | 'macd' | 'stoch' | 'obv';

const W = 820;
const H = 330;
const PAD_L = 62;
const PAD_R = 10;
const PRICE_TOP = 8;
const PRICE_H = 210;
const SUB_TOP = 236;
const SUB_H = 84;
const VISIBLE = 100;

const fmt = (v: number) => (Math.abs(v) >= 1000 ? Math.round(v).toLocaleString('id-ID') : v.toLocaleString('id-ID', { maximumFractionDigits: 2 }));

export function CandleChart({ candles, showMA, showBB, sub }: { candles: Candle[]; showMA: boolean; showBB: boolean; sub: SubPanel }) {
  const g = useMemo(() => {
    const start = Math.max(0, candles.length - VISIBLE);
    const vis = candles.slice(start);
    const closes = candles.map((c) => c.c);
    const ma20 = sma(closes, 20).slice(start);
    const ma50 = sma(closes, 50).slice(start);
    const bb = bollinger(closes, 20, 2);
    const bbUp = bb.up.slice(start);
    const bbLo = bb.lo.slice(start);
    let hi = Math.max(...vis.map((c) => c.h));
    let lo = Math.min(...vis.map((c) => c.l));
    if (showBB) {
      for (const v of [...bbUp, ...bbLo]) if (v !== null) {
        hi = Math.max(hi, v);
        lo = Math.min(lo, v);
      }
    }
    const pad = (hi - lo) * 0.05 || 1;
    hi += pad;
    lo -= pad;
    return { vis, start, closes, ma20, ma50, bbUp, bbLo, hi, lo, bb, macdD: macd(closes), rsiD: rsi(closes, 14), stD: stochastic(candles, 14, 3), obvD: obv(candles).slice(start), volumes: vis.map((c) => c.v) };
  }, [candles, showBB]);

  const n = g.vis.length || 1;
  const plotW = W - PAD_L - PAD_R;
  const xOf = (i: number) => PAD_L + (i + 0.5) * (plotW / n);
  const bodyW = Math.max(2, (plotW / n) * 0.62);
  const yOf = (p: number) => PRICE_TOP + ((g.hi - p) / (g.hi - g.lo)) * PRICE_H;
  const line = (vals: Array<number | null>, y: (v: number) => number, off = 0) => {
    let d = '';
    vals.forEach((v, i) => {
      if (v === null || v === undefined) return;
      d += `${d ? 'L' : 'M'}${(xOf(i) + off).toFixed(1)} ${y(v).toFixed(1)} `;
    });
    return d;
  };

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => g.hi - f * (g.hi - g.lo));

  // skala sub-panel
  let subEl: React.ReactNode = null;
  const subY = (v: number, min: number, max: number) => SUB_TOP + SUB_H - ((v - min) / (max - min || 1)) * SUB_H;
  if (sub === 'volume') {
    const mx = Math.max(...g.volumes, 1);
    subEl = (
      <>
        {g.vis.map((c, i) => (
          <rect key={i} x={xOf(i) - bodyW / 2} width={bodyW} y={subY(c.v, 0, mx)} height={SUB_TOP + SUB_H - subY(c.v, 0, mx)} fill={c.c >= c.o ? '#34d39988' : '#f8717188'} />
        ))}
        <text x={6} y={SUB_TOP + 12} className="fill-[#9fb0d0]" fontSize="11">Volume (lot)</text>
      </>
    );
  } else if (sub === 'rsi') {
    const r = g.rsiD.slice(g.start);
    subEl = (
      <>
        <line x1={PAD_L} x2={W - PAD_R} y1={subY(70, 0, 100)} y2={subY(70, 0, 100)} stroke="#f87171" strokeDasharray="4 4" />
        <line x1={PAD_L} x2={W - PAD_R} y1={subY(30, 0, 100)} y2={subY(30, 0, 100)} stroke="#34d399" strokeDasharray="4 4" />
        <path d={line(r, (v) => subY(v, 0, 100))} fill="none" stroke="#fbbf24" strokeWidth="1.6" />
        <text x={6} y={SUB_TOP + 12} className="fill-[#9fb0d0]" fontSize="11">RSI(14) · 70 jenuh beli · 30 jenuh jual</text>
      </>
    );
  } else if (sub === 'macd') {
    const m = g.macdD;
    const hist = m.hist.slice(g.start);
    const mx = Math.max(...hist.map(Math.abs), 1e-9) * 1.1;
    const mid = SUB_TOP + SUB_H / 2;
    subEl = (
      <>
        {hist.map((v, i) => (
          <rect key={i} x={xOf(i) - bodyW / 2} width={bodyW} y={v >= 0 ? mid - (v / mx) * (SUB_H / 2) : mid} height={Math.abs(v / mx) * (SUB_H / 2)} fill={v >= 0 ? '#34d39999' : '#f8717199'} />
        ))}
        <path d={line(m.line.slice(g.start), (v) => mid - (v / mx) * (SUB_H / 2))} fill="none" stroke="#38bdf8" strokeWidth="1.4" />
        <path d={line(m.signal.slice(g.start), (v) => mid - (v / mx) * (SUB_H / 2))} fill="none" stroke="#fb923c" strokeWidth="1.4" />
        <text x={6} y={SUB_TOP + 12} className="fill-[#9fb0d0]" fontSize="11">MACD(12,26,9) · biru: MACD · oranye: sinyal</text>
      </>
    );
  } else if (sub === 'stoch') {
    const k = g.stD.k.slice(g.start);
    const d = g.stD.d.slice(g.start);
    subEl = (
      <>
        <line x1={PAD_L} x2={W - PAD_R} y1={subY(80, 0, 100)} y2={subY(80, 0, 100)} stroke="#f87171" strokeDasharray="4 4" />
        <line x1={PAD_L} x2={W - PAD_R} y1={subY(20, 0, 100)} y2={subY(20, 0, 100)} stroke="#34d399" strokeDasharray="4 4" />
        <path d={line(k, (v) => subY(v, 0, 100))} fill="none" stroke="#38bdf8" strokeWidth="1.4" />
        <path d={line(d, (v) => subY(v, 0, 100))} fill="none" stroke="#fb923c" strokeWidth="1.4" />
        <text x={6} y={SUB_TOP + 12} className="fill-[#9fb0d0]" fontSize="11">Stochastic(14,3) · %K biru · %D oranye</text>
      </>
    );
  } else if (sub === 'obv') {
    const o = g.obvD;
    const mn = Math.min(...o);
    const mx = Math.max(...o);
    subEl = (
      <>
        <path d={line(o, (v) => subY(v, mn, mx))} fill="none" stroke="#a78bfa" strokeWidth="1.6" />
        <text x={6} y={SUB_TOP + 12} className="fill-[#9fb0d0]" fontSize="11">OBV (On-Balance Volume)</text>
      </>
    );
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto rounded-lg bg-[#07101f] border border-[#22365c]" role="img" aria-label="Grafik candlestick">
      {yTicks.map((p, i) => (
        <g key={i}>
          <line x1={PAD_L} x2={W - PAD_R} y1={yOf(p)} y2={yOf(p)} stroke="#1c2b48" />
          <text x={PAD_L - 6} y={yOf(p) + 4} textAnchor="end" fontSize="10" className="fill-[#9fb0d0]">
            {fmt(p)}
          </text>
        </g>
      ))}
      {showBB && (
        <>
          <path d={line(g.bbUp, yOf)} fill="none" stroke="#64748b" strokeDasharray="3 3" />
          <path d={line(g.bbLo, yOf)} fill="none" stroke="#64748b" strokeDasharray="3 3" />
        </>
      )}
      {showMA && (
        <>
          <path d={line(g.ma20, yOf)} fill="none" stroke="#38bdf8" strokeWidth="1.4" />
          <path d={line(g.ma50, yOf)} fill="none" stroke="#fb923c" strokeWidth="1.4" />
        </>
      )}
      {g.vis.map((c, i) => {
        const up = c.c >= c.o;
        const col = up ? '#34d399' : '#f87171';
        const top = yOf(Math.max(c.o, c.c));
        const bot = yOf(Math.min(c.o, c.c));
        return (
          <g key={i}>
            <line x1={xOf(i)} x2={xOf(i)} y1={yOf(c.h)} y2={yOf(c.l)} stroke={col} />
            <rect x={xOf(i) - bodyW / 2} width={bodyW} y={top} height={Math.max(1, bot - top)} fill={col} />
          </g>
        );
      })}
      {subEl}
    </svg>
  );
}

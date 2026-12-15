import { useEffect, useMemo, useRef, useState } from 'react';
import { useLiveMarket } from '../hooks/useLiveMarket';
import { usePortfolio } from '../hooks/usePortfolio';
import { deteksiPola, ema, macd, rsi, sma, stochastic } from '../engine/indicators';
import { KIND_LABEL, isTradable, nilaiLot, type Instrument } from '../engine/market';
import { batalkanOrder, feeBeli, feeJual, fmtHarga, kirimOrder, prosesTick, rp, type Catatan } from '../engine/portfolio';
import { CandleChart, type SubPanel } from './CandleChart';
import { MarketPanels } from './MarketPanels';

interface FeedItem {
  id: number;
  ok: boolean;
  pesan: string;
  catatan: Catatan[];
}

const pct = (v: number) => `${v >= 0 ? '+' : ''}${(v * 100).toFixed(2)}%`;
const warnaPct = (v: number) => (v >= 0 ? 'text-[#34d399]' : 'text-[#f87171]');
const GRUP: Array<{ id: string; label: string; test: (x: Instrument) => boolean }> = [
  { id: 'saham', label: 'Saham BEI (fiktif)', test: (x) => x.kind === 'saham' },
  { id: 'indeks', label: 'Indeks & Sektor Global', test: (x) => x.kind === 'indeks' || x.kind === 'global' },
  { id: 'obli', label: 'Obligasi & SBN', test: (x) => x.kind === 'obligasi' },
  { id: 'reksa', label: 'Reksa Dana', test: (x) => x.kind === 'reksa' },
  { id: 'komo', label: 'Komoditas', test: (x) => x.kind === 'komoditas' },
  { id: 'kripto', label: 'Kripto', test: (x) => x.kind === 'kripto' },
  { id: 'forex', label: 'Forex (kurs)', test: (x) => x.kind === 'forex' },
  { id: 'makro', label: 'Makro', test: (x) => x.kind === 'makro' },
];
/** Jumlah desimal harga sesuai tick size instrumen. */
const desimal = (tick: number) => (tick >= 1 ? 0 : tick >= 0.1 ? 1 : tick >= 0.01 ? 2 : tick >= 0.001 ? 3 : 4);
const fmtPx = (i: Instrument, v: number) => v.toLocaleString('id-ID', { minimumFractionDigits: desimal(i.tick), maximumFractionDigits: desimal(i.tick) });
const roundTick = (v: number, t: number) => Math.round(v / t) * t;

export function MarketTerminal() {
  const { snap, err } = useLiveMarket(1500);
  const { port, ubah, reset } = usePortfolio();
  const [kode, setKode] = useState('BNKM');
  const [sub, setSub] = useState<SubPanel>('volume');
  const [showMA, setShowMA] = useState(true);
  const [showBB, setShowBB] = useState(false);
  const [feed, setFeed] = useState<FeedItem[]>([]);
  const feedId = useRef(0);
  const lastTick = useRef(-1);

  // Ticket order
  const [sisi, setSisi] = useState<'beli' | 'jual'>('beli');
  const [tipe, setTipe] = useState<'market' | 'limit' | 'stop'>('market');
  const [lotStr, setLotStr] = useState('10');
  const [hargaStr, setHargaStr] = useState('');
  const [pakaiStop, setPakaiStop] = useState(true);
  const [stopPct, setStopPct] = useState('7');
  const [pakaiTarget, setPakaiTarget] = useState(false);
  const [targetPct, setTargetPct] = useState('15');

  const list = snap?.instrumen ?? [];
  const x = list.find((i) => i.kode === kode) ?? list[0];

  // Proses order tertunda & stop/target setiap ada tick baru
  useEffect(() => {
    if (!snap || snap.tick === lastTick.current) return;
    lastTick.current = snap.tick;
    const fired = ubah((p) => prosesTick(snap.instrumen, p));
    if (fired.length) {
      setFeed((f) => [
        ...fired.map((t) => ({ id: ++feedId.current, ok: true, pesan: `${t.sumber}: ${t.sisi} ${t.lot} lot ${t.kode} @ ${fmtHarga(t.quote, t.harga, t.unit)}`, catatan: t.catatan })),
        ...f,
      ].slice(0, 15));
    }
  }, [snap, ubah]);

  const pushFeed = (item: Omit<FeedItem, 'id'>) => setFeed((f) => [{ id: ++feedId.current, ...item }, ...f].slice(0, 15));

  const kirim = () => {
    if (!x || !isTradable(x)) return;
    const lot = Number(lotStr);
    const harga = tipe === 'market' ? undefined : Number(hargaStr);
    const ref = tipe === 'market' ? x.harga : harga ?? x.harga;
    const t = x.tick;
    const stop = pakaiStop && sisi === 'beli' ? roundTick(ref * (1 - Number(stopPct) / 100), t) : undefined;
    const target = pakaiTarget && sisi === 'beli' ? roundTick(ref * (1 + Number(targetPct) / 100), t) : undefined;
    const hasil = ubah((p) => kirimOrder(list, p, { kode: x.kode, sisi, lot, tipe, harga, stop, target }));
    pushFeed({ ok: hasil.ok, pesan: hasil.pesan, catatan: hasil.catatan });
  };

  const detail = useMemo(() => {
    if (!x) return null;
    const closes = x.candles.map((c) => c.c);
    const last = (a: Array<number | null>) => a[a.length - 1];
    const ma20 = last(sma(closes, 20));
    const ma50 = last(sma(closes, 50));
    const r = last(rsi(closes, 14));
    const m = macd(closes);
    const st = stochastic(x.candles, 14, 3);
    const pola = deteksiPola(x.candles);
    const e12 = last(ema(closes, 12).map((v) => v));
    return { ma20, ma50, r, mh: m.hist[m.hist.length - 1], mline: m.line[m.line.length - 1], sig: m.signal[m.signal.length - 1], k: last(st.k), d: last(st.d), pola, e12 };
  }, [x]);

  if (!snap || !x) {
    return <div className="rounded-xl border border-[#22365c] bg-[#111c33] p-6 text-[#cfe0ff]">{err ?? 'Menghubungkan ke pasar simulasi…'}</div>;
  }

  const day = x.harga / x.prevClose - 1;
  const spread = x.offer[0] && x.bid[0] ? x.offer[0].harga - x.bid[0].harga : 0;
  const spreadPct = x.harga ? (spread / x.harga) * 100 : 0;
  const ihsg = list.find((i) => i.kode === 'IHSG')!;
  const ihsgDay = ihsg.harga / ihsg.prevClose - 1;
  const orderLot = Number(lotStr) || 0;
  const estNilai = nilaiLot(list, x, tipe === 'market' ? x.harga : Number(hargaStr) || x.harga, orderLot);
  const tradable = isTradable(x);
  const aktifOrder = port.orders.filter((o) => o.status === 'aktif');
  const posisi = Object.values(port.posisi);

  return (
    <div className="space-y-4">
      {/* Status bar */}
      <div className="rounded-xl border border-[#22365c] bg-[#0b1220] px-4 py-2.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[12.5px]">
        <span className="inline-flex items-center gap-1.5 text-[#34d399] font-semibold"><span className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />LIVE</span>
        <span className="text-[#9fb0d0]">Hari simulasi ke-<b className="text-[#e8eefc]">{snap.hariKe}</b> · tick <b className="text-[#e8eefc]">{snap.tick}</b></span>
        <span className="text-[#9fb0d0]">IHSG <b className="text-[#e8eefc]">{ihsg.harga.toLocaleString('id-ID', { maximumFractionDigits: 2 })}</b> <span className={warnaPct(ihsgDay)}>{pct(ihsgDay)}</span></span>
        <span className="text-[#9fb0d0]">Jam server: <b className="text-[#e8eefc]">{new Date(snap.serverTime).toLocaleTimeString('id-ID', { timeZone: 'Asia/Jakarta' })} WIB</b></span>
        <span className="text-[#fbbf24]">Data simulasi edukatif — bukan harga pasar nyata.</span>
        {err && <span className="text-[#f87171]">{err}</span>}
      </div>

      <div className="grid gap-4 lg:grid-cols-[210px_minmax(0,1fr)_300px]">
        {/* Watchlist */}
        <aside className="rounded-xl border border-[#22365c] bg-[#111c33] p-2.5 max-h-[760px] overflow-y-auto">
          {GRUP.map((g) => (
            <div key={g.id} className="mb-2">
              <div className="text-[10.5px] uppercase tracking-wide text-[#7f93b8] px-1.5 mb-1">{g.label}</div>
              {list.filter(g.test).map((i) => {
                const d = i.harga / i.prevClose - 1;
                const aktif = i.kode === x.kode;
                return (
                  <button key={i.kode} type="button" onClick={() => setKode(i.kode)} className={`w-full flex items-center justify-between rounded-md px-2 py-1.5 text-left cursor-pointer ${aktif ? 'bg-[#1d3557]' : 'hover:bg-[#182845]'}`}>
                    <span>
                      <span className="block text-[12.5px] font-semibold text-[#e8eefc]">{i.kode}</span>
                      <span className="block text-[10.5px] text-[#7f93b8] truncate max-w-[110px]">{i.nama}</span>
                    </span>
                    <span className="text-right">
                      <span className="block text-[12px] font-mono text-[#e8eefc]">{fmtPx(i, i.harga)}</span>
                      <span className={`block text-[10.5px] font-mono ${warnaPct(d)}`}>{pct(d)}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </aside>

        {/* Pusat: header, grafik, indikator */}
        <div className="space-y-4 min-w-0">
          <div className="rounded-xl border border-[#22365c] bg-[#111c33] p-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="text-[11px] text-[#7f93b8]">{KIND_LABEL[x.kind]}{x.sektor ? ` · ${x.sektor}` : ''}</div>
                <h2 className="text-[18px] font-bold text-[#e8eefc]">{x.kode} <span className="text-[13px] font-normal text-[#9fb0d0]">{x.nama}</span></h2>
                <p className="text-[12px] text-[#9fb0d0] max-w-[520px]">{x.desk}</p>
              </div>
              <div className="text-right">
                <div className="text-[26px] font-bold font-mono text-[#e8eefc]">{fmtPx(x, x.harga)} <span className="text-[13px] text-[#9fb0d0]">{x.unit}</span></div>
                <div className={`font-mono text-[13px] ${warnaPct(day)}`}>{pct(day)} hari ini</div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 md:grid-cols-5 gap-2 text-[11.5px]">
              {[
                ['Buka', x.buka.toLocaleString('id-ID', { maximumFractionDigits: 2 })],
                ['Tertinggi', x.hi.toLocaleString('id-ID', { maximumFractionDigits: 2 })],
                ['Terendah', x.lo.toLocaleString('id-ID', { maximumFractionDigits: 2 })],
                ['Volume kumulatif', x.volTotal.toLocaleString('id-ID') + ' lot'],
                ['Spread bid-offer', tradable ? `${fmtPx(x, spread)} (${spreadPct.toFixed(3)}%)` : '–'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-md bg-[#0b1220] border border-[#22365c] px-2 py-1.5">
                  <div className="text-[#7f93b8]">{k}</div>
                  <div className="font-mono text-[#e8eefc]">{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#22365c] bg-[#111c33] p-3">
            <div className="flex flex-wrap items-center gap-2 mb-2 text-[12px]">
              <label className="flex items-center gap-1.5 text-[#cfe0ff]"><input type="checkbox" checked={showMA} onChange={(e) => setShowMA(e.target.checked)} />MA20 (biru) / MA50 (oranye)</label>
              <label className="flex items-center gap-1.5 text-[#cfe0ff]"><input type="checkbox" checked={showBB} onChange={(e) => setShowBB(e.target.checked)} />Bollinger Bands</label>
              <span className="text-[#7f93b8]">Panel bawah:</span>
              {(['volume', 'rsi', 'macd', 'stoch', 'obv'] as SubPanel[]).map((s) => (
                <button key={s} type="button" onClick={() => setSub(s)} className={`px-2 py-0.5 rounded border cursor-pointer ${sub === s ? 'bg-[#38bdf8] text-[#06222f] border-[#38bdf8] font-semibold' : 'border-[#22365c] text-[#cfe0ff] bg-[#182845]'}`}>{s === 'stoch' ? 'Stochastic' : s.toUpperCase()}</button>
              ))}
            </div>
            <CandleChart candles={x.candles} showMA={showMA} showBB={showBB} sub={sub} />
            <p className="text-[11px] text-[#7f93b8] mt-1">Satu candle = satu periode simulasi (± 1 tick server). Hijau: harga naik; merah: turun.</p>
          </div>

          {detail && (
            <div className="rounded-xl border border-[#22365c] bg-[#111c33] p-4 grid md:grid-cols-2 gap-3 text-[12.5px]">
              <div className="space-y-1">
                <h4 className="font-semibold text-[#e8eefc] mb-1">Indikator live</h4>
                <Ind label="MA20" value={detail.ma20 ? detail.ma20.toFixed(0) : '–'} note={detail.ma20 && x.harga > detail.ma20 ? 'Harga di atas MA20 (momentum pendek positif)' : 'Harga di bawah MA20'} />
                <Ind label="MA50" value={detail.ma50 ? detail.ma50.toFixed(0) : '–'} note={detail.ma50 && x.harga > detail.ma50 ? 'Harga di atas MA50 (tren menengah positif)' : 'Harga di bawah MA50 (tren menengah lemah)'} />
                <Ind label="RSI(14)" value={detail.r ? detail.r.toFixed(1) : '–'} note={detail.r ? (detail.r > 70 ? 'Jenuh beli: rawan koreksi' : detail.r < 30 ? 'Jenuh jual: potensi pantulan' : 'Zona netral') : ''} />
                <Ind label="MACD hist" value={detail.mh !== undefined ? detail.mh.toFixed(2) : '–'} note={detail.mh > 0 ? 'Momentum naik' : 'Momentum turun'} />
                <Ind label="Stochastic %K/%D" value={detail.k ? `${detail.k.toFixed(0)} / ${detail.d?.toFixed(0) ?? '–'}` : '–'} note={detail.k && detail.k > 80 ? 'Overbought' : detail.k && detail.k < 20 ? 'Oversold' : 'Netral'} />
              </div>
              <div>
                <h4 className="font-semibold text-[#e8eefc] mb-1">Pola candlestick terbaru</h4>
                {detail.pola.length === 0 && <p className="text-[#9fb0d0]">Tidak ada pola khusus pada candle terakhir.</p>}
                {detail.pola.map((p) => (
                  <div key={p.nama} className="mb-2 rounded-md border border-[#22365c] bg-[#0b1220] p-2">
                    <span className={p.tipe === 'bullish' ? 'text-[#34d399]' : p.tipe === 'bearish' ? 'text-[#f87171]' : 'text-[#fbbf24]'}>{p.nama}</span>
                    <div className="text-[#cfe0ff]">{p.arti}</div>
                    <div className="text-[#86efac] text-[11.5px]">Mitigasi: jangan entry hanya dari satu pola; tunggu konfirmasi candle berikutnya + volume.</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <MarketPanels list={list} x={x} port={port} events={snap.events} sektorIdx={snap.sektorIdx} onTrade={setKode} />
        </div>

        {/* Kanan: order book, tiket, umpan balik */}
        <aside className="space-y-4">
          {tradable && (
            <div className="rounded-xl border border-[#22365c] bg-[#111c33] p-3">
              <h4 className="text-[13px] font-semibold text-[#e8eefc] mb-2">Order book (5 level) · {x.kode}</h4>
              <div className="grid grid-cols-2 gap-2 text-[11.5px] font-mono">
                <div>
                  <div className="text-[#7f93b8] font-sans mb-1">Bid (beli)</div>
                  {x.bid.map((l, i) => (
                    <div key={i} className="relative flex justify-between px-1.5 py-0.5"><span className="absolute inset-y-0 right-0 bg-[#34d399]/15" style={{ width: `${Math.min(100, (l.lot / Math.max(...x.bid.map((b) => b.lot), 1)) * 100)}%` }} /><span className="relative text-[#34d399]">{l.harga.toLocaleString('id-ID')}</span><span className="relative text-[#cfe0ff]">{l.lot.toLocaleString('id-ID')}</span></div>
                  ))}
                </div>
                <div>
                  <div className="text-[#7f93b8] font-sans mb-1">Offer (jual)</div>
                  {x.offer.map((l, i) => (
                    <div key={i} className="relative flex justify-between px-1.5 py-0.5"><span className="absolute inset-y-0 right-0 bg-[#f87171]/15" style={{ width: `${Math.min(100, (l.lot / Math.max(...x.offer.map((b) => b.lot), 1)) * 100)}%` }} /><span className="relative text-[#f87171]">{l.harga.toLocaleString('id-ID')}</span><span className="relative text-[#cfe0ff]">{l.lot.toLocaleString('id-ID')}</span></div>
                  ))}
                </div>
              </div>
              <p className="text-[10.5px] text-[#7f93b8] mt-2">Satuan: {x.satuanLot}. Spread lebar = likuiditas rendah → gunakan limit order.</p>
            </div>
          )}

          <div className="rounded-xl border border-[#22365c] bg-[#111c33] p-3 space-y-2.5 text-[12.5px]">
            <h4 className="text-[13px] font-semibold text-[#e8eefc]">Tiket order {tradable ? `· ${x.satuanLot}` : '(hanya pengamatan)'}</h4>
            <div className="grid grid-cols-2 gap-1.5">
              <button type="button" onClick={() => setSisi('beli')} className={`py-1.5 rounded-md font-semibold cursor-pointer ${sisi === 'beli' ? 'bg-[#34d399] text-[#06222f]' : 'bg-[#182845] text-[#cfe0ff] border border-[#22365c]'}`}>BELI</button>
              <button type="button" onClick={() => setSisi('jual')} className={`py-1.5 rounded-md font-semibold cursor-pointer ${sisi === 'jual' ? 'bg-[#f87171] text-[#2a0a0a]' : 'bg-[#182845] text-[#cfe0ff] border border-[#22365c]'}`}>JUAL</button>
            </div>
            <label className="block">
              <span className="text-[#9fb0d0]">Tipe order</span>
              <select value={tipe} onChange={(e) => setTipe(e.target.value as typeof tipe)} className="mt-0.5 w-full rounded-md bg-[#0b1220] border border-[#22365c] px-2 py-1.5 text-[#e8eefc]">
                <option value="market">Market — harga terbaik saat ini</option>
                <option value="limit">Limit — harga tertentu atau lebih baik</option>
                <option value="stop">Stop — terpicu saat harga menembus level</option>
              </select>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="text-[#9fb0d0]">Jumlah ({x.satuanLot.split(' = ')[0]})</span>
                <input value={lotStr} onChange={(e) => setLotStr(e.target.value.replace(/\D/g, ''))} className="mt-0.5 w-full rounded-md bg-[#0b1220] border border-[#22365c] px-2 py-1.5 text-[#e8eefc] font-mono" />
              </label>
              <label className="block">
                <span className="text-[#9fb0d0]">Harga {tipe === 'market' ? '(otomatis)' : ''}</span>
                <input disabled={tipe === 'market'} value={tipe === 'market' ? fmtPx(x, x.harga) : hargaStr} onChange={(e) => setHargaStr(e.target.value.replace(/[^\d.]/g, ''))} placeholder={fmtPx(x, x.harga)} className="mt-0.5 w-full rounded-md bg-[#0b1220] border border-[#22365c] px-2 py-1.5 text-[#e8eefc] font-mono disabled:opacity-60" />
              </label>
            </div>
            {sisi === 'beli' && (
              <div className="rounded-md border border-[#22365c] p-2 space-y-1.5">
                <label className="flex items-center gap-2"><input type="checkbox" checked={pakaiStop} onChange={(e) => setPakaiStop(e.target.checked)} /> Stop loss <input value={stopPct} onChange={(e) => setStopPct(e.target.value.replace(/[^\d.]/g, ''))} className="w-14 rounded bg-[#0b1220] border border-[#22365c] px-1 font-mono" />% di bawah harga</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={pakaiTarget} onChange={(e) => setPakaiTarget(e.target.checked)} /> Take profit <input value={targetPct} onChange={(e) => setTargetPct(e.target.value.replace(/[^\d.]/g, ''))} className="w-14 rounded bg-[#0b1220] border border-[#22365c] px-1 font-mono" />% di atas harga</label>
                {!pakaiStop && <p className="text-[#f8b4b4]">Tanpa stop loss, sistem akan memberi peringatan.</p>}
              </div>
            )}
            <div className="text-[#9fb0d0] text-[12px]">Estimasi nilai: <b className="text-[#e8eefc]">{rp(estNilai)}</b> · fee ±{((sisi === 'beli' ? feeBeli(x.kind) : feeJual(x.kind)) * 100).toFixed(2)}%</div>
            <button type="button" onClick={kirim} disabled={!tradable} className="w-full py-2 rounded-md bg-[#38bdf8] text-[#06222f] font-semibold disabled:opacity-40 cursor-pointer">Kirim order {sisi === 'beli' ? 'beli' : 'jual'} {x.kode}</button>
            <div className="flex justify-between text-[11.5px] text-[#7f93b8]">
              <span>Kas: <b className="text-[#e8eefc]">{rp(port.kas)}</b></span>
              <button type="button" onClick={reset} className="underline cursor-pointer">Reset portofolio</button>
            </div>
          </div>

          <div className="rounded-xl border border-[#22365c] bg-[#111c33] p-3 space-y-2 max-h-[420px] overflow-y-auto">
            <h4 className="text-[13px] font-semibold text-[#e8eefc]">Umpan balik instan</h4>
            {feed.length === 0 && <p className="text-[12px] text-[#9fb0d0]">Setiap keputusan langsung dinilai di sini: kesalahan yang mungkin terjadi dan cara memitigasinya.</p>}
            {feed.map((f) => (
              <div key={f.id} className={`rounded-md border p-2 text-[12px] ${f.ok ? 'border-[#22365c] bg-[#0b1220]' : 'border-[#f87171]/50 bg-[#2a0f14]'}`}>
                <div className={f.ok ? 'text-[#e8eefc] font-semibold' : 'text-[#fca5a5] font-semibold'}>{f.ok ? '✔' : '✖'} {f.pesan}</div>
                {f.catatan.map((c, i) => (
                  <div key={i} className="mt-1.5">
                    <span className={c.tipe === 'bahaya' ? 'text-[#f87171]' : c.tipe === 'peringatan' ? 'text-[#fbbf24]' : c.tipe === 'ok' ? 'text-[#34d399]' : 'text-[#38bdf8]'}>● {c.teks}</span>
                    {c.kesalahan && <div className="text-[#f8b4b4] ml-3">Kesalahan: {c.kesalahan}</div>}
                    {c.mitigasi && <div className="text-[#86efac] ml-3">Mitigasi: {c.mitigasi}</div>}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[#22365c] bg-[#111c33] p-3 text-[12px] space-y-1.5">
            <h4 className="text-[13px] font-semibold text-[#e8eefc]">Order tertunda & posisi</h4>
            {aktifOrder.length === 0 && <p className="text-[#9fb0d0]">Tidak ada order tertunda.</p>}
            {aktifOrder.map((o) => (
              <div key={o.id} className="flex items-center justify-between gap-2">
                <span>{o.tipe} {o.sisi} {o.lot} lot {o.kode} @ {fmtHarga(o.quote, o.harga, o.unit)}</span>
                <button type="button" onClick={() => ubah((p) => batalkanOrder(p, o.id))} className="text-[#f8b4b4] underline cursor-pointer">batal</button>
              </div>
            ))}
            {posisi.length > 0 && <div className="pt-1 border-t border-[#22365c] text-[#9fb0d0]">{posisi.map((p) => <div key={p.kode}>{p.kode}: {p.lot} lot @ {rp(p.avg)} · stop {p.stop ? rp(p.stop) : 'belum ada'}</div>)}</div>}
          </div>
        </aside>
      </div>
    </div>
  );
}

function Ind({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="flex justify-between gap-2 border-b border-[#1c2b48] py-1">
      <span className="text-[#9fb0d0]">{label}</span>
      <span className="font-mono text-[#e8eefc]">{value}</span>
      <span className="text-[#7f93b8] text-right max-w-[52%]">{note}</span>
    </div>
  );
}

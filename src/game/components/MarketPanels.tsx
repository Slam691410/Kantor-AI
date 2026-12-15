import { useState } from 'react';
import type { Instrument, MarketEvent, SektorId } from '../engine/market';
import { KIND_LABEL, SEKTOR, metrik } from '../engine/market';
import { ekuitas, nilaiSaham, rp, type Port } from '../engine/portfolio';
import { nilaiLot } from '../engine/market';

type Tab = 'laporan' | 'sektor' | 'berita' | 'portofolio';

const pct = (v: number, d = 2) => `${v >= 0 ? '+' : ''}${(v * 100).toFixed(d)}%`;
const colorPct = (v: number) => (v >= 0 ? 'text-[#34d399]' : 'text-[#f87171]');
const fmtN = (v: number, d = 0) => (Number.isFinite(v) ? v.toLocaleString('id-ID', { maximumFractionDigits: d, minimumFractionDigits: d }) : '–');

export function MarketPanels({ list, x, port, events, sektorIdx, onTrade }: { list: Instrument[]; x: Instrument; port: Port; events: MarketEvent[]; sektorIdx: Record<SektorId, number>; onTrade: (kode: string) => void }) {
  const [tab, setTab] = useState<Tab>('laporan');
  const tabs: Array<{ id: Tab; label: string }> = [
    { id: 'laporan', label: 'Laporan Keuangan' },
    { id: 'sektor', label: 'Sektor Indonesia & Global' },
    { id: 'berita', label: 'Berita Pasar' },
    { id: 'portofolio', label: 'Portofolio & Jurnal' },
  ];
  return (
    <section className="rounded-xl border border-[#22365c] bg-[#111c33] p-4">
      <div className="flex flex-wrap gap-1.5 mb-3">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3 py-1.5 rounded-lg text-[12px] border cursor-pointer ${tab === t.id ? 'bg-[#38bdf8] border-[#38bdf8] text-[#06222f] font-semibold' : 'bg-[#182845] border-[#22365c] text-[#cfe0ff]'}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tab === 'laporan' && <Laporan x={x} />}
      {tab === 'sektor' && <Sektor list={list} sektorIdx={sektorIdx} onPick={onTrade} />}
      {tab === 'berita' && <Berita events={events} />}
      {tab === 'portofolio' && <Portofolio list={list} port={port} />}
    </section>
  );
}

function Laporan({ x }: { x: Instrument }) {
  const m = metrik(x);
  if (x.kind !== 'saham' || !m || !x.laporan) {
    return <p className="text-[13px] text-[#9fb0d0]">Laporan keuangan hanya tersedia untuk saham. Pilih saham di daftar kiri.</p>;
  }
  const L = x.laporan;
  const cards: Array<[string, string, string]> = [
    ['EPS (12 bln)', rp(m.eps), 'Laba per lembar saham'],
    ['P/E', fmtN(m.pe, 1) + '×', 'Harga ÷ EPS. Bandingkan dengan industri'],
    ['P/B', fmtN(m.pb, 2) + '×', 'Harga ÷ nilai buku per saham'],
    ['ROE', (m.roe * 100).toFixed(1) + '%', 'Laba ÷ ekuitas. >15% umumnya baik'],
    ['ROA', (m.roa * 100).toFixed(1) + '%', 'Laba ÷ total aset'],
    ['Net margin', (m.npm * 100).toFixed(1) + '%', 'Laba ÷ pendapatan'],
    ['DER', fmtN(m.der, 2) + '×', 'Utang ÷ ekuitas. Makin tinggi makin berisiko'],
    ['Current ratio', fmtN(m.cr, 2) + '×', 'Aset lancar ÷ liabilitas lancar (ideal ≥1,5)'],
    ['FCF (12 bln)', `Rp${fmtN(m.fcf)} M`, 'Arus kas operasi − capex'],
    ['Dividend yield', (m.dy * 100).toFixed(2) + '%', 'Dividen ÷ harga'],
    ['Kapitalisasi', `Rp${fmtN(m.mcapT, 2)} T`, 'Harga × jumlah saham'],
    ['Harga', rp(x.harga), 'Bergerak live; P/E ikut berubah'],
  ];
  const last = L[L.length - 1];
  const warnings: string[] = [];
  if (m.fcf < 0) warnings.push('FCF negatif: perusahaan belum menghasilkan kas bebas setelah belanja modal.');
  if (last.labaBersih > 0 && last.arusKasOperasi < last.labaBersih * 0.5) warnings.push('Arus kas operasi jauh di bawah laba bersih: waspadai kualitas laba (piutang menumpuk?).');
  if (m.der > 2) warnings.push(`DER ${m.der.toFixed(1)}× tinggi: risiko utang besar saat suku bunga naik.`);
  if (m.pe < 6) warnings.push('P/E sangat rendah: bisa murah, bisa juga value trap. Cek tren laba.');
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {cards.map(([k, v, d]) => (
          <div key={k} className="rounded-lg border border-[#22365c] bg-[#0b1220] p-2.5" title={d}>
            <div className="text-[11px] text-[#9fb0d0]">{k}</div>
            <div className="text-[15px] font-semibold text-[#e8eefc]">{v}</div>
            <div className="text-[10.5px] text-[#7f93b8] leading-snug">{d}</div>
          </div>
        ))}
      </div>
      {warnings.length > 0 && (
        <div className="rounded-lg border border-[#fbbf24]/40 bg-[#fbbf24]/10 p-3 text-[12.5px] text-[#fde68a] space-y-1">
          <div className="font-semibold">⚠ Peringatan dari laporan ({x.kode})</div>
          {warnings.map((w) => (
            <div key={w}>• {w} <span className="text-[#cfe0ff]">Mitigasi: cek 4 kuartal terakhir & bandingkan dengan pesaing.</span></div>
          ))}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-[12px] text-[#e8eefc]">
          <thead className="text-[#9fb0d0] text-left">
            <tr className="border-b border-[#22365c]">
              {['Periode', 'Pendapatan', 'Laba bersih', 'Arus kas ops', 'Capex', 'Total aset', 'Utang', 'Ekuitas'].map((h) => (
                <th key={h} className="py-1.5 pr-3 font-medium whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...L].reverse().map((r) => (
              <tr key={r.periode} className="border-b border-[#1c2b48]">
                <td className="py-1.5 pr-3 whitespace-nowrap">{r.periode}</td>
                <td className="pr-3">{fmtN(r.pendapatan)}</td>
                <td className={`pr-3 ${r.labaBersih >= 0 ? '' : 'text-[#f87171]'}`}>{fmtN(r.labaBersih)}</td>
                <td className={`pr-3 ${r.arusKasOperasi >= 0 ? '' : 'text-[#f87171]'}`}>{fmtN(r.arusKasOperasi)}</td>
                <td className="pr-3">{fmtN(r.capex)}</td>
                <td className="pr-3">{fmtN(r.asetTotal)}</td>
                <td className="pr-3">{fmtN(r.liabilitasTotal)}</td>
                <td className="pr-3">{fmtN(r.ekuitas)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-[11px] text-[#7f93b8] mt-1">Satuan: Rp miliar. Laporan kuartalan baru dirilis secara berkala di pasar simulasi.</p>
      </div>
      <div className="text-[12.5px] text-[#cfe0ff] leading-relaxed">
        <b>Cara membaca:</b> Laba rugi (apakah untung), neraca (seberapa besar utang), arus kas (apakah untung itu menjadi uang tunai). Bandingkan P/E dengan rata-rata sektor {SEKTOR[x.sektor!]}.
      </div>
    </div>
  );
}

function Sektor({ list, sektorIdx, onPick }: { list: Instrument[]; sektorIdx: Record<SektorId, number>; onPick: (kode: string) => void }) {
  const sahamBySektor = (s: SektorId) => list.filter((x) => x.kind === 'saham' && x.sektor === s);
  const sektorRow = (s: SektorId) => {
    const xs = sahamBySektor(s);
    const avg = sektorIdx[s] ?? 0;
    return { s, avg, n: xs.length };
  };
  const sektorIds: SektorId[] = ['perbankan', 'konsumen', 'tambang', 'properti', 'teknologi', 'energi', 'kesehatan', 'infrastruktur'];
  const rows = sektorIds.map(sektorRow);
  const change20 = (x: Instrument) => {
    const c = x.candles;
    if (c.length < 21) return 0;
    return c[c.length - 1].c / c[c.length - 21].c - 1;
  };
  const globals = list.filter((x) => x.kind === 'global' || x.kind === 'indeks' || x.kind === 'komoditas' || x.kind === 'kripto' || x.kind === 'forex');
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div>
        <h4 className="text-[13px] font-semibold text-[#e8eefc] mb-2">Indeks Sektor Indonesia (simulasi, vs pembukaan hari)</h4>
        <div className="space-y-1.5">
          {rows.map((r) => (
            <div key={r.s} className="flex items-center gap-2 text-[12.5px]">
              <div className="w-40 text-[#cfe0ff] truncate">{SEKTOR[r.s]} <span className="text-[#7f93b8]">({r.n})</span></div>
              <div className="flex-1 h-2 rounded bg-[#0b1220] relative overflow-hidden">
                <div className="absolute top-0 bottom-0 left-1/2 w-px bg-[#38516f]" />
                <div className={`absolute top-0 bottom-0 ${r.avg >= 0 ? 'bg-[#34d399] left-1/2' : 'bg-[#f87171] right-1/2'}`} style={{ width: `${Math.min(50, Math.abs(r.avg) * 900)}%` }} />
              </div>
              <div className={`w-16 text-right font-mono ${colorPct(r.avg)}`}>{pct(r.avg)}</div>
            </div>
          ))}
        </div>
        <p className="text-[11.5px] text-[#7f93b8] mt-2">Sektor yang menguat saat risiko global naik biasanya defensif (konsumsi, kesehatan). Sektor siklikal (properti, tambang) sensitif bunga & komoditas.</p>
      </div>
      <div>
        <h4 className="text-[13px] font-semibold text-[#e8eefc] mb-2">Global: sektor, indeks, komoditas, kripto, forex</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead className="text-[#9fb0d0] text-left">
              <tr className="border-b border-[#22365c]">
                <th className="py-1 pr-2 font-medium">Instrumen</th>
                <th className="pr-2 font-medium text-right">Harga</th>
                <th className="pr-2 font-medium text-right">Hari ini</th>
                <th className="pr-2 font-medium text-right">20 periode</th>
              </tr>
            </thead>
            <tbody>
              {globals.map((x) => {
                const day = x.harga / x.prevClose - 1;
                return (
                  <tr key={x.kode} className="border-b border-[#1c2b48]">
                    <td className="py-1 pr-2"><button type="button" onClick={() => onPick(x.kode)} className="text-left text-[#e8eefc] hover:text-[#38bdf8] cursor-pointer"><b>{x.kode}</b> <span className="text-[#7f93b8]">{KIND_LABEL[x.kind]}</span></button></td>
                    <td className="pr-2 text-right font-mono">{x.kind === 'makro' ? x.harga.toFixed(2) : fmtN(x.harga, x.kind === 'forex' ? 0 : 2)}</td>
                    <td className={`pr-2 text-right font-mono ${colorPct(day)}`}>{pct(day)}</td>
                    <td className={`pr-2 text-right font-mono ${colorPct(change20(x))}`}>{pct(change20(x))}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-[11.5px] text-[#7f93b8] mt-2">Data global adalah simulasi edukatif, bukan harga pasar nyata. Perhatikan korelasi: saat krisis, banyak aset bergerak bersamaan.</p>
      </div>
    </div>
  );
}

function Berita({ events }: { events: MarketEvent[] }) {
  if (!events.length) return <p className="text-[13px] text-[#9fb0d0]">Belum ada berita. Pasar sedang berjalan…</p>;
  return (
    <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
      {events.map((e) => (
        <article key={e.id} className={`rounded-lg border p-3 ${e.tone === 'naik' ? 'border-[#34d399]/40' : e.tone === 'turun' ? 'border-[#f87171]/40' : 'border-[#22365c]'} bg-[#0b1220]`}>
          <div className="flex items-center gap-2 text-[11px] text-[#7f93b8]">
            <span>Tick {e.tick}</span>
            <span className={e.tone === 'naik' ? 'text-[#34d399]' : e.tone === 'turun' ? 'text-[#f87171]' : 'text-[#fbbf24]'}>{e.tone === 'naik' ? '▲ positif' : e.tone === 'turun' ? '▼ negatif' : '● netral'}</span>
          </div>
          <h5 className="text-[13.5px] font-semibold text-[#e8eefc]">{e.judul}</h5>
          <p className="text-[12.5px] text-[#cfe0ff] mt-0.5">{e.detail}</p>
          <p className="text-[12px] text-[#9fb0d0] mt-1"><b>Dampak:</b> {e.dampak}</p>
          <p className="text-[12px] text-[#f8b4b4] mt-1"><b>Kesalahan umum:</b> {e.kesalahan}</p>
          <p className="text-[12px] text-[#86efac] mt-0.5"><b>Mitigasi:</b> {e.mitigasi}</p>
        </article>
      ))}
    </div>
  );
}

function Portofolio({ list, port }: { list: Instrument[]; port: Port }) {
  const eq = ekuitas(list, port);
  const nilai = nilaiSaham(list, port);
  const unreal = Object.values(port.posisi).reduce((a, p) => {
    const x = list.find((i) => i.kode === p.kode);
    return a + (x ? nilaiLot(list, x, x.harga, p.lot) - nilaiLot(list, x, p.avg, p.lot) : 0);
  }, 0);
  const ret = eq / port.modalAwal - 1;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
        {[
          ['Ekuitas', rp(eq)],
          ['Kas', rp(port.kas)],
          ['Nilai saham', rp(nilai)],
          ['Untung/rugi belum terealisasi', rp(unreal)],
          ['Return total', pct(ret)],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg border border-[#22365c] bg-[#0b1220] p-2.5">
            <div className="text-[11px] text-[#9fb0d0]">{k}</div>
            <div className="text-[14px] font-semibold text-[#e8eefc]">{v}</div>
          </div>
        ))}
      </div>
      <div>
        <h5 className="text-[13px] font-semibold mb-1">Posisi terbuka</h5>
        {Object.values(port.posisi).length === 0 ? (
          <p className="text-[12.5px] text-[#9fb0d0]">Belum ada posisi. Gunakan tiket order di kanan untuk mencoba.</p>
        ) : (
          <table className="w-full text-[12px]">
            <thead className="text-[#9fb0d0] text-left"><tr className="border-b border-[#22365c]"><th className="py-1">Saham</th><th>Lot</th><th>Harga rata²</th><th>Harga</th><th>P/L</th><th>Stop</th><th>Target</th></tr></thead>
            <tbody>
              {Object.values(port.posisi).map((p) => {
                const x = list.find((i) => i.kode === p.kode);
                const pl = x ? x.harga / p.avg - 1 : 0;
                return (
                  <tr key={p.kode} className="border-b border-[#1c2b48]">
                    <td className="py-1 font-semibold">{p.kode}</td>
                    <td>{p.lot}</td>
                    <td>{rp(p.avg)}</td>
                    <td>{x ? rp(x.harga) : '–'}</td>
                    <td className={colorPct(pl)}>{pct(pl, 1)}</td>
                    <td>{p.stop ? rp(p.stop) : <span className="text-[#f8b4b4]">belum ada</span>}</td>
                    <td>{p.target ? rp(p.target) : '–'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
      <div>
        <h5 className="text-[13px] font-semibold mb-1">Jurnal transaksi (terbaru)</h5>
        {port.trades.length === 0 ? (
          <p className="text-[12.5px] text-[#9fb0d0]">Belum ada transaksi.</p>
        ) : (
          <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
            {port.trades.slice(0, 30).map((t) => (
              <div key={t.id} className="rounded-lg border border-[#22365c] bg-[#0b1220] p-2.5 text-[12px]">
                <div className="flex flex-wrap gap-2 text-[#e8eefc]">
                  <b>{t.sisi === 'beli' ? 'BELI' : 'JUAL'} {t.lot} lot {t.kode}</b>
                  <span>@ {rp(t.harga)}</span>
                  <span className="text-[#7f93b8]">nilai {rp(t.nilai)} · fee {rp(t.fee)}</span>
                  {t.realisasi !== undefined && <span className={colorPct(t.realisasi)}>P/L {rp(t.realisasi)}</span>}
                  <span className="text-[#7f93b8]">· {t.sumber}</span>
                </div>
                {t.catatan.map((c, i) => (
                  <div key={i} className="mt-1 text-[#cfe0ff]">
                    <span className={c.tipe === 'bahaya' ? 'text-[#f87171]' : c.tipe === 'peringatan' ? 'text-[#fbbf24]' : c.tipe === 'ok' ? 'text-[#34d399]' : 'text-[#38bdf8]'}>●</span> {c.teks}
                    {c.kesalahan && <div className="text-[#f8b4b4] ml-3">Kesalahan: {c.kesalahan}</div>}
                    {c.mitigasi && <div className="text-[#86efac] ml-3">Mitigasi: {c.mitigasi}</div>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

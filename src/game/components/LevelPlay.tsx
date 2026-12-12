import { useMemo, useState } from 'react';
import type { Decision, Level } from '../types';
import { TIERS, tierOf } from '../types';
import { ALL_LEVELS, getLevel } from '../data';
import { lengkapiLevel } from '../data/generator';
import { useLiveMarket } from '../hooks/useLiveMarket';
import type { Instrument } from '../engine/market';
import type { Progress, LevelResult } from '../hooks/useProgress';

interface Ans {
  selesai: boolean;
  salah: number;
  dicoba: number[]; // indeks opsi yang sudah dicoba
  pilih?: number; // opsi benar/salah/pilihan yang terakhir benar
  urutan: number[]; // urutan langkah yang sudah benar
  pasangan: Record<number, number>; // indeks istilah -> indeks definisi asli yang dipilih
  pasanganOk: Record<number, boolean>;
  umpan?: string;
}
const emptyAns = (): Ans => ({ selesai: false, salah: 0, dicoba: [], urutan: [], pasangan: {}, pasanganOk: {} });

/** Urutan acak deterministik per id agar tidak menebak dari posisi. */
function acak<T>(arr: T[], seed: string): number[] {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const idx = arr.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    const j = h % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

const faktor = (salah: number) => (salah === 0 ? 1 : salah === 1 ? 0.5 : 0.25);

export function LevelPlay({ progress, onSelesai }: { progress: Progress; onSelesai: (nomor: number, hasil: LevelResult) => void }) {
  const [aktif, setAktif] = useState(1);
  const [jawab, setJawab] = useState<Record<string, Ans>>({});
  const [tersimpan, setTersimpan] = useState(false);

  // Snapshot pasar dibekukan saat level dibuka: tes live memakai kondisi pasar pada saat itu.
  const { snap } = useLiveMarket(1500);
  const [beku, setBeku] = useState<{ list: Instrument[]; tick: number } | null>(null);
  const level: Level | undefined = useMemo(() => {
    const dasar = getLevel(aktif);
    return dasar ? lengkapiLevel(dasar, beku?.list, beku?.tick) : undefined;
  }, [aktif, beku]);
  const terbuka = (n: number) => n === 1 || !!progress[n - 1]?.lulus;
  const tersedia = ALL_LEVELS.length;
  const lulusCount = Object.values(progress).filter((r) => r.lulus).length;

  const ansOf = (id: string) => jawab[id] ?? emptyAns();
  const setAns = (id: string, fn: (a: Ans) => Ans) => setJawab((prev) => ({ ...prev, [id]: fn(prev[id] ?? emptyAns()) }));

  const semuaSelesai = !!level && level.keputusan.every((d) => ansOf(d.id).selesai);
  const { skor, maks } = useMemo(() => {
    if (!level) return { skor: 0, maks: 0 };
    let s = 0;
    let m = 0;
    for (const d of level.keputusan) {
      m += d.poin;
      const a = jawab[d.id];
      if (a?.selesai) s += d.poin * faktor(a.salah);
    }
    return { skor: Math.round(s), maks: m };
  }, [level, jawab]);

  const pilihLevel = (n: number) => {
    setBeku(snap ? { list: snap.instrumen, tick: snap.tick } : null);
    setAktif(n);
    setJawab({});
    setTersimpan(false);
  };

  const selesaikan = () => {
    if (!level || tersimpan) return;
    const lulus = maks > 0 && skor / maks >= level.syaratLulus;
    const bintang = lulus ? (skor / maks >= 0.9 ? 3 : skor / maks >= 0.75 ? 2 : 1) : 0;
    onSelesai(level.nomor, { skor, maks, lulus, bintang, xp: lulus ? level.xp : 0 });
    setTersimpan(true);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
      {/* Daftar 183 level */}
      <aside className="rounded-xl border border-[#22365c] bg-[#111c33] p-3 max-h-[820px] overflow-y-auto">
        <div className="text-[12px] text-[#9fb0d0] mb-2">Lulus <b className="text-[#e8eefc]">{lulusCount}</b> / 183 · materi tersedia <b className="text-[#e8eefc]">{tersedia}</b> / 183</div>
        {TIERS.map((t) => {
          const range = Array.from({ length: t.selesai - t.mulai + 1 }, (_, i) => t.mulai + i);
          return (
            <div key={t.id} className="mb-3">
              <div className="text-[12px] font-semibold mb-1" style={{ color: t.warna }}>{t.ikon} {t.nama} <span className="text-[#7f93b8] font-normal">Level {t.mulai}–{t.selesai}</span></div>
              <div className="grid grid-cols-6 gap-1">
                {range.map((n) => {
                  const ada = !!getLevel(n);
                  const open = terbuka(n);
                  const res = progress[n];
                  const isAktif = n === aktif;
                  return (
                    <button
                      key={n}
                      type="button"
                      disabled={!ada && !res}
                      onClick={() => pilihLevel(n)}
                      title={ada ? getLevel(n)!.judul : 'Materi belum tersedia'}
                      className={`h-8 rounded text-[11.5px] font-mono border cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${isAktif ? 'bg-[#38bdf8] text-[#06222f] border-[#38bdf8] font-bold' : res?.lulus ? 'bg-[#14532d] border-[#34d399]/50 text-[#bbf7d0]' : open && ada ? 'bg-[#182845] border-[#22365c] text-[#e8eefc]' : 'bg-[#0b1220] border-[#1c2b48] text-[#5b6f94]'}`}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
              <div className="text-[10.5px] text-[#7f93b8] mt-1">{t.deskripsi}</div>
            </div>
          );
        })}
      </aside>

      {/* Area bermain */}
      <section className="rounded-xl border border-[#22365c] bg-[#111c33] p-4 min-w-0">
        {!level ? (
          <div className="text-[#cfe0ff] space-y-2">
            <h3 className="text-[16px] font-semibold">Level {aktif} · materi belum tersedia</h3>
            <p className="text-[13px] text-[#9fb0d0]">Level ini sedang disusun. Level yang lebih tinggi akan terbuka berurutan setelah level sebelumnya lulus.</p>
          </div>
        ) : !terbuka(aktif) ? (
          <div className="text-[#cfe0ff] space-y-2">
            <h3 className="text-[16px] font-semibold">🔒 Level {aktif} terkunci</h3>
            <p className="text-[13px] text-[#9fb0d0]">Selesaikan Level {aktif - 1} dengan lulus terlebih dahulu.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <div className="text-[11.5px] text-[#7f93b8]">Level {level.nomor} / 183 · {tierOf(level.nomor).nama} · {level.keputusan.length} keputusan · lulus ≥ {Math.round(level.syaratLulus * 100)}%</div>
              <h3 className="text-[18px] font-bold text-[#e8eefc]">{level.judul}</h3>
              <p className="text-[13px] text-[#cfe0ff]">{level.tujuan}</p>
            </div>
            <div className="rounded-lg bg-[#0b1220] border border-[#22365c] p-3">
              <div className="text-[12px] font-semibold text-[#e8eefc] mb-1">📘 Materi</div>
              <ul className="list-disc pl-5 text-[12.5px] text-[#cfe0ff] space-y-0.5">{level.materi.map((m, i) => <li key={i}>{m}</li>)}</ul>
            </div>

            {level.keputusan.map((d, i) => (
              <DecisionCard key={d.id} nomor={i + 1} d={d} a={ansOf(d.id)} onChange={(fn) => setAns(d.id, fn)} />
            ))}

            <div className="rounded-lg border border-[#22365c] p-3 flex flex-wrap items-center justify-between gap-3">
              <div className="text-[13px] text-[#cfe0ff]">
                Skor sementara: <b className="text-[#e8eefc]">{skor}</b> / {maks} · {maks ? Math.round((skor / maks) * 100) : 0}%
                {semuaSelesai && <span className={skor / maks >= level.syaratLulus ? ' text-[#34d399] font-semibold' : ' text-[#f87171] font-semibold'}> — {skor / maks >= level.syaratLulus ? 'LULUS' : 'BELUM LULUS, ulangi'}</span>}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => { setJawab({}); setTersimpan(false); }} className="px-3 py-1.5 rounded-md border border-[#22365c] bg-[#182845] text-[#cfe0ff] text-[12.5px] cursor-pointer">Ulangi level</button>
                <button type="button" disabled={!semuaSelesai || tersimpan} onClick={selesaikan} className="px-3 py-1.5 rounded-md bg-[#38bdf8] text-[#06222f] font-semibold text-[12.5px] disabled:opacity-40 cursor-pointer">{tersimpan ? 'Tersimpan ✔' : 'Simpan hasil'}</button>
                {tersimpan && getLevel(aktif + 1) && <button type="button" onClick={() => pilihLevel(aktif + 1)} className="px-3 py-1.5 rounded-md bg-[#34d399] text-[#06222f] font-semibold text-[12.5px] cursor-pointer">Level berikutnya →</button>}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function Feedback({ benar, umpan, d }: { benar: boolean; umpan?: string; d: Decision }) {
  return (
    <div className={`mt-2 rounded-md border p-2.5 text-[12.5px] space-y-1 ${benar ? 'border-[#34d399]/50 bg-[#052e1b]' : 'border-[#f87171]/50 bg-[#2a0f14]'}`}>
      {umpan && <div className={benar ? 'text-[#86efac] font-semibold' : 'text-[#fca5a5] font-semibold'}>{umpan}</div>}
      <div className="text-[#cfe0ff]"><b>Pembahasan:</b> {d.pembahasan}</div>
      <div className="text-[#f8b4b4]"><b>Kesalahan umum:</b> {d.kesalahanUmum}</div>
      <div className="text-[#86efac]"><b>Mitigasi:</b> {d.mitigasi}</div>
    </div>
  );
}

function DecisionCard({ nomor, d, a, onChange }: { nomor: number; d: Decision; a: Ans; onChange: (fn: (a: Ans) => Ans) => void }) {
  const sudahAdaJawaban = a.salah > 0 || a.selesai;
  const header = (
    <div className="flex items-center justify-between gap-2 mb-2">
      <div className="text-[13px] font-semibold text-[#e8eefc]">Keputusan {nomor} <span className="text-[11px] font-normal text-[#7f93b8] uppercase">{labelJenis(d.jenis)}</span></div>
      <div className="text-[11.5px] text-[#9fb0d0]">{a.selesai ? '✔ selesai' : `${d.poin} poin`}{a.salah > 0 && ` · salah ${a.salah}×`}</div>
    </div>
  );

  if (d.jenis === 'urutan' && d.langkah) {
    const urutanTampil = acak(d.langkah, d.id);
    const benarSeq = d.urutanBenar ?? d.langkah.map((_, i) => i);
    return (
      <div className="rounded-lg border border-[#22365c] bg-[#0b1220] p-3">
        {header}
        <p className="text-[13px] text-[#cfe0ff] mb-2">{d.prompt}</p>
        <div className="space-y-1.5">
          {urutanTampil.map((li) => {
            const sudah = a.urutan.includes(li);
            return (
              <button
                key={li}
                type="button"
                disabled={sudah || a.selesai}
                onClick={() => {
                  const k = a.urutan.length;
                  const benar = benarSeq[k] === li;
                  if (benar) {
                    onChange((p) => ({ ...p, urutan: [...p.urutan, li], selesai: p.urutan.length + 1 === benarSeq.length, umpan: undefined }));
                  } else {
                    onChange((p) => ({ ...p, salah: p.salah + 1, umpan: `Belum tepat: "${d.langkah![li]}" belum waktunya. Langkah berikutnya: "${d.langkah![benarSeq[k]]}".` }));
                  }
                }}
                className="w-full text-left rounded-md border border-[#22365c] bg-[#182845] px-3 py-2 text-[12.5px] text-[#e8eefc] disabled:opacity-50 cursor-pointer disabled:cursor-default"
              >
                {sudah ? `${a.urutan.indexOf(li) + 1}. ` : '• '}{d.langkah![li]}
              </button>
            );
          })}
        </div>
        {(a.umpan || a.salah > 0) && !a.selesai && <Feedback benar={false} umpan={a.umpan} d={d} />}
        {a.selesai && <Feedback benar umpan="Urutan benar! Setiap langkah sudah sesuai alur." d={d} />}
      </div>
    );
  }

  if (d.jenis === 'dragdrop' && d.pasangan) {
    const defTampil = acak(d.pasangan, d.id + 'def');
    return (
      <div className="rounded-lg border border-[#22365c] bg-[#0b1220] p-3">
        {header}
        <p className="text-[13px] text-[#cfe0ff] mb-2">{d.prompt}</p>
        <div className="space-y-2">
          {d.pasangan.map((pr, i) => {
            const ok = a.pasanganOk[i];
            const chosen = a.pasangan[i];
            return (
              <div key={i} className="grid md:grid-cols-[1fr_1.4fr] gap-2 items-center text-[12.5px]">
                <div className="text-[#e8eefc] font-semibold">{pr.istilah}</div>
                <select
                  disabled={ok || a.selesai}
                  value={chosen ?? ''}
                  onChange={(e) => {
                    const j = Number(e.target.value);
                    const benar = j === i;
                    onChange((p) => ({
                      ...p,
                      pasangan: { ...p.pasangan, [i]: j },
                      pasanganOk: benar ? { ...p.pasanganOk, [i]: true } : p.pasanganOk,
                      salah: benar ? p.salah : p.salah + 1,
                      selesai: benar && Object.keys({ ...p.pasanganOk, [i]: true }).length === d.pasangan!.length,
                      umpan: benar ? `Tepat: ${pr.istilah} ↔ ${pr.definisi}` : `Belum tepat untuk "${pr.istilah}". ${d.pasangan![j].definisi} bukan definisi yang tepat.`,
                    }));
                  }}
                  className="rounded-md bg-[#182845] border border-[#22365c] px-2 py-1.5 text-[#e8eefc]"
                >
                  <option value="">— pilih definisi —</option>
                  {defTampil.map((j) => (
                    <option key={j} value={j}>{d.pasangan![j].definisi}</option>
                  ))}
                </select>
                {ok && <span className="md:col-span-2 text-[#86efac]">✔ cocok</span>}
              </div>
            );
          })}
        </div>
        {a.umpan && <Feedback benar={!!a.selesai || (!!a.umpan && a.umpan.startsWith('Tepat'))} umpan={a.umpan} d={d} />}
        {!a.umpan && a.salah === 0 && a.selesai && <Feedback benar umpan="Semua pasangan benar." d={d} />}
      </div>
    );
  }

  // pilihan, hitung, skenario, benar_salah
  const opsi = d.opsi ?? [];
  return (
    <div className="rounded-lg border border-[#22365c] bg-[#0b1220] p-3">
      {header}
      <p className="text-[13px] text-[#cfe0ff]">{d.prompt}</p>
      {d.konteks && <p className="text-[12px] text-[#9fb0d0] mt-1 italic">{d.konteks}</p>}
      <div className="mt-2 grid gap-1.5">
        {opsi.map((o, i) => {
          const dipilihBenar = a.selesai && a.pilih === i;
          const salahDicoba = a.dicoba.includes(i) && !o.benar;
          return (
            <button
              key={i}
              type="button"
              disabled={a.selesai || salahDicoba}
              onClick={() => {
                if (o.benar) onChange((p) => ({ ...p, selesai: true, pilih: i, dicoba: [...p.dicoba, i], umpan: o.umpanBalik }));
                else onChange((p) => ({ ...p, salah: p.salah + 1, dicoba: [...p.dicoba, i], umpan: o.umpanBalik }));
              }}
              className={`text-left rounded-md border px-3 py-2 text-[12.5px] cursor-pointer disabled:cursor-default ${dipilihBenar ? 'border-[#34d399] bg-[#052e1b] text-[#bbf7d0]' : salahDicoba ? 'border-[#f87171]/60 bg-[#2a0f14] text-[#fca5a5] line-through' : 'border-[#22365c] bg-[#182845] text-[#e8eefc] hover:border-[#38bdf8]'}`}
            >
              {String.fromCharCode(65 + i)}. {o.teks}
            </button>
          );
        })}
      </div>
      {sudahAdaJawaban && (
        <Feedback benar={a.selesai} umpan={a.umpan} d={d} />
      )}
    </div>
  );
}

function labelJenis(j: Decision['jenis']) {
  return ({ pilihan: 'pilihan ganda', urutan: 'susun urutan', hitung: 'hitung', skenario: 'skenario', benar_salah: 'benar / salah', dragdrop: 'pasangkan' } as const)[j];
}

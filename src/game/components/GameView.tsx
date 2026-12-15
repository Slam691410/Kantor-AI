import { useState } from 'react';
import { LevelPlay } from './LevelPlay';
import { MarketTerminal } from './MarketTerminal';
import { useProgress } from '../hooks/useProgress';
import { ALL_LEVELS } from '../data';
import { TOTAL_LEVEL } from '../types';

type Sub = 'belajar' | 'pasar';

export function GameView() {
  const [sub, setSub] = useState<Sub>('belajar');
  const { progress, simpanHasil } = useProgress();
  const lulus = Object.values(progress).filter((r) => r.lulus).length;
  const xp = Object.values(progress).reduce((a, r) => a + (r.lulus ? r.xp : 0), 0);

  return (
    <div className="space-y-4">
      <header className="rounded-xl border border-[#22365c] bg-gradient-to-br from-[#182845] to-[#0b1220] p-5">
        <h2 className="text-[20px] font-bold text-[#e8eefc]">🎮 Game Belajar Investasi — {TOTAL_LEVEL} Level</h2>
        <p className="text-[13px] text-[#cfe0ff] mt-1 max-w-[860px]">
          Dari <b>Level Pemula</b> sampai <b>Trading Kelas Expert</b>. Setiap keputusan langsung dijawab dengan umpan balik, kesalahan umum, dan mitigasinya.
          Di <b>Pasar Live</b>, pasar simulasi bergerak secara realtime dan Anda bebas memilih sendiri cara mengambil keputusan.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-[12.5px]">
          <span className="rounded-md bg-[#0b1220] border border-[#22365c] px-2.5 py-1 text-[#cfe0ff]">Lulus <b>{lulus}</b> / {TOTAL_LEVEL}</span>
          <span className="rounded-md bg-[#0b1220] border border-[#22365c] px-2.5 py-1 text-[#cfe0ff]">XP <b>{xp}</b></span>
          <span className="rounded-md bg-[#0b1220] border border-[#22365c] px-2.5 py-1 text-[#cfe0ff]">Materi tersedia <b>{ALL_LEVELS.length}</b> / {TOTAL_LEVEL}</span>
        </div>
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={() => setSub('belajar')} className={`px-4 py-2 rounded-lg text-[13px] font-semibold border cursor-pointer ${sub === 'belajar' ? 'bg-[#38bdf8] text-[#06222f] border-[#38bdf8]' : 'bg-[#182845] text-[#cfe0ff] border-[#22365c]'}`}>📚 183 Level Belajar</button>
          <button type="button" onClick={() => setSub('pasar')} className={`px-4 py-2 rounded-lg text-[13px] font-semibold border cursor-pointer ${sub === 'pasar' ? 'bg-[#38bdf8] text-[#06222f] border-[#38bdf8]' : 'bg-[#182845] text-[#cfe0ff] border-[#22365c]'}`}>📈 Pasar Live (bebas)</button>
        </div>
      </header>
      {sub === 'belajar' ? <LevelPlay progress={progress} onSelesai={simpanHasil} /> : <MarketTerminal />}
    </div>
  );
}

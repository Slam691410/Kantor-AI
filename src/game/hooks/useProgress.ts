import { useCallback, useState } from 'react';

export interface LevelResult {
  skor: number;
  maks: number;
  lulus: boolean;
  bintang: number;
  xp: number;
}
export type Progress = Record<number, LevelResult>;

const KEY = 'game_invest_progress_v1';

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Progress;
  } catch {
    /* abaikan */
  }
  return {};
}

/** Progres belajar 183 level, tersimpan di browser. Menyimpan hasil terbaik per level. */
export function useProgress() {
  const [progress, setProgress] = useState<Progress>(load);
  const simpanHasil = useCallback((nomor: number, hasil: LevelResult) => {
    setProgress((prev) => {
      const lama = prev[nomor];
      const terbaik: LevelResult = !lama || hasil.skor > lama.skor ? hasil : { ...lama, lulus: lama.lulus || hasil.lulus };
      const next = { ...prev, [nomor]: terbaik };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* abaikan */
      }
      return next;
    });
  }, []);
  return { progress, simpanHasil };
}

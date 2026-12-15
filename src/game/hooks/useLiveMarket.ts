import { useEffect, useState } from 'react';
import type { Snapshot } from '../engine/market';

export type LiveSnap = Snapshot & { serverTime: number };

/** Ambil snapshot pasar bersama dari server setiap `intervalMs` (realtime untuk semua pengunjung). */
export function useLiveMarket(intervalMs = 1500) {
  const [snap, setSnap] = useState<LiveSnap | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const load = async () => {
      try {
        const r = await fetch('/api/game/market', { cache: 'no-store' });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const j = (await r.json()) as LiveSnap;
        if (alive) {
          setSnap(j);
          setErr(null);
        }
      } catch {
        if (alive) setErr('Koneksi pasar terputus — mencoba lagi…');
      } finally {
        if (alive) timer = setTimeout(load, intervalMs);
      }
    };
    load();
    return () => {
      alive = false;
      if (timer) clearTimeout(timer);
    };
  }, [intervalMs]);
  return { snap, err };
}

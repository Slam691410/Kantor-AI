import { useCallback, useRef, useState } from 'react';
import { buatPortofolio, type Port } from '../engine/portfolio';

const KEY = 'game_invest_port_v1';

function load(): Port {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Port;
  } catch {
    /* abaikan */
  }
  return buatPortofolio();
}

function simpan(p: Port) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* abaikan */
  }
}

/** Portofolio simulasi tersimpan di browser. `ubah` bersifat sinkron: mutasi pada salinan, simpan, lalu kembalikan hasil. */
export function usePortfolio() {
  const [port, setPort] = useState<Port>(load);
  const ref = useRef<Port>(port);
  if (ref.current !== port && ref.current === undefined) ref.current = port;
  const ubah = useCallback(<T,>(fn: (p: Port) => T): T => {
    const salinan = structuredClone(ref.current) as Port;
    const hasil = fn(salinan);
    ref.current = salinan;
    simpan(salinan);
    setPort(salinan);
    return hasil;
  }, []);
  const reset = useCallback(() => {
    const baru = buatPortofolio();
    ref.current = baru;
    simpan(baru);
    setPort(baru);
  }, []);
  return { port, ubah, reset };
}

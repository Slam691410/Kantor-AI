import type { Level } from '../types';
import { LEVELS_001_030 } from './levels-001-030';
import { LEVELS_031_060 } from './levels-031-060';
import { LEVELS_061_095 } from './levels-061-095';

// Gabungkan seluruh level yang sudah tersedia. Level 96–183 ditambahkan pada file-file berikutnya.
export const ALL_LEVELS: Level[] = [...LEVELS_001_030, ...LEVELS_031_060, ...LEVELS_061_095].sort((a, b) => a.nomor - b.nomor);

export function getLevel(nomor: number): Level | undefined {
  return ALL_LEVELS.find((l) => l.nomor === nomor);
}

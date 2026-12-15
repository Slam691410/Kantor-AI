import type { Level } from '../types';
import { LEVELS_001_030 } from './levels-001-030';
import { LEVELS_031_060 } from './levels-031-060';
import { LEVELS_061_095 } from './levels-061-095';
import { LEVELS_096_130 } from './levels-096-130';
import { LEVELS_131_160 } from './levels-131-160';
import { LEVELS_161_183 } from './levels-161-183';

// Seluruh 183 level (Pemula → Trading Kelas Expert), diurutkan berdasarkan nomor.
export const ALL_LEVELS: Level[] = [
  ...LEVELS_001_030,
  ...LEVELS_031_060,
  ...LEVELS_061_095,
  ...LEVELS_096_130,
  ...LEVELS_131_160,
  ...LEVELS_161_183,
].sort((a, b) => a.nomor - b.nomor);

export function getLevel(nomor: number): Level | undefined {
  return ALL_LEVELS.find((l) => l.nomor === nomor);
}

// Helper ringkas untuk menulis data level secara konsisten.
import type { Decision, DecisionKind, Level } from '../types';
import { tierOf } from '../types';

type OpsiTuple = [teks: string, benar: boolean, umpan: string];

function opsiOf(list: OpsiTuple[]) {
  return list.map(([teks, benar, umpanBalik]) => ({ teks, benar, umpanBalik }));
}

function baseDecision(
  id: string,
  jenis: DecisionKind,
  prompt: string,
  opsi: OpsiTuple[],
  pembahasan: string,
  kesalahanUmum: string,
  mitigasi: string,
  konteks?: string,
): Decision {
  return {
    id,
    jenis,
    prompt,
    konteks,
    opsi: opsiOf(opsi),
    pembahasan,
    kesalahanUmum,
    mitigasi,
    poin: 10,
  };
}

/** Pilihan ganda. opsi: [teks, benar, umpanBalik][] */
export const pil = (id: string, prompt: string, opsi: OpsiTuple[], pembahasan: string, salah: string, mit: string, konteks?: string): Decision =>
  baseDecision(id, 'pilihan', prompt, opsi, pembahasan, salah, mit, konteks);

/** Hitung angka: opsi berupa jawaban angka */
export const hit = (id: string, prompt: string, konteks: string, opsi: OpsiTuple[], pembahasan: string, salah: string, mit: string): Decision =>
  baseDecision(id, 'hitung', prompt, opsi, pembahasan, salah, mit, konteks);

/** Skenario nyata */
export const sen = (id: string, prompt: string, konteks: string, opsi: OpsiTuple[], pembahasan: string, salah: string, mit: string): Decision =>
  baseDecision(id, 'skenario', prompt, opsi, pembahasan, salah, mit, konteks);

/** Benar / salah. umpanBenar = penjelasan bila pernyataan benar; umpanSalah = penjelasan bila pernyataan salah. */
export const bs = (
  id: string,
  prompt: string,
  benarJawaban: boolean,
  umpanBenar: string,
  umpanSalah: string,
  pembahasan: string,
  salah: string,
  mit: string,
): Decision => {
  const expl = (benarJawaban ? umpanBenar : umpanSalah).replace(/^(Benar|Salah)\.\s*/, '');
  return baseDecision(
    id,
    'benar_salah',
    prompt,
    [
      ['Benar', benarJawaban, benarJawaban ? `Tepat! ${expl}` : `Belum tepat. ${expl}`],
      ['Salah', !benarJawaban, !benarJawaban ? `Tepat! ${expl}` : `Belum tepat. ${expl}`],
    ],
    pembahasan,
    salah,
    mit,
  );
};

/** Pasangkan istilah dengan definisi. */
export function dd(id: string, prompt: string, pasangan: Array<[string, string]>, pembahasan: string, salah: string, mit: string): Decision {
  return {
    ...baseDecision(id, 'dragdrop', prompt, [], pembahasan, salah, mit),
    pasangan: pasangan.map(([istilah, definisi]) => ({ istilah, definisi })),
  };
}

/** Susun urutan langkah. langkah ditulis dalam urutan BENAR. */
export function ur(id: string, prompt: string, langkah: string[], pembahasan: string, salah: string, mit: string): Decision {
  return {
    ...baseDecision(id, 'urutan', prompt, [], pembahasan, salah, mit),
    langkah,
    urutanBenar: langkah.map((_, i) => i),
  };
}

/** Bangun satu level. */
export function L(
  nomor: number,
  judul: string,
  tujuan: string,
  materi: string[],
  keputusan: Decision[],
  opsi?: { tantangan?: string },
): Level {
  // Aturan tunggal untuk seluruh 183 level: ujian (kelipatan 10 dan level 183) = 100 XP & lulus 70%; lainnya = 60 XP & lulus 60%.
  const ujian = nomor % 10 === 0 || nomor === 183; // ujian akhir (Expert) juga 100 XP & lulus 70%
  const tier = tierOf(nomor).id;
  return {
    id: `L${String(nomor).padStart(3, '0')}`,
    nomor,
    tier,
    judul,
    tujuan,
    materi,
    keputusan,
    syaratLulus: ujian ? 0.7 : 0.6,
    xp: ujian ? 100 : 60,
    tantangan: opsi?.tantangan,
  };
}

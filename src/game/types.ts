// Tipe inti Game Belajar Investasi — 183 Level (Level Pemula → Trading Kelas Expert)

export type TierId = 'pemula' | 'dasar' | 'menengah' | 'mahir' | 'profesional' | 'expert';

export interface TierDef {
  id: TierId;
  nama: string;
  mulai: number; // nomor level pertama (1-based)
  selesai: number; // nomor level terakhir
  warna: string; // warna aksen tier
  ikon: string; // emoji ikon tier
  deskripsi: string;
}

export type DecisionKind =
  | 'pilihan' // pilih 1 dari 3–4 opsi
  | 'urutan' // susun urutan langkah yang benar
  | 'hitung' // hitung angka (diberi pilihan jawaban)
  | 'skenario' // keputusan dalam skenario nyata
  | 'benar_salah' // benar/salah
  | 'dragdrop'; // pasangkan istilah dengan definisi

export interface DecisionOption {
  teks: string;
  benar: boolean;
  // penjelasan yang muncul INSTAN saat opsi ini dipilih (benar maupun salah)
  umpanBalik: string;
}

export interface Decision {
  id: string; // unik, mis. "L001-D1"
  jenis: DecisionKind;
  prompt: string; // pertanyaan / situasi
  konteks?: string; // data pendukung (angka, tabel mini, cerita)
  opsi?: DecisionOption[]; // untuk pilihan/hitung/skenario/benar_salah
  // untuk 'urutan': langkah-langkah dalam urutan acak; indeksBenar = urutan benar
  langkah?: string[];
  urutanBenar?: number[]; // indeks ke dalam langkah[] yang membentuk urutan benar
  // untuk 'dragdrop': pasangan istilah–definisi
  pasangan?: Array<{ istilah: string; definisi: string }>;
  // kunci jawaban untuk 'hitung' bila opsi tidak dipakai (opsional)
  jawabanAngka?: number;
  // penjelasan kunci setelah semua keputusan selesai
  pembahasan: string;
  // kesalahan umum + mitigasinya (wajib tampil instan)
  kesalahanUmum: string;
  mitigasi: string;
  poin: number; // poin maksimum keputusan ini
}

export interface Level {
  id: string; // "L001"
  nomor: number; // 1..183
  tier: TierId;
  judul: string;
  tujuan: string; // tujuan pembelajaran level
  materi: string[]; // poin materi singkat yang ditampilkan sebelum bermain
  keputusan: Decision[]; // 2–4 keputusan per level
  // syarat lulus: proporsi poin yang harus dicapai (0..1)
  syaratLulus: number;
  // XP yang diberikan saat lulus
  xp: number;
  // tantangan khusus (opsional)
  tantangan?: string;
}

export interface GameProgress {
  levelSelesai: Record<string, { poin: number; maks: number; bintang: number; xp: number; lulus: boolean }>;
  totalXp: number;
  levelTerbuka: number; // nomor level tertinggi yang terbuka
  levelAktif: number;
  namaPemain: string;
  mulaiPada: string;
  terakhirMain: string;
  totalKeputusanBenar: number;
  totalKeputusan: number;
  totalWaktuDetik: number;
}

export const TOTAL_LEVEL = 183;

export const TIERS: TierDef[] = [
  {
    id: 'pemula',
    nama: 'Level Pemula',
    mulai: 1,
    selesai: 30,
    warna: '#34d399',
    ikon: '🌱',
    deskripsi: 'Fondasi: apa itu investasi, tujuan keuangan, dan kebiasaan uang yang sehat.',
  },
  {
    id: 'dasar',
    nama: 'Dasar Investasi',
    mulai: 31,
    selesai: 60,
    warna: '#38bdf8',
    ikon: '📘',
    deskripsi: 'Produk investasi, reksa dana, saham, obligasi, dan cara membaca laporan keuangan dasar.',
  },
  {
    id: 'menengah',
    nama: 'Menengah',
    mulai: 61,
    selesai: 95,
    warna: '#a78bfa',
    ikon: '📈',
    deskripsi: 'Analisis teknikal & fundamental, diversifikasi, manajemen risiko, dan psikologi pasar.',
  },
  {
    id: 'mahir',
    nama: 'Mahir',
    mulai: 96,
    selesai: 130,
    warna: '#fbbf24',
    ikon: '🧭',
    deskripsi: 'Strategi portofolio, valuasi lanjutan, derivatif dasar, dan perencanaan keuangan terpadu.',
  },
  {
    id: 'profesional',
    nama: 'Profesional',
    mulai: 131,
    selesai: 160,
    warna: '#fb923c',
    ikon: '🏛️',
    deskripsi: 'Manajemen dana, kepatuhan, etika, dan strategi institusional tingkat lanjut.',
  },
  {
    id: 'expert',
    nama: 'Trading Kelas Expert',
    mulai: 161,
    selesai: 183,
    warna: '#f87171',
    ikon: '👑',
    deskripsi: 'Trading tingkat expert: order flow, risk engine, algo, dan keputusan milidetik.',
  },
];

export function tierOf(nomor: number): TierDef {
  return TIERS.find((t) => nomor >= t.mulai && nomor <= t.selesai) ?? TIERS[0];
}

export function formatRp(n: number): string {
  if (!Number.isFinite(n)) return 'Rp0';
  const abs = Math.abs(n);
  if (abs >= 1_000_000_000) return `Rp${(n / 1_000_000_000).toFixed(2).replace('.', ',')} M`;
  if (abs >= 1_000_000) return `Rp${(n / 1_000_000).toFixed(2).replace('.', ',')} jt`;
  if (abs >= 1_000) return `Rp${(n / 1_000).toFixed(1).replace('.', ',')} rb`;
  return `Rp${Math.round(n).toLocaleString('id-ID')}`;
}

export function formatPersen(n: number): string {
  return `${n.toFixed(2).replace('.', ',')}%`;
}

#!/usr/bin/env node
/**
 * Secret scan — T-01 / T-15.
 *
 * Memindai file terlacak Git dan file untracked non-ignored untuk pola rahasia
 * yang tidak boleh ada di repo publik: kunci API Google (AIza…), kunci privat,
 * token umum, dan kredensial tertanam. Keluar dengan kode 1 bila ditemukan.
 *
 * Jalankan: node scripts/secret-scan.mjs
 * (juga dijalankan otomatis oleh .github/workflows/secret-scan.yml)
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

// Pola kritis: berlaku untuk SEMUA file termasuk artefak build.
const CRITICAL_PATTERNS = [
  { name: 'Google API key (AIza…)', re: /AIza[0-9A-Za-z\-_]{35}/g },
  { name: 'Private key block', re: /-----BEGIN (?:RSA |EC |OPENSSH |DSA |ENCRYPTED )?PRIVATE KEY-----/g },
];

// Pola assignment: hanya untuk sumber (bundle minifikasi memicu false positive).
const PLACEHOLDER_VALUE = /^(?:REPLACE_WITH_|YOUR_|MY_|EXAMPLE_|CHANGEME|CHANGE_ME|TODO_|DUMMY_|SAMPLE_|PLACEHOLDER_)/i;

const SOURCE_PATTERNS = [
  {
    name: 'Hardcoded password assignment',
    re: /["']?(?:password|passwd|pwd)["']?\s*[:=]\s*["'](?<value>[^"'\r\n]{8,}?)["']/gi,
  },
  {
    name: 'Hardcoded secret assignment',
    re: /["']?(?:api[_-]?key|secret|token)["']?\s*[:=]\s*["'](?<value>[A-Za-z0-9_\-]{20,})["']/gi,
  },
];

// Artefak hasil build (dibangkitkan dari sumber yang sudah dipindai).
const GENERATED = new Set(['versi-appscript/Index.html']);

function trackedFiles() {
  try {
    // Terlacak + untracked yang tidak diabaikan Git (menangkap kunci yang
    // baru saja ditambahkan sebelum sempat di-commit).
    const out = execSync('git ls-files --cached --others --exclude-standard', {
      cwd: root,
      encoding: 'utf8',
    });
    return out.split('\n').map((s) => s.trim()).filter(Boolean);
  } catch {
    // Fallback: pindai semua file (di luar node_modules/.git/dist).
    const files = [];
    const walk = (dir) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        if (['node_modules', '.git', 'dist', 'build'].includes(e.name)) continue;
        const p = path.join(dir, e.name);
        if (e.isDirectory()) walk(p);
        else files.push(path.relative(root, p));
      }
    };
    walk(root);
    return files;
  }
}

let findings = 0;
for (const rel of trackedFiles()) {
  const abs = path.join(root, rel);
  let text;
  try {
    text = fs.readFileSync(abs, 'utf8');
  } catch {
    continue; // biner / tidak terbaca
  }
  if (text.includes('\0')) continue;
  const patterns = GENERATED.has(rel) ? CRITICAL_PATTERNS : [...CRITICAL_PATTERNS, ...SOURCE_PATTERNS];
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    for (const { name, re } of patterns) {
      re.lastIndex = 0;
      for (const match of line.matchAll(re)) {
        const value = match.groups?.value;
        if (value && PLACEHOLDER_VALUE.test(value)) continue;
        console.error(`[SECRET] ${rel}:${i + 1} — ${name}`);
        findings += 1;
      }
    }
  });
}

if (findings > 0) {
  console.error(`\nGagal: ${findings} temuan rahasia di repo. Hapus nilai nyata, pindahkan ke environment (.env / Vercel / Supabase Vault), lalu ulangi.`);
  process.exit(1);
}
console.log('Bersih: tidak ada pola rahasia pada file terlacak maupun untracked non-ignored.');

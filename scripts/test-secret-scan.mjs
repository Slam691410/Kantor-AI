#!/usr/bin/env node
/**
 * Smoke-test the repository secret scanner with synthetic secret-shaped values.
 * The fixture is created only for the duration of the test and removed even
 * when an assertion fails. No real credential is used or printed.
 */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.cwd();
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const scanner = path.join(scriptDir, 'secret-scan.mjs');
const fixtureName = `secret-scan-fixture-${process.pid}.json`;
const fixturePath = path.join(root, fixtureName);
const syntheticValues = [
  `AIza${'A'.repeat(35)}`,
  ['-----BEGIN ', 'ENCRYPTED ', 'PRIVATE KEY-----'].join(''),
  `Password-${'P'.repeat(18)}`,
  'T'.repeat(28),
];

try {
  const [keyValue, privateKeyValue, passwordValue, tokenValue] = syntheticValues;
  const fixture = {
    apiKey: keyValue,
    privateKey: privateKeyValue,
    password: passwordValue,
    token: tokenValue,
  };
  fs.writeFileSync(fixturePath, JSON.stringify(fixture) + '\n', {
    flag: 'wx',
    mode: 0o600,
  });

  const detected = spawnSync(process.execPath, [scanner], {
    cwd: root,
    encoding: 'utf8',
  });
  const detectedOutput = `${detected.stdout || ''}${detected.stderr || ''}`;
  assert.equal(detected.status, 1, 'scanner must fail when synthetic secrets are present');
  assert.match(detectedOutput, /Google API key/);
  assert.match(detectedOutput, /Private key block/);
  assert.match(detectedOutput, /Hardcoded password assignment/);
  assert.match(detectedOutput, /Hardcoded secret assignment/);
  assert.ok(detectedOutput.includes(fixtureName), 'scanner output should identify the fixture');
  for (const value of syntheticValues) {
    assert.ok(!detectedOutput.includes(value), 'scanner must not print secret-shaped values');
  }
} finally {
  fs.rmSync(fixturePath, { force: true });
}

const clean = spawnSync(process.execPath, [scanner], {
  cwd: root,
  encoding: 'utf8',
});
assert.equal(clean.status, 0, `scanner must pass after fixture removal: ${clean.stderr || clean.stdout}`);
console.log('Secret scanner test passed: detects synthetic credentials, excludes placeholders, and passes on a clean tree.');

import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { diagnose } from '../presence-engine/doctor.mjs';

test('doctor distinguishes installed plugin files from a live authenticated connection', async () => {
  const home = mkdtempSync(join(tmpdir(), 'presence-doctor-'));
  const root = join(home, 'Library/Application Support/EnhancedPresence');
  mkdirSync(root, { recursive: true });
  try {
    writeFileSync(join(root, 'config.local.json'), JSON.stringify({ enabled: true, output: 'vencord' }), { mode: 0o600 });
    const status = source => writeFileSync(join(root, 'status.local.json'), JSON.stringify({ updatedAt: Date.now(), music: { available: false }, perf: { cpuPercent: 0, rssMB: 30, source } }), { mode: 0o600 });
    for (const [source, expected] of [['ipc', false], ['vencord', true]]) {
      status(source);
      const checks = await diagnose({ home });
      assert.equal(checks.find(c => c.name === 'Vencord plugin is connected')?.ok, expected);
      assert.equal(checks.some(c => /hook is installed/.test(c.name)), false);
    }
  } finally { rmSync(home, { recursive: true, force: true }); }
});

test('doctor flags connected builds that lack either side of music artwork lookup', async () => {
  const home = mkdtempSync(join(tmpdir(), 'presence-doctor-music-'));
  const root = join(home, 'Library/Application Support/EnhancedPresence');
  const dist = join(home, 'Library/Application Support/Vencord/dist');
  mkdirSync(root, { recursive: true }); mkdirSync(dist, { recursive: true });
  try {
    writeFileSync(join(root, 'config.local.json'), JSON.stringify({ enabled: true, output: 'vencord' }), { mode: 0o600 });
    writeFileSync(join(root, 'status.local.json'), JSON.stringify({ updatedAt: Date.now(), music: { available: false }, perf: { cpuPercent: 0, rssMB: 30, source: 'vencord' } }), { mode: 0o600 });
    for (const [renderer, native, expected] of [
      ['EnhancedPresenceUniversal', 'old native build', false],
      ['EnhancedPresenceUniversal getMusicImages', 'old native build', false],
      ['EnhancedPresenceUniversal', 'getMusicImages storefrontIdentifier', false],
      ['EnhancedPresenceUniversal getMusicImages', 'getMusicImages', false],
      ['EnhancedPresenceUniversal getMusicImages', 'getMusicImages storefrontIdentifier', true]
    ]) {
      writeFileSync(join(dist, 'renderer.js'), renderer);
      writeFileSync(join(dist, 'vencordDesktopMain.js'), native);
      const checks = await diagnose({ home });
      assert.equal(checks.find(c => c.name === 'Vencord plugin is connected')?.ok, true);
      const artwork = checks.find(c => c.name === 'Installed Vencord supports album and artist artwork');
      assert.equal(artwork?.ok, expected);
      if (!expected) assert.match(artwork.fix, /rebuild|update/i);
    }
    writeFileSync(join(root, 'config.local.json'), JSON.stringify({ output: 'ipc' }), { mode: 0o600 });
    assert.equal((await diagnose({ home })).some(c => c.name === 'Installed Vencord supports album and artist artwork'), false);
  } finally { rmSync(home, { recursive: true, force: true }); }
});

test('doctor checks the versioned Discord archive used by the repair agent', async () => {
  const home = mkdtempSync(join(tmpdir(), 'presence-doctor-versioned-'));
  const resources = join(home, 'Applications/Discord.app/Contents/Resources');
  const versioned = join(home, 'Library/Application Support/discord/app-0.0.424/Discord.app/Contents/Resources');
  try {
    mkdirSync(versioned, { recursive: true });
    writeFileSync(join(versioned, 'app.asar'), 'require("Vencord/dist/patcher.js")');
    const checks = await diagnose({ home, resources });
    assert.equal(checks.find(c => c.name === 'Discord is patched to load Vencord')?.ok, true);
  } finally { rmSync(home, { recursive: true, force: true }); }
});

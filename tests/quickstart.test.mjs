import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import * as quickstart from '../scripts/quickstart.mjs';
import { parseArguments, requiredTools, companionArgs, validateManagedRevision, VENCORD_REV, pnpmPackage } from '../scripts/quickstart.mjs';

test('quickstart rejects missing option values, unknown flags and invalid application IDs', () => {
  assert.throws(() => parseArguments(['--application-id']), /requires a value/);
  assert.throws(() => parseArguments(['--vencord', '--standalone']), /requires a value/);
  assert.throws(() => parseArguments(['--surprise']), /Unknown option/);
  assert.throws(() => parseArguments(['--application-id', 'token']), /17 to 20 digits/);
});

test('standalone preflight does not require Vencord build tools', () => {
  assert.deepEqual(requiredTools(true), ['swiftc', 'cmake']);
  assert.deepEqual(requiredTools(false), ['swiftc', 'cmake', 'git', 'npx', 'xcodebuild']);
});

test('setup uses the exact upstream pnpm version without a global version-switching shim', () => {
  assert.equal(pnpmPackage({ packageManager: 'pnpm@12.15.0' }), 'pnpm@12.15.0');
  for (const value of ['pnpm@latest', 'other@12.15.0', undefined]) assert.throws(() => pnpmPackage({ packageManager: value }));
});

test('hooks are opt-in and flags reach the companion installer', () => {
  assert.ok(companionArgs({ standalone: true, withHooks: false }).includes('--no-hooks'));
  assert.ok(companionArgs({ standalone: false, withHooks: true }).includes('--with-hooks'));
  assert.equal(companionArgs({ withHooks: false }).includes('--with-hooks'), false);
});

test('managed Vencord checkouts must stay at the tested revision', () => {
  assert.doesNotThrow(() => validateManagedRevision(VENCORD_REV));
  assert.throws(() => validateManagedRevision('different-revision'), /expected tested Vencord revision/);
});

function migrationFixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'ep-managed-vencord-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const upstream = join(root, 'upstream'), checkout = join(root, 'checkout');
  mkdirSync(upstream);
  const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const commit = () => {
    git(upstream, 'add', 'package.json');
    git(upstream, '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-qm', 'fixture revision');
    return git(upstream, 'rev-parse', 'HEAD');
  };
  git(upstream, 'init', '-q', '--initial-branch=main');
  writeFileSync(join(upstream, 'package.json'), '{"name":"vencord","version":"old"}');
  const previous = commit();
  git(root, 'clone', '-q', '--no-hardlinks', upstream, checkout);
  writeFileSync(join(upstream, 'package.json'), '{"name":"vencord","version":"new"}');
  const target = commit();
  // Exercise a real fetch without the network or the user's installed checkout.
  git(checkout, 'config', `url.${upstream}.insteadOf`, 'https://github.com/Vendicated/Vencord.git');
  return { root, upstream, checkout, previous, target, git };
}

test('managed upgrades fetch the new pin and preserve untracked custom plugins', t => {
  const { checkout, previous, target, git } = migrationFixture(t);
  const plugin = join(checkout, 'src/userplugins/custom');
  mkdirSync(plugin, { recursive: true }); writeFileSync(join(plugin, 'index.ts'), '// keep custom plugin');
  quickstart.updateManagedRevision(checkout, { previous, target });
  assert.equal(git(checkout, 'rev-parse', 'HEAD'), target);
  assert.equal(readFileSync(join(checkout, 'package.json'), 'utf8'), '{"name":"vencord","version":"new"}');
  assert.equal(readFileSync(join(plugin, 'index.ts'), 'utf8'), '// keep custom plugin');
});

test('a checkout at the new pin needs no fetch', t => {
  const { checkout, previous, target, upstream, git } = migrationFixture(t);
  git(checkout, 'fetch', '-q', upstream, target);
  git(checkout, 'checkout', '-q', '--detach', target);
  rmSync(upstream, { recursive: true });
  quickstart.updateManagedRevision(checkout, { previous, target });
  assert.equal(git(checkout, 'rev-parse', 'HEAD'), target);
});

test('managed upgrades refuse tracked edits and staged changes before fetching', t => {
  const { checkout, previous, target, upstream, git } = migrationFixture(t);
  rmSync(upstream, { recursive: true });
  const file = join(checkout, 'package.json'), edited = '{"name":"vencord","custom":true}';
  writeFileSync(file, edited);
  for (const staged of [false, true]) {
    if (staged) git(checkout, 'add', 'package.json');
    assert.throws(() => quickstart.updateManagedRevision(checkout, { previous, target }), /modified|edits/i);
    assert.equal(git(checkout, 'rev-parse', 'HEAD'), previous);
    assert.equal(readFileSync(file, 'utf8'), edited);
  }
});

test('managed upgrades refuse unexpected revisions and preserve the checkout on fetch failure', t => {
  const { checkout, previous, target, upstream, git } = migrationFixture(t);
  assert.throws(() => quickstart.updateManagedRevision(checkout, { previous: 'a'.repeat(40), target }), /expected tested Vencord revision/);
  assert.equal(git(checkout, 'rev-parse', 'HEAD'), previous);
  rmSync(upstream, { recursive: true });
  assert.throws(() => quickstart.updateManagedRevision(checkout, { previous, target }));
  assert.equal(git(checkout, 'rev-parse', 'HEAD'), previous);
  assert.equal(readFileSync(join(checkout, 'package.json'), 'utf8'), '{"name":"vencord","version":"old"}');
});

test('managed upgrades preserve ignored files that collide with the new revision', t => {
  const { checkout, previous, upstream, git } = migrationFixture(t);
  writeFileSync(join(upstream, 'custom.txt'), 'upstream file');
  git(upstream, 'add', 'custom.txt');
  git(upstream, '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-qm', 'add file');
  const target = git(upstream, 'rev-parse', 'HEAD');
  writeFileSync(join(checkout, '.git/info/exclude'), 'custom.txt\n');
  writeFileSync(join(checkout, 'custom.txt'), 'user file');
  assert.throws(() => quickstart.updateManagedRevision(checkout, { previous, target }));
  assert.equal(git(checkout, 'rev-parse', 'HEAD'), previous);
  assert.equal(readFileSync(join(checkout, 'custom.txt'), 'utf8'), 'user file');
});

test('managed upgrades refuse symlinks and subdirectories of another checkout', t => {
  const { checkout, previous, target, root, git } = migrationFixture(t);
  const alias = join(root, 'alias'), subdirectory = join(checkout, 'nested');
  symlinkSync(checkout, alias); mkdirSync(subdirectory);
  for (const directory of [alias, subdirectory]) {
    assert.throws(() => quickstart.updateManagedRevision(directory, { previous, target }), /own regular checkout/);
    assert.equal(git(checkout, 'rev-parse', 'HEAD'), previous);
  }
});

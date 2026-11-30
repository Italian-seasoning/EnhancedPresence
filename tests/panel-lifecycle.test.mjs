import test from 'node:test';
import assert from 'node:assert/strict';
import { panelPosition } from '../vencord-plugin/EnhancedPresenceUniversal/panel-layout.mjs';
import { pollWhileVisible } from '../vencord-plugin/EnhancedPresenceUniversal/visible-poll.mjs';

test('panel stays next to its composer anchor and inside the viewport', () => {
  assert.deepEqual(panelPosition({ right: 1000, top: 700, bottom: 730 }, 440, 300, 1200, 800), { left: 560, top: 392 });
  assert.deepEqual(panelPosition({ right: 100, top: 30, bottom: 60 }, 300, 200, 360, 640), { left: 12, top: 68 });
  assert.deepEqual(panelPosition(null, 336, 616, 360, 640), { left: 12, top: 12 });
  const p = panelPosition({ right: 1200, top: 700, bottom: 730 }, 440, 650, 800, 700);
  assert.equal(p.left, 348); assert.equal(p.top, 38);
});

test('music polling stops hidden, resumes immediately, prevents overlap and cleans up', async () => {
  const listeners = new Set(), intervals = new Set();
  const document = { visibilityState: 'visible', addEventListener(_type, fn) { listeners.add(fn); }, removeEventListener(_type, fn) { listeners.delete(fn); } };
  const timers = { setInterval(fn) { intervals.add(fn); return fn; }, clearInterval(fn) { intervals.delete(fn); } };
  let reads = 0, resolve;
  const stop = pollWhileVisible(() => { reads++; return new Promise(r => resolve = r); }, 2500, { document, timers });
  assert.equal(reads, 1); assert.equal(intervals.size, 1);
  [...intervals][0](); assert.equal(reads, 1);
  resolve(); await Promise.resolve();
  document.visibilityState = 'hidden'; [...listeners][0]();
  assert.equal(intervals.size, 0);
  document.visibilityState = 'visible'; [...listeners][0](); assert.equal(reads, 2);
  const late = [...intervals][0];
  stop(); resolve(); await Promise.resolve(); late();
  assert.equal(reads, 2); assert.equal(intervals.size, 0); assert.equal(listeners.size, 0);
});

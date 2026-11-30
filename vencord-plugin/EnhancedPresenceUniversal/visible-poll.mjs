// GPL-3.0-or-later. No timer or overlapping reads while the document is hidden.
export function pollWhileVisible(read, interval, { document, timers = globalThis }) {
  let stopped = false, reading = false, timer;
  async function refresh() {
    if (stopped || reading || document.visibilityState !== 'visible') return;
    reading = true;
    try { await read(); } finally { reading = false; }
  }
  function visibilityChanged() {
    timers.clearInterval(timer); timer = undefined;
    if (stopped || document.visibilityState !== 'visible') return;
    void refresh();
    timer = timers.setInterval(() => void refresh(), interval);
  }
  document.addEventListener('visibilitychange', visibilityChanged);
  visibilityChanged();
  return () => { stopped = true; timers.clearInterval(timer); document.removeEventListener('visibilitychange', visibilityChanged); };
}

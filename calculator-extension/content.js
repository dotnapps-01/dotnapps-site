// Floating, draggable, resizable calculator: the popup page in an iframe inside a shadow root.
(() => {
  const old = document.getElementById('pocketcalc-host');
  if (old) return old.remove(); // clicking the menu item again closes it

  const host = document.createElement('div');
  host.id = 'pocketcalc-host';
  const root = host.attachShadow({ mode: 'open' });
  const W = 270, H = 462;
  root.innerHTML = `
    <style>
      .win { box-sizing: border-box; position: fixed; left: ${Math.max(0, innerWidth - W - 40)}px; top: 80px; width: ${W}px; height: ${H}px;
        display: flex; flex-direction: column; border-radius: 24px; overflow: hidden; background: #000;
        border: 1px solid #3a3a3c; box-shadow: 0 20px 60px #0008; z-index: 2147483647; }
      .bar { flex: none; height: 28px; display: flex; align-items: center; padding: 0 12px; cursor: grab; touch-action: none; user-select: none; }
      .bar:active { cursor: grabbing; }
      .x { width: 14px; height: 14px; padding: 0; border: 0; border-radius: 50%; background: #ff5f57; cursor: pointer; }
      iframe { flex: 1; width: 100%; border: 0; }
      .grip { position: absolute; right: 8px; bottom: 8px; width: 18px; height: 18px; cursor: nwse-resize; touch-action: none;
        background: linear-gradient(135deg, #0000 50%, #888 50% 58%, #0000 58% 72%, #888 72% 80%, #0000 80%); }
    </style>
    <div class="win">
      <div class="bar"><button class="x" aria-label="Close calculator"></button></div>
      <iframe title="PocketCalc" allow="clipboard-write"></iframe>
      <div class="grip" title="Resize"></div>
    </div>`;
  root.querySelector('iframe').src = chrome.runtime.getURL('popup.html?fit');
  root.querySelector('.x').onclick = () => host.remove();

  const win = root.querySelector('.win');
  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), Math.max(lo, hi));
  // The cross-origin iframe swallows pointer events (capture doesn't cross into it), so mute it while dragging.
  const frame = root.querySelector('iframe');
  const track = (el, onMove) => el.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    e.preventDefault();
    const r = win.getBoundingClientRect();
    el.setPointerCapture(e.pointerId);
    frame.style.pointerEvents = 'none';
    const move = m => onMove(r, m.clientX - e.clientX, m.clientY - e.clientY);
    el.addEventListener('pointermove', move);
    el.addEventListener('lostpointercapture', () => {
      el.removeEventListener('pointermove', move);
      frame.style.pointerEvents = '';
    }, { once: true });
  });
  track(root.querySelector('.bar'), (r, dx, dy) => {
    win.style.left = clamp(r.left + dx, 0, innerWidth - r.width) + 'px';
    win.style.top = clamp(r.top + dy, 0, innerHeight - r.height) + 'px';
  });
  track(root.querySelector('.grip'), (r, dx, dy) => {
    win.style.width = clamp(r.width + dx, 200, innerWidth - r.left) + 'px';
    win.style.height = clamp(r.height + dy, 280, innerHeight - r.top) + 'px';
  });

  document.documentElement.append(host);
})();

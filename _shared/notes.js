/* 提案用の吹き出しレイヤー（青 = Update: 今のサイトから変えた点 / 黄 = Point: 出どころ・前提）
   このファイルの <script> を外せばレイヤーごと消える。URL 末尾 ?notes=0 でも非表示。
   ページ側は window.NOTES = [{ target:'#id', kind:'Update'|'Point', text:'…' }, …] を先に定義しておく。 */
(() => {
  'use strict';
  if (new URLSearchParams(location.search).get('notes') === '0') return;
  const entries = Array.isArray(window.NOTES) ? window.NOTES : [];
  if (!entries.length) return;

  const sheet = document.createElement('style');
  sheet.textContent = `
    .pn-layer{position:absolute;inset:0 0 auto;z-index:60;pointer-events:none;font-family:Arial,"Hiragino Kaku Gothic ProN","Hiragino Sans",Meiryo,sans-serif}
    .pn-note{position:absolute;width:300px;max-width:calc(100vw - 32px);padding:12px 15px;text-align:left;white-space:normal;border:2px solid #111;border-radius:0;box-shadow:4px 4px 0 #111;color:#fff;background:#1D4ED8;pointer-events:auto;font-family:inherit;font-size:12px;line-height:1.7;font-weight:700;cursor:pointer;animation:pn-float 3.4s ease-in-out infinite;transform:rotate(var(--tilt));transform-origin:center;overflow-wrap:anywhere;letter-spacing:0}
    .pn-note.point{background:#FFE14D;color:#111}
    .pn-note::before{content:"";position:absolute;top:-8px;left:22px;width:12px;height:12px;background:inherit;border-top:2px solid #111;border-left:2px solid #111;transform:rotate(45deg)}
    .pn-label{display:block;font-size:12px;line-height:1.3;letter-spacing:.02em;margin-bottom:6px}
    .pn-close{position:absolute;right:10px;top:7px;font-size:16px;font-weight:400}
    .pn-copy{display:block;padding-right:2px}
    .pn-toggle{position:fixed;right:16px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:70;border:2px solid #111;background:#FFE14D;color:#111;box-shadow:4px 4px 0 #111;padding:10px 13px;font:700 11px/1.5 Arial,"Hiragino Kaku Gothic ProN",Meiryo,sans-serif;cursor:pointer;border-radius:0}
    .pn-note:focus-visible,.pn-toggle:focus-visible{outline:3px solid #1D4ED8;outline-offset:6px}
    @keyframes pn-float{0%,100%{transform:translateY(0) rotate(var(--tilt))}50%{transform:translateY(-4px) rotate(var(--tilt))}}
    @media(max-width:600px){.pn-note{width:300px;font-size:11px;padding:11px 13px}.pn-toggle{right:12px;padding:8px 10px;font-size:10px}}
    @media(prefers-reduced-motion:reduce){.pn-note{animation:none}}
    @media print{.pn-layer,.pn-toggle{display:none!important}}
  `;
  document.head.append(sheet);
  const layer = document.createElement('aside');
  layer.className = 'pn-layer';
  layer.setAttribute('aria-label', '提案用の説明（今の公式サイトとの比較）');
  document.body.append(layer);
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'pn-toggle';
  toggle.textContent = '説明をすべて隠す';
  toggle.setAttribute('aria-expanded', 'true');
  document.body.append(toggle);

  let hidden = false;
  const notes = entries.map((entry, index) => {
    const target = document.querySelector(entry.target);
    if (!target) return null;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `pn-note ${entry.kind.toLowerCase()}`;
    button.style.setProperty('--tilt', index % 2 ? '1deg' : '-1deg');
    button.setAttribute('aria-label', `${entry.kind}: ${entry.text}（クリックでこの説明を閉じる）`);
    const label = document.createElement('span');
    label.className = 'pn-label';
    label.textContent = `${entry.kind === 'Update' ? '✓' : 'i'} ${entry.kind}`;
    const close = document.createElement('span');
    close.className = 'pn-close';
    close.setAttribute('aria-hidden', 'true');
    close.textContent = '×';
    const copy = document.createElement('span');
    copy.className = 'pn-copy';
    copy.textContent = entry.text;
    button.append(label, close, copy);
    layer.append(button);
    const note = { target, button, dismissed: false, align: entry.align || 'left' };
    button.addEventListener('click', () => {
      note.dismissed = true;
      arrange();
      toggle.focus({ preventScroll: true });
      if (notes.every(n => n.dismissed)) setHidden(true);
    });
    return note;
  }).filter(Boolean);

  function inkBounds(element) {
    const range = document.createRange();
    range.selectNodeContents(element);
    const rects = Array.from(range.getClientRects()).filter(rect => rect.width && rect.height);
    if (!rects.length) return element.getBoundingClientRect();
    return { left: Math.min(...rects.map(r => r.left)), right: Math.max(...rects.map(r => r.right)), bottom: Math.max(...rects.map(r => r.bottom)) };
  }

  // 吹き出しはページの上に重ねるだけ。ページ側の余白は変えない（消しても本文は動かない）。
  function arrange() {
    const width = document.documentElement.clientWidth;
    for (const note of notes) note.button.hidden = hidden || note.dismissed;
    const placed = [];
    for (const note of notes) {
      if (note.button.hidden) continue;
      const ink = inkBounds(note.target);
      const w = note.button.offsetWidth;
      const h = note.button.offsetHeight;
      const anchorX = note.align === 'right' ? ink.right - w : ink.left;
      const left = Math.max(16, Math.min(anchorX, width - w - 16));
      let top = ink.bottom + window.scrollY + 14;
      for (const box of placed) {
        if (left < box.right + 12 && left + w + 12 > box.left && top < box.bottom + 14 && top + h > box.top - 14) top = box.bottom + 20;
      }
      note.button.style.left = `${left}px`;
      note.button.style.top = `${top}px`;
      placed.push({ left, right: left + w, top, bottom: top + h });
    }
  }

  function setHidden(value) {
    hidden = value;
    if (!hidden) notes.forEach(note => { note.dismissed = false; });
    toggle.textContent = hidden ? '説明をもう一度表示' : '説明をすべて隠す';
    toggle.setAttribute('aria-expanded', String(!hidden));
    arrange();
  }
  toggle.addEventListener('click', () => setHidden(!hidden));
  let pending = false;
  function queueLayout() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; arrange(); });
  }
  window.addEventListener('resize', queueLayout);
  window.addEventListener('load', queueLayout);
  document.querySelectorAll('img').forEach(img => img.addEventListener('load', queueLayout));
  document.querySelectorAll('details').forEach(el => el.addEventListener('toggle', queueLayout));
  if (document.fonts) document.fonts.ready.then(queueLayout);
  const main = document.querySelector('main') || document.body;
  new ResizeObserver(queueLayout).observe(main);
  arrange();
})();

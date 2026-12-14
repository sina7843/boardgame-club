/* Reference placement for hover / tooltip / card-zoom layers (GLOBAL-SPEC §6).
 * - The layer is rendered in a portal on <body> (React: createPortal(layer, document.body)), position: fixed,
 *   z-index: var(--z-pop) — above every bar, dock, rail and sticky header. No ancestor overflow can clip it.
 * - It opens on the preferred side of its trigger; if that side has no room it flips, then tries the two sides;
 *   if nothing fits it takes the side with the most room and is clamped inside the viewport (8 px margin).
 * - It never covers its own trigger (so the pointer stays on the card) unless the viewport is too small to avoid it.
 * - Marked data-layer="hover" + data-trigger="<trigger id>" so the QA audit can find and check it.
 * Works in RTL: "inline-end" is resolved from the document direction. */
function bgvPlaceLayer(layer, trigger, opts = {}) {
  const W = layer.ownerDocument.defaultView;
  const gap = opts.gap ?? 8, m = opts.margin ?? 8;
  const rtl = W.getComputedStyle(layer.ownerDocument.documentElement).direction === 'rtl';
  const order = opts.prefer ?? ['top', 'inline-end', 'inline-start', 'bottom'];
  if (layer.parentElement !== layer.ownerDocument.body) layer.ownerDocument.body.appendChild(layer);
  layer.dataset.layer = 'hover';
  if (trigger.id) layer.dataset.trigger = trigger.id;
  Object.assign(layer.style, { position: 'fixed', zIndex: 'var(--z-pop, 55)', inset: 'auto', transform: 'none', margin: '0',
    maxBlockSize: `${W.innerHeight - 2 * m}px`, maxInlineSize: `${W.innerWidth - 2 * m}px`, visibility: 'visible', opacity: '1' });
  const t = trigger.getBoundingClientRect();
  const lw = layer.offsetWidth, lh = layer.offsetHeight, vw = W.innerWidth, vh = W.innerHeight;
  const side = (s) => (s === 'inline-end' ? (rtl ? 'left' : 'right') : s === 'inline-start' ? (rtl ? 'right' : 'left') : s);
  const cand = (s) => {
    const k = side(s);
    if (k === 'top') return { x: t.left + t.width / 2 - lw / 2, y: t.top - gap - lh };
    if (k === 'bottom') return { x: t.left + t.width / 2 - lw / 2, y: t.bottom + gap };
    if (k === 'left') return { x: t.left - gap - lw, y: t.top + t.height / 2 - lh / 2 };
    return { x: t.right + gap, y: t.top + t.height / 2 - lh / 2 };
  };
  const room = (p) => { // visible area of the layer at p, before clamping
    const x = Math.max(0, Math.min(p.x + lw, vw - m) - Math.max(p.x, m));
    const y = Math.max(0, Math.min(p.y + lh, vh - m) - Math.max(p.y, m));
    return x * y;
  };
  // the main axis must fit; the cross axis may be clamped
  const fitsMain = (s, p) => (['top', 'bottom'].includes(side(s)) ? p.y >= m && p.y + lh <= vh - m : p.x >= m && p.x + lw <= vw - m);
  let pick = order.map((s) => ({ s, p: cand(s) })).find((c) => fitsMain(c.s, c.p));
  if (!pick) pick = order.map((s) => ({ s, p: cand(s) })).sort((a, b) => room(b.p) - room(a.p))[0];
  const x = Math.min(Math.max(pick.p.x, m), vw - m - lw), y = Math.min(Math.max(pick.p.y, m), vh - m - lh);
  layer.style.left = `${Math.round(x)}px`; layer.style.top = `${Math.round(y)}px`;
  layer.dataset.side = pick.s;
  return { side: pick.s, x, y, w: lw, h: lh };
}
if (typeof window !== 'undefined') window.bgvPlaceLayer = bgvPlaceLayer;

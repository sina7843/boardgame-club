/* BGV fit audit (v2.1, 2026-11-26; v2.1 = svg children skipped in horiz, new noOffBoard check) — one in-page function used three ways:
 *  1) live measurements (exact-size same-origin iframe via harness.js, or in-page in the built-in pane after resize_window),
 *  2) "after" proof (same, after injecting fit CSS),
 *  3) inside the Playwright QA spec (page.evaluate).
 * Returns a plain JSON object. No dependencies.
 *
 * v2 fixes (leader ISSUES-for-core.md): checkVisibility (closed <details>), controls scrolled out of view inside their
 * own scrolling zone are not "covered", narrow hover-layer selector (data-layer), .visually-hidden / colgroup /
 * data-clip-ok ignored, desktop page scroll FAILS (noPageScroll), sheets/overlays outside the table root are audited,
 * board selector extensible ([data-fit-board], [data-board], W.__bgvBoardSel, opts.boardSel).
 */
function bgvFitAuditInstall(W, opts = {}) {
  // Runs against any window (top page, a same-origin iframe, or Playwright's page): no eval needed.
  const window = W, document = W.document, location = W.location;
  const getComputedStyle = W.getComputedStyle.bind(W);
  const innerWidth = W.innerWidth, innerHeight = W.innerHeight;
  const DESKTOP = innerWidth >= 900; // one shared S breakpoint: < 900 is phone/tablet (GLOBAL-SPEC §1)
  const extra = (k) => [...(opts[k] || []), ...(W['__bgv' + k[0].toUpperCase() + k.slice(1)] || [])];
  const BOARD_SEL = [
    '[data-fit-board]', '[data-board]',
    // known live classes until the hooks land in code
    '.tm-board', '.an-map', '.gp-map', '.br-mapbox', '.bdr-mapbox', '.ttr-map', '.um-board',
    '.zb__viewport', ...extra('boardSel')
  ].join(',');
  const ROOT_SEL = '.tbl-gf, .tbl-own, .tbl-screen, .tbl, main';
  // sheets, dialogs and overlays can live outside the table root (portals) — audited too
  const OVERLAY_SEL = '[role="dialog"], dialog[open], .bgv-sheet, .tbl-overlay, .gf-over, [data-zone="sheet"], [data-layer="sheet"]';
  const ZONE_SEL = '[data-zone], .tbl-rail, .gf-rail, .gf-top, .gf-bottom, .gf-dock, .tbl-top, .bgv-gamebar, .gf-bar, .tbl-chat, .tbl-own__chat';
  // only real hover layers: no [class*="-zoom"] (it matched map containers .an-zoomframe, .gp-zoom)
  const LAYER_SEL = ['[data-layer="hover"]', '[role="tooltip"]', '.tm-zoom', '.an-zoom', '.bdr-tip', '.br-tip', '.bgv-tooltip', '.gp-tip', ...extra('layerSel')].join(',');
  const HIDDEN_SEL = '.visually-hidden, .bgv-sr, .sr-only, colgroup, col, [hidden], [aria-hidden="true"].bgv-sr';

  function vis(el) {
    if (el.closest && el.closest(HIDDEN_SEL)) return false;
    // checkVisibility catches closed <details>, content-visibility, display:none ancestors
    if (el.checkVisibility && !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true, opacityProperty: true, visibilityProperty: true })) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0.05;
  }
  const inter = (a, b) => {
    const x = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
    const y = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
    return { x, y, area: x * y };
  };
  const name = (el) => {
    if (!el || !el.tagName) return String(el);
    const c = (typeof el.className === 'string' ? el.className : el.getAttribute('class') || '').trim().split(/\s+/).slice(0, 2).join('.');
    return el.tagName.toLowerCase() + (c ? '.' + c : '') + (el.dataset && el.dataset.zone ? `[zone=${el.dataset.zone}]` : '');
  };
  const txt = (el) => (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40);
  const R = (r) => [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)];

  /** Visible box of el after every clipping ancestor (overflow != visible) and the viewport. */
  function visibleRect(el) {
    const r = el.getBoundingClientRect();
    let box = { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
    let clipBy = null; // the first ancestor whose overflow cuts the element (diagnostic)
    for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') {
        const pr = p.getBoundingClientRect();
        const nb = { left: Math.max(box.left, pr.left), top: Math.max(box.top, pr.top), right: Math.min(box.right, pr.right), bottom: Math.min(box.bottom, pr.bottom) };
        if (nb.right - nb.left < box.right - box.left - 1 || nb.bottom - nb.top < box.bottom - box.top - 1) clipBy = clipBy ?? name(p);
        box = nb;
      }
    }
    box = { left: Math.max(box.left, 0), top: Math.max(box.top, 0), right: Math.min(box.right, innerWidth), bottom: Math.min(box.bottom, innerHeight) };
    const w = Math.max(0, box.right - box.left), h = Math.max(0, box.bottom - box.top);
    return { w, h, box, clipBy, frac: (w * h) / Math.max(1, r.width * r.height) };
  }

  // the audited trees: the table root plus any visible overlay that is not inside it
  let ROOTS = [];
  const all = (sel) => ROOTS.flatMap((r) => [...(r.matches && r.matches(sel) && r !== document.body ? [r] : []), ...r.querySelectorAll(sel)]);

  function findBoards() {
    let list = all(BOARD_SEL).filter(vis);
    // zoom viewport wraps the real board: keep the outer one only
    list = list.filter((el) => !list.some((o) => o !== el && o.contains(el)));
    // no visible board: if the game has a board element that is only hidden (it lives on another phone tab), this tab has
    // no board — do not fall back to the largest image (a corporation card is not a board)
    if (!list.length && !all(BOARD_SEL).length) {
      // fallback: the largest svg / canvas / img / *board* element inside the stage
      const stage = ROOTS[0].querySelector('.gf-stage, .tbl-stage, .tbl-own__body') || ROOTS[0];
      const cands = [...stage.querySelectorAll('svg, canvas, img, [class*="board"], [class*="Board"]')].filter(vis)
        .map((el) => ({ el, a: el.getBoundingClientRect().width * el.getBoundingClientRect().height }))
        .filter((c) => c.a > innerWidth * innerHeight * 0.08)
        .sort((a, b) => b.a - a.a);
      if (cands[0]) list = [cands[0].el];
    }
    return list.slice(0, 4).map((el) => {
      const r = el.getBoundingClientRect();
      const v = visibleRect(el);
      // nearest scroll container that can actually scroll the board
      let sc = null;
      for (let p = el.parentElement; p; p = p.parentElement) {
        const cs = getComputedStyle(p);
        if (/(auto|scroll)/.test(cs.overflowY + cs.overflowX) && (p.scrollHeight > p.clientHeight + 2 || p.scrollWidth > p.clientWidth + 2)) { sc = p; break; }
      }
      const ob = obstruction(el);
      return {
        el: name(el), rect: R(r),
        obstructed: +ob.frac.toFixed(3), obstructedBy: ob.by,
        inViewport: r.left >= -1 && r.top >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1,
        visibleFrac: +v.frac.toFixed(3), clipBy: v.clipBy,
        screenShare: +((r.width * r.height) / (innerWidth * innerHeight)).toFixed(3),
        heightVsVp: +(r.height / innerHeight).toFixed(3),
        scroller: sc ? { el: name(sc), over: [sc.scrollWidth - sc.clientWidth, sc.scrollHeight - sc.clientHeight] } : null
      };
    });
  }

  function scrollers() {
    const out = [];
    const se = document.scrollingElement;
    const pageV = se.scrollHeight - innerHeight, pageH = se.scrollWidth - innerWidth;
    for (const el of all('*')) {
      const cs = getComputedStyle(el);
      if (!/(auto|scroll)/.test(cs.overflowY + cs.overflowX)) continue;
      const dv = el.scrollHeight - el.clientHeight, dh = el.scrollWidth - el.clientWidth;
      if ((dv > 4 || dh > 4) && vis(el) && el.clientHeight > 60) out.push({ el: name(el), v: dv, h: dh, size: [el.clientWidth, el.clientHeight] });
    }
    out.sort((a, b) => (b.v + b.h) - (a.v + a.h));
    return { pageV, pageH, inner: out.slice(0, 6) };
  }

  const stuckAncestor = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') return e; } return null; };
  const scrollParent = (el) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const cs = getComputedStyle(p); if (/(auto|scroll)/.test(cs.overflowY) && p.scrollHeight > p.clientHeight + 2) return p; } return document.scrollingElement; };
  /** Fixed/sticky bars (docks, action bars, sticky headers) that sit over the board at this scroll position. */
  function obstruction(el) {
    const r = el.getBoundingClientRect(); let area = 0; const by = [];
    for (const e of document.body.querySelectorAll('*')) {
      const p = getComputedStyle(e).position;
      if ((p !== 'fixed' && p !== 'sticky') || !vis(e) || e.contains(el) || el.contains(e) || e.closest('[data-layer="hover"]')) continue;
      if (e.parentElement && stuckAncestor(e.parentElement)) continue; // count the outermost bar only
      const o = inter(r, e.getBoundingClientRect());
      if (o.area > 0) { area += o.area; by.push(name(e)); }
    }
    return { frac: area / Math.max(1, r.width * r.height), by: by.slice(0, 3) };
  }

  function covered() {
    const ctl = all('button, [role="button"], a[href], input, select, textarea, [tabindex="0"]').filter(vis);
    let offscreen = 0, offzone = 0; const hits = []; const underDock = [];
    for (const el of ctl) {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      if (cx < 0 || cy < 0 || cx > innerWidth || cy > innerHeight) { offscreen++; continue; }
      // scrolled out of view inside its own scrolling zone (rail, side column, log): allowed by GLOBAL-SPEC §0.1
      const b = visibleRect(el).box;
      if (cx < b.left || cx > b.right || cy < b.top || cy > b.bottom) { offzone++; continue; }
      const top = document.elementFromPoint(cx, cy);
      if (!top || top === el || el.contains(top) || top.contains(el)) continue;
      // Under a fixed/sticky bar but the page (or its panel) can still scroll it out from under the bar → reachable,
      // reported as underDock, not a failure. Everything else (overlapped) is hidden.
      const bar = stuckAncestor(top);
      if (bar) {
        const sc = scrollParent(el); const left = sc.scrollHeight - sc.clientHeight - sc.scrollTop;
        if (left >= r.bottom - bar.getBoundingClientRect().top) { underDock.push({ el: name(el), by: name(bar) }); continue; }
      }
      hits.push({ el: name(el), t: txt(el), by: name(top) });
    }
    return { controls: ctl.length, offscreen, offzone, coveredN: hits.length, covered: hits.slice(0, 8), underDockN: underDock.length, underDock: underDock.slice(0, 4) };
  }

  function clipped() {
    const hits = [];
    for (const el of all('*')) {
      if (!el.firstChild || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
      if (el.closest('[data-clip-ok]') || !vis(el)) continue;
      const cs = getComputedStyle(el);
      const clipX = cs.overflowX !== 'visible' || cs.textOverflow === 'ellipsis';
      const clipY = cs.overflowY !== 'visible' || (cs.webkitLineClamp !== 'none' && cs.webkitLineClamp !== '');
      const ox = el.scrollWidth - el.clientWidth, oy = el.scrollHeight - el.clientHeight;
      if ((clipX && ox > 1 && /(hidden|clip)/.test(cs.overflowX + cs.textOverflow + 'ellipsis')) || (clipY && oy > 2 && /(hidden|clip)/.test(cs.overflowY))) {
        hits.push({ el: name(el), t: txt(el), ox, oy, ellipsis: cs.textOverflow === 'ellipsis' });
      }
    }
    return { clippedN: hits.length, clipped: hits.slice(0, 10) };
  }

  /** In-flow siblings that overlap, and in-flow children that spill out of a visible-overflow parent. */
  function overlaps() {
    const ov = []; const spill = [];
    const inflow = (el) => { const p = getComputedStyle(el).position; return p === 'static' || p === 'relative' || p === 'sticky'; };
    for (const parent of all('*')) {
      if (parent.closest(BOARD_SEL + ', svg, .zb__content')) continue;
      const kids = [...parent.children].filter((k) => inflow(k) && vis(k));
      if (kids.length < 1) continue;
      // a counter marked [data-badge] draws its number on or against its icon by design (CODE-CHANGES H3 #26)
      const isBadge = !!parent.closest('[data-badge], [data-overlap-ok]'); // [data-overlap-ok]: a drawn pile (cascade) overlaps by design
      const pr = parent.getBoundingClientRect(); const pcs = getComputedStyle(parent);
      for (let i = 0; i < kids.length; i++) {
        const a = kids[i].getBoundingClientRect();
        for (let j = i + 1; j < kids.length; j++) {
          const b = kids[j].getBoundingClientRect();
          const o = inter(a, b);
          // a small label stacked fully on an icon (amount ON a resource icon) is a design pattern, not a bug
          const small = Math.min(a.width * a.height, b.width * b.height);
          const badge = o.area >= small * 0.9 && Math.max(Math.min(a.width, b.width), Math.min(a.height, b.height)) <= 64;
          if (o.x > 3 && o.y > 3 && o.area > 64 && !badge && !isBadge) ov.push({ a: name(kids[i]), b: name(kids[j]), px: [Math.round(o.x), Math.round(o.y)] });
        }
        if (pcs.overflowX === 'visible' && pcs.overflowY === 'visible' && parent !== document.body) {
          const out = Math.max(pr.left - a.left, a.right - pr.right, pr.top - a.top, a.bottom - pr.bottom);
          if (out > 4 && a.width > 8 && a.height > 8 && pr.width > 0) spill.push({ child: name(kids[i]), parent: name(parent), px: Math.round(out) });
        }
      }
    }
    // explicit zones must never intersect
    const zones = all(ZONE_SEL).filter(vis);
    const zov = [];
    for (let i = 0; i < zones.length; i++) for (let j = i + 1; j < zones.length; j++) {
      if (zones[i].contains(zones[j]) || zones[j].contains(zones[i])) continue;
      const o = inter(zones[i].getBoundingClientRect(), zones[j].getBoundingClientRect());
      if (o.x > 1 && o.y > 1) zov.push({ a: name(zones[i]), b: name(zones[j]), px: [Math.round(o.x), Math.round(o.y)] });
    }
    return { overlapN: ov.length, overlap: ov.slice(0, 8), spillN: spill.length, spill: spill.sort((a, b) => b.px - a.px).slice(0, 8), zoneOverlap: zov };
  }

  function horiz() {
    let n = 0; const s = [];
    for (const el of document.body.querySelectorAll('*')) {
      if (!vis(el)) continue;
      if (el.ownerSVGElement) continue; // <image>/<path> inside an <svg> are clipped by that svg's own viewport (Carcassonne)
      const r = el.getBoundingClientRect();
      if (r.right > innerWidth + 2 || r.left < -2) {
        const v = visibleRect(el);
        if (v.w < r.width - 2 && el.closest(BOARD_SEL + ', .zb__content')) continue; // art cropped on purpose inside a board box
        if (v.frac >= 0.999) continue;
        n++; if (s.length < 5) s.push({ el: name(el), rect: R(r) });
      }
    }
    return { offX: n, samples: s };
  }

  /** Pieces outside their board: anything smaller than half the board that sticks out of the board box by > 4 px
   *  AND is really cut off (less than 98 % visible after every clipping ancestor). Catches «half of the supply sits off-stage» (Dominion), which
   *  horiz() skips because the overflow is clipped inside [data-fit-board]. Large art cropped on purpose (TM base image)
   *  and anything marked [data-crop-ok] are exempt. */
  function offBoard() {
    const out = [];
    for (const b of all(BOARD_SEL).filter(vis)) {
      const br = b.getBoundingClientRect(); const area = br.width * br.height;
      if (b.closest('.zb--zoomed')) continue; // zoomed in: panning is expected
      for (const el of b.querySelectorAll('*')) {
        if (el.ownerSVGElement || el.closest('[data-crop-ok]') || !vis(el)) continue;
        let r = el.getBoundingClientRect();
        // rotated pieces (Ark Nova buildings): the bounding box of a rotation is bigger than the piece; use its own
        // layout size around the same centre instead
        const tf = getComputedStyle(el).transform;
        if (tf && tf !== 'none' && /matrix\(([^,]+),\s*([^,]+)/.test(tf) && Math.abs(parseFloat(RegExp.$2)) > 0.01 && el.offsetWidth) {
          const cx = r.left + r.width / 2, cy = r.top + r.height / 2, w2 = el.offsetWidth / 2, h2 = el.offsetHeight / 2;
          r = { left: cx - w2, right: cx + w2, top: cy - h2, bottom: cy + h2, width: w2 * 2, height: h2 * 2 };
        }
        if (r.width * r.height >= area * 0.5 || r.width < 8 || r.height < 8) continue;
        const out_ = Math.max(br.left - r.left, r.right - br.right, br.top - r.top, r.bottom - br.bottom);
        // images carry transparent art margins: allow max(6 px, 8 % of the piece); everything else 4 px
        const tol = el.tagName === 'IMG' ? Math.max(6, 0.08 * Math.min(r.width, r.height)) : 4;
        // only what is really cut off (hidden by a clipping ancestor) counts; a piece drawn over the board's padding
        // without clipping is a spill (overlaps() reports that)
        if (out_ > tol && visibleRect(el).frac < 0.98) out.push({ el: name(el), board: name(b), px: Math.round(out_), visible: +visibleRect(el).frac.toFixed(2) });
      }
    }
    return { offBoardN: out.length, offBoard: out.sort((a, c) => c.px - a.px).slice(0, 6) };
  }

  /** Hover / tooltip layers: reveal each one the way :hover would, then check it is on top of everything at 9 sample
   *  points and fully inside the viewport. Inline visibility/opacity/display only, so the site's CSS position is tested. */
  function hoverLayers() {
    // whole document: a correctly portalled layer lives on <body>, outside the table root
    const layers = [...document.querySelectorAll(LAYER_SEL)].filter((el) => !el.closest('.zb__controls'));
    const res = []; let tested = 0;
    for (const el of layers.slice(0, 40)) {
      const save = el.getAttribute('style');
      el.style.setProperty('visibility', 'visible', 'important');
      el.style.setProperty('opacity', '1', 'important');
      if (getComputedStyle(el).display === 'none') el.style.setProperty('display', 'grid', 'important');
      el.style.setProperty('transition', 'none', 'important');
      // layers are usually pointer-events:none; hit-testing (elementFromPoint) skips those, so enable it while testing
      el.style.setProperty('pointer-events', 'auto', 'important');
      const r = el.getBoundingClientRect();
      // the trigger must itself be on screen (and not inside a closed menu), otherwise a real user cannot hover it
      const tEl = (el.dataset.trigger && document.getElementById(el.dataset.trigger)) || el.parentElement;
      const trig = tEl ? tEl.getBoundingClientRect() : r;
      const trigOn = (!tEl || tEl === document.body || vis(tEl)) && trig.top >= 0 && trig.bottom <= innerHeight && trig.left >= 0 && trig.right <= innerWidth;
      if (r.width > 20 && r.height > 20 && trigOn) {
        tested++;
        let coveredPts = 0; let by = null;
        for (const fx of [0.15, 0.5, 0.85]) for (const fy of [0.15, 0.5, 0.85]) {
          const x = r.left + r.width * fx, y = r.top + r.height * fy;
          if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue;
          const top = document.elementFromPoint(x, y);
          if (top && top !== el && !el.contains(top)) { coveredPts++; by = by || name(top); }
        }
        const inside = r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight;
        if (coveredPts || !inside) res.push({ el: name(el), rect: R(r), coveredPts, by, inside });
      }
      if (save === null) el.removeAttribute('style'); else el.setAttribute('style', save);
    }
    return { layersTested: tested, layerBadN: res.length, layerBad: res.slice(0, 6) };
  }

  /** Where are the main zones? rect of each top-level area so the recipe can be checked. */
  function layout() {
    const out = {};
    const pick = { gamebar: '.bgv-gamebar, .gf-bar, .tbl-top', rail: '.tbl-rail, .gf-rail', stage: '.tbl-stage, .gf-stage, .tbl-own__body', dock: '.gf-dock, .bgv-dock', actionbar: '.tm-bar, .an-bar, .gp-actbar, .br-bar, .bdr-bar, [data-zone="actionbar"]', hand: '.tm-hand, .an-hand, .br-hand, .bdr-hand, .gf-hand, [data-zone="hand"]', panels: '.tm-own, .an-zoo, .gp-pboards, .br-mats, .bdr-sheet, [data-zone="tableau"]' };
    for (const [k, sel] of Object.entries(pick)) { const el = all(sel).find(vis); if (el) out[k] = R(el.getBoundingClientRect()); }
    return out;
  }

  window.bgvFitAudit = function () {
    const root = document.querySelector(ROOT_SEL) || document.body;
    ROOTS = [root, ...[...document.querySelectorAll(OVERLAY_SEL)].filter((o) => !root.contains(o) && vis(o))];
    ROOTS = ROOTS.filter((r, i) => !ROOTS.some((o, j) => j !== i && o !== r && o.contains(r))); // no nested duplicates
    const boards = findBoards();
    const sc = scrollers();
    const res = {
      url: location.pathname, vp: [innerWidth, innerHeight], root: name(root), overlays: ROOTS.slice(1).map(name),
      layout: layout(), boards, scroll: sc,
      ...covered(), ...clipped(), ...overlaps(), ...offBoard(), ...hoverLayers(), horiz: horiz()
    };
    res.pass = {
      boardFits: boards.length > 0 && boards.every((b) => b.visibleFrac >= 0.99 && b.inViewport && b.obstructed <= 0.01),
      boardNoScroll: boards.every((b) => !b.scroller),
      noOffBoard: res.offBoardN === 0, // v2.1
      noPageScroll: !DESKTOP || sc.pageV <= 1, // desktop: the table is one screen (GLOBAL-SPEC §0.1); phones may scroll
      noCovered: res.coveredN === 0,
      noClipped: res.clippedN === 0,
      noOverlap: res.overlapN === 0 && res.zoneOverlap.length === 0,
      noHorizontal: sc.pageH <= 1 && res.horiz.offX === 0,
      hoverOnTop: res.layerBadN === 0
    };
    return res;
  };
  return window.bgvFitAudit;
}
if (typeof window !== 'undefined' && !window.__bgvNoAutoInstall) bgvFitAuditInstall(window);

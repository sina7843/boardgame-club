import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test, type Browser, type BrowserContext, type Page } from '@playwright/test';
import { signIn } from './helpers.ts';

/**
 * Table layout QA, BGA structure (design/fit/GLOBAL-SPEC.md v3 §8.1, rule 2: "exactly like BGA" — the page may scroll,
 * no component scrolls inside itself). For every game table, at 2560×1215 (the owner's real Chrome window),
 * 2560×1440, 1920×1080, 1440×900, 768×1024 (touch) and 390×844 (touch), asserts:
 *   boardWhole    with the board scrolled into view, every board is ≥ 99% visible and not under a fixed/sticky bar.
 *                 A board below the first screen is NOT a failure; a board taller than the window must not be cut.
 *   boardNoScroll no scroll container scrolls a board at zoom 1
 *   noOffBoard    no card / tile / piece sticks out of its board box (cut off by the board's clipping)
 *   noZoneScroll  no component scrolls inside itself. Allowed: [data-scroll-ok] (log feed, the open tutorial card's text,
 *                 a map box at zoom > 1), and the log (.tbl-moves, *-log, *-feed).
 *   noCovered     no control is covered by another element
 *   noClipped     no text is clipped (ellipsis allowed only inside [data-clip-ok])
 *   noOverlap     no two in-flow siblings overlap and no two [data-zone]s intersect; pieces inside [data-stack] (game-rule stacks) are skipped. A sticky bar (GameBar, phone dock)
 *                 over content that scrolls under it counts only if it still overlaps at BOTH ends of the page
 *                 (= the page does not reserve the bar's space).
 *   noHorizontal  no horizontal page scroll, nothing pushed off the side
 *   hoverOnTop    every hover / tooltip layer is fully inside the viewport and on top (desktop; touch has no hover)
 * noPageScroll (v2's one-screen rule) is recorded in the report but never fails.
 * Audit source: design/fit/audit/fit-audit.js v2.1, unchanged (copy it next to this file); this spec reads its result
 * under rule 2. Screenshots: docs/evidence/fit/<slug>/<kind>-<w>x<h>[-tab].png; every measurement in report.json.
 *
 * Tables: the interactive tutorial for all games (POST /api/tutorials/<slug>/start) and, for games with a bot, a bot
 * table too (POST /api/tables/bot). Tutorials use the real game frame (owner decision, CODE-CHANGES S23).
 *
 * Run: pnpm exec playwright test e2e/fit.spec.ts --project=desktop-1440   (the spec sets its own viewports)
 *      FIT_GAMES=terraforming-mars,ark-nova  to limit the games.
 */
test.describe.configure({ mode: 'serial', timeout: 30 * 60_000 });

const here = dirname(fileURLToPath(import.meta.url));
const AUDIT = readFileSync(join(here, 'fit-audit.js'), 'utf8'); // same file as design/fit/audit/fit-audit.js
const OUT = 'docs/evidence/fit';

const DESKTOP = [{ w: 2560, h: 1215 }, { w: 2560, h: 1440 }, { w: 1920, h: 1080 }, { w: 1440, h: 900 }];
const TOUCH = [{ w: 768, h: 1024 }, { w: 390, h: 844 }];
const BOARD_SEL = '[data-fit-board], [data-board], .tm-board, .an-map, .gp-map, .br-mapbox, .bdr-mapbox, .zb__viewport';
type Check = 'boardWhole' | 'boardNoScroll' | 'noOffBoard' | 'noZoneScroll' | 'noCovered' | 'noClipped' | 'noOverlap' | 'noHorizontal' | 'hoverOnTop';
type Pair = { a: string; b: string; px: number[] };
type Board = { visibleFrac: number; obstructed: number; heightVsVp: number; scroller?: unknown };
type Audit = {
  pass: Record<string, boolean>; boards: Board[]; overlap: Pair[]; overlapN: number; zoneOverlap: Pair[];
  scroll: { pageV: number; pageH: number }; [k: string]: unknown;
};
type Verdict = { pass: Record<Check, boolean>; info: Record<string, unknown> };

const report: Record<string, unknown>[] = [];

async function ctx(browser: Browser, touch: boolean): Promise<{ c: BrowserContext; p: Page }> {
  const c = await browser.newContext({
    viewport: touch ? { width: TOUCH[1]!.w, height: TOUCH[1]!.h } : { width: DESKTOP[0]!.w, height: DESKTOP[0]!.h }, locale: 'fa-IR', timezoneId: 'Asia/Tehran', reducedMotion: 'reduce',
    hasTouch: touch, isMobile: touch, baseURL: process.env.E2E_BASE_URL ?? 'http://127.0.0.1:5173'
  });
  await c.addInitScript(() => { try { localStorage.setItem('bg.undoMs', '0'); } catch { /* storage unavailable */ } });
  const p = await c.newPage();
  await signIn(p, touch ? 'بازرس لمسی' : 'بازرس میز');
  return { c, p };
}

async function games(p: Page): Promise<{ id: string; botAvailable: boolean }[]> {
  const r = await p.request.get('/api/games');
  const all = ((await r.json()) as { items: { id: string; botAvailable: boolean }[] }).items;
  const only = process.env.FIT_GAMES?.split(',').map((s) => s.trim());
  return only ? all.filter((g) => only.includes(g.id)) : all;
}

async function tables(p: Page, g: { id: string; botAvailable: boolean }): Promise<{ kind: string; id: string }[]> {
  const out: { kind: string; id: string }[] = [];
  const origin = new URL(p.url()).origin; // the API's origin guard rejects state-changing requests without an Origin header
  const t = await p.request.post(`/api/tutorials/${g.id}/start`, { data: { restart: false }, headers: { origin } });
  if (t.ok()) out.push({ kind: 'tutorial', id: ((await t.json()) as { tableId: string }).tableId });
  if (g.botAvailable) {
    const b = await p.request.post('/api/tables/bot', { data: { gameId: g.id, level: 'easy', playerCount: 2 }, headers: { origin } });
    if (b.ok()) out.push({ kind: 'bot', id: ((await b.json()) as { id: string }).id });
  }
  return out;
}

const runAudit = (p: Page) => p.evaluate(`(() => { window.__bgvNoAutoInstall = true; ${AUDIT}; return bgvFitAuditInstall(window)(); })()`) as Promise<Audit>;
const scrollTo = async (p: Page, where: 'top' | 'end') => {
  await p.evaluate((w) => window.scrollTo(0, w === 'top' ? 0 : document.scrollingElement!.scrollHeight), where);
  await p.waitForTimeout(300);
};

/** Components that scroll inside themselves, minus the allowed ones (log feed, [data-scroll-ok], zoomed map). */
const zoneScrollers = (p: Page) => p.evaluate(() => {
  const out: { el: string; v: number; h: number }[] = [];
  for (const el of document.querySelectorAll<HTMLElement>('body *')) {
    const cs = getComputedStyle(el);
    if (!/(auto|scroll)/.test(cs.overflowY + cs.overflowX)) continue;
    const dv = el.scrollHeight - el.clientHeight, dh = el.scrollWidth - el.clientWidth;
    if (!(dv > 4 || dh > 4) || el.clientHeight <= 60 || !el.checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true })) continue;
    if (el.closest('[data-scroll-ok], .tbl-moves, [class*="-log"], [class*="-feed"]')) continue;
    out.push({ el: el.tagName.toLowerCase() + '.' + [...el.classList].slice(0, 2).join('.'), v: dv, h: dh });
  }
  return out;
});

/** Names (in the audit's own format) of sticky / fixed elements: bars that content may scroll under. */
const barNames = (p: Page) => p.evaluate(() => [...document.querySelectorAll<HTMLElement>('body *')]
  .filter((e) => /^(sticky|fixed)$/.test(getComputedStyle(e).position))
  .map((el) => el.tagName.toLowerCase() + ([...el.classList].slice(0, 2).join('.') ? '.' + [...el.classList].slice(0, 2).join('.') : '') + (el.dataset.zone ? `[zone=${el.dataset.zone}]` : '')));

/** Names of elements inside a [data-stack] container (pieces the game rules stack: Camel Up camels, 7 Wonders Duel pyramid). */
const stackNames = (p: Page) => p.evaluate(() => [...document.querySelectorAll<HTMLElement>('[data-stack] *')]
  .map((el) => el.tagName.toLowerCase() + ([...el.classList].slice(0, 2).join('.') ? '.' + [...el.classList].slice(0, 2).join('.') : '') + (el.dataset.zone ? `[zone=${el.dataset.zone}]` : '')));

/** Hover up to three hover triggers so portalled layers exist, audit, then read the result under rule 2. */
async function audit(p: Page, touch: boolean): Promise<Verdict & { raw: Audit }> {
  await scrollTo(p, 'top');
  if (!touch) {
    const triggers = p.locator('[data-hover]:visible');
    const n = Math.min(await triggers.count(), 3);
    for (let i = 0; i < n; i++) { await triggers.nth(i).hover({ force: true }).catch(() => {}); await p.waitForTimeout(350); }
  }
  const top = await runAudit(p);
  const info: Record<string, unknown> = { pageV: top.scroll.pageV, noPageScroll_v2: top.pass.noPageScroll, hasBoard: top.boards.length > 0 };
  // the audit lists at most 8 overlaps: anything beyond the list cannot be cleared here and counts as a failure
  const truncated = (top.overlapN ?? 0) > top.overlap.length;
  if (truncated) info.overlapTruncated = top.overlapN;

  // noOverlap: a pair with a sticky bar is real only if it is there at both ends of the page
  const bars = new Set(await barNames(p));
  const key = (o: Pair) => `${o.a}|${o.b}`;
  const isBar = (o: Pair) => bars.has(o.a) || bars.has(o.b);
  const stacked = new Set(await stackNames(p));
  let overlaps = [...top.overlap, ...top.zoneOverlap].filter((o) => !(stacked.has(o.a) && stacked.has(o.b)));
  if (overlaps.some(isBar) && top.scroll.pageV > 1) {
    await scrollTo(p, 'end');
    const end = await runAudit(p);
    const atEnd = new Set([...end.overlap, ...end.zoneOverlap].map(key));
    info.barOverlapsReserved = overlaps.filter((o) => isBar(o) && !atEnd.has(key(o))).map(key);
    overlaps = overlaps.filter((o) => !isBar(o) || atEnd.has(key(o)));
  }
  info.overlaps = overlaps;

  // boardWhole: bring the board into view, then measure
  let boardWhole = top.boards.length > 0;
  if (boardWhole) {
    await p.evaluate((sel) => {
      const el = [...document.querySelectorAll<HTMLElement>(sel)].find((e) => e.getBoundingClientRect().width > 2);
      el?.scrollIntoView({ block: el.getBoundingClientRect().height > innerHeight ? 'start' : 'center' });
    }, BOARD_SEL);
    await p.waitForTimeout(300);
    const seen = await runAudit(p);
    info.boardsInView = seen.boards;
    boardWhole = seen.boards.length > 0 && seen.boards.every((b) => b.obstructed <= 0.01 && (b.heightVsVp > 1 || b.visibleFrac >= 0.99));
  }
  const inner = await zoneScrollers(p);
  info.zoneScroll = inner;
  await scrollTo(p, 'top');
  return {
    raw: top, info,
    pass: {
      boardWhole, boardNoScroll: top.pass.boardNoScroll, noOffBoard: top.pass.noOffBoard, noZoneScroll: inner.length === 0,
      noCovered: top.pass.noCovered, noClipped: top.pass.noClipped, noOverlap: overlaps.length === 0 && !truncated,
      noHorizontal: top.pass.noHorizontal, hoverOnTop: touch || top.pass.hoverOnTop
    }
  };
}

async function settle(p: Page) {
  await p.locator('.tbl-stage, .gf-stage, .tbl-own__body').first().waitFor({ timeout: 30_000 });
  await p.waitForLoadState('networkidle').catch(() => {});
  // lazy images below the fold never load: wait for the rest at most 5 s instead of forever
  await p.evaluate(() => Promise.race([Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r; }))), new Promise((r) => setTimeout(r, 5000))]));
  await p.waitForTimeout(500);
}

function record(slug: string, kind: string, vp: { w: number; h: number }, tab: string, a: Verdict & { raw: Audit }) {
  report.push({ slug, kind, vp: `${vp.w}x${vp.h}`, tab, pass: a.pass, info: a.info, audit: a.raw });
  for (const [check, ok] of Object.entries(a.pass) as [Check, boolean][]) {
    // board checks apply wherever a board is shown; a tab without a board (hand, players…) skips them. Without tabs a board is required.
    if ((check === 'boardWhole' || check === 'boardNoScroll' || check === 'noOffBoard') && tab !== 'all' && !a.info.hasBoard) continue;
    expect.soft(ok, `${slug} [${kind}] ${vp.w}x${vp.h} ${tab}: ${check}`).toBe(true);
  }
}

async function runViewport(p: Page, slug: string, kind: string, id: string, vp: { w: number; h: number }, touch: boolean) {
  await p.setViewportSize({ width: vp.w, height: vp.h });
  await p.goto(`/tables/${id}`);
  await settle(p);
  const dir = join(OUT, slug); mkdirSync(dir, { recursive: true });
  // only visible tabs: a renderer may keep its phone tab strip in the DOM but hidden at desktop sizes
  const tabs = p.locator('.tbl-stage [role="tab"], .gf-stage [role="tab"], .tbl-own [role="tab"]').filter({ visible: true });
  const nTabs = await tabs.count(); // Gaia keeps BGA's tabs on desktop too
  if (!nTabs) {
    record(slug, kind, vp, 'all', await audit(p, touch));
    await p.screenshot({ path: join(dir, `${kind}-${vp.w}x${vp.h}.png`), fullPage: true });
    return;
  }
  for (let i = 0; i < nTabs; i++) {
    const tab = tabs.nth(i);
    await tab.click({ timeout: 10_000 });
    await p.waitForTimeout(400);
    const name = (await tab.getAttribute('data-tab')) ?? `tab${i + 1}`;
    record(slug, kind, vp, name, await audit(p, touch));
    await p.screenshot({ path: join(dir, `${kind}-${vp.w}x${vp.h}-${name}.png`), fullPage: true });
  }
}

test('every game table follows the BGA structure at six sizes: whole components, no inner scroll, nothing covered, clipped or overlapping', async ({ browser }) => {
  const desk = await ctx(browser, false);
  const touch = await ctx(browser, true);
  const list = await games(desk.p);
  expect(list.length).toBeGreaterThan(0);
  for (const g of list) {
    for (const t of await tables(desk.p, g)) {
      for (const vp of DESKTOP) await runViewport(desk.p, g.id, t.kind, t.id, vp, false);
    }
    for (const t of await tables(touch.p, g)) {
      for (const vp of TOUCH) await runViewport(touch.p, g.id, t.kind, t.id, vp, true);
    }
    writeFileSync(join(OUT, 'report.json'), JSON.stringify(report, null, 1));
  }
  await desk.c.close();
  await touch.c.close();
});

test('board zoom: zoom 1 shows the whole board, zoom in pans inside the box, back to zoom 1 leaves no inner scroll', async ({ browser }) => {
  const { c, p } = await ctx(browser, false);
  for (const slug of (process.env.FIT_ZOOM_GAMES ?? 'terraforming-mars,gaia-project,ark-nova').split(',')) {
    const t = await p.request.post(`/api/tutorials/${slug}/start`, { data: { restart: false }, headers: { origin: new URL(p.url()).origin } });
    const id = ((await t.json()) as { tableId: string }).tableId;
    await p.setViewportSize({ width: 1920, height: 1080 });
    await p.goto(`/tables/${id}`);
    await settle(p);
    const board = p.locator(BOARD_SEL).first();
    const fit = (await board.boundingBox())!;
    await p.getByRole('button', { name: 'بزرگ‌نمایی', exact: true }).first().click();
    await expect.poll(async () => (await board.boundingBox())!.width).toBeGreaterThan(fit.width * 1.2);
    await p.getByRole('button', { name: 'اندازهٔ صفحه' }).first().click();
    await expect.poll(async () => Math.round((await board.boundingBox())!.width)).toBe(Math.round(fit.width));
    const a = await audit(p, false);
    expect.soft(a.pass.boardNoScroll && a.pass.noZoneScroll, `${slug}: no inner scroll back at zoom 1`).toBe(true);
    await p.screenshot({ path: join(OUT, slug, 'zoom-1920x1080.png') });
  }
  await c.close();
});

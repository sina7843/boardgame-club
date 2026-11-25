// BGV design QA — captures every implemented screen at the reference widths and themes, and audits the live DOM
// against the design system. Run through `/bgv-qa` (Claude Code) or directly:
//   pnpm exec playwright test e2e/design-qa.spec.ts --project=desktop-1440
//   then: node scripts/ds-qa-report.mjs
// Output: design/qa/app/<screen>@<width>.png + design/qa/app/audit.json
// Only reads design/reference/screens.json + design/ds.config.json. Never edit those to make QA pass.
// States and data come from the setup specs (e2e/qa-*.spec.ts, BGV_QA_SETUP=1) via design/qa/tables.json; run order,
// env (BGV_QA_BASEURL, BGV_QA_DB, BGV_QA_PG_CONTAINER) and the rate-limit note are in design/qa/README.md.
// Rate limit: the API allows 300 requests per minute per signed-in user (apps/api/src/app.ts, not configurable by env;
// OTP_REQUESTS_PER_IP_PER_10_MIN only covers login). A capture that sees a 429 waits for the window and retries.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { test, type Browser, type Page } from '@playwright/test';
import { freshMobile, QA_BASE, qaRows, qaSql, signIn } from './helpers.ts';

type Screen = { id: string; page: string; title: string; route: string | null; kind: string; state: string; theme: 'light' | 'dark'; responsive: boolean; viewports: number[]; reference: string[]; capture: string; supersededBy?: string };
const SCREENS: { screens: Screen[] } = JSON.parse(readFileSync('design/reference/screens.json', 'utf8'));
const CFG = JSON.parse(readFileSync('design/ds.config.json', 'utf8'));
const QA = CFG.qa ?? {};
const BASE: string = process.env.BGV_QA_BASEURL ?? QA.baseURL ?? QA_BASE;
const OUT = 'design/qa/app';
mkdirSync(OUT, { recursive: true });
const AUDIT_FILE = `${OUT}/audit.json`;
const audit: Record<string, unknown> = existsSync(AUDIT_FILE) ? JSON.parse(readFileSync(AUDIT_FILE, 'utf8')) : {};
const save = () => writeFileSync(AUDIT_FILE, JSON.stringify(audit, null, 1));

// Optional: live table URLs for table screens, e.g. BGV_QA_TABLES='{"catan":"/tables/abc","uno":"/tables/def"}'.
// Without it, table screens are reported as "needs-flow" and the QA agent captures them with a game flow (see /bgv-qa).
// Values: a path, or { url, storage } when the table belongs to another account (e2e/qa-setup.spec.ts).
// Without BGV_QA_TABLES, BGV_QA_REUSE=1 reads design/qa/tables.json. Any screen id may be mapped (page screens too: url + account).
type Mapped = { url: string; storage: string; opponent?: string };
const TABLES: Record<string, string | Mapped> = process.env.BGV_QA_TABLES ? JSON.parse(process.env.BGV_QA_TABLES)
  : process.env.BGV_QA_REUSE && existsSync('design/qa/tables.json') ? JSON.parse(readFileSync('design/qa/tables.json', 'utf8')) : {};
const mapped = (id: string) => (typeof TABLES[id] === 'object' ? TABLES[id] as Mapped : undefined);
// A table is looked up by screen id first (state screens), then by the game named first in the state text.
const tableOf = (s: { id: string; kind: string; state: string }) => (s.kind === 'table' ? TABLES[s.id] ?? TABLES[(s.state.split(',')[0] ?? '').trim()] ?? (s.id.startsWith('Turn-') ? TABLES.chess : undefined) : undefined);
const ONLY = process.env.BGV_QA_ONLY?.split(',').map((s) => s.trim()).filter(Boolean);

// Literal colours/radii the design system itself uses (bundle.css) are part of the DS, so they are allowed too.
const BUNDLE = [QA.dsBundle, 'packages/ui/src/bgv/bundle.css', 'design/system/components/bundle.css'].find((f) => f && existsSync(f));
const BUNDLE_CSS = BUNDLE ? readFileSync(BUNDLE, 'utf8') : '';
const DS_COLORS = [...new Set(BUNDLE_CSS.match(/#[0-9A-Fa-f]{3,8}\b|rgba?\([^)]*\)/g) ?? [])];
const DS_RADII = [...new Set([...BUNDLE_CSS.matchAll(/border-radius:\s*([^;}]+)/g)].flatMap((m) => (m[1] ?? '').trim().split(/\s+/)).filter((v) => /^\d+(\.\d+)?px$/.test(v)))];


/** Interactions that bring a screen into its designed state (overlays, disconnects, open chat). Screens without one stay manual. */
const chatOpen = async (page: Page) => { await page.locator('.tbl-chatbtn:visible, .tbl-chatpeek:visible').or(page.getByRole('button', { name: 'گفت‌وگوی میز' })).first().click({ timeout: 4000 }).catch(() => undefined); await page.waitForTimeout(600); };
// The newest matching message (older ones may be scrolled out of the sheet).
const hold = async (page: Page, sel: string) => { await page.locator(sel).last().evaluate((el) => el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }))); await page.waitForTimeout(900); };
const tableId = (page: Page) => { const id = new URL(page.url()).pathname.split('/').pop() ?? ''; if (!/^[0-9a-f-]{36}$/.test(id)) throw new Error('not a table url'); return id; };
/** Moves the pending turn deadline of the table in the page URL (dev DB only) so the clock shows the wanted state. Throws when the table
 *  has no pending turn deadline (finished, not started): that is a setup problem, never a silent pass. The worker keeps running, so a
 *  deadline that passes is fired by it (Turn-Timeout). */
// The first visible piece of the table frame (some of these are hidden at one width or the other).
const tableReady = (page: Page) => page.locator('.gf-seat, .gf-bar, .tbl-head, .gf-rail, .gf-mstatus, .bgv-tablescreen').filter({ visible: true }).first().waitFor({ timeout: 30_000 });
const setTurnLeft = async (page: Page, seconds: number, reload = true) => {
  const id = tableId(page);
  await tableReady(page); // modules cached first, so the reload below shows the clock within a second
  const n = qaRows(qaSql(`update scheduled_deadlines set due_at = now() + make_interval(secs => ${seconds}) where table_id = '${id}' and deadline_key = 'turn' and status = 'pending'`));
  if (n === 0) throw new Error(`setTurnLeft: no pending turn deadline on table ${id} (finished or not started?)`);
  if (reload) { // wait for the table itself, not the loading state (the dev server can be slow to serve Table.tsx)
    await page.reload(); await tableReady(page); await page.waitForTimeout(1000);
  }
};
/** Turn length of the table in the page URL (live bot tables use the game's longest live time). */
const turnSeconds = async (page: Page) => ((await (await page.request.get(`/api/tables/${tableId(page)}`)).json()) as { table: { settings: { turnSeconds: number } } }).table.settings.turnSeconds;
/** A second client for the mapped `opponent` account (chat bubbles, going offline). */
const opponentPage = async (page: Page, id: string) => {
  const o = mapped(id)?.opponent; if (!o) throw new Error(`no opponent account mapped for ${id}`);
  const ctx = await page.context().browser()!.newContext({ baseURL: BASE, storageState: o, locale: 'fa-IR', timezoneId: 'Asia/Tehran' });
  return ctx.newPage();
};
/** Locked items that are sold for coins (not premium- or level-locked). */
const lockedForCoins = '.bgv-cosm.is-locked:has(.bgv-coin)';
const PREPARE: Record<string, (page: Page) => Promise<void>> = {
  'Turn-Start-Mobile': async (page) => { await setTurnLeft(page, (await turnSeconds(page)) - 5); },
  'Turn-Warn-Mobile': async (page) => { await setTurnLeft(page, Math.round((await turnSeconds(page)) * 0.47)); },
  'Turn-Critical-Mobile': async (page) => { await setTurnLeft(page, 9); },
  // The worker fires the deadline (auto-move + strike) and the open page shows the timeout notice.
  'Turn-Timeout-Mobile': async (page) => { await setTurnLeft(page, 1, false); await page.waitForTimeout(5000); },
  'Table-OpponentOffline-Mobile': async (page) => {
    await setTurnLeft(page, 45);
    const o = await opponentPage(page, 'Table-OpponentOffline-Mobile');
    await o.goto(new URL(page.url()).pathname); await o.waitForTimeout(2500); await o.context().close(); // connected, then gone
    await page.locator('.gf-pill:has-text("آفلاین"), [class*="offline"]').first().waitFor({ timeout: 20_000 }).catch(() => undefined);
    await page.waitForTimeout(800);
  },
  'Login-Otp-Mobile': async (page) => { await page.getByLabel('شماره موبایل').fill(freshMobile()); await page.getByRole('button', { name: 'دریافت کد' }).click(); await page.getByRole('group', { name: 'کد تأیید' }).waitFor(); await page.waitForTimeout(500); },
  'Login-Profile-Mobile': async (page) => {
    await page.getByLabel('شماره موبایل').fill(freshMobile()); await page.getByRole('button', { name: 'دریافت کد' }).click();
    await page.getByRole('group', { name: 'کد تأیید' }).getByRole('textbox').first().fill('123456');
    await page.getByLabel('نام نمایشی').waitFor(); await page.waitForTimeout(500);
  },
  'AdminGames-Desktop': async (page) => { await page.goto('/admin?tab=games&game=catan'); await page.waitForLoadState('networkidle').catch(() => {}); await page.waitForTimeout(800); },
  'Alert-Settings-Desktop': async (page) => { await page.goto('/settings?tab=alerts'); await page.waitForLoadState('networkidle').catch(() => {}); await page.waitForTimeout(600); },
  'Club-Chat-Moderation-Desktop': async (page) => { // the club owner opens the menu of a member's message (kick, delete, report)
    await page.getByRole('radio', { name: 'گفت‌وگو' }).or(page.getByRole('tab', { name: 'گفت‌وگو' })).or(page.getByRole('button', { name: 'گفت‌وگو', exact: true })).first().click({ timeout: 8000 });
    await page.locator('.chat-msg:not(.chat-msg--mine)').first().waitFor();
    await page.locator('.chat-msg:not(.chat-msg--mine) .chat-msg__more').last().click(); await page.waitForTimeout(600);
  },
  'Club-Chat-Report-Desktop': async (page) => {
    await PREPARE['Club-Chat-Moderation-Desktop']!(page);
    await page.getByRole('menuitem', { name: 'گزارش' }).click(); await page.getByRole('dialog').first().waitFor({ timeout: 5000 }); await page.waitForTimeout(500);
  },
  'Table-ConnectionLost-Mobile': async (page) => { await page.context().setOffline(true); await page.waitForTimeout(4000); },
  'Offline-Mobile': async (page) => { await page.context().setOffline(true); await page.evaluate(() => window.dispatchEvent(new Event('offline'))); await page.waitForTimeout(1500); },
  'Chat-Docked-Desktop': async () => undefined,
  'Catalog-Phone': async () => undefined, 'Catalog-Phone-Dark': async () => undefined, 'Catalog-Desktop-Dark': async () => undefined, // route-less catalog variants of /games
  'Chat-Sheet-Mobile': chatOpen,
  'Chat-Sheet-Mobile-Dark': chatOpen,
  'Chat-Spectator-Mobile': chatOpen,
  'Msg-Menu-Others-Mobile': async (page) => { await chatOpen(page); await hold(page, '.chat-msg:not(.chat-msg--mine)'); },
  'Msg-Menu-Mine-Mobile': async (page) => { await chatOpen(page); await hold(page, '.chat-msg--mine'); },
  'Mention-Compose-Mobile': async (page) => { await chatOpen(page); await page.getByPlaceholder('پیام به میز…').fill('@نیل'); await page.waitForTimeout(500); },
  'Onboarding-Tour-Mobile': async (page) => { await page.goto('/guides'); await page.getByRole('listitem').filter({ hasText: 'آشنایی با بردگیم‌ورس' }).getByRole('button', { name: 'شروع' }).click({ timeout: 5000 }); await page.waitForTimeout(900); },
  'Celebration-LevelUp-Mobile': async (page) => {
    const me = await (await page.request.get('/api/me')).json() as { id?: string; user?: { id: string } };
    const id = me.id ?? me.user?.id;
    await page.evaluate((u) => localStorage.setItem(`bg.celebrated.${u}`, JSON.stringify({ level: 0, keys: [] })), id);
    await page.goto('/'); await page.waitForSelector('dialog[open]', { timeout: 15000 });
  },
  'Push-Preprompt-Mobile': async (page) => { // an open turn-based table of its own, with the «asked once» flag cleared
    const t = TABLES['lobby (waiting)'] as { url: string; storage: string } | undefined; if (!t) throw new Error('no lobby table');
    await page.context().addCookies(JSON.parse(readFileSync(t.storage, 'utf8')).cookies);
    await page.addInitScript(() => { try { localStorage.removeItem('bg.notifyAsked'); Object.defineProperty(Notification, 'permission', { get: () => 'default' }); } catch { /* storage blocked */ } });
    await page.goto(t.url); await page.waitForSelector('text=خبرتان کنیم؟', { timeout: 15000 });
  },
  'Hud-Bubbles-Mobile': async (page) => { // the opponent says something: the bubble floats over their HUD card
    const o = await opponentPage(page, 'Hud-Bubbles-Mobile');
    const r = await o.request.post(`/api/tables/${tableId(page)}/chat`, { headers: { origin: BASE }, data: { body: 'نوبت توئه! 😄' } });
    await o.context().close();
    if (r.status() >= 300) throw new Error(`chat post ${r.status()}`);
    await page.locator('.tbl-said, .bgv-bubble-float').first().waitFor({ timeout: 5000 }).catch(() => undefined);
  },
  'Shop-Item-Sheet-Mobile': async (page) => { await page.locator(lockedForCoins).first().click({ timeout: 8000 }); await page.waitForTimeout(700); },
  'Avatar-Builder-Mobile-Buy': async (page) => { // try on a coin-locked item (switching slots until one has one), then «خرید»
    const chips = page.locator('.bgv-card .bgv-chip');
    for (let i = 0; i < 12 && !(await page.locator(lockedForCoins).count()); i++) { if (i >= await chips.count()) break; await chips.nth(i).click(); await page.waitForTimeout(250); }
    await page.locator(lockedForCoins).first().click({ timeout: 8000 });
    await page.getByRole('button', { name: /^خرید با/ }).filter({ visible: true }).first().click({ timeout: 4000 });
    await page.locator('.bgv-sheet').first().waitFor({ timeout: 4000 }); await page.waitForTimeout(500);
  }
};

let storage: string | undefined;
async function session(browser: Browser) {
  if (storage) return storage;
  // BGV_QA_REUSE=1: keep the account (and its tables) made by e2e/qa-setup.spec.ts.
  if (process.env.BGV_QA_REUSE && existsSync(`${OUT}/.storage.json`)) return (storage = `${OUT}/.storage.json`);
  const ctx = await browser.newContext({ locale: 'fa-IR', timezoneId: 'Asia/Tehran', baseURL: BASE });
  const page = await ctx.newPage();
  await signIn(page, 'مینا');
  storage = `${OUT}/.storage.json`;
  await ctx.storageState({ path: storage });
  await ctx.close();
  return storage;
}

async function resolveRoute(page: Page, route: string, s: Screen): Promise<string | null> {
  const m = TABLES[s.id];
  if (m) return typeof m === 'string' ? m : m.url;
  if (s.kind === 'table') {
    const t = tableOf(s);
    return typeof t === 'string' ? t : t?.url ?? null;
  }
  if (!route.includes(':')) return route;
  const rule: string | undefined = QA.params?.[route];
  if (!rule) return null;
  if (!rule.startsWith('@firstLink:')) return route.replace(/:[a-z]+/i, rule);
  const [, list, prefix] = rule.split(':');
  if (!list || !prefix) return null;
  await page.goto(list);
  const link = page.locator(`a[href^="${prefix}"]`).first();
  await link.waitFor({ timeout: 20_000 }).catch(() => undefined); // the list loads after navigation
  const href = await link.getAttribute('href', { timeout: 2000 }).catch(() => null);
  return href;
}

/** Runs in the page: compares the live DOM with the design system. */
function domAudit(opts: { gameArt: string; minEdgeGap: number; dsColors: string[]; dsRadii: string[] }) {
  const root = document.documentElement;
  const cs = getComputedStyle(root);
  const probe = document.createElement('div'); probe.style.cssText = 'transition:none !important;animation:none !important'; document.body.appendChild(probe); // local fix: without this a colour transition returns the previous value and almost every token is read as the first one
  const norm = (v: string) => { probe.style.color = ''; probe.style.color = v; return getComputedStyle(probe).color; };
  const allowedColor = new Set<string>(['rgba(0, 0, 0, 0)']);
  const allowedRadius = new Set<string>(['0px', '50%', '9999px', '999px']);
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList; try { rules = sheet.cssRules; } catch { continue; }
    for (const r of Array.from(rules)) {
      const st = (r as CSSStyleRule).style; if (!st) continue;
      for (let i = 0; i < st.length; i++) {
        const name = st[i]; if (!name || !name.startsWith('--')) continue;
        const val = cs.getPropertyValue(name).trim(); if (!val) continue;
        if (name.startsWith('--radius')) allowedRadius.add(val);
        else if (/^(#|rgb|hsl)/.test(val)) allowedColor.add(norm(val));
      }
    }
  }
  // Chromium also enumerates custom properties on the computed style (works even when a stylesheet is not readable).
  // v2.4: pages mix themes (dark felt/ink bands with data-theme="dark" on a light page), so read both themes' tokens.
  const themed = document.createElement('div'); themed.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; document.body.appendChild(themed);
  for (const tcs of [cs, getComputedStyle(themed)]) {
    for (let i = 0; i < tcs.length; i++) {
      const name = tcs[i]; if (!name || !name.startsWith('--')) continue;
      const val = tcs.getPropertyValue(name).trim(); if (!val) continue;
      if (name.startsWith('--radius')) allowedRadius.add(val);
      else if (/^(#|rgb|hsl)/.test(val)) allowedColor.add(norm(val));
    }
  }
  themed.remove();
  for (const c of opts.dsColors) allowedColor.add(norm(c));
  for (const r of opts.dsRadii) allowedRadius.add(r);
  probe.remove();
  const inArt = (el: Element) => !!el.closest(opts.gameArt);
  const visible = (el: Element) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.05; };
  const framed = (s: CSSStyleDeclaration) => s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.boxShadow !== 'none' || parseFloat(s.borderTopWidth) > 0 || s.backgroundImage !== 'none';
  const offColors: Record<string, number> = {}; const offRadii: Record<string, number> = {}; const fonts: Record<string, number> = {};
  const overflow: string[] = []; const touching: string[] = []; const latinDigits: string[] = []; let bgv = 0; let total = 0; let middot = 0;
  const label = (el: Element) => `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : ''} «${(el.textContent || '').trim().slice(0, 30)}»`;
  for (const el of Array.from(document.body.querySelectorAll('*'))) {
    if (!visible(el) || inArt(el) || el.closest('svg') && el.tagName !== 'svg') continue;
    total++; if (typeof el.className === 'string' && /\bbgv-/.test(el.className)) bgv++;
    const s = getComputedStyle(el);
    const check = (v: string) => { if (v && !v.startsWith('rgba(0, 0, 0, 0)') && !v.startsWith('color(') && !allowedColor.has(v)) offColors[v] = (offColors[v] || 0) + 1; };
    if ((el.textContent || '').trim()) check(s.color);
    check(s.backgroundColor);
    if (parseFloat(s.borderTopWidth) > 0) check(s.borderTopColor);
    for (const rad of [s.borderTopLeftRadius, s.borderTopRightRadius]) if (rad && !allowedRadius.has(rad) && !/%$/.test(rad) && parseFloat(rad) < 900) offRadii[rad] = (offRadii[rad] || 0) + 1;
    const p = el.parentElement;
    if (p && !inArt(p)) {
      const ps = getComputedStyle(p); const r = el.getBoundingClientRect(); const pr = p.getBoundingClientRect();
      const clips = ps.overflow !== 'visible' || ps.overflowX !== 'visible';
      if (!clips && !el.closest('details:not([open])') && framed(ps) && s.position !== 'absolute' && s.position !== 'fixed' && (r.left < pr.left - 1 || r.right > pr.right + 1 || r.bottom > pr.bottom + 1) && overflow.length < 40) overflow.push(label(el) + " in " + (el.parentElement?.className || el.parentElement?.tagName) + "{" + (el.parentElement?.textContent || "").slice(0, 30) + "} gp=" + el.parentElement?.parentElement?.className + " " + Math.round(r.left) + "," + Math.round(r.right) + "|" + Math.round(pr.left) + "," + Math.round(pr.right));
    }
    // text touching the edge of its framed box (owner rule: ≥12px padding in tiles, never touching)
    const direct = Array.from(el.childNodes).some((n) => n.nodeType === 3 && (n.textContent || '').trim());
    if (direct) {
      const fam = (s.fontFamily.split(',')[0] ?? '').replace(/["']/g, '').trim(); fonts[fam] = (fonts[fam] || 0) + 1;
      let box: Element | null = el; let bs = s;
      while (box && !framed(bs)) { box = box.parentElement; if (box) bs = getComputedStyle(box); }
      if (box && box !== document.body && !(box === el && (el.getBoundingClientRect().height <= 32 || bs.borderTopLeftRadius === '50%'))) {
        const range = document.createRange(); range.selectNodeContents(el); const tr = range.getBoundingClientRect(); const br = box.getBoundingClientRect();
        const gap = br.height > 40 ? Math.min(tr.left - br.left, br.right - tr.right, tr.top - br.top, br.bottom - tr.bottom) : Math.min(tr.left - br.left, br.right - tr.right);
        if (gap < opts.minEdgeGap && br.width > tr.width + 2 && touching.length < 40) touching.push(`${label(el)} gap ${gap.toFixed(1)}px`);
      }
      const t = Array.from(el.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent || '').join('');
      if (/[0-9]/.test(t) && getComputedStyle(el).direction === 'rtl' && !el.closest('[dir="ltr"], .t-latin, code, kbd, .bgv-num--signed') && latinDigits.length < 40) latinDigits.push(label(el));
      if (/[·•]/.test(t)) middot++;
    }
  }
  const se = document.scrollingElement!;
  return {
    hScroll: se.scrollWidth - se.clientWidth,
    dsCoverage: total ? +(bgv / total).toFixed(3) : 0,
    shell: { app: !!document.querySelector('.bgv-app'), siteheader: !!document.querySelector('.bgv-siteheader'), sidebar: !!document.querySelector('.bgv-sidebar'), topbar: !!document.querySelector('.bgv-topbar'), dock: !!document.querySelector('.bgv-dock'), tablescreen: !!document.querySelector('.bgv-tablescreen') },
    theme: root.dataset.theme ?? 'system',
    offTokenColors: offColors, offTokenRadii: offRadii, fonts, overflow, touching, latinDigits, middot
  };
}

for (let s of SCREENS.screens) {
  if (ONLY && !ONLY.includes(s.id) && !ONLY.includes(s.page)) continue;
  test(`design-qa ${s.page}/${s.id}`, async ({ browser }) => {
    test.setTimeout(360_000);
    const entry: Record<string, unknown> = { id: s.id, page: s.page, route: s.route, kind: s.kind, capture: s.capture, theme: s.theme, shots: [] };
    audit[s.id] = entry;
    if (s.supersededBy) { entry.status = 'superseded'; entry.supersededBy = s.supersededBy; save(); test.skip(true, `${s.id}: superseded by ${s.supersededBy}`); return; }
    if (s.id.startsWith('Catalog-') && !s.route) s = { ...s, route: '/games' }; // screens.json has no route for the catalog variants
    if (!s.route || (s.capture === 'manual' && !PREPARE[s.id])) { entry.status = s.kind === 'spec' ? 'spec-only' : 'manual'; save(); test.skip(true, `${s.id}: ${entry.status}`); return; }
    if (QA.roles?.[s.route] && !process.env[`BGV_QA_${String(QA.roles[s.route]).toUpperCase()}_STORAGE`]) { entry.status = `needs-role:${QA.roles[s.route]}`; save(); test.skip(true, entry.status as string); return; }
    const state = QA.roles?.[s.route] ? process.env[`BGV_QA_${String(QA.roles[s.route]).toUpperCase()}_STORAGE`] : s.route === '/login' || /Guest/.test(s.id) ? undefined : (() => { const t = TABLES[s.id] ?? tableOf(s); return typeof t === 'object' ? t.storage : undefined; })() ?? await session(browser);
    for (const w of s.viewports) {
      const h = s.responsive ? 900 : 844;
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: 'fa-IR', timezoneId: 'Asia/Tehran', reducedMotion: 'reduce', baseURL: BASE, storageState: state, hasTouch: w < 900 });
      await ctx.addInitScript((theme) => { try { localStorage.setItem('bg.prefs', JSON.stringify({ theme, motion: 'reduce', muted: true, undo: 'off' })); } catch { /* storage blocked */ } }, /Dark/.test(s.id) ? 'dark' : 'light'); // reference ids without "Dark" are light shots; screens.json theme is unreliable
      const page = await ctx.newPage();
      const url = await resolveRoute(page, s.route, s);
      if (!url) { entry.status = s.kind === 'table' ? 'needs-flow' : 'needs-data'; await ctx.close().catch(() => {}); break; }
      // 429: the per-user window (60 s) is full; wait it out and load again (twice at most).
      let limited = 0;
      page.on('response', (r) => { if (r.status() === 429) limited++; });
      for (let attempt = 0; attempt < 3; attempt++) {
        limited = 0; delete entry.note;
        await page.goto(url);
        await page.waitForLoadState('networkidle').catch(() => {});
        await page.waitForTimeout(600);
        if (PREPARE[s.id]) { await PREPARE[s.id]!(page).catch((e) => { entry.note = String(e).slice(0, 160); }); await page.waitForTimeout(500); }
        if (!limited) break;
        entry.rateLimited = attempt + 1;
        await page.waitForTimeout(61_000);
      }
      if (entry.note) console.log(`PREPARE ${s.id}: ${entry.note}`);
      if (s.responsive) { // lazy images only load once scrolled into view
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); }).catch(() => {});
        await page.waitForLoadState('networkidle').catch(() => {});
      }
      const file = `${OUT}/${s.id}@${w}.png`;
      await page.screenshot({ path: file, fullPage: true });
      const dom = await page.evaluate(domAudit, { gameArt: QA.gameArtSelector ?? '.bgv-felt__stage, [data-game-art]', minEdgeGap: QA.thresholds?.minEdgeGapPx ?? 6, dsColors: DS_COLORS, dsRadii: DS_RADII });
      (entry.shots as unknown[]).push({ width: w, file: file.replace('design/', ''), url, ...dom });
      entry.status = 'captured';
      await ctx.close().catch(() => {});
    }
    save();
  });
}

import { execFileSync } from 'node:child_process';
import { appendFileSync, mkdirSync } from 'node:fs';
import { expect, type Browser, type BrowserContext, type Page } from '@playwright/test';

/** Unique mobile per call within a run (per-mobile resend limits are real). */
// Random, not clock-based: the clock form repeated every 16.7 minutes and across parallel runs, signing two players into one account.
export const freshMobile = () => `0916${String(Math.floor(Math.random() * 1e7)).padStart(7, '0')}`;

export async function signIn(page: Page, displayName: string, next = '/'): Promise<string> {
  const mobile = freshMobile();
  await page.goto(`/login?next=${encodeURIComponent(next)}`);
  await page.getByLabel('شماره موبایل').fill(mobile);
  await page.getByRole('button', { name: 'دریافت کد' }).click();
  await page.getByRole('group', { name: 'کد تأیید' }).getByRole('textbox').first().fill('123456');
  await expect(page.getByRole('heading', { name: 'خوش آمدید' })).toBeVisible();
  await page.getByLabel('نام نمایشی').fill(displayName);
  await page.getByRole('button', { name: 'ذخیره و ادامه' }).click();
  await expect(page).not.toHaveURL(/\/login/);
  await acceptTerms(page);
  return mobile;
}

/** First visit after sign-up: the terms dialog must be accepted (checkbox + button) before using the site. */
export async function acceptTerms(page: Page) {
  const dialog = page.getByRole('dialog', { name: 'قوانین و حریم خصوصی' });
  await dialog.locator('label.bgv-check').click(); // the DS label covers its input; people tap the label
  await expect(dialog.getByRole('checkbox')).toBeChecked();
  await dialog.getByRole('button', { name: 'می‌پذیرم و ادامه' }).click();
  await expect(dialog).toBeHidden();
}

/** A separate browser context = an independent client with its own session cookie. */
export async function newPage(browser: Browser, viewport: { width: number; height: number } | null) {
  const ctx = await browser.newContext({ viewport: viewport ?? { width: 1440, height: 900 }, locale: 'fa-IR', timezoneId: 'Asia/Tehran', reducedMotion: 'reduce', baseURL: process.env.E2E_BASE_URL ?? 'http://127.0.0.1:5173' });
  await ctx.addInitScript(() => { try { localStorage.setItem('bg.undoMs', '0'); } catch { /* storage unavailable */ } });
  const page = await ctx.newPage();
  if (process.env.MOTION_PROBE) await probeMotion(page);
  return page;
}

/**
 * MOTION_PROBE=1 (or a file path): every page plays with motion on and, when it closes, appends a `MOTION <path> <kind>` line per animation it starts —
 * a per-flow inventory of the top-layer motions (fly/die/exit) and in-place animation classes that actually ran.
 */
async function probeMotion(page: Page) {
  await recordMotion(page);
  const file = process.env.MOTION_PROBE === '1' ? 'test-results/motion-probe.log' : process.env.MOTION_PROBE!;
  mkdirSync('test-results', { recursive: true });
  let path = '';
  page.on('framenavigated', (f) => { if (f === page.mainFrame()) path = new URL(f.url()).pathname; });
  page.on('console', (m) => {
    const t = m.text();
    if (t.startsWith('__motion ')) appendFileSync(file, `MOTION ${path} ${t.slice(9)}\n`);
  });
}

export async function player(browser: Browser, viewport: { width: number; height: number } | null, name: string) {
  // newPage: moves are sent at once in E2E (no undo window; the undo test turns it back on per page).
  const page = await newPage(browser, viewport);
  await signIn(page, name);
  return page;
}

export const shot = (name: string, project: string) => `docs/evidence/site/phase-01/${project}-${name}.png`;

/** Close level-up / achievement celebrations, which open after leaving a table (e.g. after a finished tutorial). */
export async function dismissCelebrations(page: Page) {
  const dialog = page.locator('dialog.celebrate');
  for (let i = 0; i < 5; i++) {
    if (!(await dialog.waitFor({ state: 'visible', timeout: 1500 }).then(() => true, () => false))) return;
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
  }
}

export interface MotionEntry { ghost: 'fly' | 'die' | 'exit' | null; flip: string | null; cls: string }

/**
 * Turn motion on for this page (the suite runs with reduced motion) and record every Web Animation it starts.
 * Call before the first navigation. Top-layer animations carry `ghost`: 'fly' (a card or piece crossing zones),
 * 'die' (a thrown die) or 'exit' (a card leaving to an anchor).
 */
export async function recordMotion(page: Page) {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.addInitScript(() => {
    const log: unknown[] = [];
    (window as unknown as { __motion: unknown[] }).__motion = log;
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (this: Element, ...args: Parameters<Element['animate']>) {
      const entry = { ghost: this.getAttribute('data-motion-ghost'), flip: this.getAttribute('data-flip'), cls: (this.getAttribute('class') ?? '').slice(0, 80) };
      log.push(entry);
      console.debug(`__motion ${entry.ghost ?? (entry.flip ? 'flip-inplace' : 'other')}`);
      return animate.apply(this, args);
    };
  });
}

/** Animations recorded since the last call (the log is drained). */
export const motionLog = (page: Page): Promise<MotionEntry[]> =>
  page.evaluate(() => (window as unknown as { __motion: MotionEntry[] }).__motion.splice(0));

/** Phone table: the game's guide text sits in the collapsed status line; open it (desktop shows it in the rail). */
export async function openTableStatus(page: Page): Promise<void> {
  await page.locator('.gf-mstatus, .gf-rail').first().waitFor();
  const status = page.locator('details.gf-mstatus');
  if (await status.count() && !(await status.evaluate((el) => (el as HTMLDetailsElement).open))) await status.locator('summary').click();
}

/** Create-table player count: segmented «۳ نفر» buttons (up to 6 choices) or a select for wider ranges. */
export async function pickPlayers(page: Page, n: number): Promise<void> {
  const seg = page.getByRole('radiogroup', { name: 'تعداد بازیکن' });
  await seg.or(page.getByLabel('تعداد بازیکن')).first().waitFor();
  if (await seg.count()) { await seg.getByRole('radio', { name: `${n.toLocaleString('fa-IR')} نفر`, exact: true }).click(); return; }
  await page.getByLabel('تعداد بازیکن').first().selectOption(String(n));
}

// ---------- Design-QA setup (e2e/qa-*.spec.ts, e2e/design-qa.spec.ts) ----------
// Defaults are the dev stack (5173, database `boardgame`, container boardgame-dev-postgres-1). A second stack, e.g. the
// QA stack of a worktree: BGV_QA_BASEURL=http://127.0.0.1:5174 BGV_QA_DB=boardgame_qa BGV_QA_PG_CONTAINER=<container>.
export const QA_BASE = process.env.BGV_QA_BASEURL ?? 'http://127.0.0.1:5173';
export const QA_HDR = { origin: QA_BASE };

/** Dev/QA database only: runs one SQL statement through psql in the dev Postgres container; returns psql's -At output. */
export function qaSql(sql: string): string {
  return execFileSync('docker', ['exec', process.env.BGV_QA_PG_CONTAINER ?? 'boardgame-dev-postgres-1', 'psql', '-U', 'boardgame', '-d', process.env.BGV_QA_DB ?? 'boardgame',
    '-v', 'ON_ERROR_STOP=1', '-At', '-c', sql], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}
/** Rows touched by an UPDATE/INSERT run through qaSql. */
export const qaRows = (out: string) => Number(/(?:UPDATE|INSERT \d+|DELETE) (\d+)/.exec(out)?.[1] ?? 0);

export interface QaAccount { ctx: BrowserContext; page: Page; mobile: string; id: string }
/** A signed-in account in its own context (own cookie) on the QA base URL. */
export async function qaAccount(browser: Browser, name: string): Promise<QaAccount> {
  const ctx = await browser.newContext({ locale: 'fa-IR', timezoneId: 'Asia/Tehran', baseURL: QA_BASE });
  const page = await ctx.newPage();
  const mobile = await signIn(page, name);
  const me = await (await page.request.get('/api/me')).json() as { id?: string; user?: { id: string } };
  return { ctx, page, mobile, id: (me.id ?? me.user?.id)! };
}
export const qaPost = (p: Page, url: string, data: unknown = {}) => p.request.post(url, { headers: QA_HDR, data });

/**
 * Keeps a live table alive until the capture run: waits until it runs (and, with `myTurn`, until the viewer's seat is
 * the one to move, so bots have played), then moves its pending turn deadline a day ahead. The capture sets the real
 * time left (design-qa `setTurnLeft`). Without this the running worker times the turn out and the table finishes.
 */
export async function parkTable(page: Page, id: string, opts: { myTurn?: boolean } = {}): Promise<void> {
  for (let i = 0; i < 60; i++) {
    const s = await (await page.request.get(`/api/tables/${id}`)).json() as { table: { status: string; mySeat: number | null }; game: { pendingSeats: number[] } | null };
    if (s.table.status === 'active' && s.game && (!opts.myTurn || s.game.pendingSeats.includes(s.table.mySeat ?? -1))) {
      if (qaRows(qaSql(`update scheduled_deadlines set due_at = now() + interval '1 day' where table_id = '${id}' and deadline_key = 'turn' and status = 'pending'`)) > 0) return;
    }
    await page.waitForTimeout(500);
  }
  throw new Error(`table ${id} never reached a parkable turn`);
}

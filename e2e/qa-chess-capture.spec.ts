import { mkdirSync, writeFileSync } from 'node:fs';
import { expect, test, type Browser, type Page } from '@playwright/test';
import { player } from './helpers.ts';

/**
 * Chess v1.3 visual QA captures (/bgv-chess-qa §5): the states of design/games/chess/reference/screens.json that
 * a dev stack can reach, saved to design/qa/chess/app/v13b/<id>@<width>[-dark].png with index.json for the
 * bgv-chess-qa agent. QA tooling only; run: pnpm exec playwright test e2e/qa-chess-capture.spec.ts --project=desktop-1440
 */
test.describe.configure({ mode: 'serial', timeout: 600_000 });

const OUT = process.env.QA_OUT ?? 'design/qa/chess/app/v13b';
mkdirSync(OUT, { recursive: true });
const index: { id: string; width: number; theme: string; file: string; reference: string; note: string }[] = [];
const REF: Record<string, string> = {};
const DESK = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };

const square = (p: Page, name: string) => p.locator(`.ch-board button[aria-label^="${name}،"]`);
async function move(p: Page, from: string, to: string) {
  await square(p, from).click();
  await expect(square(p, to)).toHaveAttribute('aria-label', /حرکت به اینجا|زدن/);
  await square(p, to).click();
}
async function line(w: Page, b: Page, uci: string[]) {
  for (let i = 0; i < uci.length; i++) {
    const p = i % 2 === 0 ? w : b;
    await move(p, uci[i]!.slice(0, 2), uci[i]!.slice(2, 4));
    await expect(w.locator('.ch-moves').first()).toBeAttached();
    await p.waitForTimeout(250);
  }
}
async function snap(p: Page, id: string, ref: string, note: string, dark = false) {
  await p.waitForTimeout(600);
  const width = p.viewportSize()!.width;
  const file = `${id}@${width}${dark ? '-dark' : ''}.png`;
  await p.screenshot({ path: `${OUT}/${file}`, fullPage: false });
  index.push({ id, width, theme: dark ? 'dark' : 'light', file, reference: `design/games/chess/reference/img/${ref}.jpg`, note });
  writeFileSync(`${OUT}/index.json`, JSON.stringify(index, null, 2));
}
async function setTheme(p: Page, theme: 'light' | 'dark') {
  await p.evaluate((t) => {
    const raw = JSON.parse(localStorage.getItem('bg.prefs') ?? '{}');
    localStorage.setItem('bg.prefs', JSON.stringify({ ...raw, theme: t }));
  }, theme);
  await p.reload();
  await expect(p.locator('.ch-board')).toBeVisible();
}
/** Friend table, host White; the friend joining starts it. */
async function friendGame(browser: Browser, vp: { width: number; height: number }, names = ['Ava', 'نیلوفر']) {
  const [w, b] = [await player(browser, vp, names[0]!), await player(browser, vp, names[1]!)];
  await w.goto('/games/chess/new');
  await w.getByRole('radiogroup', { name: 'نوع بازی' }).getByRole('radio', { name: 'با دوست' }).click();
  await w.getByRole('radiogroup', { name: 'رنگ شما' }).getByRole('radio', { name: 'سفید' }).click();
  await w.getByRole('button', { name: 'بازی کن' }).click();
  const invite = (await w.getByRole('textbox', { name: 'لینک دعوت' }).inputValue()).replace(/^https?:\/\/[^/]+/, '');
  await b.goto(invite);
  await b.getByRole('button', { name: 'پیوستن به میز' }).click();
  await expect(w.locator('.ch-board')).toBeVisible();
  await expect(b.locator('.ch-board')).toBeVisible();
  return { w, b };
}
const close = async (...ps: Page[]) => { for (const p of ps) await p.context().close(); };
const ITALIAN = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'c2c3', 'g8f6', 'd2d3', 'd7d6', 'e1g1', 'e8g8', 'f1e1', 'a7a6', 'c4b3', 'c5a7', 'b1d2', 'c8e6', 'd2f1', 'h7h6', 'f1g3', 'f8e8', 'h2h3', 'c6e7'];
void REF;

test('lobby: D01, P01, D18, P23, D19, P22', async ({ browser }) => {
  for (const vp of [DESK, PHONE]) {
    const ph = vp === PHONE;
    const p = await player(browser, vp, 'Ava');
    await p.goto('/games/chess/new');
    await expect(p.getByRole('radiogroup', { name: 'نوع بازی' })).toBeVisible();
    await snap(p, ph ? 'P01' : 'D01', ph ? 'P01' : 'D01-lobby', 'New game form, default «آنلاین» mode.');
    await p.getByRole('radiogroup', { name: 'نوع بازی' }).getByRole('radio', { name: 'با ربات' }).click();
    await snap(p, ph ? 'P23' : 'D18', ph ? 'P23' : 'D18-bot-lobby', '«با ربات» mode, default level.');
    await p.getByRole('radiogroup', { name: 'نوع بازی' }).getByRole('radio', { name: 'با دوست' }).click();
    await p.getByRole('button', { name: 'بازی کن' }).click();
    await expect(p.getByRole('textbox', { name: 'لینک دعوت' })).toBeVisible();
    await snap(p, ph ? 'P22' : 'D19', ph ? 'P22' : 'D19-friend-invite', 'Friend mode, «بازی کن» pressed: waiting card with invite link.');
    await close(p);
  }
});

test('bot table: D17', async ({ browser }) => {
  const p = await player(browser, DESK, 'Ava');
  await p.goto('/games/chess/new');
  await p.getByRole('radiogroup', { name: 'نوع بازی' }).getByRole('radio', { name: 'با ربات' }).click();
  await p.getByRole('radiogroup', { name: 'رنگ شما' }).getByRole('radio', { name: 'سفید' }).click();
  await p.getByRole('button', { name: 'بازی کن' }).click();
  await expect(p.locator('.ch-board')).toBeVisible({ timeout: 20_000 });
  await move(p, 'e2', 'e4');
  await expect(p.locator('.ch-moves').first()).toContainText(/e5|c5|e6|d5|Nf6|c6|d6|g6|Nc6|a6|b6|f5|h6|a5|h5|g5|b5|f6|Na6|Nh6/, { timeout: 15_000 });
  await move(p, 'g1', 'f3');
  await p.waitForTimeout(4000);
  await snap(p, 'D17', 'D17-bot-game', 'Bot table, user White, after 1.e4 2.Nf3 and two bot replies.');
  await close(p);
});

test('mid-game: D02 (light/dark), D13, D15, D07, P08, P20, P03, P17, P12', async ({ browser }) => {
  for (const vp of [DESK, PHONE]) {
    const ph = vp === PHONE;
    const { w, b } = await friendGame(browser, vp);
    await line(w, b, ITALIAN);
    await square(w, 'b3').click();
    await snap(w, ph ? 'P03' : 'D02', ph ? 'P03' : 'D02-turn', 'Italian line, 24 plies (12...Ne7), White to move, bishop b3 selected with legal dots. Friendly table: no ratings.');
    if (!ph) {
      await setTheme(w, 'dark');
      await square(w, 'b3').click();
      await snap(w, 'D02', 'D02-turn', 'Same, dark theme.', true);
      await snap(w, 'D13', 'D13-dark', 'Dark theme, same position.', true);
      await setTheme(w, 'light');
      for (const size of [{ width: 1920, height: 1080 }, { width: 2560, height: 1215 }]) {
        await w.setViewportSize(size);
        await snap(w, 'D15', 'D15-large-screen', `Same position at ${size.width}×${size.height}.`);
      }
      await w.setViewportSize(DESK);
    } else {
      await setTheme(w, 'dark');
      await snap(w, 'P17', 'P17', 'Phone dark theme, your turn.', true);
      await setTheme(w, 'light');
    }
    await move(w, 'h3', 'h4').catch(async () => { await move(w, 'a2', 'a3'); });
    await b.getByRole('button', { name: /^مساوی/ }).first().click();
    await expect(w.getByRole('button', { name: 'قبول' }).first()).toBeVisible({ timeout: 8000 });
    await snap(w, ph ? 'P08' : 'D07', ph ? 'P08' : 'D07-draw-offer', 'Opponent (Black) offered a draw; White sees it.');
    await w.getByRole('button', { name: 'رد', exact: true }).first().click();
    if (ph) {
      await w.getByRole('button', { name: 'گزینه‌ها' }).click();
      await w.getByRole('button', { name: /تنظیمات/ }).first().click().catch(() => {});
      await snap(w, 'P20', 'P20', 'Phone board settings sheet from dock «گزینه‌ها».');
      await w.keyboard.press('Escape');
    }
    await close(w, b);
  }
});

test('check, en passant, promotion: D03, P04, D14, P19, D04, P05', async ({ browser }) => {
  for (const vp of [DESK, PHONE]) {
    const ph = vp === PHONE;
    let g = await friendGame(browser, vp);
    await line(g.w, g.b, ['e2e4', 'f7f5', 'd1h5']);
    await snap(g.b, ph ? 'P04' : 'D03', ph ? 'P04' : 'D03-check', 'After 1.e4 f5 2.Qh5+, Black (viewer) in check.');
    await close(g.w, g.b);
    g = await friendGame(browser, vp);
    await line(g.w, g.b, ['e2e4', 'a7a6', 'e4e5', 'd7d5']);
    await square(g.w, 'e5').click();
    await snap(g.w, ph ? 'P19' : 'D14', ph ? 'P19' : 'D14-en-passant', 'White selected e5: en passant d6 shown.');
    await square(g.w, 'd6').click();
    await g.w.waitForTimeout(400);
    await move(g.b, 'b8', 'c6');
    await move(g.w, 'd6', 'c7');
    await move(g.b, 'e7', 'e6');
    await square(g.w, 'c7').click();
    await square(g.w, 'd8').click();
    await snap(g.w, ph ? 'P05' : 'D04', ph ? 'P05' : 'D04-promotion', 'c7xd8: promotion column open.');
    await close(g.w, g.b);
  }
});

test('illegal move: D20', async ({ browser }) => {
  const { w, b } = await friendGame(browser, DESK);
  await line(w, b, ['e2e3', 'a7a5', 'd1h5']);
  const from = await square(b, 'f7').boundingBox();
  const to = await square(b, 'f6').boundingBox();
  await b.mouse.move(from!.x + from!.width / 2, from!.y + from!.height / 2);
  await b.mouse.down();
  await b.mouse.move(to!.x + to!.width / 2, to!.y + to!.height / 2, { steps: 6 });
  await b.mouse.up();
  await b.waitForTimeout(150);
  await b.screenshot({ path: `${OUT}/D20@1440.png` });
  index.push({ id: 'D20', width: 1440, theme: 'light', file: 'D20@1440.png', reference: 'design/games/chess/reference/img/D20-illegal-move.jpg', note: '1.e3 a5 2.Qh5, Black drags pinned f7 to f6; ~150 ms after drop.' });
  writeFileSync(`${OUT}/index.json`, JSON.stringify(index, null, 2));
  await close(w, b);
});

test('game over and rematch: D09 (light/dark), P10 (light/dark), D16, P21, resign P09, D08', async ({ browser }) => {
  for (const vp of [DESK, PHONE]) {
    const ph = vp === PHONE;
    const { w, b } = await friendGame(browser, vp);
    await line(w, b, ['e2e4', 'e7e5']);
    await w.getByRole('button', { name: /^مساوی/ }).first().click(); // sent offer (D08 shows it pending)
    if (!ph) await w.getByRole('button', { name: /تسلیم/ }).first().click();
    else await w.getByRole('button', { name: /تسلیم/ }).first().click();
    await snap(w, ph ? 'P09' : 'D08', ph ? 'P09' : 'D08-resign', 'Resign confirm open, own draw offer pending.');
    await w.keyboard.press('Escape');
    await close(w, b);

    const g = await friendGame(browser, vp);
    await line(g.w, g.b, ['f2f3', 'e7e5', 'g2g4', 'd8h4']);
    await expect(g.b.getByText(/بردید/).first()).toBeVisible({ timeout: 10_000 });
    await snap(g.b, ph ? 'P10' : 'D09', ph ? 'P10' : 'D09-game-over', "Fool's Mate, Black (viewer) won; result card.");
    await setTheme(g.b, 'dark');
    await snap(g.b, ph ? 'P10' : 'D09', ph ? 'P10' : 'D09-game-over', 'Same, dark theme.', true);
    await setTheme(g.b, 'light');
    await g.b.keyboard.press('Escape');
    await g.w.keyboard.press('Escape');
    await g.w.getByRole('button', { name: 'بازی دوباره' }).first().click();
    await expect(g.b.getByRole('button', { name: 'قبول' }).first()).toBeVisible({ timeout: 8000 });
    await snap(g.b, ph ? 'P21' : 'D16', ph ? 'P21' : 'D16-rematch', 'White asked for a rematch; Black sees «قبول / رد».');
    await close(g.w, g.b);
  }
});

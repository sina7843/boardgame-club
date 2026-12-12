import { expect, test, type Page } from '@playwright/test';
import { motionLog, player, recordMotion } from './helpers.ts';

// «نبرد دریایی» end to end: the tutorial (hit, a probing miss, follow the line, sink two ships) and a full two-player
// game from fleet placement.
test.describe.configure({ mode: 'serial', timeout: 900_000 });
const GAME = 'battleship';
const RESULT = /بردید|باختید|مساوی/;
const shot = (project: string, name: string) => `docs/evidence/games/${GAME}/${project}-${name}.png`;
const only = (name: string) => test.skip(!['mobile-360', 'desktop-1440'].includes(name), 'game flows run at 360 and 1440');

test('interactive tutorial: hit, probe, follow the line and sink the last ships', async ({ browser }, info) => {
  only(info.project.name);
  const p = await player(browser, info.project.use.viewport ?? null, 'نوآموز');
  await p.goto(`/games/${GAME}`);
  await p.getByRole('button', { name: 'آموزش تعاملی' }).click();
  for (const step of ['۱', '۲', '۳', '۴', '۵', '۶']) {
    const label = p.getByText(new RegExp(`آموزش: مرحله ${step} از ۶`));
    await expect(label).toBeVisible();
    if (step === '۵') await p.screenshot({ path: shot(info.project.name, 'tutorial-hit'), fullPage: true });
    for (let i = 0; i < 3 && (await label.count()); i++) {
      const h = p.locator('.bs .bs-hint:not([disabled]), .tbl-barslot .bs-hint:not([disabled])').first();
      if (!(await h.count())) break;
      await h.click();
      await expect(p.locator('.bs .bs-hint[disabled], .tbl-barslot .bs-hint[disabled]')).toHaveCount(0);
    }
  }
  await expect(p.getByRole('heading', { name: 'آموزش کامل شد' })).toBeVisible();
  await p.context().close();
});

test('undo window: the shell flies to the target at once without a result, undo flies it back', async ({ browser }, info) => {
  only(info.project.name);
  const p = await player(browser, info.project.use.viewport ?? null, 'نوآموز');
  await recordMotion(p);
  await p.goto(`/games/${GAME}`);
  await p.getByRole('button', { name: 'آموزش تعاملی' }).click();
  await expect(p.getByText(/آموزش: مرحله ۱ از ۶/)).toBeVisible();
  await p.evaluate(() => localStorage.setItem('bg.undoMs', '4000'));
  await p.waitForTimeout(800);
  await motionLog(p);
  const shell = p.locator('.bs-chart--enemy .bs-shell[data-flip="shot-1-56"]');
  const result = p.locator('.bs-chart--enemy g[data-flip="shot-1-56"]');
  await p.locator('.bs .bs-hint, .tbl-barslot .bs-hint').click();
  await expect(p.getByRole('button', { name: 'انصراف', exact: true })).toBeVisible();
  await expect(shell).toBeVisible();
  await expect(result).toHaveCount(0); // hit or miss is not known before the window ends
  await p.waitForTimeout(800);
  expect((await motionLog(p)).some((m) => m.ghost === 'fly')).toBe(true);
  await p.getByRole('button', { name: 'انصراف', exact: true }).click();
  await expect(shell).toHaveCount(0);
  await p.waitForTimeout(800);
  expect((await motionLog(p)).some((m) => m.ghost === 'exit')).toBe(true);
  // Fire for real: the answer replaces the shell, and the opponent's reply shell flies onto my sea.
  await p.locator('.bs .bs-hint, .tbl-barslot .bs-hint').click();
  await expect(result).toHaveCount(1, { timeout: 10_000 });
  await expect(shell).toHaveCount(0);
  await p.waitForTimeout(800);
  expect((await motionLog(p)).some((m) => m.ghost === 'fly' && /is-spent/.test(m.cls))).toBe(true);
  await p.context().close();
});

async function turn(p: Page, n: number): Promise<boolean> {
  const game = p.locator('.bs, .tbl-dock, .tbl-barslot'); // rotate / random / confirm render in the frame's dock row (DockSlot)
  const confirm = game.getByRole('button', { name: 'تأیید چیدمان' });
  if (await confirm.count()) {
    await game.getByRole('button', { name: 'چیدمان تصادفی' }).click();
    await confirm.click();
    return true;
  }
  const cells = game.locator('.bs-chart--enemy button.bs-cell');
  const k = await cells.count();
  if (!k) return false;
  await cells.nth((n * 37) % k).click();
  return true;
}

test('two players play to the result', async ({ browser }, info) => {
  only(info.project.name);
  const vp = info.project.use.viewport ?? null;
  const pages = [await player(browser, vp, 'Ava'), await player(browser, vp, 'بهار')];
  const [host] = pages as [Page, Page];
  await host.goto(`/games/${GAME}/new`);
  await host.getByRole('radiogroup', { name: 'حالت بازی' }).getByRole('radio', { name: 'زنده', exact: true }).click();
  await host.getByRole('button', { name: 'ساخت میز' }).first().click();
  const invite = (await host.getByRole('textbox', { name: 'لینک دعوت' }).inputValue()).replace(/^https?:\/\/[^/]+/, '');
  for (const g of pages.slice(1)) { await g.goto(invite); await g.getByRole('button', { name: 'پیوستن به میز' }).click(); }
  await pages[0]!.getByRole('button', { name: 'آماده‌ام' }).click(); // joiners already sit ready
  await expect(host.locator('.bs-seas')).toBeVisible();

  for (let n = 0; n < 2000; n++) {
    if (await host.getByRole('heading', { name: RESULT }).count()) break;
    let acted = false;
    for (const p of pages) {
      const before = await p.locator('.bs').getAttribute('data-seq');
      if (!(await turn(p, n))) continue;
      await expect.poll(() => p.locator('.bs').getAttribute('data-seq'), { timeout: 10_000 }).not.toBe(before);
      if (n === 0 || n === 40) for (const [i, q] of pages.entries()) await q.screenshot({ path: shot(info.project.name, `${n ? 'mid' : 'place'}-${i}`), fullPage: true });
      acted = true;
      break;
    }
    if (!acted) await host.waitForTimeout(100);
  }
  for (const p of pages) await expect(p.getByRole('heading', { name: RESULT })).toBeVisible();
  await host.screenshot({ path: shot(info.project.name, 'result'), fullPage: true });
  for (const p of pages) await p.context().close();
});

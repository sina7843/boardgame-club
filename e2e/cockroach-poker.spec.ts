import { expect, test, type Page } from '@playwright/test';
import { motionLog, player, recordMotion, pickPlayers } from './helpers.ts';

// «بلوف حشره‌ها» end to end: the tutorial (call a counted bluff, a wrong call, a caught bluff, then the truth that
// sinks the rival) and a full three-player game with gives, calls, peeks and passes until someone has four of a kind.
test.describe.configure({ mode: 'serial', timeout: 600_000 });
const RESULT = /بردید|باختید|مساوی/;
const shot = (project: string, name: string) => `docs/evidence/games/cockroach-poker/${project}-${name}.png`;
const only = (name: string) => test.skip(!['mobile-360', 'desktop-1440'].includes(name), 'game flows run at 360 and 1440');

test('interactive tutorial: two calls, a bluff, then the truth', async ({ browser }, info) => {
  only(info.project.name);
  const p = await player(browser, info.project.use.viewport ?? null, 'نوآموز');
  await p.goto('/games/cockroach-poker');
  await p.getByRole('button', { name: 'آموزش تعاملی' }).click();
  for (const step of ['۱', '۲']) {
    await expect(p.getByText(new RegExp(`آموزش: مرحله ${step} از ۴`))).toBeVisible();
    await p.getByRole('button', { name: step === '۱' ? 'دروغ می‌گوید' : 'راست می‌گوید' }).click();
  }
  for (const step of ['۳', '۴']) {
    await expect(p.getByText(new RegExp(`آموزش: مرحله ${step} از ۴`))).toBeVisible();
    await p.locator('.crp-pick.crp-hint').click();
    await p.locator('.crp-target.crp-hint').click();
    await p.locator('.crp-claim.crp-hint').click();
    if (step === '۴') await p.screenshot({ path: shot(info.project.name, 'tutorial-truth'), fullPage: true });
    await p.getByRole('button', { name: 'دادن کارت' }).click();
  }
  await expect(p.getByRole('heading', { name: 'آموزش کامل شد' })).toBeVisible();
  await p.context().close();
});

async function turn(p: Page, n: number): Promise<boolean> {
  const giveBtn = p.getByRole('button', { name: 'دادن کارت' });
  const passBtn = p.getByRole('button', { name: 'رد کردن کارت' });
  const yes = p.getByRole('button', { name: 'راست می‌گوید' });
  const peek = p.getByRole('button', { name: 'نگاه کن و رد کن' });
  if (await yes.count()) {
    if (await peek.count() && n % 5 === 1) { await peek.click(); return true; }
    await (n % 2 ? yes : p.getByRole('button', { name: 'دروغ می‌گوید' })).click();
    return true;
  }
  if (!(await giveBtn.count()) && !(await passBtn.count())) return false;
  const picks = p.locator('button.crp-pick');
  if (await picks.count()) await picks.nth(n % (await picks.count())).click();
  const targets = p.locator('.crp-target');
  await targets.nth(n % (await targets.count())).click();
  await p.locator('.crp-claim').nth(n % 8).click();
  await (await giveBtn.count() ? giveBtn : passBtn).click();
  return true;
}

test('three players play «بلوف حشره‌ها» to the result', async ({ browser }, info) => {
  only(info.project.name);
  const vp = info.project.use.viewport ?? null;
  const pages = [await player(browser, vp, 'Ava'), await player(browser, vp, 'بهار'), await player(browser, vp, 'Cyrus')];
  const [host] = pages as [Page, Page, Page];
  await host.goto('/games/cockroach-poker/new');
  await host.getByRole('radiogroup', { name: 'حالت بازی' }).getByRole('radio', { name: 'زنده', exact: true }).click();
  await pickPlayers(host, 3);
  await host.getByRole('button', { name: 'ساخت میز' }).first().click();
  const invite = (await host.getByRole('textbox', { name: 'لینک دعوت' }).inputValue()).replace(/^https?:\/\/[^/]+/, '');
  for (const g of pages.slice(1)) { await g.goto(invite); await g.getByRole('button', { name: 'پیوستن به میز' }).click(); }
  await pages[0]!.getByRole('button', { name: 'آماده‌ام' }).click(); // joiners already sit ready
  await expect(host.locator('.crp__players')).toBeVisible();

  for (let n = 0; n < 400; n++) {
    if (await host.getByRole('heading', { name: RESULT }).count()) break;
    let acted = false;
    for (const p of pages) {
      const before = await p.locator('.crp').getAttribute('data-seq');
      if (!(await turn(p, n))) continue;
      await expect.poll(() => p.locator('.crp').getAttribute('data-seq'), { timeout: 10_000 }).not.toBe(before);
      if (n === 8) for (const [i, q] of pages.entries()) await q.screenshot({ path: shot(info.project.name, `mid-${i}`), fullPage: true });
      acted = true;
      break;
    }
    if (!acted) await host.waitForTimeout(100);
  }
  for (const p of pages) await expect(p.getByRole('heading', { name: RESULT })).toBeVisible();
  await host.screenshot({ path: shot(info.project.name, 'result'), fullPage: true });
  for (const p of pages) await p.context().close();
});

test('undo window: the given card flies to the middle with its claim at once, and undo brings it back to the hand', async ({ browser }, info) => {
  only(info.project.name);
  const p = await player(browser, info.project.use.viewport ?? null, 'نوآموز');
  await recordMotion(p);
  await p.goto('/games/cockroach-poker');
  await p.getByRole('button', { name: 'آموزش تعاملی' }).click();
  for (const step of ['۱', '۲']) {
    await expect(p.getByText(new RegExp(`آموزش: مرحله ${step} از ۴`))).toBeVisible();
    await p.getByRole('button', { name: step === '۱' ? 'دروغ می‌گوید' : 'راست می‌گوید' }).click();
  }
  await expect(p.getByText(/آموزش: مرحله ۳ از ۴/)).toBeVisible();
  await p.evaluate(() => localStorage.setItem('bg.undoMs', '4000'));
  await p.waitForTimeout(800);
  const inPlay = p.locator('.crp .crp__play [data-flip^="play-"], .tbl-barslot .crp__play [data-flip^="play-"]');
  await expect(inPlay).toHaveCount(0);
  const hand = await p.locator('.crp .crp__hand, .tbl-barslot .crp__hand').innerText();
  await p.locator('.crp .crp-pick.crp-hint, .tbl-barslot .crp-pick.crp-hint').click();
  await p.locator('.crp .crp-target.crp-hint, .tbl-barslot .crp-target.crp-hint').click();
  await p.locator('.crp .crp-claim.crp-hint, .tbl-barslot .crp-claim.crp-hint').click();
  await motionLog(p);
  await p.getByRole('button', { name: 'دادن کارت' }).click();
  await expect(p.getByRole('button', { name: 'انصراف', exact: true })).toBeVisible();
  await expect(inPlay).toBeVisible();
  expect(await p.locator('.crp .crp__hand, .tbl-barslot .crp__hand').innerText()).not.toBe(hand);
  await p.waitForTimeout(800);
  expect((await motionLog(p)).some((m) => m.ghost === 'fly')).toBe(true);
  await p.getByRole('button', { name: 'انصراف', exact: true }).click();
  await expect(inPlay).toHaveCount(0);
  await expect.poll(() => p.locator('.crp .crp__hand, .tbl-barslot .crp__hand').innerText()).toBe(hand);
  await p.context().close();
});

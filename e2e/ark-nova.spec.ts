import { expect, test, type Page } from '@playwright/test';
import { motionLog, player, recordMotion } from './helpers.ts';

// «آرک نوا» end to end: the tutorial (Build → a 1-space enclosure by the water → Animals → a turtle → Association → the
// Reptiles project → the left-edge conservation token, tracks cross, learner wins) by following the highlighted hints,
// and a full two-player game to the result where both clients answer every prompt through the real UI.
test.describe.configure({ mode: 'serial', timeout: 3_600_000 });
const RESULT = /بردید|باختید|مساوی/;
const shot = (project: string, name: string) => `docs/evidence/games/ark-nova/${project}-${name}.png`;
const only = (name: string) => test.skip(!['mobile-360', 'desktop-1440'].includes(name), 'game flows run at 360 and 1440');
const STEPS = ['۱', '۲', '۳', '۴', '۵', '۶', '۷'];

test('interactive tutorial: build by the water, play a turtle, support a project and cross the tracks', async ({ browser }, info) => {
  only(info.project.name);
  const p = await player(browser, info.project.use.viewport ?? null, 'نوآموز');
  await p.goto('/games/ark-nova');
  await p.getByRole('button', { name: 'آموزش تعاملی' }).click();
  const done = p.getByRole('heading', { name: 'آموزش کامل شد' });
  for (const [i, n] of STEPS.entries()) {
    await expect(p.getByText(new RegExp(`آموزش: مرحله ${n} از ۷`))).toBeVisible();
    const next = i + 1 < STEPS.length ? p.getByText(new RegExp(`آموزش: مرحله ${STEPS[i + 1]} از ۷`)) : done;
    for (let k = 0; k < 10 && !(await next.count()); k++) {
      const hint = p.locator('.an[data-seq] .an-hint:not([disabled])').first();
      if (await hint.count()) await hint.click();
      if (i === 1 && k === 0) await p.screenshot({ path: shot(info.project.name, 'tutorial-build'), fullPage: true });
      await p.waitForTimeout(250);
    }
  }
  await expect(done).toBeVisible();
  await p.context().close();
});

// Ark Nova has no after-send undo window (HANDOFF «انتخاب، بعد تأیید»): a selection is previewed at once and «برگرد»
// takes it back before «تأیید».
test('back before confirm: the enclosure stands and the turtle flies into the zoo at once; «برگرد» takes both back', async ({ browser }, info) => {
  only(info.project.name);
  const p = await player(browser, info.project.use.viewport ?? null, 'نوآموز');
  await recordMotion(p);
  await p.goto('/games/ark-nova');
  await p.getByRole('button', { name: 'آموزش تعاملی' }).click();
  const back = p.locator('.an-prompt [data-act="undo"]');
  const step = (n: string) => p.getByText(new RegExp(`آموزش: مرحله ${n} از ۷`));
  const hint = p.locator('.an[data-seq] .an-hint:not([disabled])').first();
  await expect(step('۱')).toBeVisible();
  for (let k = 0; k < 10 && !(await step('۲').count()); k++) { if (await hint.count()) await hint.click(); await p.waitForTimeout(250); }
  await expect(step('۲')).toBeVisible();
  // The 1-space enclosure on 2_9 (preselected by the tutorial) is drawn on my zoo map before «تأیید»; «برگرد» removes it.
  const built = p.locator('.an-player--me .an-board__map polygon.an-hex--b');
  await expect(p.locator('[data-act="place"]')).toBeEnabled();
  const before = await built.count();
  await back.click();
  await expect(built).toHaveCount(before - 1);
  await p.locator('[data-act="placements"]').selectOption({ value: 'e1|2_9' });
  await expect(built).toHaveCount(before);
  for (const n of ['۳', '۴']) {
    for (let k = 0; k < 10 && !(await step(n).count()); k++) { if (await hint.count()) await hint.click(); await p.waitForTimeout(250); }
    await expect(step(n)).toBeVisible();
  }
  // Selecting the turtle moves it from the hand into my zoo at once; «برگرد» flies it back.
  // design/fit H3 #5 #9: played cards sit with the hand («کارت‌های من» tab on phones), not inside the zoo board
  const cardsTab = p.getByRole('tab', { name: 'کارت‌های من' });
  if (await cardsTab.isVisible()) await cardsTab.click();
  const inHand = p.locator('.an-hand [data-flip="card-484"]');
  const inZoo = p.locator('.an-played [data-flip="card-484"]');
  await expect(inHand).toBeVisible();
  await p.waitForTimeout(800);
  await motionLog(p);
  await p.locator('.an-opt.an-hint').click();
  await expect(inZoo).toBeVisible();
  await expect(inHand).toHaveCount(0);
  await p.waitForTimeout(800);
  expect((await motionLog(p)).some((m) => m.ghost === 'fly')).toBe(true);
  await back.click();
  await expect(inHand).toBeVisible();
  await expect(inZoo).toHaveCount(0);
  await p.waitForTimeout(800);
  expect((await motionLog(p)).some((m) => m.ghost === 'fly')).toBe(true);
  await p.context().close();
});

/**
 * One decision for this client, if it has one (same policy as the engine and API tests): decision n takes the
 * (7n mod k)-th non-X choice, the minimum number of cards, and skips optional prompts every 3rd time.
 */
async function act(p: Page, n: number): Promise<boolean> {
  const draft = p.locator('[data-act="draft-cards"] button.an-card');
  if (await draft.count()) {
    for (let i = 0; i < 4; i++) await draft.nth(i).click();
    await p.locator('[data-act="draft"]').click();
    return true;
  }
  const panel = p.locator('.an-prompt');
  if (!(await panel.count())) return false;
  const skip = p.locator('[data-act="skip"]');
  const canSkip = (await skip.count()) > 0;
  const opts = p.locator('.an-options .an-opt');
  if (await opts.count()) {
    const real = p.locator('.an-options .an-opt:not([data-x])');
    const k = await real.count();
    if (canSkip && (n % 3 === 0 || !k)) { await skip.click(); return true; }
    if (!k && (await p.locator('[data-act="x-mode"]').count())) await p.locator('[data-act="x-mode"]').click(); // X-token options sit in a menu
    await (k ? real.nth((7 * n) % k) : opts.first()).click();
    await p.locator('[data-act="submit"]').click(); // select, then confirm
    return true;
  }
  // Desktop: the turn's action is picked on the action cards (the bar shows no options there).
  const acts = p.locator('button.an-act.is-avail');
  if (await acts.count()) {
    await acts.nth(n % (await acts.count())).click();
    await p.locator('[data-act="submit"]').click();
    return true;
  }
  const pick = p.locator('[data-act="pick"]');
  if (await pick.count()) {
    if (canSkip && n % 3 === 0) { await skip.click(); return true; }
    const min = Number(await pick.getAttribute('data-min'));
    const cards = pick.locator('button.an-card');
    for (let i = 0; i < min; i++) await cards.nth(i).click();
    await p.locator('[data-act="submit"]').click();
    return true;
  }
  const places = p.locator('[data-act="placements"]');
  if (await places.count()) {
    if (canSkip && n % 3 === 0) { await skip.click(); return true; }
    const k = (await places.locator('option').count()) - 1;
    await places.selectOption({ index: 1 + ((7 * n) % k) });
    await p.locator('[data-act="place"]').click();
    return true;
  }
  return false;
}

test('two players build their zoos to the result', async ({ browser }, info) => {
  only(info.project.name);
  const vp = info.project.use.viewport ?? null;
  const pages = [await player(browser, vp, 'Ava'), await player(browser, vp, 'بهار')];
  const [host] = pages as [Page, Page];
  await host.goto('/games/ark-nova/new');
  await host.getByRole('radiogroup', { name: 'حالت بازی' }).getByRole('radio', { name: 'زنده', exact: true }).click();
  await host.getByRole('button', { name: 'ساخت میز' }).first().click();
  const invite = (await host.getByRole('textbox', { name: 'لینک دعوت' }).inputValue()).replace(/^https?:\/\/[^/]+/, '');
  await pages[1]!.goto(invite);
  await pages[1]!.getByRole('button', { name: 'پیوستن به میز' }).click();
  await pages[0]!.getByRole('button', { name: 'آماده‌ام' }).click(); // joiners already sit ready
  await expect(host.locator('.an[data-seq]')).toBeVisible();

  let n = 0;
  for (let round = 0; round < 6000; round++) {
    if (await host.getByRole('heading', { name: RESULT }).count()) break;
    let acted = false;
    for (const p of pages) {
      const before = await p.locator('.an[data-seq]').getAttribute('data-seq');
      if (!(await act(p, n))) continue;
      n += 1;
      await expect.poll(() => p.locator('.an[data-seq]').getAttribute('data-seq'), { timeout: 10_000 }).not.toBe(before);
      if (n === 40) for (const [i, q] of pages.entries()) await q.screenshot({ path: shot(info.project.name, `mid-${i}`), fullPage: true });
      acted = true;
    }
    if (!acted) await host.waitForTimeout(150);
  }
  for (const p of pages) await expect(p.getByRole('heading', { name: RESULT })).toBeVisible();
  await expect(host.locator('.an-result')).toBeVisible();
  await host.screenshot({ path: shot(info.project.name, 'result'), fullPage: true });
  for (const p of pages) await p.context().close();
});

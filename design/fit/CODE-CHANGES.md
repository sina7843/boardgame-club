# فهرست تغییرهای کد: میز بازی با ساختار BGA — نسخهٔ ۳ (بازی‌های سنگین و گروه‌ها)، ۹ آذر ۱۴۰۵

**قاعده‌ها:** `GLOBAL-SPEC.md` نسخهٔ ۳.۲.

**شماره‌خط‌ها** از ریپوی `boardgame-club`، main @ `665b380` (۲ آذر) هستند؛ همان نسخه‌ای که روی سایت زنده بود و اثبات‌ها روی آن اجرا شدند. اگر خط جابه‌جا شده بود، با متن ستون «امروز» پیدایش کنید.

**دامنه:**
- این فهرست جای همهٔ ردیف‌های بازی‌های سنگین در نسخهٔ ۱ را می‌گیرد. آن ردیف‌ها برای قاعدهٔ رد شدهٔ «یک صفحه» نوشته شده بودند: contain-fit، `100dvh`، ریل ۳۰۰ تا ۳۶۰، ستون کناری با اسکرول داخلی، `--fit-k`.
- این نسخه جای نسخهٔ ۲ را می‌گیرد. بازی‌های سنگین همان‌اند. گروه‌ها اضافه شده‌اند: الف، ب، ج۱، ج۲، د۱، د۲ (همهٔ گروه‌ها).
- دو ردیف مخصوص بازی که در نسخهٔ ۲ شمارهٔ پوسته داشتند به جدول خود بازی رفتند: SH16 نسخهٔ ۲ (تیک برس) ← برس ۱۸؛ SH17 نسخهٔ ۲ (مهره‌های روی خانهٔ بلاد ریج) ← بلاد ریج #14. شماره‌های SH16 تا SH19 حالا قاعده‌های تازهٔ پوسته‌اند، همان‌که گزارش‌های گروه‌ها به آن‌ها اشاره می‌کنند.
- از نسخهٔ ۱ فقط این‌ها که هنوز درست‌اند ماندند و این‌جا تکرار شده‌اند. گزارش‌های بازی هنوز با شمارهٔ نسخهٔ ۱ به آن‌ها اشاره می‌کنند:

  | نسخهٔ ۱ | نسخهٔ ۲ |
  | --- | --- |
  | S1، S2 (هاور) | SH7، TM C2 |
  | S8، S9 (ریل) | SH3، SH4 |
  | S10 (کارت آموزش) | SH5 |
  | S11 (داک گوشی) | SH14 |
  | S14 (اسم بازی در گوشی) | SH15 |
  | S15 / S23 (آموزش در قاب واقعی) | SH6 |
  | S16 (نقطهٔ شکست) | SH13 |
  | S18 (تیک برس) | برس ۱۸ (در نسخهٔ ۲: SH16) |
  | S21 (فاصله‌ها) | SH9 |

## ۰. ترتیب کار

| مرحله | چه | بازی‌ها |
| --- | --- | --- |
| H0 | پوستهٔ مشترک: SH1 تا SH19 پایین (نوار بالای یکی، ریل، کارت آموزش، هاور، فاصله‌ها، نقطهٔ شکست) | همه |
| H1 | ترافورمینگ مارس (C1 تا C9) | terraforming-mars |
| H2 | بلاد ریج (#1 تا #14) | blood-rage |
| H3 | آرک نوا (#1 تا #26) | ark-nova |
| H4 | پروژهٔ گایا (#1 تا #25) | gaia-project |
| H5 | برس (۱ تا ۱۸) | brass |
| G1 | گروه الف: 11 بازی (§۳) | abalone، backgammon، checkers، go، hive، line-three، onitama، othello، quoridor، santorini، tak |
| G2 | گروه ب: 7 بازی (§۳) | amlak، battleship، camel-up، ludo، risk، snakes-ladders، yahtzee |
| G3 | گروه ج۱: 11 بازی (§۳) | bohnanza، cockroach-poker، coup، crew-deep-sea، for-sale، hanabi، high-society، jaipur، lost-cities، love-letter، no-thanks |
| G4 | گروه ج۲: 11 بازی (§۳) | point-salad، scout، sea-salt-paper، sealed-bids، set، six-nimmt، skull، sushi-go، the-crew، the-mind، uno |
| G5 | گروه د۱: 11 بازی (§۳) | azul، carcassonne، catan، century، citadels، cryptid، dice-throne، dominion، el-dorado، heat، king-of-tokyo |
| G6 | گروه د۲: 11 بازی (§۳) | kingdomino، machi-koro، patchwork، race-galaxy، res-arcana، space-base، splendor، star-realms، ticket-to-ride، unmatched، wonders-duel |
| A0 | کپی تصویرهای تحویلی: `node design/fit/assets/copy-assets.mjs` (§۴). هر بازی را می‌شود جدا کپی کرد: `… copy-assets.mjs set skull` | بازی‌های گروه‌ها |

هر مرحله شاخهٔ جدا دارد و با PR ادغام می‌شود. مرحله وقتی تمام است که `e2e/fit.spec.ts` برای همان بازی در شش اندازه سبز باشد و صفحه با آرت‌بوردهای همان بازی بخواند (`games/<slug>/artboards/` و صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`)). فایل‌های `fit-proof.css` / `fit-proof.js` هر بازی هدف را روی DOM زنده نشان می‌دهند. **کد نیستند:** گره‌های React را جابه‌جا می‌کنند و فقط برای اثبات‌اند.

## ۱. تغییرهای مشترک پوسته (هر ردیف از چند گزارش آمده)

| # | فایل:خط | امروز | تغییر | از |
| --- | --- | --- | --- | --- |
| SH1 | `packages/ui/src/dock.tsx:29-36` (الگوی `RailCtx` / `RailSlot`) و `apps/web/src/pages/Table.tsx:702-718` (`<GameBar>`)، `:744` (`RailSlotHost`) | نوار نوبت و کنش هر رندرر یک ردیف جدا زیر GameBar است: TM کارت ۲۰۰ پیکسلی چسبان، گایا ۲۰۴، بلاد ریج ۳ ردیف (۵۶ + ۳۶ + ۶۴) | `BarCtx` / `BarSlotHost` / `BarSlot` مثل `RailSlot`. GameBar بین عنوان و دکمه‌ها یک جای `BarSlotHost` دارد و `Table.tsx` آن را کنار `RailSlotHost` به رندرر می‌دهد. رندرر روی دسکتاپ نوارش را با `<BarSlot>` آن‌جا می‌گذارد: **یک ردیف ۵۶ تا ۶۴**. `.tbl-top` با `position: sticky; top: 12px`. (اسم `TopSlotHost` در TM C1 همین جاست.) | TM C1، BR #3 و #4، گایا #6، برس ۱ و ۲ |
| SH2 | GameBar (`Table.tsx:703`) | زیرعنوان لاتین و خط اطلاعات میز (نوع میز، زمان، اتصال، حدود ۲۷۰ پیکسل) همیشه دیده می‌شوند | زیر ۱۸۰۰: زیرعنوان لاتین و خط اطلاعات به منوی ⋮ می‌روند. اسم بازی `flex: none` است. کلید فا/EN همیشه در ⋮ است. بدون این تغییر، نوار وضعیت بلاد ریج در ۱۴۴۰ ۱۵۰ پیکسل کم می‌آورد. | BR #5، گایا #6 |
| SH3 | `apps/web/src/styles/table.css:80-81` (`.tbl-screen--bga{--rail-w:360px}`، `--rail-w: 300px` مشترک آرک نوا، گایا و بلاد ریج) | ریل ۳۰۰ تا ۳۶۰ | ریل هر بازی جدا: TM ۲۴۰، آرک نوا ۲۴۰، گایا ۲۴۰، بلاد ریج ۳۰۰ و زیر ۱۸۰۰ ۲۴۰ با کارت بازیکن فشرده، برس ۲۶۰. **همهٔ بازی‌های گروه‌ها ۲۴۰**؛ ریل پیش‌فرض DS امروز `--rail-w: 296px` است (`packages/ui/src/bgv/tokens.css:355`) | TM C7، AN #1، گایا #1، BR #9، برس ۴، گروه‌ها (§6.1) |
| SH4 | `apps/web/src/styles/table.css:29-30` (`.tbl-rail{overflow-y:auto}`) | ریل داخل خودش اسکرول می‌خورد و چسبان نیست | `overflow: visible`؛ پنل‌ها کامل. فقط لاگ (`.tbl-moves`) فید است و اسکرول می‌خورد. ریل **فقط وقتی کل آن جا شود** `position: sticky; top: <GameBar + 12>` است، وگرنه با صفحه پایین می‌رود. یک کلاس که با اندازه‌گیری گذاشته می‌شود (ResizeObserver در `Table.tsx`). | TM C7، BR #9، گایا #2، برس ۵ |
| SH5 | `apps/web/src/pages/Table.tsx:760-774` (`<ActionDock className="tbl-dock">` آموزش؛ کامپوننت `packages/ui/src/bgv/bgv.js:1024`) | ردیف ۲۴۳ تا ۳۱۹ پیکسلی زیر میز با «حرکت با شماست» تکراری و دو دکمهٔ ۱,۰۰۰ پیکسلی؛ کارت آموزش آرک نوا در ۲۴۰ عرض ۶۸۶ پیکسل قد دارد | روی دسکتاپ کارت آموزش **پایین ریل** است، زیر کارت بازیکن‌ها، در همهٔ بازی‌ها (تصمیم لیدر، ۷ آذر؛ آرک نوا #3 هم پایین ریل). جمع‌شده: عنوان مرحله + «بیشتر ▾». باز: حداکثر `min(33dvh, جای خالی زیر کارت بازیکن‌ها)` و فقط متنش اسکرول می‌خورد (`data-scroll-ok`). «حرکت با شماست» حذف؛ دکمه‌ها به اندازهٔ متن. فقط برای آموزش؛ میز واقعی BGA داک ندارد (`table.css:85`). | BR #10، AN #3 و #25، برس ۳، TM C8 |
| SH6 | `apps/web/src/pages/Table.tsx:1482-1484` (`!t.isTutorial`، انتخاب `FrameView` در `:1484`)، `:701` (کلاس‌های `GameView`)، `apps/web/src/games/renderers.tsx:155` | میز آموزشی نمای عمومی (`GameView`) را می‌گیرد و میز واقعی گروه‌ها `FrameView` را، که `position: fixed; inset: 0; overflow: hidden` است (`table.css:246`) و ریلش داخل خودش اسکرول می‌خورد (`table.css:262`) | **S23:** آموزش و بازی واقعی یک قاب دارند. شرط `!t.isTutorial` حذف شود. بازی‌های با ساختار BGA در مجموعهٔ جدای `BGA_LAYOUT` (کنار، نه داخل، `CONFIRMS_IN_RENDERER`) از `FrameView` رد شوند و `GameView` برایشان `tbl-screen--bga tbl-screen--<game>` بگذارد؛ کارت آموزش پایین ریل (SH5). بستهٔ گروه‌ها این مجموعه را با بازی‌های همان گروه پر می‌کند (گروه د: `SHELL-6.1.md`، گزینهٔ A) | مالک ۵ آذر؛ دامنه: لیدر ۷ آذر |
| SH7 | لایه‌های هاور: `.tm-zoom` (`terraforming-mars/src/renderer.tsx:122-125`، `renderer.css:88-97`)، `.bdr-tip` (`blood-rage/src/renderer.css:87-88`)، `.an-zoom` (`ark-nova/src/renderer.tsx:889-893`، `renderer.css:65`)، `.gp-tip` (`gaia-project/src/renderer.tsx:37-38`، `renderer.css:23,27`)، `.br-tip` (`brass/src/renderer.tsx:297`) | داخل کارت یا نقشه با z-index کم، زیر نوار چسبان؛ TM: ۱۲۴ پیکسل بیرون از بالای صفحه (باگ گزارش‌شدهٔ مالک) | یک کامپوننت `HoverLayer` در `packages/ui`: `createPortal(layer, document.body)`، `position: fixed; z-index: var(--z-pop)`، جا با `bgvPlaceLayer`. **`translate: none` و `transform: none`**. اندازه وقتی دیده می‌شود. جای‌گذاری دوباره با resize، **یک** ResizeObserver مشترک (در هر فریم یک بار، لایهٔ پنهان رد) و بار شدن تصویر. `data-layer="hover"` و `data-trigger`، و هر کارت محرک `id` دارد. روی لمسی پورتال نیست. | TM C2، BR #8، AN #10، گایا #18، برس ۱۰ |
| SH8 | `packages/ui` `bgvPlaceLayer` (مرجع `audit/hover-place.js`) و هر `position: fixed; left` | در RTL اسکرول‌بار صفحه سمت چپ است و `left` ثابت ۱۵ پیکسل راست‌تر از rect می‌نشیند (روی سایت زنده در TM، بلاد ریج و برس دیده شد) | در RTL با `right` جا بده، یا `left` بده، rect را بخوان و فرق را کم کن (`__fixLeft` در اثبات‌ها) | TM C2، BR #12 |
| SH9 | `.bgv-app__main` (۳۲ پیکسل در دسکتاپ، ۱۶ در گوشی) و `packages/ui/src/bgv/bundle.css:345` (`.bgv-tablescreen--desk{padding:var(--space-3)}`)، `table.css:94` | در ۲۵۶۰ از هر طرف ۴۴ پیکسل خالی؛ در ۳۹۰ فقط ۳۳۴ از ۳۹۰ به میز می‌رسد | میزهای سنگین: فاصلهٔ `main` صفر، padding و gap میز ۸. زیر ۶۰۰: میز تمام‌عرض (۰ تا ۴). (S21 نسخهٔ ۱) | AN #22، گایا #1 و #3، برس ۱۷، BR #13 |
| SH10 | `apps/web/src/styles/table.css:94` (شبکهٔ دسکتاپ `.bgv-tablescreen--desk`: `gamebar minmax(0,1fr) auto`) | میز به ارتفاع پنجره کشیده می‌شود | پوستهٔ BGA: `grid-template-rows: var(--gamebar-h) auto 1fr; align-items: start; block-size: auto`؛ صفحه اسکرول می‌خورد | AN #2 |
| SH11 | `packages/ui/src/bgv/bundle.css:432` (`.bgv-pcard__name b` با nowrap و ellipsis) | «Metiow» و «حریف آموزشی» در ریل ۲۴۰ بریده می‌شوند | در ریل ۲۴۰ اسم می‌پیچد (`white-space: normal; overflow-wrap: anywhere`، ۱۳ پیکسل)؛ لیگ فقط با سپرش. حالت فشرده (حدود ۱۰۰ پیکسل) برای کارت HUD در L | AN #24، گایا #4، BR باز |
| SH12 | لاگ حرکت‌ها (`MoveLog`، `.tbl-moves`) | اسم و حرکت در یک خط؛ در ۲۴۰ روی هم می‌افتند | در ریل ۲۴۰ اسم در خط خودش | گایا #5 |
| SH13 | نقطهٔ شکست: `blood-rage/src/renderer.tsx:53` (`760`)، `gaia-project` (`phone` = ۷۶۰)، پوسته ۹۰۰ | سه عدد مختلف؛ گایا در ۷۶۸ چیدمان دسکتاپ می‌گیرد و پوسته ریل را پنهان می‌کند | `--bp-s: 899px` و `useIsPhone()` = `(max-width: 899px)` در `@bg/ui`، همه‌جا (S16 نسخهٔ ۱) | BR #11، گایا #20 و #24 |
| SH14 | داک ثابت گوشی و تبلت (`table.css:369-377` و داک هر رندرر) | آخر صفحه و دکمه‌های کارت آموزش زیر داک می‌مانند | محتوا `padding-block-end` = ارتفاع داک (`--fit-dock-h` که داک با ResizeObserver می‌نویسد) (S11 نسخهٔ ۱) | TM C9، BR #13، گایا #22 |
| SH15 | `packages/ui/src/bgv/bundle.css:353`، `:358` (اسم بازی در GameBar گوشی) | اسم بازی ۵ تا ۸ پیکسل بریده می‌شود (آرک نوا، TM) | با حذف فاصلهٔ کناری (SH9) جا می‌شود؛ اگر نشد `data-clip-ok` + `title` (S14 نسخهٔ ۱) | TM C9، AN (ممیزی آرت‌بورد) |
| SH16 | نوار زبانهٔ تبلت و گوشی (پوسته؛ فهرست زبانه‌ها در `config.js` هر بازی) | در تبلت و گوشی همیشه زبانهٔ اول باز می‌شود؛ در چند بازی کار مرحلهٔ اول آموزش در زبانهٔ دیگری است | در آموزش، وقتی نوبت یادگیرنده است، زبانه‌ای را باز کن که کار خواسته‌شده در آن است، و در هر مرحلهٔ تازه به همان زبانه برو | لیدر، CP3 ۸ آذر؛ بلیت قطار (د۲)، گروه ج۱ |
| SH17 | اندازه‌های وابسته به عرض صفحه در رندررها؛ `html` صفحهٔ میز | روی پنجره‌ای با اسکرول‌بار کلاسیک (۱۵ پیکسل)، `100vw` صفحه را از کنار بیرون می‌برد و کارت‌های گوشی کمی کوچک می‌شوند | اندازه از عرض ظرف (`100%` یا `cqi`)، هرگز `100vw`. *پیشنهادی، منتظر تأیید لیدر:* `html { scrollbar-gutter: stable }` روی صفحهٔ میز تا چیدمان با آمدن اسکرول‌بار نپرد (۱۵ پیکسل را پس نمی‌گیرد) | گروه ب (منچ، اجرای زنده)؛ لیدر |
| SH18 | ریل گوشی و تبلت (`packages/ui/src/bgv/bundle.css:786-791`) | ریل زیر ۹۰۰ شبکهٔ سه‌ستونه است و لاگ به ۱۱۸ پیکسل می‌رسد | ریل یک ردیف flex که می‌پیچد: کارت بازیکن‌ها `flex: 1 1 calc(50% - 8px)`، لاگ و کارت آموزش `flex: 1 1 100%` (مرجع: `frames/gd-shell.css:44`) | گروه ب، اجرای زنده |
| SH19 | ناحیه‌های زبانه‌ای | زبانهٔ باز‌نشده با یک کلاس پنهان می‌شود و قاعدهٔ `display: …!important` یک بازی آن را دوباره نشان داد | زبانهٔ باز‌نشده با `hidden` یا رندر نکردن پنهان شود؛ هیچ CSS بازی روی ناحیهٔ زبانه‌ای `display` با `!important` نگذارد (مرجع: `frames/gd-shell.css:50`) | گروه ب، اجرای زنده |

**ابزار QA، نه سایت:** `e2e/fit.spec.ts` نتیجهٔ `fit-audit.js` را با قاعدهٔ ۲ می‌خواند (GLOBAL-SPEC §۸.۱؛ AN #20). عددِ روی آیکون با `data-badge` علامت بخورد (AN #26).

## ۲. بازی‌های سنگین (از §6.2 گزارش همان بازی، به همان شماره‌ها)

ردیف‌هایی که در جدول بالا آمده‌اند در جدول بازی هم مانده‌اند، تا شماره‌ها با REPORT و اثبات یکی باشد. **فقط یک بار پیاده‌سازی شوند** (در H0).

### ترافورمینگ مارس (`terraforming-mars`) — H1

منبع: `games/terraforming-mars/REPORT.md`.

The repo is `E:/AI/Claude/bgv-fit/repo` at the lines below (main as checked out for the fit pass).

| # | file:line | today | change |
| --- | --- | --- | --- |
| C1 | `apps/web/src/pages/Table.tsx:702-703` (`.tbl-top` / `<GameBar>`) and `games/terraforming-mars/src/renderer.tsx:912` (`{!phone && bar}`) | the action bar is a 200 px card in the felt, sticky at `--z-dock` (`renderer.css:30`) | `GameBar` gets a `TopSlotHost`, the same pattern as `RailSlotHost` at `Table.tsx:744`. On desktop the renderer portals `bar` into it, giving one row of 56–64 px. `.tbl-top` becomes `position: sticky; top: 12px`. |
| C1b | `renderer.tsx:802` (`statusText`) and `:812` (`.tm-bar__hint`) | a long sentence plus a hint paragraph every turn | the status keeps only its first clause («نوبت شماست: کنش ۱ از ۲»); the rest and the hint go into an (i) tooltip |
| C1c | `renderer.tsx` `actionButtons(phone)` | 7 buttons + pass | from 900 to 1699, milestone, award and the two conversions go under «بیشتر ▾» (a `Menu` on `--z-pop`) |
| C2 | `renderer.tsx:122-125` (`.tm-zoom` inside `TmCard`) and `renderer.css:88-97` | the preview is a child of the card with `z-index` 6 under the sticky bar (`--z-dock` 30); the comment "never over the action bar" | **S1:** `createPortal(<span className="tm-zoom" data-layer="hover" data-trigger={id} role="tooltip">…`, document.body)` with `position: fixed; z-index: var(--z-pop)`, placed by `bgvPlaceLayer`. Reset `translate: none` and `transform: none`, and re-place on image load, ResizeObserver and window resize. Delete `renderer.css:88-97`, including `:95` (`.tm-stack .tm-zoom`) and the comment. **RTL:** the page scrollbar is on the left, so set `left`, measure the rendered rect and subtract the difference, or place with `right` in RTL (found live: 15 px off). |
| C3 | `renderer.tsx:847` (`w={134}`), `:841-842` (`w={150}`), `:834` (`w={phone ? 160 : 250}`), `:838` (`w={phone ? 104 : 128}`), `renderer.css:101` (`.tm-hand--desk{justify-content:center}`) | hand 134, draft/research 150, generation-1 cards 128 in a separate grid | hand, draft, research and generation 1 all use `--tm-hand-w`: 190 at ≥2400, 182 at ≥1700, 140 at ≥900. Corporations get the same height (width × 450/322). One row that wraps (`justify-content: flex-start`); the zone head is a 150 px column at the row's start. |
| C4 | `renderer.tsx:912-915` (zone order) and `:874-877` (`playersZone`) | bar → hand → Mars → all players | desktop order: hand → **my area** → Mars → other areas. Render `PlayerArea(mySeat)` before `marsZone` and the others after it, or keep the DOM and use CSS order with `display: contents` as the proof does. |
| C5 | `renderer.tsx:114` (`TmCard` sets `--cw` inline on every card) and `renderer.tsx:351-357` (`SECS[].w`: hq 218, others 150) and `renderer.css:208` | played cards 150, corp 218 (below BGA's 162/228 at 1920) | `--tm-play-w` 190 / 174 / 140 and `--tm-corp-w` 256 / 228 / 190 (at ≥2400 / ≥1700 / ≥900). Columns run HQ → Automated → Effects → Actions left to right (`flex-direction: row-reverse` in RTL). Full height, no inner scroll. |
| C6 | `renderer.css:108` (`.tm-board{inline-size:100%}`) | the board takes the whole felt width: 1417×1192 at 1920, taller than the screen | `.tm-zone--mars{inline-size: var(--tm-board-w); justify-self: center}`: 980 at ≥1700, 820 at ≥900. At ≥2400 the board sits beside my area (grid `var(--tm-board-w) minmax(0,1fr)`, 1100). |
| C7 | `apps/web/src/styles/table.css:80` (`.tbl-screen--bga{--rail-w:360px}`) and `:29` (`.tbl-rail{overflow-y:auto}`) | rail 360, scrolls inside | TM rail 240 (BGA). `position: sticky; top: 80px; overflow: visible`. At 900–1699 the rail is static (flows with the page). Panel internals: corp logo on the TR row, tags 7 × 24 px, about 190 px per panel. |
| C8 | `table.css:85` (`.tbl-dock--bga{display:none}`) and `Table.tsx:760` | the tutorial dock is a 268 px row under the felt | unchanged by this redesign (S10: the tutorial card goes into the rail, collapsible). |
| C9 | phone: HQ section `grid-column: 1 / -1` in the 2-column phone grid (`renderer.css:278`) and corporation card `max-inline-size: 100%` (F1); phone cards 130 / corp 280 under 600 px; section head `min-inline-size: 0`; board in the Mars tab edge to edge (today 677 px at 768 and 339 px at 390, inside `ZoomBoard` paddings); gutters `main` 16 + `tablescreen` 12 → 8 (S14/S21); `padding-block-end` = dock height (S11); section head `min-inline-size: 0` on the title. Tabs: `renderer.tsx` tab bar (≈ `:905`) and `shownPlayers` (`:872`) | tabs «مریخ \| دست \| بازیکنان» | order «دست و تابلو \| مریخ \| بازیکنان». The first tab shows the hand grid, then my area; «بازیکنان» shows the panels and the others' areas. |

### بلاد ریج (`blood-rage`) — H2

منبع: `games/blood-rage/REPORT.md`.

| # | File:line (today) | Change |
|---|---|---|
| 1 | `games/blood-rage/src/renderer.css:35` `.bdr-mapbox{block-size:var(--mh,720px)}` | desktop: `block-size: 82dvh` (BGA `#o-map` is 80vh with the board at 110% of it; 82dvh with the board at 100% gives the same island and nothing overflows). `--mh` is never set today, so the box is always 720 |
| 2 | `renderer.css:45` `.bdr-map{top:10px;inline-size:calc(min(100% - 24px, 700px) * var(--zoom,1))}` | `inline-size: calc(min(100%, 82dvh) * var(--zoom,1)); top: 50%; transform: translate(-50%, -50%)` (zoomed: unchanged `:46`) |
| 3 | `renderer.tsx:635-638` (`<section className="bdr-bar">`) | desktop: render the status row through a new **`BarSlot`** into the GameBar's middle; the note goes into an (i) tooltip/plate |
| 4 | `packages/ui/src/dock.tsx:29-35` (`RailSlot` pattern) + `apps/web/src/pages/Table.tsx:703` (`<GameBar …>`) | add `BarCtx` / `BarSlotHost` / `BarSlot` like `RailSlot`; `GameBar` gets a `middle` slot node that `Table.tsx` fills from the renderer |
| 5 | `renderer.tsx:625-633` (`.bdr-top`: tabs + فا/EN) and `Table.tsx:703` GameBar meta/latin | desktop: tabs are phone-only already; move فا/EN into the GameBar ⋮ menu, so the row disappears on desktop. At L (<1800) the GameBar meta line and Latin name also go to ⋮ (the status needs the room: live 1440 was 150 px short) |
| 6 | `renderer.tsx:641-654` (`.bdr-draftzone`, `.bdr-handzone`) | one `<section className="bdr-cardrow">` with two groups (draft pack, hand + committed quests) whose titles are legends, cards `--cw:150px`, `flex-wrap: wrap`; then the «Reserve / Quests / Clan sheets» block of the current player at the row's end (`sheet()` buttons, `renderer.tsx:562-563`) |
| 7 | `renderer.tsx:461-466` (pager: «بخش قبلی / بعدی» scroll the page, `:463-464`) | D3: the pair becomes a pressed toggle `view: 'map' \| 'sheets'`; in `sheets` the map box shows every clan sheet fitted to the box (rows: header + 9 slots); the full 150 px sheets stay below the card row |
| 8 | `renderer.css:87-88` (`.bdr-tip` absolute, shown by `:hover`) | the tip becomes a `createPortal(…, document.body)` layer, `position: fixed; z-index: var(--z-pop)`, placed with `bgvPlaceLayer` (reset `transform` and `translate`; re-place on ResizeObserver and image load) |
| 9 | `apps/web/src/styles/table.css:29` `.tbl-rail{overflow-y:auto}` and `:81` `--rail-w: 300px` | BGA shell + blood-rage: rail `position: sticky; top: gamebar + 12; max-block-size: 100dvh − …`, only `.tbl-moves` scrolls (feed); `@media (max-width: 1799px) { --rail-w: 240px }` with compact player cards (~100 px) so the log keeps ≥ 200 px |
| 10 | `apps/web/src/pages/Table.tsx:760` (`<ActionDock className="tbl-dock">` for tutorials; component `packages/ui/src/bgv/bgv.js:1024`) | desktop: the tutorial card renders at the foot of the rail (GLOBAL-SPEC §2). Collapsed by default to the step title + «بیشتر ▾»; expanded to at most `min(33dvh, room under the player cards)`, where its text may scroll (guidance). The «حرکت با شماست» prompt is dropped (the status bar says it), and the buttons size to their text. Tutorial only: BGA games hide the dock (`table.css:85`) |
| 13 | `renderer.css:240-253` (`@container (max-width:700px)`: `.bdr-hand` 3 × max 104 px, `.bdr-top`) and `:237` (`.bdr-sheetszone .bdr-slots{--cols:3}`) | tabs: keep the tab bar (only فا/EN moves to ⋮). Hand and draft use 3 full-width columns on phone (<600) and 4 × 150 px on tablet. Clan sheet: 3 full-width columns on phone, 5 × max 150 on tablet (BGA's 5 + 4). Use the shared 899 px breakpoint (#11), so tablet always gets the tab layout whatever the gutters |
| 11 | `renderer.tsx:53` `matchMedia('(max-width: 760px)')` | the shared S breakpoint `useIsPhone()` = `(max-width: 899px)` (GLOBAL-SPEC §1) |
| 12 | `packages/ui` `bgvPlaceLayer` (reference `audit/hover-place.js`) and any `position: fixed; left` in RTL | RTL puts the scrollbar on the left, so fixed `left` lands 15 px off what `getBoundingClientRect` reports. Place with `right` in RTL, or measure and correct (`__fixLeft`). The proof does both: `right` for the tutorial card, measure-and-correct for the status bar and tips |

**ردیف اضافهٔ ادغام:**

| 14 | `renderer.css` (تصویرها و مهره‌های روی `.bdr-spot`) | `pointer-events: none` روی تصویر یا مهره‌ای که روی دکمهٔ خانهٔ قابل‌انتخاب (`button.bdr-spot.is-on`) می‌افتد، تا ضربه به خانه برسد (ممیزی ادغام روی آرت‌بورد «اقدام»؛ در نسخهٔ ۲: SH17) |

### آرک نوا (`ark-nova`) — H3

منبع: `games/ark-nova/REPORT.md`.

| # | File:line (repo `main @ 665b380`) | Now | Change |
|---|---|---|---|
| 1 | `apps/web/src/styles/table.css:81` | `.tbl-screen--ark-nova { --rail-w: 300px }` (shared with Gaia and Blood Rage) | Split it out: `.tbl-screen--ark-nova { --rail-w: 240px; }` (BGA `#right-side` = 240). |
| 2 | `apps/web/src/styles/table.css:94` | desk grid `var(--rail-w) minmax(0,1fr)`; rows from `.bgv-tablescreen--desk` (`gamebar minmax(0,1fr) auto`) | For `.tbl-screen--ark-nova`: `grid-template-rows: var(--gamebar-h) auto 1fr; align-items: start; block-size: auto`. Dock in col 1 row 2, rail in col 1 row 3, felt in col 2 rows 2–4. The page scrolls. |
| 3 | `apps/web/src/pages/Table.tsx:760` | tutorial `ActionDock` is a 243 px row under the felt (y 4826 on a 5081 page) | Desktop BGA tables: render the tutorial card at the top of the rail column (row 2, col 1). Buttons size to their text; the «حرکت با شماست» line is dropped because the status bar already says it. |
| 4 | `games/ark-nova/src/renderer.tsx:863-886` | `.an-main` = bar, phonestat, tabs, result, draft, **hand, display, cons, zoo** in one column | Desktop: `<div className="an-cols"><div className="an-colL">{displayZone}{zooZone}</div><div className="an-colM">{consZone}{handZone}{played}</div></div>` after `{bar}`. Phone: keep one flow, ordered by tab. |
| 5 | `games/ark-nova/src/renderer.tsx:745` | `<Played …/>` inside `zooZone` | Lift it to a `played` const; render it in `.an-colM` (desktop) and in tab «کارت‌های من» (phone). |
| 6 | `games/ark-nova/src/renderer.tsx:744` | `.an-maptext` paragraph under the map | Desktop: an (i) tooltip on the notebook (`.an-note2`), as BGA's «?». Phone: keep the paragraph. |
| 7 | `games/ark-nova/src/renderer.tsx:612` | hand `CardImg cw={128}` (rendered as inline `style="--cw:128px"`, so a stylesheet can only beat it with `!important`) | `cw="var(--an-card)"`, where `--an-card` = the display card's width (BGA's «hand above played cards» setting). The hand wraps; no fan, no overlap. |
| 8 | `games/ark-nova/src/renderer.tsx:628` | `.an-pool bgv-scroll-x` | Drop `bgv-scroll-x`; the display never scrolls sideways. |
| 9 | `games/ark-nova/src/renderer.tsx:874-878` | 3 tabs: `zoo`/«باغ‌وحش من», `boards`/«بوردها», `players`/«بازیکنان» | 4 tabs:<br>• `table` «میز و باغ‌وحش» = display + zoo + action cards<br>• `assoc` «انجمن» = cons zone<br>• `cards` «کارت‌های من» = hand + played<br>• `players` «بازیکنان».<br>Update the `.an[data-tab]` rules in `renderer.css:331-333` to match. |
| 10 | `games/ark-nova/src/renderer.tsx:889-893` | `.an-zoom` rendered in place, `position: fixed` at the bottom-left corner (`renderer.css:65`) | `createPortal(zoom, document.body)` with `data-layer="hover"` and `data-trigger`. In a layout effect: `bgvPlaceLayer(layer, triggerEl, { prefer: ['inline-end','inline-start','top','bottom'] })`. Reset `translate` and `transform`; re-place on ResizeObserver, scroll and image load (Gaia lesson). Z: `--z-pop`. |
| 11 | `games/ark-nova/src/renderer.css:16-18` | `.an-desk` grid `1fr 300px`, `.an-main` flex column | `.an-cols { display:grid; direction:ltr; grid-template-columns: minmax(0,56.5fr) minmax(0,43.5fr); gap: 8px 12px; align-items:start }`, children `direction: rtl`. `.an-colL`/`.an-colM`: flex column, gap 8. |
| 12 | `games/ark-nova/src/renderer.css:95` | `.an-folder .an-card{--cw:calc(100% - 14px)}` | `calc(100% - 6px)` with folder padding `0 3px 4px` (keeps the card ≥ BGA at 1440: 91 px). Hide `.an-folder__cost` and the display zone's head on desktop; the range is the amber ring, as on BGA. |
| 13 | `games/ark-nova/src/renderer.css:112` | `.an-pbot{inline-size:var(--pw,230px);max-inline-size:44vw}` | Inside the cons zone: `.an-projband{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}` (phone: 2), `.an-pbot{inline-size:100%;max-inline-size:none}`. That gives ≥ BGA's 162×73 at 1920. |
| 14 | `games/ark-nova/src/renderer.css:163-165` | `.an-stack2` 2 × 120 with `.an-stackcard` margin `-1.395 × .82` (cards overlap, 18% visible) | `.an-stack2{grid-template-columns:repeat(2,150px);gap:6px}`, `.an-stack2 .an-card{--cw:150px}`, no negative margin. BGA's played cards are a fixed 150, 2 per section. `.an-played` goes `direction:ltr` (animals left, sponsors right, as BGA), and the sections stack when the column is narrow (1440, phone). |
| 15 | `games/ark-nova/src/renderer.css:175` | `.an-acts` grid with `gap:1.6%; padding-inline:2%; margin-block-start:-3.4%` (the clip strip) | Desktop: flex, `gap:8px`, `margin:0; padding:0`, `.an-act{flex:1 1 0}`. Hide `.an-clips`. The action cards then fill the column (≥ BGA: 1920 → about 172 px). |
| 16 | `games/ark-nova/src/renderer.css:338` | phone `.an-bar{order:99;max-block-size:60dvh;overflow:auto}` | `position:static; order:0; max-block-size:none; overflow:visible`: a normal row at the top of the tab, like the desktop status line. As a sticky foot it was 320 px on the tablet and covered the map (measured live). |
| 17 | `games/ark-nova/src/renderer.css:340, 343` | phone `.an-bar .an-options{overflow-x:auto}`, `.an-phonestat{overflow-x:auto}` | `flex-wrap: wrap; overflow: visible`. |
| 18 | `games/ark-nova/src/renderer.css:357-359` | phone `.an-pool{grid-template-columns:repeat(6,150px);overflow-x:auto}`, `.an-rep{min-inline-size:900px}`, `.an-zone:has(.an-rep){overflow-x:auto}` | `.an-pool`: 3 columns (phone), 6 (tablet). Remove `min-inline-size` and the zone's `overflow-x`. |
| 19 | `games/ark-nova/src/renderer.css:357-364` (phone sizes) | hand 104, played 64 overlapping | Hand: 3 per row (phone), 128 (tablet). Played 150, 2 columns, full. |
| 20 | `audit/fit-audit.js:319-322` (QA tool, not the site) | `boardFits` needs the board inside the first screen; `noPageScroll` FAILs page scroll | Rule-2 mode: `boardFits` measured with the board scrolled into view, `noPageScroll` → informational, new `noZoneScroll` (`scroll.inner` minus the log feed must be empty). |
| 21 | `games/ark-nova/src/renderer.tsx:377` (`Played` stack card) | `CardImg cw={120}` → inline `--cw:120px` on each played card | `cw={150}` (154 at ≥ 2400, from the owner's BGA shot), full card, no overlap (see #14). |
| 22 | `apps/web/src/styles/table.css:94` and the app shell (`.bgv-app__main` padding 32 px; `.bgv-tablescreen--desk` padding and gap 12 px) | at 2560 the table loses 44 px on each side; the left scrollbar (RTL page scroll) takes 15 px more, so the map ended under BGA's width | For `.tbl-screen--ark-nova` (all widths): no page padding on `.bgv-app__main`, table padding 8 px, column gap 8 px. Zoo zone: no inline padding. This matches GLOBAL-SPEC S21 (immersive table, 12 px or less). |
| 23 | `games/ark-nova/src/renderer.css:101-112` (association block) | `.an-assoc2` centres its items: the 100%-wide project tiles collapse to 0 inside it; `.an-pslot` keeps `inline-size: var(--pw)` and the 400/176 aspect | `.an-assoc2{justify-items:stretch}`, `.an-projband{inline-size:100%}`, `.an-pslot{inline-size:auto;min-inline-size:0;aspect-ratio:auto;min-block-size:56px}`. |
| 24 | shell `PlayerCard` `.bgv-pcard__name b` (`packages/ui`) | `white-space:nowrap; text-overflow:ellipsis`: «Metiow» and «حریف آموزشی» cut at a 240 rail | Allow it to wrap (`white-space:normal; overflow-wrap:anywhere`) for the 240 rail. |
| 25 | `apps/web/src/pages/Table.tsx:760` (tutorial `ActionDock`; component `packages/ui/src/bgv/bgv.js:1024`) | on desktop the tutorial card shows the whole step text: 686 px tall at 240 wide, so the rail's player panels start at y 774 | **Leader decision 2026-11-28:**<br>• collapsed by default: step title + first line + «بیشتر ▾» (about 90 px);<br>• it expands in place to at most about ⅓ of the rail (`max-block-size: 33dvh`);<br>• the player panels stay in view below it.<br>Tutorial only: real games have no dock (`.tbl-dock--bga`). If a step's text is longer than ⅓ of the rail when expanded, the card text may scroll like the log feed, because it is guidance, not game data. Confirm with the leader if a step reaches that. |
| 26 | `games/ark-nova/src/renderer.tsx:221-227` + `renderer.css:245-262` (`.an-bpi` row of `.an-bc` counters in the rail panel) | the audit's `noOverlap` flags 4 hits of `img` + `b.an-num` (12×13 px): the money / X-token / reputation numbers are drawn on or against their icons by design. The **same 4 hits before and after** this redesign; they don't come from the proof | Either (a, recommended) mark the counters as badges, e.g. `data-badge` on `.an-bc`, and teach `audit/fit-audit.js` `overlaps()` to skip `[data-badge]` children (the "number on an icon" pattern it already exempts at ≥ 90% overlap); or (b) lay the number beside the icon with `gap ≥ 2px` and no negative offset. Until then `noOverlap` stays red on Ark Nova for this known pattern only. |

### پروژهٔ گایا (`gaia-project`) — H4

منبع: `games/gaia-project/REPORT.md`.

| # | File:line | Today | Change |
|---|---|---|---|
| 1 | `apps/web/src/styles/table.css:81` | `--rail-w: 300px` for Gaia | `240px` (BGA). Gutters 8 on the Gaia table (`packages/ui/src/bgv/bundle.css:345`, padding / gap `--space-3` → 8 px) |
| 2 | `apps/web/src/styles/table.css:29` | `.tbl-rail { overflow-y: auto }` | Gaia: sticky `top: 8px`, `align-self: start`; the log is a fixed list of the latest entries |
| 3 | `.bgv-app__main` side padding (32 px on desktop; GLOBAL-SPEC S21) | 32 px each side | 0 on the Gaia table, needed for faction boards ≥ BGA at 1920 |
| 4 | `packages/ui/src/bgv/bundle.css:432` | `.bgv-pcard__name b` nowrap with ellipsis | In a 240 rail: wraps at 13 px; league shown as its shield |
| 5 | Move log (`MoveLog`, `.tbl-moves`) | inline name + action | In a 240 rail the name sits on its own line |
| 6 | `apps/web/src/pages/Table.tsx:703` (`GameBar`) + `:538–545` (portal pattern) | gamebar and action bar are two rows | Bar slot in `GameBar`; the renderer portals `bar` (`renderer.tsx:972`) into it: **one row**. Under 1800 the Latin subtitle is hidden; the game name is `flex: none` |
| 7 | `games/gaia-project/src/renderer.tsx:975` (`.gp-actbar__say`) | full sentence | In the merged row it may ellipsize: `data-clip-ok` + `title` with the full text (GLOBAL-SPEC §7) |
| 8 | `renderer.tsx:1055` (`.gp-free`) | a second row of the bar | «تبدیل‌ها ▾» popover (`--z-pop`) |
| 9 | `renderer.css:38` | `.gp-actbar` sticky, column, 204 px | Desktop: static, one line inside the gamebar; hint and reasons go to a tooltip |
| 10 | `renderer.tsx:1128` + `renderer.css:86` | `.gp-tabs` phone only, 4 tabs | Desktop: BGA's 3 tabs (`map` · `factions` · `scoring`); each tab renders only its zones (`:1132`, `:1137`, `:1152`) |
| 11 | `renderer.tsx:1132` (gp-top) | width follows the felt, height uncapped | Cap to the first screen: width = (viewport − top − 36) × (0.932 + map ratio) + 42, never under BGA's row (0.376 × (vw − 247)). In code: ResizeObserver / `useFitScale` |
| 12 | `renderer.css:117` + `renderer.tsx:357` | `.gp-mapscroll { overflow: auto; max-block-size: 80dvh }` | Box = the map's aspect ratio. `overflow: hidden` at zoom 1, `auto` when zoom > 1. Map at 97% at fit |
| 13 | `renderer.css:133` | `.gp-zoom` top-right, stacked | Top-left, in a row (BGA) |
| 14 | new, after `:1132` | none | `RoundStrip` (read-only): current round tile with a «دور n» badge + the next 2, the final tiles, the free boosters; same art as the scoring board |
| 15 | `renderer.css:77` / `:166` | `.gp-pboards` gap 18; `.gp-fboard-grid` booster column 11.6% | Gap 16 / 8; booster column 9% |
| 16 | `renderer.css:180` | owned tiles ~72 px | 98 px tall (BGA tile 130×98) |
| 17 | `renderer.css:81` / `:156` / `:145` | scoring split 1.1 : 1; boosters 7 × 1fr; federation tokens 64 px | 1 : 1; boosters 4 per row at BGA width (0.0705 × (vw − 247)), free first; federation tokens 80 px |
| 18 | `renderer.tsx:37–38` (`Tip`) + `renderer.css:23,27` | `.gp-tip` absolute, `translate: -50%`, `z-index: 3`, opens upward only | Portal on `body`, `bgvPlaceLayer`, `translate: none`, measured while shown, re-placed on resize and image load (one shared observer); the trigger gets an `id` for `data-trigger` |
| 19 | `renderer.tsx:454` | research board `lazy` | eager (it's at the top of the page) |

**ردیف‌های ۲۰ تا ۲۵ (از بازبینی مستقل، §6.1 گزارش):**

- 20: the renderer's `phone` (760) and the shell's 900 disagree. At 761–899 Gaia needs the tablet layout above (tabs, stacked tab 1, rail shown).
- 21: `renderer.tsx:304`: phone zoom default 1.
- 22: `renderer.css:263`: `.gp-bottom` fixed, with reserved padding.
- 23: `renderer.css:224–226`: `.gp-pchips` as a 2-column grid, not `bgv-hscroll`.
- 24: `apps/web/src/styles/table.css:86`: show the Gaia rail on tablet (2 columns, on top).
- 25: faction boards one per row under 1880.

### برس (`brass`) — H5

منبع: `games/brass/REPORT.md`.

**Shell (apps/web, packages/ui)**
1. `packages/ui/src/dock.tsx:30-36` (RailCtx / RailSlot): add the same pair for the top row, `BarCtx` / `BarSlot`, so a renderer can put its status bar into the GameBar (decision C).
2. `apps/web/src/pages/Table.tsx:702-718` (GameBar): render a `BarSlotHost` node between the title and `actions`; `Table.tsx:744` passes it to the renderer next to `RailSlotHost`.
3. `apps/web/src/pages/Table.tsx:760-774` (tutorial ActionDock): on desktop, render the tutorial card at the foot of the rail instead of under the felt (GLOBAL-SPEC §2).
4. `apps/web/src/styles/table.css:80`: add `.tbl-screen--brass { --rail-w: 260px; }` (BGA's rail is 240; ours fits the Persian panel).
5. `apps/web/src/styles/table.css:29-30`: for `.tbl-screen--brass` the rail drops `overflow-y: auto` (no max height); panels show whole, and only `.tbl-moves` / `.br-log` scroll (feed, ≤ 300 px). It is sticky only when its whole content fits the viewport (a measured class, e.g. a ResizeObserver in Table.tsx), static otherwise.

**Renderer (games/brass/src)**
6. `renderer.tsx:777`: the first bar row becomes one short line, «نوبت شماست · اقدام ۱ از ۲»; the sentence «هر اقدام یک کارت…» moves to the help tip. The whole `bar` (`renderer.tsx:775-781`) renders through `<BarSlot>` on desktop, the waiting bar (`:781`) too.
7. `renderer.tsx:778`: on desktop, `stepsRow`, `targetList`, `srcRows`, `gloucesterRow` and `sumRow` leave the top row. They render in the map box's left margin, under the era plate, as an «اقدام انتخاب‌شده» card that grows the page and never scrolls inside. The proof hides them; the code must keep them reachable (source picks, Gloucester bonus). While an action is active, the top row shows only that action + Back + Confirm, as BGA does (live-measured at 1440).
8. `renderer.tsx:826-859` (`mapZone`): three columns:
   - **left:** `.br-maptools` (era plate, zoom, aid, full screen), a new `LinkCostCard` (canal £3 / rail £5 + coal / two rails £15 + 2 coal + beer, current era highlighted, wild piles from `view.wild`), and the action card from item 7;
   - **centre:** `.br-mapwrap` at 62 % of the game column, square (≥ BGA px at 1440, 1920 and 2560);
   - **right:** a new `MatOverview` (my seat's next tile per industry, logic of `renderer.tsx:349-358`, labelled tiles) with «صفحهٔ کامل» → `openMat(mySeat)`.
9. `renderer.tsx:944-951` (desktop return): order `{seqCard}{scoreCard}{result}{mapZone}{handZone}`: map first, hand row under it (decision A).
10. `renderer.tsx:297` (`.br-tip` inside the board): render the tip through `createPortal(…, document.body)`, `position: fixed`, `z-index: var(--z-pop)`, placed with `bgvPlaceLayer` (`audit/hover-place.js`). Reset `transform` and `translate`; re-place on ResizeObserver and image load.
11. `renderer.css:16` (`.br-bar`): desktop drops `position: sticky`, `max-block-size: 60dvh` and `overflow: auto`, and becomes one non-wrapping row inside the GameBar. When the bar would not fit its box (measure the row, e.g. with a ResizeObserver; not a fixed breakpoint, see re-check F5), the costs (`.br-pill`) and the turn sentence hide.
12. `renderer.css:266` (`.br-bar .br-targets { max-block-size: min(30dvh,220px); overflow: auto }`): remove the inner scroll; the list sits in the left-margin card (item 7), and the shortfall bar's list shows in full.
13. `renderer.css:49-50` (`.br-hand` nowrap, `.br-card` `flex: 1 1 0; max-inline-size: 118px`): `.br-hand { flex-wrap: wrap; gap: 16px 12px }`, `.br-card { flex: 0 0 160px; inline-size: 160px }` (≥ BGA 150×210; wraps at 1440, never overlaps).
14. `renderer.css:61, 195-197, 300` (`.br-maptools` row): on desktop, a column in the left margin; the era plate is a card (era, round, deck, coal and iron price).
15. `renderer.css:201` (`.br-mapbox { inline-size: 100% }`): the board's size comes from its column (62 % of the game column), square.
16. `renderer.css:329` (`.br-zoomfloat`, absolute over the board on phones): a static row above the board (decision D: the board is never covered).
17. `renderer.css:235-245, 316-320, 335-337` (phone blocks), plus `table.css` for the shell:
    - `.bgv-app__main` and `.tbl-screen` side padding down to 4 px, `.tbl-felt` and `.br-mapzone` padding 4 px, so the board is the full tab width;
    - hand cards 160 px in a wrapping row;
    - status texts wrap;
    - `.br-dock` targets lose their inner scroll (`renderer.css:229, 360`).

**ردیف اضافهٔ ادغام:**

18. `renderer.css` (`.br-check`): `pointer-events: none`، تا ضربه به خود خانهٔ `.br-slot` برسد، نه به تیک انتخاب (ممیزی ادغام روی آرت‌بورد ۳۹۰؛ در نسخهٔ ۲: SH16).

## ۳. گروه‌ها (از §6.2 و §6.3 گزارش هر بازی، به همان شماره‌ها)

§6.1 هر گزارش گروه همان ردیف‌های پوستهٔ بالاست (SH1 تا SH19 و SH6 گزینهٔ A)؛ این‌جا تکرار نشده. فایل‌های اثبات هر بازی (`fit-proof.css`، `config.js`، `fit-proof.css`) هدف را روی DOM زندهٔ آموزش نشان می‌دهند و کد نیستند. پوستهٔ اثبات مشترک: `frames/gd-shell.css`، `gd-proof.js`، `gd-run.js` (گروه د۱: `frames/group-d1/_shell/`).

### گروه الف

#### abalone (آبالون) v2 (`abalone`)

منبع: `games/abalone/REPORT.md`.

##### 6.2 Code changes, file:line (`games/abalone/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| AB1 | `renderer.css:16` (`.abl-board`) | capped by `--gf-b` | `inline-size: max(520px, min(<free column>, (100dvh − bar − 48px) × 705/659))` |
| AB2 | `renderer.tsx:118-126` | sides row above the board | pushed-off tray + marbles on the board in each rail card |
| AB3 | `renderer.tsx:180-182` | tutorial: actions inline | bar slot in tutorials too (SH1) |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `abalone-black-marble.png` 128x128, `abalone-board.png` 1551x1450, `abalone-white-marble.png` 128x128.
- **Not in the batch (kept as is):** `move-arrow`, `selected-marble` (not in the batch).
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 («../../../work/assets-v2-measure.txt» (فایل کارگاه طراحی؛ در این زیپ نیست)). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| AB-A1 | `games/abalone/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/abalone/` over the same names (3 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |

#### Backgammon (تخته‌نرد) v2 (`backgammon`)

منبع: `games/backgammon/REPORT.md`.

##### 6.2 Code changes, file:line (`games/backgammon/src/`, ZoomBoard in `packages/ui/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| B1 | `packages/ui/src/zoom.css:2,8` (`.zb`, `.zb__controls`) | controls in a row above the board | for BGA-layout games: `.zb` is a centred LTR grid `auto auto`; `.zb__controls` is a column at the board's left edge (desktop only) |
| B2 | `renderer.css:17` (`.bgm-board`) | `max-inline-size: min(980px, var(--gf-b))` (v1 cap, 720–760 px live) | `inline-size: max(726px, min(<free column>, (100dvh − bar − 48px) × 1.354)); max-inline-size: none`; phone and tablet 100 % |
| B3 | `renderer.tsx:174-190` (`.bgm__players`) | players row above the board when not framed | in the BGA layout, render pip / borne off / cube through `RailSlot` into each player's card (or skip the row and let the rail card show them) |
| B4 | `renderer.tsx` `.bgm__actions` + `Table.tsx:744` | tutorials pass `DockSlotHost value={null}`, so the buttons sit under the board | pass the bar slot in tutorials too (`BarSlot`, SH1), so roll / undo / confirm are in the merged bar |
| B5 | `renderer.tsx` `.bgm__help` | help line under the board | drop it in the BGA layout (the bar's status says it) |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `backgammon-board.png` 1814x1575, `backgammon-checker-red.png` 128x128, `backgammon-checker-white.png` 128x128, `backgammon-cube-16.png` 128x128, `backgammon-cube-2.png` 128x128, `backgammon-cube-32.png` 128x128, `backgammon-cube-4.png` 128x128, `backgammon-cube-64.png` 128x128, `backgammon-cube-8.png` 128x128, `backgammon-numbers-13to24.png` 1134x66, `backgammon-numbers-1to12.png` 1124x66, `backgammon-possible.png` 128x128.
- **Not in the batch (kept as is):** dice faces and the `off-red/white` tray slabs (not in the batch); `cube-1` is no longer used (the cube starts on 64).
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 («../../../work/assets-v2-measure.txt» (فایل کارگاه طراحی؛ در این زیپ نیست)). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| BG-A1 | `games/backgammon/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/backgammon/` over the same names (12 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |
| BG6 | `renderer.tsx:12-13`, `:287` | cube art for faces 1 and 2 only; higher faces are a plain square | import `backgammon-cube-{4,8,16,32,64}.png` and map the value to its face. **Leader decision (2026-11-29): the cube starts on 64**, as a physical doubling cube does (value 1 → «cube-64.png» (تصویر در این زیپ نیست؛ متن کافی است)); no face «1» is needed and «cube-1.png» (تصویر در این زیپ نیست؛ متن کافی است) is dropped |
| BG7 | `renderer.tsx:214` (landing marker) | `backgammon-possible.png` 16 px drawn at 25 | the delivered marker is 128 px; same name, no code change |

**یادداشت ادغام:**

- **BG6:** تاس دوبرابرکن از ۶۴ شروع می‌شود، مثل تاس واقعی (مقدار ۱ ← `backgammon-cube-64.png`)؛ «cube-1.png» (تصویر در این زیپ نیست؛ متن کافی است) لازم نیست.

#### checkers (چکرز) v2 (`checkers`)

منبع: `games/checkers/REPORT.md`.

##### 6.2 Code changes, file:line (`games/checkers/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| CK1 | `renderer.css:19` (`.ck-board`) | `max-inline-size: min(720px, var(--gf-b))` | `inline-size: max(636px, min(<free column − 122px>, 100dvh − bar − 48px))` |
| CK2 | `renderer.tsx:171-183` + `renderer.css` (`.ck`, `.ck__bar`) | sides row above the board | desktop: `.ck` grid `auto 110px`, the sides as a column beside the board (BGA pile); phone: a strip under it |
| CK3 | `renderer.tsx:170,246` | tutorial: actions inline under the board | bar slot in tutorials too (SH1) |
| CK4 | `renderer.tsx:255` (`.ck__history`) | a second move list under the board | drop it in the BGA layout (the rail log is the feed) |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `checkers-black-king.png` 128x128, `checkers-black-man.png` 128x128, `checkers-board.png` 1400x1400, `checkers-white-king.png` 128x128, `checkers-white-man.png` 128x128.
- **Not in the batch (kept as is):** none.
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 («../../../work/assets-v2-measure.txt» (فایل کارگاه طراحی؛ در این زیپ نیست)). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| CK-A1 | `games/checkers/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/checkers/` over the same names (5 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |

#### go (گو) v2 (`go`)

منبع: `games/go/REPORT.md`.

##### 6.2 Code changes, file:line (`games/go/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| GO1 | `renderer.css:16` (`.go-board`) | `max-inline-size: min(760px, var(--gf-b))` | `inline-size: max(520px, min(<free column>, 100dvh − bar − 48px)); max-inline-size: none` |
| GO2 | `renderer.tsx:90-100` (`.go__bar`) | sides row above the board | captures / komi / score in each rail card |
| GO3 | `renderer.tsx:89,140` | tutorial: pass button inline under the board | bar slot in tutorials too (SH1) |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `go-black.png` 160x160, `go-board-13c.png` 1460x1568, `go-board-19.png` 1460x1576, `go-board-9.png` 1460x1558, `go-white.png` 160x160.
- **Not in the batch (kept as is):** `ko`, `last`, `terr-black/white` markers (not in the batch).
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 («../../../work/assets-v2-measure.txt» (فایل کارگاه طراحی؛ در این زیپ نیست)). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| GO-A1 | `games/go/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/go/` over the same names (5 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |

#### hive (کندو) v2 (`hive`)

منبع: `games/hive/REPORT.md`.

##### 6.2 Code changes, file:line (`games/hive/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| HV1 | `renderer.css:4` (`.hv-board`) | `max-block-size: 70vh`, width capped | `inline-size: max(900px, min(<free column>, (100dvh − bar − 48px) × 1.6))`; aspect 1.6; no 70vh cap |
| HV2 | `renderer.tsx:74`, `:141-154`, `:197` | reserves above and below the board | each reserve in its player's rail card (`RailSlot`); on phone your reserve under the board at 54 px (CP2) |
| HV3 | `renderer.tsx:104-111` (fitted viewBox) | the view fits the hive, so a young hive shows ~200 px tiles on desktop | minimum viewBox width = board px ÷ 1.22 (R = 46), measured with ResizeObserver, so a hex stays ≈98 px; phone keeps the fit (leader-approved code note) |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `hive-black-ant.png` 256x256, `hive-black-beetle.png` 256x256, `hive-black-grasshopper.png` 256x256, `hive-black-queen.png` 256x256, `hive-black-spider.png` 256x256, `hive-white-ant.png` 256x256, `hive-white-beetle.png` 256x256, `hive-white-grasshopper.png` 256x256, `hive-white-queen.png` 256x256, `hive-white-spider.png` 256x256.
- **Not in the batch (kept as is):** `possible-placement`, `selected-placement` (not in the batch).
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 («../../../work/assets-v2-measure.txt» (فایل کارگاه طراحی؛ در این زیپ نیست)). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| HV-A1 | `games/hive/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/hive/` over the same names (10 files + 10 icons). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |

**یادداشت ادغام:**

- **HV3:** کمینهٔ عرض viewBox = عرض صفحه به پیکسل ÷ ۱٫۲۲ (R = 46)، با ResizeObserver، تا در کندوی تازه هر خانه حدود ۹۸ پیکسل بماند و تا ۲۰۰ پیکسل بزرگ نشود. گوشی همان fit را نگه می‌دارد.

#### line-three (دوز) v2 (`line-three`)

منبع: `games/line-three/REPORT.md`.

##### 6.2 Code changes, file:line (`games/line-three/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| LT1 | `renderer.css:5-7` (`.lt__board`) | capped by `--gf-b` (572) and, in the frame, by the stage height | `inline-size: max(520px, min(<free column>, (100dvh − bar − 48px) × 372/420))`; phone 100 % |
| LT2 | `renderer.tsx:85-89` | ActionBar hint under the board | drop it in the BGA layout |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `line-three-board.png` 1395x1575.
- **Not in the batch (kept as is):** X / O marks (160 px, fine).
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 («../../../work/assets-v2-measure.txt» (فایل کارگاه طراحی؛ در این زیپ نیست)). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| LT-A1 | `games/line-three/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/line-three/` over the same names (1 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |

#### onitama (اونیتاما) v2 (`onitama`)

منبع: `games/onitama/REPORT.md`.

##### 6.2 Code changes, file:line (`games/onitama/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| ON1 | `renderer.css:11`, `:82` (`.oni-board`) | capped by `--gf-b` | `inline-size: max(628px, min(<free column − card column>, 100dvh − bar − 48px))` |
| ON2 | `renderer.css:2-9`, `renderer.tsx:107-172` | hands above and below, the spare beside the board | desktop: one grid of board + card column (theirs, spare, yours, choice); phone: cards under the board, 2 per row |
| ON3 | `renderer.css:2` (`--cw`) | derived from `--gf-b` | 220 at 1920, 260 at ≥2400, 170 under 1600 (both of your cards on the first screen at 1440) |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `onitama-blue-master.png` 240x210, `onitama-blue-student.png` 240x210, `onitama-board.png` 1450x1450, `onitama-card-boar.png` 471x276, `onitama-card-cobra.png` 471x276, `onitama-card-crab.png` 471x276, `onitama-card-crane.png` 471x276, `onitama-card-dragon.png` 471x276, `onitama-card-eel.png` 471x276, `onitama-card-elephant.png` 471x276, `onitama-card-frog.png` 471x276, `onitama-card-goose.png` 471x276, `onitama-card-horse.png` 471x276, `onitama-card-mantis.png` 471x276, `onitama-card-monkey.png` 471x276, `onitama-card-ox.png` 471x276, `onitama-card-rabbit.png` 471x276, `onitama-card-rooster.png` 471x276, `onitama-card-tiger.png` 471x276, `onitama-red-master.png` 240x210, `onitama-red-student.png` 240x210.
- **Not in the batch (kept as is):** none: the board, 4 pieces and all 16 cards are covered, in one style.
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 («../../../work/assets-v2-measure.txt» (فایل کارگاه طراحی؛ در این زیپ نیست)). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| ON-A1 | `games/onitama/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/onitama/` over the same names (21 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |
| ON4 | `renderer.tsx:13-22` (`CARD_ART`) | 7 of the 16 cards have art; the other 9 draw a plain card | import the 9 new faces (`crab, crane, dragon, eel, goose, horse, ox, rooster, tiger`) and add them to `CARD_ART`; the plain-card fallback then never shows. **All 16 cards now match:** the 7 v1 cards (boar, cobra, elephant, frog, mantis, monkey, rabbit) were redrawn in the new style (owner's redo, delivered 2026-11-29 16:21, same names, 471×276). Copy all 16 files over `games/onitama/src/art/` |

**یادداشت ادغام:**

- **ON2، گوشی:** در اجرای زنده کارت‌های گوشی ۱۰۵ پیکسل ماندند (آرت‌بورد ۱۶۹)، چون قاعده‌های گوشی خود رندرر (`renderer.css:15-30`) از CSS اثبات قوی‌ترند. در کد همان قاعده‌ها عوض شوند تا کارت‌ها زیر صفحه دوتا در ردیف و به اندازهٔ آرت‌بورد باشند.

#### othello (اتللو) v2 (`othello`)

منبع: `games/othello/REPORT.md`.

##### 6.2 Code changes, file:line (`games/othello/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| OT1 | `renderer.css:14,51` (`.oth-board`) | `max-inline-size: min(720px, var(--gf-b))` | `inline-size: max(520px, min(<free column>, 100dvh − bar − 48px)); max-inline-size: none`; phone 100 % |
| OT2 | `renderer.tsx:77-86` (`.oth__score`), `renderer.css:4` | counts row above the board when not framed; a 2-column grid (`1fr 1fr`, `margin-inline: auto`) | in the BGA layout, the counts go into each player's rail card (`RailSlot`); no row above the board. Until then, in the rail the score grid is one column at full width (`grid-template-columns: minmax(0,1fr); margin-inline: 0`), so the two sides stack and nothing spills (re-check fix) |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `othello-black-disc.png` 128x128, `othello-board.png` 1400x1400, `othello-white-disc.png` 128x128.
- **Not in the batch (kept as is):** none.
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 («../../../work/assets-v2-measure.txt» (فایل کارگاه طراحی؛ در این زیپ نیست)). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| OT-A1 | `games/othello/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/othello/` over the same names (3 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |

#### quoridor (کوریدور) v2 (`quoridor`)

منبع: `games/quoridor/REPORT.md`.

##### 6.2 Code changes, file:line (`games/quoridor/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| QD1 | `renderer.css:14` (`.qd-board`) | `inline-size: min(100%, var(--gf-b, 760px))` | `inline-size: max(628px, min(<free column>, (100dvh − bar − 48px) × 1.041))`; phone 100 % |
| QD2 | `renderer.tsx:127-138` (`.qd__players`) | players row above the board | walls left + steps to goal in each rail card (`RailSlot`) |
| QD3 | `renderer.tsx:208` (`tools`) | `framed ? <DockSlot> : tools` — inline in tutorials | in the BGA layout always into the bar slot (`BarSlot`, SH1); the keyboard hint moves to the tooltip |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `quoridor-board.png` 1508x1447, `quoridor-pawn-brown.png` 160x160, `quoridor-pawn-gold.png` 160x160, `quoridor-pawn-green.png` 160x160, `quoridor-pawn-red.png` 160x160, `quoridor-wall-h.png` 315x27, `quoridor-wall-v.png` 27x315.
- **Not in the batch (kept as is):** none.
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 («../../../work/assets-v2-measure.txt» (فایل کارگاه طراحی؛ در این زیپ نیست)). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| QD-A1 | `games/quoridor/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/quoridor/` over the same names (7 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |

#### santorini (سانتورینی) v2 (`santorini`)

منبع: `games/santorini/REPORT.md`.

##### 6.2 Code changes, file:line (`games/santorini/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| SA1 | `renderer.css` (the board box) | the board on the felt | the board box becomes a full-width sea stage (gradient), the island centred in it |
| SA2 | `renderer.css:10` (`.sto-board`) | capped by `--gf-b` | `inline-size: max(660px, min(<free column>, (100dvh − bar − 48px) × 712/742))` |
| SA3 | `renderer.tsx:89-107` | sides + supply rows above the board | workers, highest level and block supply in the rail cards (`RailSlot`) |
| SA4 | `renderer.tsx:154-156` | tutorial: actions inline | bar slot in tutorials too (SH1) |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `santorini-island.png` 1450x1511.
- **Not in the batch (kept as is):** workers, dome and towers (160–352 px, fine).
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 («../../../work/assets-v2-measure.txt» (فایل کارگاه طراحی؛ در این زیپ نیست)). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| SA-A1 | `games/santorini/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/santorini/` over the same names (1 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |

#### tak (تاک) v2 (`tak`)

منبع: `games/tak/REPORT.md`.

##### 6.2 Code changes, file:line (`games/tak/src/`)
| # | where | today | change |
| --- | --- | --- | --- |
| TK1 | `renderer.css:10` (`.tak-board`) | capped by `--gf-b` | `inline-size: max(628px, min(<free column>, 100dvh − bar − 48px))` |
| TK2 | `renderer.tsx:170-178` | sides row above the board | stones, capstone and flats in each rail card |
| TK3 | `renderer.tsx:137-157`, `:204` | tutorial: tools inline | bar slot in tutorials too (SH1) |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29)
- **Delivered:** `tak-board-4.png` 1440x1440, `tak-board-5.png` 1440x1440, `tak-board-6.png` 1440x1440.
- **Not in the batch (kept as is):** stones (160 px, fine).
- **Checked offline:** the artboards were re-rendered with these files and re-measured on port 9661 («../../../work/assets-v2-measure.txt» (فایل کارگاه طراحی؛ در این زیپ نیست)). The grid and pieces line up, the boards are unchanged in size (≥ BGA at every desktop size), and the measures are clean. Side-by-sides are regenerated in صفحهٔ همان بازی روی بوم (جدول Canvas map در `design/HANDOFF-ALL.md`).
- **Live chunks:** unchanged and still valid. The proof sizes and moves DOM nodes by class; it never names an image file.

| # | where | today | change |
| --- | --- | --- | --- |
| TK-A1 | `games/tak/src/art/` | the v1 art (low resolution) | copy the delivered files from `GPT-ASSETS/OUT/tak/` over the same names (3 files). Same names and the same aspect ratios, drawn to the site's coordinates («OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست)), so no geometry or import change except the rows below |

### گروه ب

#### Amlak («املاک») v2 (`amlak`)

منبع: `games/amlak/REPORT.md`.

##### 6.2 Code changes, file:line (`games/amlak/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| A1 | `renderer.css:9-10` (`.am-main`, `@container (min-width:900px)` `minmax(0,660px) minmax(280px,1fr)`), `:15` (`.amb` `min(100%, 660px)`) | board capped at 660 at every size | `.am-main` = `[minmax(44px,1fr) \| board \| minmax(240px,300px)]` LTR, gap 28, on a felt panel; board `max(700px, min(100vh − 106px, column − 380px))`; `.amb` 100 % of its column. No container query needed, and no size containment. |
| A2 | `renderer.tsx:369-395` (`ul.am-wallets`), `:398-401` (`details.am-log`), `:269` (`TurnIndicator`) | repeat the shell (rail cards, `.tbl-moves`, the bar's status) | removed when `!framed` too |
| **A3** | `renderer.tsx:252-259` (`section.am-fan`, framed branch only), `renderer.css:221-232` (fan: 128 wide, −36 overlap, 92 tall, `overflow: hidden`), `:235` (phone `overflow-x: auto`, an inner scroller) | your deeds as cards exist only in the framed dock | render the own-deeds row in the non-framed branch too, after `.am-main`: heading «سندهای شما» with the colour-set counts, then full deeds 200 wide in a row that wraps (gap 14), no fan and no overlap; complete sets outlined in gold (design `.am2-hand`). No `overflow-x`. On phone it goes in «سندها». |
| A4 | `renderer.tsx:277-366` (`.am-side`) | decision panel, manage and trade panels stacked, 799 wide at 1920 | the decision column, 300 (256 at ≤ 1440): drawn card, decision panel, then manage and trade; the deed for a buy shown full width inside the panel |
| A5 | `packages/ui/src/zoom.css:7` (`.zb__controls` above the board, `order:-1`) | toolbar row above the board | on the board's left margin (column), as in Ludo's proof; never over the board |
| A6 | `board-art.tsx:85-112` (pawn tokens, SVG) | no preview | hover or focus on a deed (side panel, square card, deeds row) or a pawn shows a preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`): the deed at 340, or the pawn's art at 120 with «name: cash, deeds». Place with `bgvPlaceLayer`; reset `translate`. |
| A7 | `renderer.tsx:274` (`SquareCard`, `:410-413`) | the picked square's card sits under the board | keep it under the board inside `.am-boardcol` (the proof leaves it there); it must not push the board's top off the first screen |

##### 6.3 Assets delivered (owner's GPT batch 2, accepted by the leader 2026-11-29)
- **Delivered:** 21 deeds `amlak-deed-{1,3,5,6,8,9,11,12,13,14,24,25,27,28,29,31,32,34,35,37,39}.png` (336×334 streets, 336×245 stations and utilities), built from the local board module's ids, names, colours and rents. Source: `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/amlak/`. With the 7 existing deeds, all 28 ownable squares now have art.
- **Code item A1:** copy them into `games/amlak/src/art/` with the same names (with the 7 already in the repo), add a deed-art map by square id and render it in `Deed` (`renderer.tsx:417`, today a CSS deed), so every deed (side panel, square card, the own-deeds row of A3) shows its art.
- **Artboards:** re-rendered and measured clean (the scene shows deeds 15, 16, 18 and 19, which already had art); sizes unchanged.

#### Battleship («نبرد دریایی») v2 (`battleship`)

منبع: `games/battleship/REPORT.md`.

##### 6.2 Game code (`games/battleship/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| B1 | `renderer.tsx:174-184` (`.bs-seas`, own chart in an unclassed `div`), `renderer.css:12-13` (64rem cap, auto-fit grid), `:87-95` (`100cqb` caps, 1.6fr / 1fr) | two charts side by side, height-capped by container units | one sheet: own chart small top-left, enemy chart big bottom-right, sized from the viewport (`max(752px, min((100vh − 110px) × 752/852, column))`) |
| B2 | `renderer.tsx:212-221` (`ul.bs-fleets`), `renderer.css:53-56` | full-width text strip | two lists top-right; each row the ship art (`SHIPS`, already imported :9-18) + name + length; hover preview (SH7) |
| B3 | `renderer.tsx:167-172` | centred pill above the charts | bottom-left box of the sheet; no placeholder needed |
| B4 | `renderer.css:4-5`, `:15-18`, `:53-56` (light ink for the felt) | light on felt | paper sheet, dark ink (BGA's paper look) |
| B5 | `renderer.tsx:186-210`, `renderer.css:89`, `:97` (`.bs-tray__ships` `overflow-x: auto`), `:100` | chart capped by `100cqb`, tray row scrolls | placement: own chart large, tray a column beside it, no scroll |
| B6 | `renderer.tsx:166` (`TurnIndicator`) | repeats the status | hidden |

#### Camel Up («شترسواری») v2 (`camel-up`)

منبع: `games/camel-up/REPORT.md`.

##### 6.2 Code changes, file:line (`games/camel-up/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| C1 | `renderer.css:13-17` (`.cu__track` `min(100%, 46rem)`), `:136` (`max-inline-size: calc((100cqb − 2.5rem) × 772/447)`), `renderer.tsx:172` | track 736×426 at every desktop size; the cqb cap has no size container in `GameView` | track `max(772px, min((100vh − 292px) × 772/447, column − 316px))`, centred in `[1fr \| track \| side]` (LTR) on a felt panel; no `cq*` units, no size containment; give it a board hook (`data-fit-board`) |
| C2 | `renderer.tsx:212-266` (`div.cu__bar` with all four groups), `renderer.css:118-128`, `:144` (`flex-wrap: nowrap; overflow-x: auto`), `:147` (`.cu__grpbody` nowrap), `:148-150` (3.75rem square buttons) | one horizontal bar under the track that scrolls sideways when full | split it: the roll, desert and final-bet groups become a 236 side column right of the track (roll first, full width with the pyramid; desert and final bet as 2-column button grids, buttons ≥ 46 tall); no `overflow-x` |
| C3 | `renderer.tsx:214-231` (`.cu__bets`), `renderer.css:55-61` (`.cu-legtile__face` 3.2rem), `:151` (2.8rem in the bar) | leg tiles 45 wide inside the bar | a leg-bet row under the track, its own section: tiles 120 wide (art 96), in a row that wraps (gap 14 × 18), «n مانده» under each |
| C4 | `renderer.css:28` (`.cu-stack .cu-camel` 3.8rem, −2.1rem), `:39` (`.cu-die` 1.7rem), `:46`, `:51`, `:175` (centre texts in rem) | pieces fixed in rem while the track grows | scale with the track (camels about 7.5 % of the track width, overlap −55 %, or sized per stack height; dice 3.2 %; centre text 1.2 %) |
| C5 | `renderer.tsx:290-301` (`ul.cu__players`), `:303` (`p.cu__log`), `:170` (`TurnIndicator`) | repeat the shell (rail cards, `.tbl-moves`, the bar's status) | removed when `!framed` too |
| C6 | `renderer.css:62` (tile hover lift), `renderer.tsx:184` (`.cu-stack`) | no preview | hover or focus on a camel stack or a leg tile shows a 200 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`): the stack bottom to top with «خانهٔ n: …», or the tile with its payout. Place with `bgvPlaceLayer`; reset `translate`. |

##### 6.3 Assets delivered (owner's GPT batch 2, accepted by the leader 2026-11-29)
- **Delivered:** `camel-up-board-empty.png` and `camel-up-board.png` (772×447, the baked «مرحلهٔ ۱» caption removed, dunes filled); dice `camel-up-die-{blue,green,orange,white,yellow}-{1,2,3}.png` (80×80, all 5 colours). Source: `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/camel-up/`.
- **Code item A1:** copy them into `games/camel-up/src/art/` with the same names (the old board files are replaced). In `renderer.tsx` the rolled-dice art map (`DIE_BLUE`, `:31`) becomes one map over the 5 colours × faces 1–3, so the SVG dice fallback is no longer needed. The leg is shown by the renderer (`.cu-centre__leg`), not by the art.
- **Artboards:** re-rendered with the new board and dice (`compare/cp2-camel-up-*`), measured clean, sizes unchanged.
- **Batch 3 (2026-11-29):** the 6 missing leg-bet tiles `camel-up-bet-{blue-2,orange-2,white-2,white-3,yellow-2,yellow-3}.png` (96×83), source `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/camel-up/`. All 15 tiles now have art (5, 3 and 2 per camel).
- **Code item A2:** copy the 6 into `games/camel-up/src/art/` and add them to `BET_ART` (`renderer.tsx:30`), so no tile falls back to the drawn camel icon and value.
- **Artboards:** re-rendered with all 15 tiles (the scene shows white 3, new art), measured clean, sizes unchanged (`compare/cp2-camel-up-*`).

#### Ludo («منچ») v2 (`ludo`)

منبع: `games/ludo/REPORT.md`.

##### 6.2 Code changes, file:line (`games/ludo/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| L1 | `renderer.css:3-5` (`.ld-main` `minmax(0,560px)` under `@container (min-width:820px)`; `.ld-board{inline-size:min(100%,560px)}`), `renderer.tsx:172-200`; `renderer.css:51` (`.ld-main:not(:has(.ld-side > *)){display:block}`) | board capped at 560 | `.ld-main` grid `[1fr \| board \| minmax(236px,1fr)]`, LTR; board `max(700px, min(100vh − 120px, column − 344px))`; no container query |
| L2 | `renderer.css:26-28` (`.ld-side`, `.ld-roll`, `.ld-die` 72), `renderer.tsx:202-233` | side column under or beside a 560 board | dice column right of the board, 236 wide, vertically centred; die 84; move buttons full width, wrapping |
| L3 | `packages/ui/src/zoom.css:7` (`.zb__controls` above the board) | a toolbar row above the board | on the board's empty left margin (GLOBAL-SPEC §0.11) |
| L4 | `renderer.tsx:171` (`TurnIndicator`), `:235-248` (`ul.ld-players`, `details.ld-log`) | repeat the shell when `!framed` | removed when `!framed` too |
| L5 | `renderer.tsx:186-197` (pieces, `.ld-piece` at :192) | no hover preview | optional: hover/focus on a piece shows its place in a portal on `<body>` (`bgvPlaceLayer`), as the artboard |
| L6 | – | – | optional: a one-line «قانون‌های این میز» strip above the board when a table has options (BGA's rules line) |
| **A1** | `renderer.tsx:10-13` imports `./art/pawn-{red,green,yellow,blue}.png` | 32×32 pawns, blurred at the grown board size | copy `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/ludo/pawn-{red,blue,green,yellow}.png` (128×128, accepted 2026-11-29) over `games/ludo/src/art/` with the same names; no code change |

#### Risk («ریسک») v2 (`risk`)

منبع: `games/risk/REPORT.md`.

##### 6.2 Code changes, file:line (`games/risk/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| R1 | `renderer.tsx:485-491` (`.rk__meta`), `:493-633` (`.rk-main` > `.rk-board-wrap` (map + `DiceTray`) and `.rk-side` (panels, hand)), `renderer.css:16-19` | map and tray in one column, panels in a 1fr column beside it (under it below 1100) | the top block above the map: the chips centred, then the turn panel, your cards and the last battle in one centred row of equal height; render `DiceTray` in that row instead of under the map |
| R2 | `renderer.css:17` (`@container (min-width:1100px)` `1.7fr / minmax(320px,1fr)`), `:22` (`.rk-map` 100 %), `:221` (`--zb-aspect: 1.6`; the real aspect is 1032/598 = 1.726) | map 919 wide at 1920 | the map spans the whole felt column under the top block (1659 @1920 live, BGA 1673); no container query needed; fix `--zb-aspect` to 1.726 for the frame stage cap |
| R3 | `packages/ui/src/zoom.css:7` (`.zb__controls` above the board) | toolbar row above the map | on the map's west ocean (left 0.6 %, top 20 %), as Small World's pan/zoom tools; never over a territory; phone and tablet keep the row above the map |
| R4 | `renderer.css:150-152` (`.rk-cards li` −12 px and rotated, a fan), `:153` (`.rk-card` 78), `:135` (`.rk-card__img` 72), `:160` (`.rk-card__art` 62×50), `:206` (70 on phone) | small fanned cards that overlap | cards 128 wide (art 104×84) in a row that wraps, no fan; phone: a grid `minmax(min(128px,30%),1fr)` |
| R5 | `renderer.tsx:634-661` (`ul.rk-players`), `:663-666` (`details.rk-log`), `:502` (`TurnIndicator`) | repeat the shell (rail cards, `.tbl-moves`, the bar's status) | removed when `!framed` too |
| R6 | `renderer.css:157` (card hover lift), `renderer.tsx:233-237` (army tokens, SVG) | no preview | hover or focus on a card or an army token shows a preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`): the card at 230, or the territory, owner and armies at 120. Place with `bgvPlaceLayer`; reset `translate`. |

##### 6.3 Assets delivered (owner's GPT batch 2, accepted by the leader 2026-11-29)
- **Delivered:** 32 territory card faces `risk-card-{3..41}.png` (the ids that had no art), 256×314. Source: `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/risk/`. With the 10 existing faces and the joker, every territory now has a card.
- **Code item A1:** copy them into `games/risk/src/art/` with the same names and add them to the card-art imports in `art.tsx:29` and its map (today only 0, 1, 2, 12, 16, 19, 21, 24, 29, 35 and 42 are imported). The new faces are 2.8× the old 92×113 ones at the same aspect, so cards drawn at 128 are sharp. Re-export the 10 old faces at 256×314 later for a uniform set (optional).
- **Artboards:** the hand now shows delivered faces (Alberta, Iceland, North Africa + joker); `compare/cp2-risk-*` regenerated, measured clean, sizes unchanged.

#### Snakes & Ladders («مارپله») v2 (`snakes-ladders`)

منبع: `games/snakes-ladders/REPORT.md`.

##### 6.2 Game code (`games/snakes-ladders/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| S1 | `renderer.css:3-6` (inline-size container; `@container (min-width:820px)` grid `600px \| side`; board ≤ 600) | board capped at 600 beside a side panel | centred column: board, tray, strip; board `max(609px, min(100vh − 226px, column − 120px))` from viewport units, no size containment; `.sl` carries the felt background |
| S2 | `renderer.tsx:186-191`, `renderer.css:21-22` | die + button in the side panel | tray plate at board width under the board, die 72, min 96 tall; above the board on phone and tablet (die 56 on phone) |
| S3 | `renderer.tsx:193-201`, `renderer.css:24-25` | vertical list in the side panel | strip under the tray, one cell per seat in a row (2 per row on phone) |
| S4 | `renderer.tsx:203-206` (`details.sl-log`) | repeats the rail log | removed when `!framed` too |
| S5 | `packages/ui/src/zoom.css:7` (`.zb__controls` above the board) | takes a row above the board | desktop: a column on the board's empty left margin (GLOBAL-SPEC §0.11) |
| S6 | `renderer.tsx:148` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden |
| S7 | `renderer.tsx:160-167` (pawns) | no preview | 110 px pawn preview in a portal on `<body>` (SH7) |

#### Yahtzee («یاتزی») v2 (`yahtzee`)

منبع: `games/yahtzee/REPORT.md`.

##### 6.2 Game code (`games/yahtzee/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| Y1 | `renderer.tsx:190-222` (tray after the sheets), `renderer.css:7-9` (art on `.yz__tray`), `:20` (`.yz-die` 3.1rem), `:25-26`, `:69` | tray under the sheets, dice 50, buttons under the dice | when `!framed`, render the tray before `.yz__sheets`; tray art on `.yz__felt` 730×150, dice 70; `.yz__roll` a 236 column right of it (cup + roll, record under) |
| Y2 | `renderer.tsx:110-187` (two tables), `renderer.css:28` (`overflow-x: auto`), `:29-31` (0.85rem, padding .25rem), `:68` (two columns) | two half-width sheets, small rows, each a scroller | one table full width: one header, no section bands, `table-layout: fixed`, label column 32 %, rows ≥ 46 (17 px), no `overflow` |
| Y3 | `renderer.css:32`, `:35` (header `max-inline-size` + ellipsis) | long names cut | names whole |
| Y4 | `renderer.tsx:102-107` (`p.yz__live`) | repeats the bar and the log | removed when `!framed` |
| Y5 | `Table.tsx` (`tbl-screen--yahtzee`), `table.css` | gutters 32 + 12 | 2 px gutters for this game (as Risk), or accept a sheet below BGA's width (leader) |
| Y6 | `renderer.tsx:101` (`TurnIndicator`) | repeats the status | hidden |
| Y7 | `renderer.tsx:121`, `:159` (label `th`) | no preview | rule caption preview on hover/focus in a portal (SH7) |
| A1 | `art/` | no die-face-2 art (SVG fallback, `renderer.tsx:14`) | add `yahtzee-die-2.png` (owner's GPT list) |

##### 6.3 Assets delivered (owner's GPT batch 2, accepted by the leader 2026-11-29)
- **Delivered:** `yahtzee-die-2.png` (140×140). Source: `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/yahtzee/`.
- **Code item A1:** copy it into `games/yahtzee/src/art/` and add face 2 to `DIE_ART` (`renderer.tsx:14-15`), so no face falls back to the SVG die. It is 2× the other faces (70×70); export the other five at 140 later for a uniform set (optional; at the 70 px display both are sharp).
- **Artboards:** re-rendered and measured clean (the scene's roll has no 2); sizes unchanged.

### گروه ج۱

#### Bohnanza («جالیز») v2 (`bohnanza`)

منبع: `games/bohnanza/REPORT.md`.

##### 6.2 Code changes, file:line (`games/bohnanza/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| B1 | `renderer.tsx:208-218` (`section.bn__market`), `:209` (`.bn-deck`), `renderer.css:41-47` (burlap strip, deck 3.2rem × 4.2rem, `.bn__faceup`), `:130` (`.bn-card--md.bn-card--art` 4.2rem) | a centred strip under the rivals; deck 51×67, face-up cards 67×94 | the table centre in a left column: deck 113×141, the face-up cards 113×159 |
| B2 | `rules.ts:35` (`discard: number`, a count only); not rendered | no discard pile | show the discard as a pile with its count beside the deck |
| B3 | `renderer.tsx:143-171` (`fieldsOf`), `:151` (rival fields `size="sm"`), `renderer.css:34`, `:38-39` (plots), `:84` (`.bn-mat` `min(100%, 36rem)`), `:93` (soil texture), `:131` (`.bn-card--sm.bn-card--art` 2.9rem); `art/bohnanza-field.png` not imported (`:8-28`) | rival field cards 46×66; own 67×94 | every field 140 wide on the printed field mat, holding a 110×155 card with a 30 px count badge; own and rival the same size |
| B3b | `renderer.tsx:174-180` (`treasury`: up to 8 thalers), `renderer.css:133-136` (stacked with negative margins) | the coin images overlap | one 52 px thaler and the count (the audit counts the stack as overlap) |
| B4 | `renderer.tsx:192-206` (`ul.bn__rivals`, above the market), `:197` (hand icon + count), `renderer.css:20` (auto-fit 14rem) | rivals first, in an auto-fit grid | one player table per player in the right column, own first; rival hands as a row of backs with the count |
| B5 | `renderer.tsx:266-278` (`.bn__hand`), `renderer.css:71-74` (overlapping fan, negative margin), `:155` (`--w` 4.2rem), `:156` (hand above the fields on phone) | an overlapping fan of 67×94 cards | a flat row of 113×159 in planting order, 10 px apart, wrapping; no overlap; the first card keeps its ring |
| B5b | `renderer.tsx:65` (`FACE`: no black-eyed bean) | the black-eyed bean keeps the older drawn card | the printed face (asset note) |
| B6 | `renderer.css:53` (`button.bn-pick:hover` lift only) | no preview | hover or focus on a bean shows a 200 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform` |
| B7 | `renderer.tsx:190` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/bohnanza/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** all 10 bean cards at 168×236 (twice the old 84×118, the same layout), including the black-eyed bean that was missing.

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy `OUT/bohnanza/bohnanza-*.png` → `games/bohnanza/src/art/` (replace); import `bohnanza-blackeye.png` beside `d_blue`… (`renderer.tsx:18-27`) instead of the 192 px icon (`:15`) | 9 faces at 84×118 (drawn at 113×159, soft), no black-eyed face | sharp faces at 113×159 (from 168×236), the black-eyed bean printed |

**تصمیم‌های لیدر (از §7 گزارش):**

- **Decided (leader, CP3 2026-11-29):** the step-0 tab question: shell item SH16 (§6.1) opens the tab that holds the expected action when it is the learner's move.

#### Cockroach Poker («سوسک پوکرباز») v2 (`cockroach-poker`)

منبع: `games/cockroach-poker/REPORT.md`.

##### 6.2 Code changes, file:line (`games/cockroach-poker/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| C1 | `renderer.tsx:92-98` (`section.crp__play`), `renderer.css:20-22`, `:67` (`.crp-card--art.crp-card--lg` 5.6rem × 7.3rem) | a centred column; the passed card 90×117 | the table centre in a left column (330 wide): the card 150×197, the claim bubble, who has looked |
| C2 | `renderer.tsx:76` (`order`: own seat last), `:106-130` (`ul.crp__players`), `:132-167` (`section.crp__me`, a separate block) | own penalties in the list, the hand below everything | one own table first in the right column: name, penalties, then the hand row |
| C3 | `renderer.tsx:114` (hand as a count), `:122-126` (stacks: `size="sm"` card + «×n» text), `renderer.css:27` (auto-fit 14rem), `:40-41`, `:69` (`.crp-card--art.crp-card--sm` 1.8rem) | penalty cards 29×38 with the count beside them | one table per player; each penalty stack one 114×149 card with a ×n badge on its corner (red at 3 or more); rival hands as backs with the count |
| C4 | `renderer.tsx:158-165` (`.crp__hand`), `renderer.css:49-50` (overlapping fan, negative margin), `:68` (`.crp-card--art.crp-card--md` 3.5rem), `:73-76` (phone overlap −0.75rem) | an overlapping fan of 56×74 cards | a flat row of 114×149, 8 px apart, wrapping; no overlap, the same size on phone |
| C5 | `renderer.css:52` (`.crp-pick:hover` raises it only) | no preview | hover or focus on a penalty or hand card shows a 200 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform` |
| C6 | `renderer.tsx:134-140` (`.crp__respond`), `:141-156` (claim picker, give button) | the answer and give controls sit above the hand | «راست می‌گوید», «دروغ می‌گوید» and «نگاه کن و رد کن» in the merged bar (`DockSlot`), as on the artboard |
| C7 | `renderer.tsx:90` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/cockroach-poker/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** the 8 creatures and the back at 200×262 (twice the old 100×131, the same layout).

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy `OUT/cockroach-poker/*.png` → `games/cockroach-poker/src/art/` (replace; same names, so `renderer.tsx:7-15` needs no change) | 100×131 art drawn at 114×149 | sharp at 114×149 (from 200×262) |

**تصمیم‌های لیدر (از §7 گزارش):**

- **Decided (leader, CP3 2026-11-29):** the step-0 tab question: shell item SH16 (§6.1) opens the tab that holds the expected action when it is the learner's move.

#### Coup («کودتا») v2 (`coup`)

منبع: `games/coup/REPORT.md`.

##### 6.2 Code changes, file:line (`games/coup/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| C1 | `renderer.css:95-96` (`.cp-card--md` img 4.6rem × 6.3rem, `.cp-card--sm` 2.6rem × 3.6rem), `:16` (`.cp__court` auto-fit 8.4rem) | influences 74 and 42 px wide (reference 114) | every influence 114×156 (aspect 102/140); opponents' boxes in a centred row, at least 260 wide |
| C2 | `renderer.tsx:103-108` (`.cp-center` only when `framed`) | tutorials show no court deck and no treasury | render the centre row in tutorials too: court deck (a back, 114×156, with the count) + treasury (coins, `50 − Σ coins`) |
| C3 | `renderer.tsx:86-93` (`.cp-claim`: a text banner with a 1.2rem thumb) | the action on the table is text only | the claimed character's card at 145×199 beside the text, in the centre row, as on the artboard |
| C4 | `renderer.tsx:155-183` (answers, actions, then the influences) | the own influences sit under the 7 action tiles | influences first (the own box), then the answers and actions; on desktop the actions and answers go to the merged top bar via `DockSlot` (the renderer imports none today, `:6`) |
| C5 | – (not rendered) | no revealed-influences bar | per character: its card (58 wide) + 3 pips, the revealed ones off, as on the artboard (no pip art exists; HTML stand-in) |
| C6 | `renderer.tsx:188-192` (`.cp-log` when `!framed`), `:102` (`TurnIndicator` when `!framed`) | repeat the shell's move log and status | removed once tutorials use the BGA frame |
| C7 | – (no hover handler on `.cp-card`) | no preview | hover or focus on a face-up influence shows a 240 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver and image load |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/coup/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** the 5 characters and the back at 230×316 (about 2.25× the old 102×140, the same layout).

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy `OUT/coup/*.png` → `games/coup/src/art/` (replace; same names, `renderer.tsx:7-12` unchanged) | 102×140 art drawn at 114×156 and 145×199 | sharp at every size |

**تصمیم‌های لیدر (از §7 گزارش):**

- **Decided (leader, CP3 2026-11-29):** the step-0 tab question: shell item SH16 (§6.1) opens the tab that holds the expected action when it is the learner's move.

#### The Crew (`crew-deep-sea`)

منبع: `games/crew-deep-sea/REPORT.md`.

##### 6.2 Code changes, file:line (`games/the-crew/src/`, shared with Planet Nine: every item is scoped to the deep-sea theme, `theme="sea"` / `.cw--sea`; leader, CP3)
| # | file:line | today | change |
| --- | --- | --- | --- |
| K1 | not rendered (`rules.ts:19` `mission`; task `difficulty` per task) | no mission strip | a 50 px strip on top: mission number, difficulty total, trick n of N, radio messages used |
| K2 | `renderer.tsx:101-116` (`section.cw-tasks`, one common list), `:107` (task art or text), `renderer.css:19-20`, `:80` (`.cw-task__img` 56px) | tasks 56 wide in a common strip | open tasks in a strip on top while drafting (our choice: the capture has no draft step); once owned, each task card (86×135) in its owner's row; the text-only conditions drawn on a task card frame |
| K3 | `renderer.tsx:118-129` (`ul.cw-crew` pills), `:123` (counts only when `!framed`), `renderer.css:35-36` | small pills in one centred row | one 402-wide row per player in BGA's corner order: tasks, communication zone (card 64 + radio token), name, the face-down hand with its count |
| K4 | `renderer.tsx:131-138` (`section.cw-trick`, a row in play order), `renderer.css:12` (`.cw-card--md` 2.9rem × 4.1rem), `:45-46` | trick cards 46×66 | the trick mat (≥422 wide): one fixed slot per seat, cards 96×151 |
| K5 | `renderer.tsx:140-158` (`section.cw-me`), `:142-151` (`.cw-hand`), `renderer.css:54-56` (overlapping row, negative margin), `:68` (phone: 2.45rem cards) | an overlapping row of 46×66 cards | a flat row of 96×151 under the table, 10 px apart, wrapping; no overlap; the same size on phone |
| K6 | not rendered (the view's `won[seat]` holds every finished trick) | no played-cards grid | the grid under the hand: 1–9 per suit plus submarines 1–4, played numbers dimmed |
| K7 | `renderer.css:74` (`.cw--sea .cw-card` sprite needs the theme ancestor), `:59-62` (`.cw-pick` lift only) | no preview | previews in a portal on `<body>` that carries the theme class (or uses the card image), 200 px for cards and 220 px for tasks, placed with `bgvPlaceLayer` |
| K8 | `renderer.tsx:98` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |
| K9 | `games/crew-deep-sea/src/renderer.tsx:27` (11 of 40 card faces), `:28` (4 task arts) | the other cards keep the BGA sprite; other tasks are text | the full deep-sea set (asset note) |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/crew-deep-sea/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** the full deck: 36 suit cards + 4 submarines (159×250, a new style that replaces the 11 old faces too), a card back, and task cards by condition and argument (`task-<cond>[-arg].png`, `task-card-<card>.png`; 255×400, Persian text). The artboards now use the back for every hand/deck back.

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy all `OUT/crew-deep-sea/*.png` → `games/crew-deep-sea/src/art/` (replace the 11 old faces); import them and give `cards` (`renderer.tsx:27`) all 40 cards + the back; build `task` (`:28`) from the condition and its argument (`task-card-<id>` for «win card X», `task-noColor-<suit>`, `task-moreThan-<a><b>`, `task-rocket-<n>`, `task-tricksExact-<n>`, the rest by name) | 11 faces, 4 task pictures, CSS backs | every card, back and task has art; all of it stays in the deep-sea theme (`.cw--sea`), so The Crew (C2) is untouched |

**تصمیم‌های لیدر (از §7 گزارش):**

- **Decided (leader, CP3 2026-11-29):** item 2: every K item is scoped to the deep-sea theme (`theme="sea"` / `.cw--sea`), so The Crew (Planet Nine, group C2) does not change. C2 owns the base game's layout.

#### For Sale («حراجی») v2 (`for-sale`)

منبع: `games/for-sale/REPORT.md`.

##### 6.2 Code changes, file:line (`games/for-sale/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| F1 | `renderer.tsx:158-165` (`.fs__market`), `renderer.css:21-22`, `:25`, `:32-33` (sprite svg 5.2rem), `:79-80` (`.fs-card--art` img 5rem × 7.75rem) | the offer row is centred under a text line; cards are 80×124 | the offer band, left-aligned, cards 100×155; the deck block on its right |
| F1b | `renderer.tsx:31` (`PROP_ART`, 12 of 30 values), `:48-58` (sprite fallback) | 18 values, including 25 at step 0, draw the older sprite at 86:120 | the full printed set (asset note) |
| F2 | `renderer.tsx:160` (`.fs__deck` text); `art/for-sale-property-back.png` is in the folder but not imported (`:8-27`) | the deck is a sentence | a deck card (the back, 100×155) with a «×N» badge; the phase and highest bid go to the status line |
| F3 | `renderer.tsx:144-156` (`ul.fs__players`, only when `!framed`), `:86` (`Coins`: one coin + total), `:151` (the bid as a number), `renderer.css:5` (auto-fit 8.5rem) | small pills in an auto-fit grid | one box per player, 3 per row, 109 tall: «X پیشنهاد N هزار» and the bid as 60 px coin icons |
| F4 | `renderer.tsx:185-211` (`.fs__me`), `renderer.css:49` (dashed divider), `:54`, `:80` (`.fs-card--sm` img 3.3rem) | own properties at 53×82 | the own band under the bid boxes; own properties 100×155; the stepper and pass in the merged bar once tutorials use `DockSlot` |
| F5 | `renderer.css:58` (`button.fs-sell:hover`, a ring only) | no preview | hover or focus on a property shows a 200 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform` |
| F6 | `renderer.tsx:142` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/for-sale/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** the 18 missing properties (01 02 04 06 07 09 10 14 15 16 18 19 20 22 23 25 28 30) and 9 cheques (03 04 05 07 08 10 11 13 15), all 100×155.

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy `OUT/for-sale/*.png` → `games/for-sale/src/art/`; import them beside `p3`… and complete the property and cheque maps; drop the `props.webp` sprite fallback; use the existing `for-sale-property-back.png` for the deck block (`renderer.tsx:160`) | 12 of 30 properties, 6 of 16 cheques; property 25 (on the table at step 0) is the old sprite | all 30 properties and 16 cheques printed |

**تصمیم‌های لیدر (از §7 گزارش):**

- **Decided (leader, CP3 2026-11-29):** the step-0 tab question: shell item SH16 (§6.1) opens the tab that holds the expected action when it is the learner's move.

#### Hanabi («هانابی») v2 (`hanabi`)

منبع: `games/hanabi/REPORT.md`.

##### 6.2 Code changes, file:line (`games/hanabi/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| H1 | `renderer.tsx:139-147` (`.hb-stack`: burst + number), `renderer.css:14` | each pile is a small tile showing its number | each pile shows its top card as a `Firework` card, 81×232 (72×206 at ≤1599); an empty pile is a dashed slot |
| H2 | `renderer.css:23` (`.hb-card--md{2.2rem×4.4rem}`), `:46` (`.hb-mine{3.6rem}`), `:77` (art `object-fit: contain`) | hand cards are 35 px wide | teammates' and own cards 81×232 (72×206 at ≤1599); the 93×244 face art fills the card (it has a 6 px transparent margin, so inset −6 px) |
| H3 | `renderer.tsx:115` (`others` in seat-index order), `:157-181` (the `.hb__team` list) | teammates in a list | seats clockwise from you (`(me + i) % n`); cross layout: 1 teammate on top; 2 left and right; 3 left, top, right; 4 left, two on top, right (leader, CP1); side hands rotated 90°, tops outward, name tag horizontal |
| H4 | `renderer.tsx:133` (`دسته: n`, text in `.hb__tokens`) | the deck is a count in the token row | the deck is a card back, 81×232, left of the piles, with the count on it (BGA) |
| H5 | `renderer.tsx:12` (`fuse` = `hanabi-fuse-1.png`, the 600×312 mistakes-board picture, used as a 1.3 rem fuse icon), `renderer.css:10` | the board picture is shrunk to an icon; tokens are 1.3 rem | fuses use `fuse.webp`. The board picture (600×312; 494×257 at ≤1599) becomes the piles' background, 40 px below their top, with the «خطا n از ۳» chip at its bottom right. Clue tokens 44 px (40 at ≤1599) in the top-right box. |
| H6 | `renderer.css:39` (`.hb-know{0.55rem}`) | what a teammate knows is 8.8 px text | 12.5 px, bold, on a dark chip under the card (on the card for side hands) |
| H7 | `renderer.tsx:206` (`.hb__discard`: a flat row of small cards) | discards in a row under everything | a box bottom left (400 / 329 px): one line per colour with the discarded numbers (BGA's grid), «تنظیمات نمایش» in its header |
| H8 | – | no preview | hover or focus on a card shows it at 150 px, upright, in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`, `bgvPlaceLayer`); reset `translate` and `transform`; re-place on ResizeObserver and image load. On touch, a tap shows it in a sheet. |
| H9 | `renderer.tsx:127` (`TurnIndicator` when `!framed`), `:137` (score) | repeats the shell's status | hidden (the merged bar carries the status); the team score moves into the clue box |
| H10 | `renderer.tsx:174-178` (`.hb-clues` under the chosen teammate) | the clue buttons sit under the teammate's hand | the colour and number buttons go into the merged top bar's `BarSlot` (leader, CP1); on phone a 5-column grid with 44 px targets |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/hanabi/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** 5 faces: blue 4, blue 5, green 2, white 3, yellow 3 (93×244, like the existing set). The fuse boards (0/2/3 misfires) are deferred: keep the static board (leader).

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy `OUT/hanabi/hanabi-{b4,b5,g2,w3,y3}.png` → `games/hanabi/src/art/`; import them beside `d_b1`… (`renderer.tsx:14-34`) and add them to `FACE` (`:48`) | 20 of 25 faces; the other 5 draw the numeral on the sprite | all 25 cards use a printed face; the sprite fallback stays only as a safety net |

#### High Society («طبقه اشرافی») v2 (`high-society`)

منبع: `games/high-society/REPORT.md`.

##### 6.2 Code changes, file:line (`games/high-society/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| H1 | `renderer.tsx:100-110` (`section.hs__stage`: lamps, card, terms, deck in one centred column), `renderer.css:6-7`, `:21`, `:32` (stage card 8rem × 11rem at ≥900) | a centred column; the card 128×176 | the offer band: card 134×176 left (never below the live 128×176), the red-card counter and terms beside it, the deck block on the right |
| H2 | `renderer.tsx:108` (`.hs__deck`, a counter line) | no deck card; no back art in `art/` | a deck card (the back) with the count; the back art is on the asset note |
| H3 | `renderer.tsx:118-140` (`ul.hs__players`), `:135` (bid notes `size="sm"`), `:136` (won cards `size="sm"`), `renderer.css:22` (`.hs-card--sm` 2.6rem × 3.5rem), `:37`, `:40` (auto-fit 12rem), `:86` (`.hs-note--img.hs-note--sm` 2.2rem) | won cards 42×56 and bid notes 35×24 in auto-fit boxes | one box per player, 3 per row: the name line, then the bid (notes 92×64) and the won cards (100×132) side by side |
| H4 | `renderer.tsx:142-159` (`.hs__me`, `.hs__fan`), `renderer.css:60-62`, `:85` (notes 3.6rem), `:92-93` (`nowrap` + negative margin: the notes overlap by 14/66), `:97-99` (phone grid at 3rem) | an overlapping row of 58 px notes | a flat strip of 92×64 notes with a 10 px gap that wraps; no overlap; the same size on phone |
| H4b | `renderer.tsx:40` (`money-6`, `money-12` not delivered) | drawn CSS notes | the printed notes (asset note) |
| H5 | `renderer.css:64-66` (`.hs-pick` lift and ring only) | no preview | hover or focus on a status card (on auction or won) shows a 240 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform` |
| H6 | `renderer.tsx:92` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/high-society/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** the card back, money 6 and 12, and the full money set at 132×92 (twice the old 66×46); all status cards redrawn. Luxury 2 and 4 are still missing.

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy `OUT/high-society/*.png` → `games/high-society/src/art/gc/` (the glob at `renderer.tsx:7` picks them up); remove the CSS-banknote fallback note at `:40`; draw the deck with `high-society-back.png` | money 6/12 drawn in CSS; 66×46 money drawn at 92×64; CSS deck back | every banknote printed and sharp, the deck a real back |

**تصمیم‌های لیدر (از §7 گزارش):**

- **Decided (leader, CP3 2026-11-29):** the step-0 tab question: shell item SH16 (§6.1) opens the tab that holds the expected action when it is the learner's move.

#### Jaipur («جایپور») v2 (`jaipur`)

منبع: `games/jaipur/REPORT.md`.

##### 6.2 Code changes, file:line (`games/jaipur/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| J1 | `renderer.css:84-86` (`.jp-card--md` 4.2rem; 5.9rem from 900 px), `:106-107` (deck 4.2rem / 5.9rem), `:108-115` (≤600 px: 3.6rem), `:73` (`.jp-coin` 2rem), `:23` (bonus coin 1.6rem) | cards 94 px wide on desktop, coins 32 (BGA 124 and 78) | card pictures 124×172 at every size except the 390 market and opponent rows (66×92, one fixed row); coins 78 (60 below 600 px); the board order of BGA: tokens \| deck \| opponent / market / own (LTR), tokens under the trading area at 1599 and below |
| J2 | `renderer.tsx:140` (`.jp-stall__hand` as `<i>`), `renderer.css:33` (0.95rem × 1.35rem stripes) | the opponent's hand is a row of small stripes | one back per card at 124×172 drawn with the existing art `art/gc/jaipur-back.png` (already imported as `deckBack`, `renderer.tsx:8`) |
| J3 | `renderer.css:51` and `:103` (hand fan margins), `:49` (`.jp__hand --w`) | the hand overlaps | every card free, wrapping; 7 cards fit in two rows at worst |
| J4 | `renderer.tsx:141` (`.jp-stall__herd`), `:180-189` (`.jp__herd`), `renderer.css:16` (`.jp-card--sm` 1.6rem × 2.1rem) | herds are a 26 px camel icon with ×n | the herd as a camel card 124×172 with a count badge, on the right of the hand row (BGA paddock) |
| **J5** discard pile (owner, 2026-11-30; rules: SC rulebook p.3 «Défausse», p.5 sold cards go face up on the discard; `RULES.md` S9, A13, E4) | see D1–D8 below | the game keeps no discard pile: sold cards vanish (`rules.ts:212-220`) | sold cards go face up on a discard pile beside the deck, as on BGA; the top card shows with a count |
| J5 D1 state | `rules.ts:23-40` (`JaipurState`) | no discard | add `discard: Good[]` (oldest first, top = last) |
| J5 D2 round reset | `rules.ts:89-102` (`newRound`), called from `:125` (`endRound`) and `:135` (setup) | – | `s.discard = [];` with the other per-round fields |
| J5 D3 tutorial seed | `rules.ts:138-151` (`options.deal === 'tutorial'`) | the tutorial's tokens show 22 goods already sold, but nothing is in a discard | seed `s.discard` with the sold cards so the pile matches the tokens: diamond 5, gold 5, silver 3, cloth 3, spice 2, leather 4 (counted from `TOKENS` minus the tokens left at `:142`); order them so the top is a plausible last sale (for example the 3 silver last). The tutorial keeps the whole deck that `newRound` dealt (`:90-95`), so seeding alone would put more than 55 cards in play: also remove those 22 cards from `s.deck` (as far as it holds them) after the fixed top is set (`:148-150`; the 6 fixed top cards stay on top). The script never reads the deck size (only `refill`, `:104`, and the shared counter, `:282`), so the steps still work with the shorter deck. |
| J5 D4 sell | `rules.ts:212-220` (`case 'sell'`) | `hand.splice(…)` drops the cards | after the splice loop: `s.discard.push(...Array<Good>(a.count).fill(a.good));`. Exchange and take don't touch it. The timeout auto-sell (`onTimeout`, `:258-268`) calls `jaipurModule.apply` with a normal sell action (`:266`), so it goes through this case and needs no change. |
| J5 D5 view | `rules.ts:42-60` (`JaipurView`), `:230-238` (`project`) | `deckCount` only | add `discardTop: Good \| null` and `discardCount: number` (public to both players and spectators: the pile is face up). Old saved states: read `s.discard ?? []` in `project` and in D4 (`(s.discard ??= []).push(…)`), so games already in progress keep working; the state is plain JSON (only the action has a zod schema, `:66-70`, unchanged). Replay (`packages/game-engine/src/index.ts:189-200`) re-runs seed + inputs, so it needs no change. Tests: add a discard check to the sell test, `packages/game-engine/test/jaipur.test.ts:50-56`. |
| J5 D6 zone | `renderer.tsx:154` (`.jp__deck` alone, inside `.jp__market`), `renderer.css:105-107` and `:113-114` (deck rules) | deck only | a `.jp__discard` zone just before `.jp__deck` (`data-flip-anchor="discard"`): `<GoodCard c={view.discardTop} />` at the card size (124×172; 100 on phone) with a count badge (`fa(view.discardCount)`), label «دورریخته»; when empty, a dashed slot of the same size, so the deck doesn't jump. The optimistic view for a queued sell (`renderer.tsx:52`, `{ ...v, hand: without(…) }`) must also set `discardTop: q.good` and `discardCount: v.discardCount + q.count`, or the sold cards fly to a stale pile. Sold hand cards fly there: `renderer.tsx:176` `exit="tokens"` → `exit="discard"` (the comment at `:105-106` changes with it). Layout: discard above the deck in the middle column, as on the artboards and BGA (`#discard_container` above `#deck`). |
| J5 D8 rules text | `definition.ts:37` (`rulesFa`, the sell line) | the player rules don't mention a discard | add one sentence after it: «کارت‌های فروخته رو به بالا روی دورریخته می‌روند.» (the word «دورریخته» is what the site already uses, for example «آخرین کارت دورریخته» in another renderer) |
| J5 D7 hover | J8's portal | – | the discard's top card gets the same 220 px preview as market and hand cards (caption «دورریخته: <good>، n کارت»); the proof's artboard does this (`data-zoom` on the discard). |
| J6 | `renderer.tsx:129-134` (bonus stacks 3, 4, 5 only) | no camel bonus token | the camel token (5) beside the bonus piles, art `art/gc/jaipur-t-camel_bonus-5.png` (exists) |
| J7 | `renderer.tsx:158-165` (`.jp__last` when `!framed`), `:112` (`TurnIndicator` when `!framed`) | repeat the shell's move log and status | removed once tutorials use the BGA frame |
| J8 | `renderer.css:40-43` (`.jp-pick` pick lift only) | no preview | hover or focus on a market or hand card shows a 220 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver and image load |
| J9 | `renderer.tsx:190-201` (`.jp__actions` inline) | the action row sits over the own hand | in the merged top bar (`DockSlot`, not imported today: `:6`), as on the artboard |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/jaipur/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** every goods token value, the bonus token faces (3/4/5), and the board picture (1275×861, BGA's board size). The artboards now draw the block on the board picture at ≥1600, keeping its 1275:861 ratio (1532×1035 at 1920 and 2560; BGA's board is 1275×861); below 1600 and on phone the block keeps the CSS frame, because the picture would stretch.

| # | copy and code | today | after |
| --- | --- | --- | --- |
| A1 | copy `OUT/jaipur/jaipur-t-*.png` → `games/jaipur/src/art/gc/` (the glob at `renderer.tsx:15` picks them up by name) | only the top token of each stack has art | every token value has art; a stack can show its real top token after every sale |
| A2 | copy `OUT/jaipur/jaipur-board.png` → `games/jaipur/src/art/`; use it as the background of `.jp__carpet` (`renderer.tsx:148`) at ≥1600, at least 1275×861 | CSS stripes and colours | the board picture as on BGA |
| A3 | discard pile (J5): **no new art.** The top card uses the existing good faces (`ART[c]`, `GoodCard`); the empty slot is CSS | – | – |

**تصمیم‌های لیدر (از §7 گزارش):**

- **Decided (owner, 2026-11-30), replacing item 1 below:** Jaipur gets its discard pile, as on BGA. Artboards rebuilt with it (above the deck, top card face up + count), code items J5 D1–D8, rules `RULES.md` S9/A13/E4 (patched copy `cp3/games/jaipur/RULES.md`; the repo mirror `design/games/group-c/jaipur/RULES.md` takes it as is), live proof with an empty placeholder slot (§3).

#### Lost Cities («شهرهای گمشده») v2 (`lost-cities`)

منبع: `games/lost-cities/REPORT.md`.

##### 6.2 Code changes, file:line (`games/lost-cities/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| L1 | `renderer.css:13` (`.lc-card--md` 3.6rem × 5.2rem), `:47` (`.lc__hand --w:3.6rem`), `:50` (hand fan margin), `:76-79` (pile `calc(3.6rem + 0.4rem)`), `:80-84` (≤600 px shrinks to 2.9rem) | hand and pile cards are 58 px wide (BGA 113); the hand overlaps | cards 116×181 (aspect 113/176) at every size; the hand free and wrapping, never overlapped; pile 124 × 189 with the whole top card |
| L2 | `renderer.css:14` (`.lc-card--sm` 2.9rem × 2.1rem), `:28` (overlap `-0.85rem`), `:67` (art `inset-block-start: -3%`) | expedition cards are 46×34 strips | expedition cards 116 wide; all but the top card shown as a 30 px strip (20 px below 600 px), the top card whole. Either render strips, or overlap with `data-overlap-ok`. |
| L3 | `renderer.tsx:82-107` (`.lc__board`, one `.lc-col` per colour, each its own 3-row grid: `renderer.css:23-25`), `:109-117` (`.lc__deckrow` after the board) | each column sizes its own rows, so the piles don't line up once the columns differ; the deck sits under the board | one block (LTR): the deck left of the pile row, 5 columns of 148, rows shared by all columns (one grid, or subgrid as in the proof); render the deck inside the block |
| L4 | `renderer.tsx:89` (opponent's score before the cards), `:102` (own score after the cards) | the score chip sits on the far side of each column | the chip on the board side, as on the artboard |
| L5 | `renderer.tsx:115` (`.lc__last` when `!framed`) | repeats the shell's move log | removed once tutorials use the BGA frame |
| L6 | `renderer.tsx:70` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |
| L7 | `renderer.css:52-54` (`.lc-pick` hover / pick lift only) | no preview | hover or focus on a hand, pile or expedition card shows a 200 px preview of the whole card in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/lost-cities/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** nothing in this batch: the sprite already covers every card.

**تصمیم‌های لیدر (از §7 گزارش):**

- **Decided (leader, CP3 2026-11-29):** items 1 and 2: the pile row is the audited board; the proof keeps the live fan order, and BGA's direction (the oldest card whole next to the board) is code item L2.

#### Love Letter («نامه عاشقانه») v2 (`love-letter`)

منبع: `games/love-letter/REPORT.md`.

##### 6.2 Code changes, file:line (`games/love-letter/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| LL1 | `renderer.css:63-64` (`.ll-card--md` 7.5rem, `.ll-card--sm` 3.2rem), `:17` (`.ll-deck` 3.6rem × 5rem), `:66` (`.ll-deck__back` 3.2rem) | deck and face-up cards 51 px wide (BGA 143 and 80) | hand 116×156, discards and face-up cards 81×109, deck 145×195 (aspect 139/187) |
| LL2 | `renderer.tsx:105-129` (`ul.ll__players`, own box inside it), `:154-162` (`.ll__hand` after the table) | the own box sits in the top list with the opponents; the hand is a separate row under the table | BGA order: opponents' boxes in a row on top, the centre row, then the own box holding the hand and the discards |
| LL3 | `renderer.tsx:111-126` (`li.ll-pl`: head + discards only) | no face-down hand card in an opponent's box | one back per card in hand (`view.handCounts`, already in the view: `rules.ts:47`), 116×156, art `art/gc/love-letter-back.png` |
| LL4 | `renderer.tsx:131-136` (`.ll__table`: deck + face-up only) | no set-aside back and no last-played card | centre row = set-aside back (67×91; needs a flag in `LoveLetterView`, `rules.ts:44-61`, since the card itself is secret) + deck + the last played card at 145×195 (from `view.discards` / `view.log`) |
| LL5 | – (not rendered) | no «cards not revealed» bar | the 16 number tokens under the table, the seen ones faded (from the face-up cards, all discards and the own hand); the artboard draws them as HTML tokens, as no token art exists |
| LL6 | `renderer.tsx:164` (`.ll__log` when `!framed`), `:97` (`TurnIndicator` when `!framed`) | repeat the shell's move log and status | removed once tutorials use the BGA frame |
| LL7 | `renderer.css:41` (`button.ll-card:hover` lift only) | no preview | hover or focus on a hand, face-up or discard card shows a 240 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver and image load |
| LL8 | `renderer.tsx:144-152` (`.ll__guess` inline) | the Guard's guess picker sits under the hand | in the merged top bar (`DockSlot`), as on the artboard; 44 px targets on phone |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/love-letter/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** nothing in this batch: the role cards and back are complete. The «cards not revealed» tokens stay HTML (leader OK).

**تصمیم‌های لیدر (از §7 گزارش):**

- **Decided (leader, CP3 2026-11-29):** the step-0 tab question: shell item SH16 (§6.1) opens the tab that holds the expected action when it is the learner's move.

#### No Thanks! («نه مرسی») v2 (`no-thanks`)

منبع: `games/no-thanks/REPORT.md`.

##### 6.2 Code changes, file:line (`games/no-thanks/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| N1 | `renderer.css:13` (`.nt-card--big` 9rem × 12.5rem), `:17` (`.nt-card--empty`), `:5` (`.nt-deck` 4.6rem × 6.6rem) | the card up for grabs 144×200, the deck 74×106 | the card up for grabs 150×228 and the deck 102×155 (aspect 118/179), side by side in the offer band |
| N2 | `renderer.css:26` (`.nt__players` auto-fit 16rem) | boxes as many per row as fit | one box per player, 3 per row on desktop (For Sale), one per row on phone |
| N3 | `renderer.css:40` (`.nt-card--small` 2.2rem × 3rem), `:39` (run overlap `-0.9rem`) | run cards 35×48, overlapped | run cards 102×155, each free (gap 6, runs 18 apart) |
| N4 | `renderer.tsx:102` (run card: `gc(c)` picture if one exists, else a hue gradient with the number) | only 6, 25, 26 and 27 have picture files (`art/gc/`), so most run cards are coloured tiles | draw every card from the sprite `art/cards.webp`, as the card up for grabs already does (`cardArt`, `renderer.tsx:13`, `:63`) |
| N5 | `renderer.tsx:112` (`.nt__last` when `!framed`), `:49` (`TurnIndicator` when `!framed`) | repeat the shell's move log and status | removed once tutorials use the BGA frame |
| N6 | – (no hover handler on `.nt-card`) | no preview | hover or focus on the card up for grabs or a run card shows a 240 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver |
| N7 | `renderer.tsx:62-71` (the card with its chips only) | no line about the offer | the artboard's offer text beside the card («۲۱ با ۳ ژتون»: what taking or refusing means), optional |

##### 6.3 Assets delivered (owner's second GPT batch, 2026-11-29; `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/no-thanks/`, naming in «OUT/SOURCES.md» (فایل کارگاه طراحی؛ در این زیپ نیست))
- **Delivered:** nothing in this batch: the sprite already covers every card.

### گروه ج۲

#### Point Salad («بازار سبزی») v2 (`point-salad`)

منبع: `games/point-salad/REPORT.md`.

##### 6.2 Code changes, file:line (`games/point-salad/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:107-160` (`.ps` children: market, bar, players), `:92` (own seat first), `renderer.css:2` (`.ps` one centred column) | market on top, players under it, own first | desktop = BGA: player column (own area at the bottom) at the inline-start + the market column at its right (LTR) |
| P2 | `renderer.tsx:107-132` (`.ps__market`), `:142` (`.ps__bar`), `renderer.css:8`, `:13` and `:18` (empty pile / slot 4.2rem), `:57` (`.ps-vegcard{inline-size:4.2rem}`), `:60-64` (phone 3.3rem) | market cards 67×91 (smaller than BGA's 100×140) | market cards 120×163 (108 below 1800, 140 at ≥2400) in a panel; the take bar under it |
| P3 | `renderer.tsx:150-157` (`.ps-pl__rules`), `renderer.css:21` (`.ps-rule` min 5.5rem × 3.4rem token), `:42` | point cards as small token boxes | point cards at the card size (120×163), aspect 112/152, points badge on the corner, Persian caption under each |
| P4 | `renderer.tsx:149` (`.ps-pl__veg`), `:20` (`VegIcon` inline size 1.2rem), `renderer.css:31` (auto-fit 16rem), `:33`, `:36`, `:39` | veggie counts as 19 px icons; areas in auto-fit columns | one full-width area per player; the veggie row as 6 cascading piles of veggie cards (BGA), count under each |
| P5 | none (no preview) | – | hover/focus on a market veggie or a point card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`) at 300 px, `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| P6 | `renderer.tsx:98` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


##### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/point-salad/*` (114 files: 114 × 224×304) into `games/point-salad/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § point-salad |
| A2 | renderer | Point cards: `point-salad-rule-${String(id).padStart(3,'0')}.png` by engine id from `rules.ts` (CARDS, 0–107, 224×304); the six named `point-salad-<veg>-rule-NN.png` keep today's display conditions. Veggie side: `point-salad-cabbage|carrot|lettuce|onion|pepper|tomato.png` (224×304, REDO-2), same names. |
| A3 | REDO-2 (2026-11-29) | `point-salad-rule-054..059` (the «set» card) re-typeset to fit; the artboard now uses `rule-054` (no HTML fallback). Copy them and the 6 veggie faces too (same names). |

The artboards («../../../artboards/project/point-salad/» (فایل کارگاه طراحی؛ در این زیپ نیست)) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

#### Scout («اسکات») v2 (`scout`)

منبع: `games/scout/REPORT.md`.

##### 6.2 Code changes, file:line (`games/scout/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:77-169` (`.sc` children order), `renderer.css:3-7` | circus backdrop; round line, players, ring, hand, log in one centred column | desktop = compass grid, 2 columns LTR: opponents in the corners, middle row round box + show mat, you bottom-right, hand strip full width under it (JSX order or the proof's grid); page background, no backdrop |
| P2 | `renderer.tsx:87-98` (`ul.sc__players`, `li.sc-pl`), `renderer.css:19-27` | one auto-fit row of small pills (`minmax(14rem, 1fr)`) | one seat area per player (560 at 1920): name bar + score, tiles for hand count, won cards, chips, «د+ن»; opponent hand back once the art exists |
| P3 | `renderer.tsx:85` (`.sc__round`), `:165-168` (`.sc__log`), `renderer.css:8`, `:48-49` | a 0.82rem line; the score table under the hand | the round book (520): «دست n از m», starter, the score sheet, the three show-strength rules |
| P4 | `renderer.tsx:100-118` (`.sc__ring`, `.sc__show`), `renderer.css:29-36` (elliptical candy ring) | an ellipse with 54 px cards | the show mat (≥ 500) beside the round book: owner, the cards 112×162 (96 / 136), «دیدبانی» on the two end cards |
| P5 | `renderer.tsx:128-163` (`.sc__me`), `renderer.css:12` (`.sc-card--md{3.4rem}` = 54×78), `:42`, `:72-77`, `:86-87`, `:100-101`, `:106-107`, `:114-120` | hand cards 54×78 in one row that overlaps (`margin-inline-start` down to −60 %) and only wraps on phones | hand strip full width; cards 112×162 (96 below 1800, 136 at ≥2400), wrap, order kept, never overlap; phone 4 per row (≈77), tablet 104 |
| P6 | `renderer.css:15-17`, `:96-98`, `:111` (`.sc-card--ph` numbers 1.2rem / 0.75rem) | numbers sized for a 54 px card | numbers scale with the card (top ≈ 0.4 × width, bottom ≈ 0.22 ×) |
| P7 | none (no preview) | – | hover/focus on a hand or show card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`), `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| P8 | `renderer.tsx:84` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |
| P9 | `renderer.tsx:133-134` (orientation previews, `aria-label` only) | the two preview rows have no visible caption | a visible caption «همین‌طور» / «برگردانده» over each preview (the proof shows the `aria-label` with `::before`) |


##### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/scout/*` (96 files: 91 × 280×404, 5 × 144×144) into `games/scout/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § scout |
| A2 | renderer | All 45 pairs in both orientations: `scout-<lo>-<hi>-up<top>.png` (280×404), the back `scout-back.png` (280×404) and the denominations `scout-score-1|2|5|10|20.png` (144×144, now with their values). The renderer's number-card placeholder (`renderer.tsx:17-20`) can go. Note: the faces print the bottom number upside down as on the physical card (the earlier HTML drew it upright with ⇅). |

The artboards («../../../artboards/project/scout/» (فایل کارگاه طراحی؛ در این زیپ نیست)) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

#### Sea Salt & Paper («کاغذ و دریا») v2 (`sea-salt-paper`)

منبع: `games/sea-salt-paper/REPORT.md`.

##### 6.2 Code changes, file:line (`games/sea-salt-paper/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:107-195` (`.sp2` children: round, players, sea, choice, me, log), `renderer.css:2` (`.sp2` one centred column) | round line, players, piles, choice, hand, all stacked and centred | desktop = BGA block: table centre in a `max-content` column at the inline-start (LTR), the players column right of it (hand first, then one table per player); 2560: tables side by side |
| P2 | `renderer.tsx:130-147` (`.sp2__sea`), `renderer.css:12` (`.sp2-card--md` 3.4×4.6rem), `:60` and `:79` (4.4rem), `:31` (`.sp2-deck, .sp2-pile`), `:33` (`.sp2-deck__back` 3.4×4.6rem) | pile and hand cards ≈70×98 (smaller than BGA's 149×208) | every card 160×223 (150 below 1800 and at ≥2400), aspect 149/208; piles in one row with the count under each |
| P3 | `renderer.tsx:150-163` (`.sp2__choice`), `renderer.css:37` | the drawn cards in a centred strip | the pick row under the piles (BGA), gold ring, cards 160 |
| P4 | `renderer.tsx:166-189` (`.sp2__me`, `.sp2__hand`), `renderer.css:39`, `:42` | hand centred under a dashed line | own table at the top of the players column: name strip, hand row (wraps), then the duos row |
| P5 | `renderer.tsx:119-127` (`.sp2__players`, `.sp2-pl__head`, `.sp2-pl__played`), `renderer.css:13` (`.sp2-card--sm` 1.6×2.1rem), `:18` (auto-fit 14rem), `:19`, `:26-27`, `:61` | players in auto-fit columns; played duos 26×34 | one table per player, own first; duos full size (160) on a blue row; opponent hand as card backs with the count |
| P6 | none (no preview) | – | hover/focus on a hand, pile, pick or played card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`) at 300 px, `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| P7 | `renderer.tsx:106` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


##### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/sea-salt-paper/*` (55 files: 55 × 298×416) into `games/sea-salt-paper/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § sea-salt-paper |
| A2 | renderer | Same 00–54 slot convention as today (`sea-salt-paper-NN.png`, now 298×416); the live game maps its card instances to slots by kind and colour (SOURCES.md). All 55 slots exist, so the renderer can drop any face fallback. |

The artboards («../../../artboards/project/sea-salt-paper/» (فایل کارگاه طراحی؛ در این زیپ نیست)) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

#### Sealed Bids («مزایده سربسته») v2 (`sealed-bids`)

منبع: `games/sealed-bids/REPORT.md`.

##### 6.2 Code changes, file:line (`games/sealed-bids/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| S1 | `renderer.tsx:51-64` (`.sb-prizes`, `framed &&`), `:66-76` (`.sb-seats`, `framed &&`), `renderer.css:16`, `:43-49` | the plaque strip and envelope row exist only in a frame; plaques 5.5rem (current 10rem), centred | render both in the tutorial too (option A: one frame); band = the five plaques 160×79 (192 at ≥2400), done ones greyed with the winner, current ringed, **round 1 at the right** |
| S2 | `renderer.tsx:41-49` (`.sb__round`), `renderer.css:4-6` | a space-between line: «دور n از ۵» + «جایزه n» 1.25rem | the this-round box (300) at the band's end: prize big, sealed envelopes so far, «n از m پیشنهاد مهر شد» |
| S3 | `renderer.tsx:77-93` (`.table-wrap > table.table`), `:84` (own row by inline weight) | a score table | one bid box per player, 3 per row, RTL (`li.sb-box--me` for your own): name, score, revealed chips per past round (60, winner ★), this round's envelope or «در فکر…», tokens still in hand |
| S4 | `renderer.tsx:96-102` (`.sb-reveal`), `:103-122` (`details.sb__history`), `renderer.css:13` (`.sb-chip__img{3.75rem}`), `:23` | the last round's chips without names, then a history table | the revealed chips go into each player's bid box (S3); the history table stays as the round sheet |
| S5 | `renderer.tsx:124-141` (`ActionBar`, `Hand`, `.sb-tok`), `renderer.css:13`, `:14` | tokens 60 px in the generic action bar | your token row under the boxes: tokens 88 (96 at ≥2400), 1 at the right, spent ones greyed with their round |
| S6 | none (no preview) | – | hover/focus on a plaque, chip or token: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`), `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| S7 | `renderer.tsx:48` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


##### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/sealed-bids/*` (10 files: 5 × 144×144, 5 × 320×158) into `games/sealed-bids/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § sealed-bids |
| A2 | renderer | Bid chips `sealed-bids-bid-1..5.png` (144×144) and prize plaques `sealed-bids-round-1..5.png` (320×158), 2× the earlier files; same names. `sealed-bids-envelope.png` unchanged. |

The artboards («../../../artboards/project/sealed-bids/» (فایل کارگاه طراحی؛ در این زیپ نیست)) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

#### Set («ست») v2 (`set`)

منبع: `games/set/REPORT.md`.

##### 6.2 Code changes, file:line (`games/set/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| T1 | `renderer.tsx:75-152` (`.set` children order), `renderer.css:2` | one centred column: status, board, claim bar, players under it | desktop = Point Salad block: found sets per player (left, own last) \| the market column (right) |
| T2 | `renderer.tsx:108-119` (`.set__board`), `renderer.css:14-17` (4 columns, `min(100%, 34rem)`), `:19-22` (`.set-card`) | 4 × 3 grid capped at 34rem: cards ≈ 125 wide at most | 3 × 4 grid, cards 150×186 (116 below 1800, 176 at ≥2400), fixed per tier; phone 3 per row (≈99) |
| T3 | `renderer.tsx:92-104` (`.set__status`, `.set__deck`, `:101` deck stack when not framed), `:121-135` (`.set__count`, `.set__bar`), `renderer.css:5-8`, `:32-34` (`.set__bar` sticky at the bottom) | status line above, a sticky claim bar below | one market box: header (on the table, deck art + count), grid, count + «ست!» + «پاک کردن» + the rule; not sticky |
| T4 | `renderer.tsx:137-151` (`.set__players`, `section.set-seat`), `:147` (flat tray), `renderer.css:36-46` (`auto-fill minmax(150px)`, `.set-mini{1.4rem}`) | small boxes in an auto-fill grid; found cards 22 px wide in one flat row | one area per player stacked, own last; each found set a group of 3 cards 114×141 (132 at ≥2400) |
| T5 | none (no preview) | – | hover/focus on a table or found card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`), `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| T6 | `renderer.tsx:93-99` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


##### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/set/*` (81 files: 81 × 264×324) into `games/set/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § set |
| A2 | renderer | All 81 cards `set-00.png` … `set-80.png` (264×324), the site's own count / shape / colour / shading order. Today only 16 faces exist; the renderer can use images for every card. |

The artboards («../../../artboards/project/set/» (فایل کارگاه طراحی؛ در این زیپ نیست)) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

#### 6 nimmt! («گاو شش») v2 (`six-nimmt`)

منبع: `games/six-nimmt/REPORT.md`.

##### 6.2 Code changes, file:line (`games/six-nimmt/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:78-128` (`.sn` children: scores, rows, reveal, hand, meta), `renderer.css:2` (`.sn` one centred column) | score pills, rows, reveal, hand, all stacked and centred | desktop = BGA: row board in a `max-content` column at the inline-start (LTR), hand + «this turn» + reveal in the column right of it (JSX order or the proof's grid) |
| P2 | `renderer.css:12-13` (`.sn__rows`, `.sn-row`), `:19` (`.sn-slot` 2.6×3.6rem), `:32` (`.sn-card--small` 2.6×3.6rem), `:63` (phone 2.1×3rem) | row cards ≈42×58 (smaller than BGA's 66×102) | row cards 92×142 (80 below 1800, 112 at ≥2400), aspect 66/102; board on the felt with 8 px gaps |
| P3 | `renderer.tsx:96-97` (`.sn-slot--danger`, `.sn-row__heads`), `renderer.css:17` (`margin-inline-start:auto`) | the bull total trails the row after the red slot | the total sits on the red 6th slot (bottom), as on the artboard and BGA's bull slot |
| P4 | `renderer.tsx:120-126` (`.sn__hand`), `renderer.css:50`, `:52`, `:103` (`margin-inline-start:min(-1rem,…)` fan), `:55` | hand 67×93 in one overlapping fan | hand 104×161 (92 / 124), side by side, wraps; panel on the felt with the seat ring, right of the rows; phone 4 per row |
| P5 | `renderer.tsx:78-86` (`.sn__scores`), `:108-116` (`.sn__reveal`), `renderer.css:4`, `:41`, `:44` (taken cards 24×34) | score pills and revealed cards centred | «this turn» panel under the hand (who has chosen, then the revealed cards in order); taken cards ≥ 48 px |
| P6 | none (no preview) | – | hover/focus on a row, hand or revealed card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`) at 300 px, `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| P7 | `renderer.tsx:76` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


##### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/six-nimmt/*` (109 files: 109 × 264×408) into `games/six-nimmt/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § six-nimmt |
| A2 | renderer | Replace the sprite (`art/cards.webp`, 66×102 cells) with one image per card, `six-nimmt-${String(n).padStart(3,'0')}.png` for 1–104 (264×408). The face prints the bull count; keep the extra bull badge on phone only. |

The artboards («../../../artboards/project/six-nimmt/» (فایل کارگاه طراحی؛ در این زیپ نیست)) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

#### Skull («جمجمه») v2 (`skull`)

منبع: `games/skull/REPORT.md`.

##### 6.2 Code changes, file:line (`games/skull/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| K1 | `renderer.tsx:101` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |
| K2 | `renderer.tsx:107-149` (`ul.sk-mats`, own mat last by `order` `:79`), `renderer.css:2-4` | one centred wrapping row of all mats (yours last), banner above them | opponents' boxes on top, banner in the middle, your mat + discs + bid strip at the bottom (Love Letter) |
| K3 | `renderer.tsx:118-137` (`.sk-mat__bg`, `.sk-mat__l` under the mat), `renderer.css:7` (`.sk-mat__bg{148px}`), `:39-46` (phone 78) | mat 148, caption under it | box per player: caption on top, mat 296 (278 below 1800, 352 at ≥2400) |
| K4 | `renderer.tsx:120-130` (`.sk-stack`, `.sk-slot` `--k`), `:142` (`data-flip-anchor` only), `renderer.css:9-10` (one grid cell, `translateY(k × −5px)`), `:12` (`.sk-disc--md{108px}`), `:44` | the discs pile on top of each other | disc by disc, 2 per row, 120 (114 / 144); a seat class on the `li` (`sk-mat--seat-N`) for the seat-colour ring + outline; the top disc ringed in gold |
| K5 | `renderer.tsx:103-105` (`.sk-banner`), `renderer.css:23-25` (pill, 44 px number) | a small pill above the mats | the middle row: the bid on a 96 px disc, who bid, discs on the table, who passed |
| K6 | `renderer.tsx:151-160` (`.sk__mine`, `.sk__hand`), `:157` (`size="sm"`), `renderer.css:13` (`.sk-disc--sm{56px}`), `:26-27` | hand discs 56 under the mats | your discs 120 beside your mat, in your seat colour |
| K7 | `renderer.tsx:161-168` (`.sk-bid`, `.sk-n`), `renderer.css:31-33` (`.sk-n{44px}`) | numbers 44, left to right in RTL flow | the bid strip under your box, numbers 52 (48 on phone), right to left |
| K8 | none (no preview) | – | hover/focus on a disc: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`), `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |


##### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/skull/*` (22 files: 10 × 250×250, 12 × 560×560) into `games/skull/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § skull |
| A2 | renderer | Mats `skull-player-1..6-points-0|1.png` (560×560) and discs for players 5–6 plus missing ones for 1–4 (`skull-player-N-back|rose|skull.png`, 250×250); merge with the existing discs (same names). Players 5–6 are now covered. |

The artboards («../../../artboards/project/skull/» (فایل کارگاه طراحی؛ در این زیپ نیست)) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

#### Sushi Go («سوشی گردان») v2 (`sushi-go`)

منبع: `games/sushi-go/REPORT.md`.

##### 6.2 Code changes, file:line (`games/sushi-go/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:126-174` (`.sg` children order), `renderer.css:2-4` | round line, players, scores, then the hand at the bottom, all centred | desktop = BGA block: `132px` margin column + fixed block (1092 at 1920); hand strip first, players under it, round box in the margin at row 1 (JSX order or the proof's grid) |
| P2 | `renderer.css:41-46`, `:81-87`, `:62` (`.sg-plate--md .sg-plate__img{72x104}`), `:86` | hand plates 72×104 shrinking in one nowrap row | hand cards 124×180 (112 / 144 by width), wrap, never shrink; rule note visible on phone too (`:77` hides it) |
| P3 | `renderer.tsx:130`, `renderer.css:5` | `.sg__round` a small centred line | the margin box «دور ۲ از ۳، ۸ کارت در هر دست» (deck pile with count once a back exists) |
| P4 | `renderer.css:14` (`auto-fit minmax(14rem)`), `:28` (`.sg-tab__g > * + *{margin-inline-start:-0.7rem}`), `:63` (`.sg-plate--sm 48×70`), `:67` (`.sg-tab--mat` 26rem, aspect 1100/350), `:70` (phone 40×58) | players in a multi-column grid; plates 48×70 overlapping in groups on a 26rem mat | one row per player, own first; mat full width, plates 110×159 (104 / 128) side by side, no overlap; `.sg-tab__sum` above the plates |
| P4b | `renderer.tsx:34-44` (`Plate` with `wasabi`) | nigiri on wasabi = gold ring | optional (artboard, CP1): draw the nigiri on its wasabi card, offset down, as BGA does |
| P5 | `renderer.tsx:141` (`.sg-pl__pud`), `renderer.css:66` (`.sg-pud-ic{18px}`) | 18 px icon | 32 px icon + count; BGA's fridge place at the row's end when a fridge asset exists |
| P6 | none (no preview) | – | hover/focus on a hand or table card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`), `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| P7 | `renderer.tsx:128` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


##### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/sushi-go/*` (4 files: 3 × 192×278, 1 × 120×180) into `games/sushi-go/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § sushi-go |
| A2 | renderer | `renderer.tsx:29-31`: add `maki1` and `salmon` to `ART` (imports `sushi-go-maki1.png`, `sushi-go-salmonnigiri.png`) and drop the `.sg-ph` placeholders. Deck: show `sushi-go-back.png` with the count (P3). Pudding: `sushi-go-fridge.png` with the count on its lower door, at the row's end (P5). |

The artboards («../../../artboards/project/sushi-go/» (فایل کارگاه طراحی؛ در این زیپ نیست)) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

#### The Crew (`the-crew`)

منبع: `games/the-crew/REPORT.md`.

##### 6.2 Code changes, file:line (`games/the-crew/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:97-159` (`.cw` children: tasks, crew, trick, me), `renderer.css:2` (`.cw` one centred column) | tasks, crew pills, trick, hand stacked and centred | desktop = BGA compass: corner areas (top-left / top-right / bottom-left / bottom-right), mission book + trick mat in the middle row, the hand in the bottom row between the lower corners, the token grid under it |
| P2 | `renderer.tsx:118-129` (`.cw-crew`, `.cw-mate`), `renderer.css:35-36` | one pill per player | one corner area per player: hidden hand (back + count), name bar with tricks won, that player's task cards, communicated card or radio token |
| P3 | `renderer.tsx:101-116` (`.cw-tasks`, `.cw-task`), `:58` (`nineLabel`: a sm card), `renderer.css:13` (`.cw-card--sm` 1.8×2.5rem), `:19-20`, `:80` (`.cw-task__img` 56 px) | task cards ≈29×40 (sprite) or 56 px pictures in one centred list | task cards 84×132 (76 / 96); unowned tasks in the mission book, owned tasks in their owner's corner |
| P4 | `renderer.tsx:131-138` (`.cw-trick`), `renderer.css:45` | the trick as a centred row of 46×66 cards | 2×2 mat by seat, cards 110×173 (96 / 128), «نوبت شما» in your empty slot |
| P5 | `renderer.tsx:141-157` (`.cw-me`, `.cw-hand`), `renderer.css:12` (`.cw-card--md` 2.9×4.1rem), `:54`, `:56` (`margin-inline-start:min(-0.7rem,…)` fan), `:58`, `:68` (phone 2.45rem) | hand 46×66 in an overlapping fan (smaller than BGA's 84×132) | hand 110×173 (96 / 128), side by side, wraps; phone 4 per row |
| P6 | none (no preview) | – | hover/focus on a hand, trick, task or communicated card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`) at 300 px, `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load; sprite cards need the sheet on the preview too |
| P7 | `renderer.tsx:98` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


##### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/the-crew/*` (86 files: 77 × 200×314, 1 × 640×400, 8 × 200×200) into `games/the-crew/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § the-crew |
| A2 | renderer | Replace the sprite (`art/cards-space.webp`) with `the-crew-<b|g|p|y><1-9>.png` and rockets «the-crew-r1..r4.png» (تصویر در این زیپ نیست؛ متن کافی است) (200×314), back `the-crew-back.png`; all 36 task cards `the-crew-task-<suit><n>.png`; order tokens `the-crew-order-1..5`, `-gt`, `-gtgt`, `-gtgtgt`, `-last` and `the-crew-radio-used.png` (200×200). `the-crew-mission-book.png` (640×400) is optional (the artboard keeps the HTML mission text for readability). |

The artboards («../../../artboards/project/the-crew/» (فایل کارگاه طراحی؛ در این زیپ نیست)) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

#### The Mind («ذهن») v2 (`the-mind`)

منبع: `games/the-mind/REPORT.md`.

##### 6.2 Code changes, file:line (`games/the-mind/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| M1 | `renderer.tsx:60` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |
| M2 | `renderer.tsx:84-94` (`ul.tmd__team`, `li.tmd-mate`), `renderer.css:21-27` (`.tmd-mate__cards img{1.1rem}`) | a centred row of small boxes under the centre; backs 18 px | teammates around the table (top / left / right as Hanabi), backs 84×118 (76 / 96), a column at the sides |
| M3 | `renderer.tsx:65-71` (`.tmd__hud`), `renderer.css:5-9`, `:49` (`.tmd-ico{28px}`) | a stacked plate beside the pile | the lives + stars box top-right (≤ 400, icons 36); the level counter in the centre |
| M4 | `renderer.tsx:64-82` (`.tmd__center`, `.tmd__pile`, `.tmd__under`, `.tmd__note`), `renderer.css:11-19`, `:48` (`.tmd-card--lg{120px}`) | pile + hud side by side, top card 120, earlier cards as text | centre: this level's cards side by side in order (110×147, top 150×201), level track under it; cards out bottom-left as cards |
| M5 | `renderer.tsx:96-106` (`.tmd__me`), `:98` (first card `md`, the rest `sm`), `renderer.css:28-29`, `:48` (`md 84`, `sm 64`), `:53` (phone 70 / 56) | hand 84 + 64 px | every hand card 150×201 (128 below 1800, 176 at ≥2400), the lowest marked by a ring instead of a size; phone 3 per row (≈97) |
| M6 | none (no preview) | – | hover/focus on a hand or pile card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`), `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| M7 | `renderer.css:2-3` (`.tmd` light text, centred) | the renderer's own colours | page tokens (`--text`, `--surface`), grid placement as above |


##### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/the-mind/*` (6 files: 2 × 224×300, 4 × 70×70) into `games/the-mind/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § the-mind |
| A2 | renderer | Card-shaped back `the-mind-back.png` (224×300; show it whole, no `object-fit: cover` crop), blank face `the-mind-blank.png` (224×300) for the number overlay, lives and stars active/inactive (70×70). |

The artboards («../../../artboards/project/the-mind/» (فایل کارگاه طراحی؛ در این زیپ نیست)) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

#### UNO («اونو») v2 (`uno`)

منبع: `games/uno/REPORT.md`.

##### 6.2 Code changes, file:line (`games/uno/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:94-240` (`.uno` children: meta, opponents, table, status, alert, panels, hand, scores, log), `renderer.css:5-10` (`.uno`, `--card-w: 64px` at `:8`) | one column, cards 64 / 74 px | opponents' boxes on top, table centre, hand row; fixed card sizes per width tier (132 / 120 / 150; piles 150 / 132 / 170) |
| P2 | `renderer.tsx:116-134` (`.uno-rail`), `renderer.css:20` (`overflow-x:auto`, scrolls inside itself below 900), `:21`, `:27` (fan 44×34), `:31` (`.uno-opp__name` 12ch + ellipsis) | a sideways-scrolling strip on phone; names cut | a wrapping grid at every width (`minmax(250px, 300px)`; 2 per row on phone); names wrap; bigger fan |
| P3 | `renderer.tsx:107-114` (`.uno__meta`), `:136-161` (`.uno-table`), `renderer.css:38`, `:85` (`.uno-card--lg` clamp(78px, 22vw, 108px)), `:66` and `:76` (aspect 5 / 7.4) | piles ≤ 108 px; the card box is narrower than the 132×184 art | piles 150×209 (132 / 170) on the felt with the meta strip; card aspect 132/184 |
| P4 | `renderer.tsx:198-220` (`.uno-hand`, `.uno-hand__cards`), `renderer.css:119-120` (`position: sticky` at the bottom), `:124` (`overflow-x:auto`), `:126` and `:196` (negative margins: the fan), `:127-128` | a sticky hand panel with an overlapping fan (scroller on phone) | static panel; cards 132×184 (120 / 150), side by side, wrap; phone 4 per row |
| P5 | `renderer.tsx:236-239` (`details.uno-log`), `renderer.css:160` | a second event list in the game column | removed (the rail log `.tbl-moves` is the feed) |
| P6 | none (no preview) | – | hover/focus on a hand or discard card: preview in a portal on `<body>` (`createPortal`, fixed, `--z-pop`) at 300 px, with the card's colour variables; `bgvPlaceLayer`, reset `translate`/`transform`, re-place on ResizeObserver and image load |
| P7 | `renderer.tsx:163` (`TurnIndicator` when `!framed`) | repeats the bar's status | hidden (merged bar) |


##### 6.3 Assets delivered (owner's GPT batch 2, 2026-11-29)
| # | item | change |
| --- | --- | --- |
| A1 | copy `GPT-ASSETS/OUT/uno/*` (54 files: 54 × 264×368) into `games/uno/src/art/` (same names overwrite the earlier, lower-resolution files) | provenance: `GPT-ASSETS/OUT/SOURCES.md` § uno |
| A2 | renderer | Full deck `uno-<r|g|b|y>-num-0..9.png`, `-d2`, `-skip`, `-rev`, plus `uno-wild.png`, `uno-wd4.png` and the back `uno-back.png` (all 264×368). |
| A3 | REDO-2 (2026-11-29) | the 8 skip/reverse cards now draw their symbols (vector) and the hi-res back is in; copy them too (same names). The earlier fallbacks are no longer used. |

The artboards («../../../artboards/project/uno/» (فایل کارگاه طراحی؛ در این زیپ نیست)) use this art; re-measured clean at all 10 sizes and tabs, card sizes unchanged (≥ reference).

### گروه د۱

#### Azul (آزول) v2 (`azul`)

منبع: `games/azul/REPORT.md`.

##### 6.2 Azul, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | today | change |
|---|---|---|
| renderer.tsx:160 | TurnIndicator in the felt when not framed | Status into the merged bar (CP2: «نوبت شما · گذاشتن کاشی» + hint). CP2 also has a «در دست شما: [tiles] …» line above your board showing the picked tiles; the live DOM has no picked-tiles view |
| renderer.tsx:153-158 | Row / floor / cancel buttons only via DockSlot when framed; in the tutorial GameView you place by tapping a line | CP2 bar: «به کف», «انصراف». CSS cannot add them |
| renderer.tsx:161 | `.az__round` text only | Bag art (`azul-bag.png` is already shipped, used only when framed at line 184) with «N کاشی در کیسه» |
| renderer.tsx:165-183, renderer.css:152-158 | Factories on a ring (inline `left/top` %, absolute, `translate(-50%,-50%)`), centre absolutely centred with `overflow: auto` | BGA/CP2 grid of factory discs (3 per row) and the centre pool as its own plate under them. Drop the inline ring positions (the proof overrides them with `position: static`) |
| renderer.css:157, 159 | Factory tiles `clamp(1rem, 6.2cqi, 1.9rem)` (≤ 30 px), centre tiles ≤ 24 px | 68 px factory tiles at 1920 (CP2), centre ≈ 45 px |
| renderer.tsx:267 | `open` defaults to false for opponents under 40 rem, so on phone their boards are folded to a summary and the «حریفان» tab shows no board | Open by default (CP2 phone «حریفان» shows whole boards); keep the fold button |
| renderer.tsx:284 | ScoreTrack drawn above every board when not framed | Drop it in GameView (CP2: score in the board's header strip) |
| renderer.css:109-110 | Opponent boards `min(100%, 27rem)`, own `min(100%, 38rem)` (608 px, wall tiles 48) | Every board the same size: 804 px with this art (wall tiles 63; CP2 754/63, BGA 62) |
| renderer.tsx:274-275 | «در نوبت» pill + score pill inside a centred pill header | CP2: full-width name strip, name and «شما» on the right, «N امتیاز» on the left, seat-colour edge |

#### Carcassonne (کارکاسون) v2 (`carcassonne`)

منبع: `games/carcassonne/REPORT.md`.

##### 6.2 Carcassonne, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | today | change |
|---|---|---|
| renderer.tsx:88 | unframed (tutorial/GameView) zoom starts at 1 → 64 px tiles | start at 1.5 on desktop (96 px; 1.5625 ≥ 2400 px → 100), 1.25 on tablet; on phone fit the board to the width |
| renderer.css:28 | `.cc__map { overflow:auto; max-block-size:min(62vh,34rem) }` → the map scrolls inside itself | no max-height, `overflow: visible` (keep a horizontal scroll only when the map is wider than the column) |
| renderer.tsx:208 | column count only inside the inline `gridTemplateColumns` | also publish it as `--cols` (e.g. `style={{ …, ['--cols']: maxX-minX+1 }}`) so CSS can fit the board without JS |
| renderer.tsx:188 | TurnIndicator (status/hint) drawn in the felt when not framed | send the hint to the merged top bar (GameView dock prompt) — the bar only says «نوبت شماست» today |
| renderer.tsx:190-199 | `.cc__players` rendered whenever not framed: repeats the rail | do not render when a rail exists (GameView passes a RailSlot) |
| renderer.tsx:201-205 | `.cc__news` (score news) repeats the rail log | same: skip when the rail log exists |
| renderer.tsx:177-187 | rotate / confirm / meeple tray go to the DockSlot only when framed; tutorial GameView passes `DockSlotHost value={null}` | put «بی‌پیاده» and «تأیید جا» in the merged bar as on CP2; CSS cannot move them out of `.cc__follow` |
| renderer.tsx:226, 231 | follower chips and «گذاشتن کاشی» appear only after a spot is chosen, inside `.cc__follow` | CP2: «بی‌پیاده» + «تأیید جا» in the bar, the segment chips stay beside the tile plate |
| renderer.tsx:212-215 | zoom: − and + only, − first | + , −, «وسط نقشه» (centre on origin), «تمام‌صفحه» as on CP2/BGA |
| renderer.tsx:220-221 | one «چرخاندن ↻» button; counter is a small line inside the tile box | CP2: separate «N کاشی مانده» plate; two rotate buttons (⟲ ⟳) under the tile; hint «N جای مجاز روی نقشه نقطه‌چین شده است» |
| renderer.css:55 | `.cc__drawn-tile` 3.8 rem (60 px) | 128 px desktop, 96 at 1440, 80 tablet |
| rules.ts:285 | HUD stat label «سرباز» | «پیاده» (the term used in CP2 and the rest of the game UI says پیرو; pick one) and a 7-meeple row in the panel as on CP2 |

#### Catan v2 (`catan`)

منبع: `games/catan/REPORT.md`.

##### 6.2 Catan, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (the main snapshot used for every fit pass; identical to v1's `665b380` copies for this game).

| # | file:line | today | change |
| --- | --- | --- | --- |
| C2 | `games/catan/src/renderer.tsx:408` (`.ct__meta`), `:459` (`.ct-main`), `:465` (`.ct-side`); `renderer.css:57-58` (`.ct-main` 2-column grid from 1100) | a meta line, then board and side panels in two columns | one surface `.ct { display: grid; grid-template-columns: 1fr auto 1fr }` on a sea background: deck, bank and the action panels on the left; dice, own stock and costs on the right; the board in the middle. At a column under 1300 px the board goes left and the helpers go into one column on its right. |
| C3 | `renderer.css:61` (`.ct-board { max-inline-size: 720px }`) and `renderer.tsx:461` (`<ZoomBoard>`) | island capped at 720 | `.ct-board-wrap { inline-size: calc(var(--ct-hex) * 6.154) }` with `--ct-hex` 120 / 146 / 166 (column < 1500 / ≥ 1500 / ≥ 2150), at least BGA's 117 / 140 / 158; remove the cap |
| C4 | `renderer.tsx:415` (`{!framed && <ul className="ct-players">`) and `:204` (`ct-costcard` inside it) | an in-felt player list duplicating the rail; costs card inside my player row | desktop: drop `.ct-players` (the rail has it). Render `<CostCard />` and my supply (`.ct-supply`) in the surface's right column. |
| C5 | `renderer.tsx:551-600` (`.ct-hand`, `.ct-cards`, `.ct-devs`); `renderer.css:149-166` (`.ct-cards` 5-column grid, `.ct-dev` 56 px art in a row) | resource tiles in a 5-column grid of the side column; dev cards as rows with 56 px art | `.ct-hand` is a full-width row **under the island** (owner decision, CP1). Resource cards 130×200, one per resource with ×n; dev cards 130×200 with the printed face (`ready to use/development-cards/development-<id>.png`), ×n, «تازه», playable ones ringed, plus «بازی». Wrap, no overlap. Phones 110×174. |
| C5b | `renderer.tsx:609` (`.ct-log`, `{!framed &&}`) | an events list in the felt | drop on desktop (duplicate of the rail log) |
| C9 | phone: `renderer.tsx` (new tab state) | one column | tabs «نقشه» (island at full width + deck, dice, costs) · «دست من» (hand, trade, build) · «بازیکنان» |

##### 6.3 Real games

کنار گذاشته شد: میز واقعی هم با نسخهٔ BGA از `GameView` رندر می‌شود (SH6، گزینهٔ A)، پس یادداشت‌های `FrameView` این بخش لازم نیست.



#### Century (`century`)

منبع: `games/century/REPORT.md`.

##### 6.2 Century: Spice Road, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | Today | Change |
|---|---|---|
| renderer.tsx:180–199 | Orders and merchants are drawn with no draw piles | Add a deck card (back plus count) at the start of each row: «سفارش» and «تاجر». The counts must be exposed in `CenturyView` (rules.ts `project`). |
| renderer.tsx:178–200 (new section) | No spice or coin bank on the board | Add `.ct__bank` beside the rows: the 4 spice art images (`century-spice-*.png`, 96 px) with names, then gold ×`view.gold` and silver ×`view.silver`. This is CP2's «ادویه‌ها و سکه‌ها» column. |
| renderer.tsx:216 | Won orders shown only as a count («۵ سفارش · ۳۲ امتیاز») | Render `view.won[me].map((id) => <OrderCard id={id} />)` in the own zone as «سفارش‌های تکمیل‌شده». |
| renderer.tsx:65 | Upgrade card shows only `▲▲` | Add the caption «{n} بار یک ادویه را یک پله بالا ببرید», as on CP2. |
| renderer.tsx:73 | Order card has no caption | Add «امتیاز» under the cubes. |
| renderer.tsx:185–186 | Coin count drawn on top of the coin art, which already prints «1» | Show the count as a small badge beside the coin, or drop it (the coin art is enough). |
| renderer.tsx:260 | Played pile is a separate faded strip labelled «بازی‌شده:» | Draw played cards inside the hand row, faded, and add a hint like «۲ کارت کم‌رنگ بازی شده‌اند؛ «استراحت» آن‌ها را برمی‌گرداند». |
| renderer.tsx:176 | `TurnIndicator` inside the felt when not framed (the tutorial GameView) | Hide it when the table shell shows the status in the bar. |
| renderer.css:16 | `.ct-card, .ct-order { inline-size: 100%; padding: .3rem }` without `box-sizing` | Add `box-sizing: border-box`. Today each face is 9 px wider than its slot, so neighbours overlap. |
| renderer.css:27–28, 57, 69, 114–115 | Order and merchant grids squeezed to 38rem/30rem, hand slots 4.4rem, cards 4rem tall | Use fixed 124×172 cards in wrapping flex rows (proof lines 15–16, 23–24). |
| renderer.css:9–11, 94 | Cube and spice icons in rem (9–19 px) | Size them in em inside the card (1.75em) so cards and the hover zoom scale (proof lines 5–12). |
| renderer.css:37–38 | Coins at −0.4rem outside the slot | Place them inside the card corner (proof lines 17–18). |

#### Citadels (دژ) v2 (`citadels`)

منبع: `games/citadels/REPORT.md`.

##### 6.2 Citadels, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | Today | Change |
|---|---|---|
| renderer.tsx:9–16, 19–35 (art imports) | Character art is 80×88 px and district art 80×104 px | At 149 px (CP2) and in the ×1.6 zoom these are 1.9–3× upscaled and blurry. Ship ≥ 300 px faces, or draw the cards as HTML (art square + name + colour line), as CP2 does with the 200 px portraits. |
| renderer.tsx:54–58 `CharToken` | Portrait image only; name printed in the art, no status line | Add the name and a status caption under the art («اکنون · سارا», «کشته شد», «کنار گذاشته (رو)»). Today only the holder shows (line 107). |
| renderer.tsx:100 | Round/crown/deck as one text line | Draw the district deck as a card back with the count («۴۱ کارت بنا») and the rules note beside it (CP2 centre block). |
| renderer.tsx:144–158 | Opponent hands are a count only («۲ کارت», line 151, and only when not framed) | Render a row of card backs per opponent (CP2 «۳ کارت در دست»). |
| renderer.tsx:147–154 | Strip has no current character | Add «شخصیت: …» (or «پنهان») to the strip. |
| renderer.tsx:160–174 | Your hand is a separate section after all cities | Render your hand inside your own city block, above the strip (CP2 hand row / strip / city row). |
| renderer.tsx:99 | `TurnIndicator` in the felt (GameView, not framed) | Hide it when the shell shows status in the bar. |
| renderer.css:10–11, 72–73 | District cards 4.2rem (hand) / 2.9rem (city) | Both 149 px wide (proof line 12). |
| renderer.css:19, 23, 64 | Track: `repeat(8, 1fr)` squeezed into 36rem, tokens max 4rem | `repeat(4, 149px)` (proof line 14). |
| renderer.css:42 | Cities: `auto-fit minmax(17rem, 1fr)` side by side | One block per player stacked in a 720 column next to a 648 centre block (proof lines 36–64). |

#### Cryptid (کریپتید) v2 (`cryptid`)

منبع: `games/cryptid/REPORT.md`.

##### 6.2 Cryptid, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | today | change |
|---|---|---|
| renderer.css:29 | `.cr-zoom { max-inline-size: 52rem }` gives an 832 px map | 1113 px (1240 at ≥ 2400 px wide), 100 % under 900 px |
| renderer.css:71 | `.cr-log ol { max-block-size: 10rem; overflow-y: auto }` scrolls inside itself | drop it; also see the next row |
| renderer.tsx:257-259 | `.cr-log` drawn whenever not framed, repeating the rail log | don't render it when the GameView rail log exists |
| renderer.tsx:132 | TurnIndicator in the felt when not framed | send the status («نوبت شما · پرسیدن» plus the hint) to the merged top bar |
| renderer.tsx:152-170, 172-178 | modes, targets and «ثبت» sit in the felt. The DockSlot path is framed-only (line 172), and the tutorial GameView passes `DockSlotHost value={null}` | CP2 puts «پرسیدن», «جست‌وجو», «از <نام>» and «ثبت» in the merged bar. CSS can't move them |
| renderer.tsx:233-242 | legend lists 14 items (5 terrains, 2 territories, 2 structure kinds, 3–4 colours, disc, cube) | CP2 legend has 5: شاید (دیسک) · نه (مکعب) · کلبه · سنگ · قلمرو حیوان. Terrains are self-evident on the map |
| renderer.tsx:244-255 | `.cr-players` shows «قرمز (شمارهٔ ۱) · N دیسک · N مکعب» | CP2 «یادداشت‌ها»: «<نام>: N شاید، N نه» with the player's disc icon, plus a heading. The proof adds the heading with CSS `content` |
| renderer.tsx:135-140 | the clue is text on parchment.webp | CP2 shows it as a clue card («clue-010.png» (تصویر در این زیپ نیست؛ متن کافی است)). Keep the text version if the owner prefers (see e) |
| renderer.tsx:180 / @bg/ui zoom.css:8 | the ZoomBoard toolbar is − + ⟲, above the board on the right | CP2: − + «کل نقشه» in the band, left side |

#### Dice Throne (دایس ترون) v2 (`dice-throne`)

منبع: `games/dice-throne/REPORT.md`.

##### 6.2 Dice Throne, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | Today | Change |
|---|---|---|
| renderer.tsx:55–95 (`HeroBoard`) | Board drawn only as the 874×310 image; ability text exists only inside the image (plus hotspot `aria-label`s for lit abilities) | **Required for tablet/phone (CP2 rule):** render an HTML ability list from `hero.abilities` (name, `needText(hero, a)`, `a.tiers.map(effText)`), one card per ability, lit when `abilityEffect` matches. Each item is a button when `attacks.has(i)`. Show it under 900 px instead of the image. CSS cannot create this list. |
| renderer.tsx:66 | The block's only title is the section `aria-label` | Add a visible header: name, hero, status chips («زخم ×۲», «سپر ×۱»). The proof prints the `aria-label`. |
| renderer.tsx:151, 167, 197 | Order: opponent board, tray, your board | CP2 order: dice strip first, then opponent, combat strip, you. The proof uses `order`. |
| renderer.tsx:198 | Combat line is the last-3 log, only when not framed | Add a real combat strip: attacker, ability, damage/heal, «X بعد از حمله با تاس‌های دفاع جواب می‌دهد». |
| renderer.tsx:150 | `TurnIndicator` in the felt | Hide it in the table shell (the bar shows it). |
| renderer.css:5–6 | Board `--bw: 340px` (opponent 260) | 1012 for both (proof line 5). |
| renderer.css:13–16 | HP 72 / CP text-only | HP 88 and CP 64 rings (proof lines 8–11). |
| renderer.css:33–34 | Dice 60 | 64 (proof line 23). |
| renderer.css:49–56 | At ≤ 480 the HP/CP turn into pills; with the larger rings the numbers fall outside | Keep the rings (proof's phone block). |

#### Dominion (دومینیون) v2 (`dominion`)

منبع: `games/dominion/REPORT.md`.

##### 6.2 Dominion, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | Today | Change |
|---|---|---|
| renderer.tsx:31–42 (`ART`, `DomCard`) | Card faces are 100×128 px images with the text baked in | At 130/140 px (CP2) they are upscaled and soft, and the baked text is small. Either ship ≥ 280 px faces, or draw the card as HTML from `CARDS` (art band, name, type colour, effect text, cost seal), as CP2 does. CP2 cards are 130×200 and 140×215; ours are 130×166 and 140×179 because of the art's ratio. |
| renderer.tsx:204–209 | Deck and discard piles (`dm__mine`) only when framed | Render them in the GameView too: a deck card back with count and the discard top card with count, at the hand row's ends (CP2: «دسته» right, «دور ریخته» left). The proof falls back to the player row's counts. |
| renderer.tsx:143–154 | In-felt player list (unframed) duplicates the rail | Drop it in the table shell (keep only what the own zone needs). |
| renderer.tsx:192 | «در بازی» label only when framed | Always show it. |
| renderer.tsx:160 | Base piles in cost order (copper, silver, gold, estate, duchy, province) on a 2-column grid | Order them treasure / victory by rows: gold+province, silver+duchy, copper+estate (proof lines 20–22). |
| renderer.tsx:141 | `TurnIndicator` in the felt | Hide it in the table shell. |
| renderer.css:7–8, 17, 35 | Cards 70 (supply), 58 (base), 84 (hand), 46 (in play) | 130 for the supply, 140 for hand and in play (proof lines 9–10). |
| renderer.css:34 | Hand `direction: ltr` | RTL as CP2 (proof line 34). |
| renderer.css:13–16, 78–79 | Supply has no surface; opponent panels beside it | Green supply surface spanning the column; opponents only in the rail. |
| renderer.css:49–59, 94–99 | Phone cards 44/56 px, six base piles in one row | 3 columns of 110 for every pile; hand 110. |

#### The Quest for El Dorado (معبد الدورادو) v2 (`el-dorado`)

منبع: `games/el-dorado/REPORT.md`.

##### 6.2 The Quest for El Dorado, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | Today | Change |
|---|---|---|
| renderer.tsx:31, 46–47 | Map is a 372×553 image with an SVG overlay | At 620/700 px (CP2) it is upscaled 1.7–1.9× and soft. Ship a ≥ 1000 px map image, or draw the hexes in SVG (CP2 draws them with costs), keeping the same `center()` grid. |
| renderer.tsx:35–42 (`EdCard`) | Card faces 108×142 px | At 150 px (hand) and in the ×1.8 zoom they are soft. Ship ≥ 300 px faces, or draw the cards as HTML (art, name, symbol + value, cost, «یک‌بار»). CP2 cards are 120×168 and 150×210; ours are 120×158 and 150×197 (art ratio). |
| renderer.tsx:170–201, 203–218 | Market renders after your hand | Render the market next to the map, before your hand (CP2 race block). The proof uses grid placement. |
| renderer.tsx:177–193 | Hand has no deck or discard piles | Add a deck back with count and the discard top with count at the hand row's ends (CP2). Counts exist (`view.explorers[me].deck/discard`). |
| renderer.tsx:205 | Market title has no stock note | Add «هر نوع ۳ کارت · کارت‌های کم‌رنگ تمام شده‌اند». Show sold-out types faded, not as greyed-out buyable ones. |
| renderer.tsx:155–164 | `TurnIndicator` and crew list in the felt | Drop both in the table shell (the bar and rail show them). |
| renderer.css:3 | Map `min(372px, 100%)` | 620 (700 at ≥ 2400) on desktop, 100 % on tablet/phone (proof `--mw`). |
| renderer.css:14–15, 34 | Hand cards 108, market cards 54 in 5 columns | Hand 150, market 120 in 6 columns (proof lines 14–15, 22). |
| renderer.css:19–21 | Hand fan, `margin-inline-start: -40px` (cards overlap) | No overlap: wrap with a 14 px gap (proof lines 19, 21). |

#### Heat (هیت) v2 (`heat`)

منبع: `games/heat/REPORT.md`.

##### 6.2 Heat, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | today | change |
|---|---|---|
| renderer.tsx:312-341 | Rivals are compact rows inside `ol.ht__racers`. Only your own mat exists (`.ht__cockpit`, line 343) | CP2 / BGA show one dashboard block per racer: board art, deck / engine / discard, gear, and played cards («کارت‌های بازی‌شده · سرعت N»). The rival blocks need a per-racer mat (the same component as the cockpit, without the hand). CSS cannot build them, so the proof uses the race-order rows for rivals |
| renderer.tsx:285 | TurnIndicator drawn in the felt when not framed | Status goes into the merged bar. CP2 bar: «برنامه‌ریزی · نوبت همه», the hint, the gear buttons «دنده ۱…۴» and «تأیید (N کارت)» |
| renderer.tsx:397-398, 410 | Plan / end-turn buttons are wrapped in DockSlot, but the tutorial GameView passes `DockSlotHost value={null}`, so they render inside the mat | On the tutorial table they stay in the mat; CP2 puts them in the bar |
| renderer.tsx:287-294 | `.ht__bar` chips are a centred row | CP2: a weather card plate («هوا» + effect) and a «ترتیب مسابقه · دور N از M» list on the left of the circuit |
| renderer.tsx:416-420 | `.ht__log` (last 8 events) drawn when not framed, repeating the rail log | Don't render it when a rail log exists |
| renderer.css:183-185 | Hand cards 3.3 rem (53 px) on desktop | 225×363 at ≥ 1920, 212×342 at 1440 (CP2 / BGA) |
| renderer.css:212 (and 31) | `.ht__hand { flex-wrap: nowrap }` inside the frame | Wrap, no overlap (needed at 225 px) |
| renderer.css:142-143, 159 | Deck / discard piles 1.9×2.6 rem | CP2 piles are card-sized slots on the mat (≈ 112×180) |
| renderer.css:153 | `.ht-pile, .ht-engine { inline-size: 100% }` on padded content-box elements (phone) | Add `box-sizing: border-box`; today they overflow the grid cell and overlap by 6 px (audit `noOverlap`) |
| renderer.css:112 | Mat art `mat-dash.webp` stretched `100% 100%` | CP2 uses the four coloured BGA mats («mat-e52927/376bbe/26a54e/face0d.jpg» (تصویر در این زیپ نیست؛ متن کافی است)) at their 1200×793 ratio |

#### King of Tokyo (پادشاه توکیو) v2 (`king-of-tokyo`)

منبع: `games/king-of-tokyo/REPORT.md`.

##### 6.2 King of Tokyo, file:line
Repo: `E:/AI/Claude/bgv-fit/repo` (identical to the `665b380` copies for this game).

| file:line | today | change |
|---|---|---|
| renderer.tsx:105 | TurnIndicator in the felt when not framed | Status into the merged bar. CP2 shows «نوبت شما · تاس‌ها» plus the hint there, and the dice strip shows «پرتاب ۲ از ۳» plus the running total |
| renderer.tsx:124-139 | One `ul.kt__monsters`: me first and big, the others compact (`.kt-mon--me` only) | Per-player tables of equal size (CP2: BGA monster board 300×235 with the dials on it), each with its kept cards. The proof sizes them all the same with CSS |
| renderer.tsx:136 | Kept cards are name chips (`<small title=…>`) | Render the real `PowerCard` (name, cost, effect) at 174×185, as in the shop. The proof fakes this with `attr(title)` |
| renderer.tsx:141-160 | Dice and the roll / «همین‌ها» bar are separate blocks | One dice strip: «تاس‌های شما · پرتاب N از ۳», dice, summary («تا اینجا: …»), buttons. CP2 also marks kept dice «نگه‌داشته» |
| renderer.tsx:157-158, 178-179 | Buttons wrapped in `DockSlot`, but the tutorial GameView passes `DockSlotHost value={null}`, so they render in the felt | Fine on the tutorial table (the proof puts them in the strip). On live tables the dock gets them: check against CP2 (end turn in the bar, «عوض کردن (۲ انرژی)» in the shop) |
| renderer.tsx:168-174 | Market: 3 cards plus a small pile, no heading | Heading «فروشگاه کارت», deck with «N کارت در دسته» and «عوض کردن (۲ انرژی)» inside the shop |
| renderer.css:18 | `.kt__burst { inset-inline-start: 50%; translate: -50% 0 }` | In RTL this puts the burst 1.5 widths off-centre, so it gets clipped by the arena (audit `offBoard`). Use `left: 50%` (physical) or `inset-inline-start: 50%; translate: 50% 0` in RTL. The proof sets `left: 50%` |
| renderer.css:88, 130 | `.kt__market` columns `minmax(0,1fr)` inside `min(100%, 36rem)` gives 163 px cards | 174×185 desktop (CP2) |
| renderer.css:93 | `.kt-card` has no `box-sizing`, so it overflows its button by 10 px (audit spill) | `box-sizing: border-box` |
| renderer.css:104, 118-119 | Dice 3.3 rem (53 px); arena `min(100%, 24rem, …)` | Dice 60 px, arena 420 px on desktop |

### گروه د۲

#### Kingdomino («کینگ‌دومینو») v2 (`kingdomino`)

منبع: `games/kingdomino/REPORT.md`.

##### 6.2 Code changes, file:line (`games/kingdomino/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:227-239` (`.kd__realm`, `.kd__others`), `:73-110` (`Kingdom`, `big` only for me), `renderer.css:14-15` (`.kd-sq--md{2rem}`, `.kd-sq--sm{0.95rem}`), `:18-20` (crowns), `:41`, `:51`, `:67` | one centred column; my cells 32, rivals 15 | desktop: kingdoms in column 1 (LTR outer order), own first, all at cells 100 (one size for everyone, as BGA), wrapping; crowns 20×16; head 14.5 px with king 30 |
| P2 | `renderer.tsx:182-196` (`line`), `:204-209` (`.kd__lines`), `renderer.css:22-34`, `:76` (`.kd-dom--img img{84px}`), `:83-84`, `:115-118` | two flex rows of 84×42 dominoes, number beside, small king dot | pick board 440 in column 2: «این دور» and «دور بعد» as two 200 columns, dominoes 200×100 (art is 200×100, 1:1), number as a 26 px corner badge, king 40 on the domino; bag count as the info line under both columns |
| P3 | `renderer.tsx:211-225` (`.kd__tools`), `renderer.css:36-37` | my domino 84×42 and the buttons in a centred row above the realms | under the pick board; my domino 200×100; the buttons go to the merged bar once SH1 lands (framed already uses `DockSlot`, tsx:216-219) |
| P4 | `renderer.tsx:263-266` (`ul.kd-tally` when `!framed`) | tally under every kingdom (crowns, largest area, filled) | removed (the shell's player cards carry the score; crowns are on the map) |
| P5 | `renderer.tsx:69` (`Domino`, `aria-label` only), `:189` (`title` on the king) | no preview | hover or focus on a domino shows a 400 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver and image load |
| P6 | `renderer.tsx:202` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |
| P7 | `renderer.tsx:247` (rivals folded below 40rem) | rivals start folded on phones | keep; in the «قلمروها» tab the fold is a tap, not a scroll |

#### Machi Koro («ماچی کورو») v2 (`machi-koro`)

منبع: `games/machi-koro/REPORT.md`.

##### 6.2 Code changes, file:line (`games/machi-koro/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:185-198` (`.mk__top > .mk__supply`), `renderer.css:22` (`repeat(5,auto)`, `direction:ltr`), `:24` (`.mk-buy .mk-card{84px}`), `:50`, `:59` (`.mk-buy__left` 22 px) | market 84 px cards, LTR, no board panel | desktop: one felt board (market \| dice tray, LTR outer order); market `repeat(5,124px)`, gap 18/14, read RTL; cards 124 wide (136 tall from the 92×101 art, asset note); pile badge 28 px |
| P2 | `renderer.tsx:158-182` (`.mk__dice`, three `.mk__bar`s), `renderer.css:6`, `:8` (`.mk-die{42px}`), `:72` | dice row above the market, collapsed when empty; bars centred under it | dice tray beside the market, fixed 200 wide and at least 96 tall, dice 80; the bars stacked under the tray (or in the merged bar once SH1 lands) |
| P3 | `renderer.tsx:143-148` (`city`), `:210-213` (order `[...others, me]`), `renderer.css:33-34`, `:41` (`.mk-lm img{40px}`), `:43` (`.mk-pl__cards` LTR, `min-block-size:80px`), `:18`, `:51` (`.mk-card{58px / 42px}`), `:20` | cities in auto-fit 16rem columns, own city last, cards 58 px, landmarks 40 px | one band per city (head, landmarks, cards in one wrapping row), own city first; city cards 124 at every size (phone too); landmarks 90 tall (64 at ≤600); ×n badge 28 px |
| P4 | `renderer.tsx:194` (`.mk-buy__cost` when `!framed`) | a cost line under each market card | removed (the cost is on the art; framed already omits it) |
| P5 | `renderer.tsx:63` (`title={CARD_FA[k]}` on `.mk-card`), `renderer.css:28` (hover outline only) | native title only | hover or focus on a market, city or landmark card shows a 300 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver and image load |
| P6 | `renderer.tsx:156` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

##### 6.3 Assets delivered (owner's GPT batch, accepted by the leader 2026-11-29)
- **Delivered:** all 23 cards and landmarks, `machi-koro-<name>.png` (276×303), with the same names as before. Source: `GPT-ASSETS/OUT/machi-koro/`.
- **Code item A1:** copy them into `games/machi-koro/src/art/` with the same names. They replace the 92×101 art, so nothing is scaled up any more. The landmarks are now cards of the same size (124×136 on desktop), built and unbuilt. CP2 artboards re-rendered: `compare/cp2-machi-koro-*`.

#### Patchwork («چهل‌تکه») v2 (`patchwork`)

منبع: `games/patchwork/REPORT.md`.

##### 6.2 Code changes, file:line (`games/patchwork/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:168-184` (`.pw__market`, after the track), `:53-60` (`Shape`, cell 0.7rem), `renderer.css:17-25`, `:86` (`.pw-patch__art{max-inline-size:6rem}`) | patches capped at 96 px, under the track | the band goes first (BGA: circle on top); art at native size (cells × 42 + 36); shapes without art at cell 42 (2.625rem); band gap 16/22, padding 14/18 |
| P2 | `renderer.tsx:195-202` (`.pw__quilts`), `:244-285` (`QuiltBoard`, pocket beside the quilt), `renderer.css:50-51` (`.pw-quilt{11.5rem}`, `--big{17.5rem}`), `:47`, `:60`, `:74-75` | my quilt 280, rival's 184; pocket as a column beside my quilt | both quilts 462 (one size, as BGA); the pocket as one row under each quilt so the board stays 462 wide |
| P3 | `renderer.tsx:154-166` (`.pw-track`, first in the DOM), `renderer.css:9` (`min(100%,26rem)`) | track 416 at the top | track 462 placed between my quilt and the rival's (DOM order: market, tools/actions, my quilt, track, rival's quilt) |
| P4 | `renderer.tsx:186-192` (`.pw__tools`), `:206-209` (`.pw__actions`), `renderer.css:30-31` | tool row and advance row in the column | full-width rows under the band; the preview at cell 42; «بدوز» and «جلو رفتن» go to the merged bar once SH1 lands |
| P5 | `renderer.tsx:174-178` (`aria-label` on `.pw-patch`) | no preview | hover or focus on a patch shows a 300 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver and image load |
| P6 | `renderer.tsx:152` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

#### Race for the Galaxy («رقابت کهکشانی») v2 (`race-galaxy`)

منبع: `games/race-galaxy/REPORT.md`.

##### 6.2 Code changes, file:line (`games/race-galaxy/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:111-127` (`.rg-phases`), `renderer.css:8-13` (`repeat(5,…)`, title 0.75rem, note 0.52rem), `:63` (note hidden ≤480), `:68` | 5-column grid of small phase cards | a wrapping strip: buttons ≥ 150 wide (any width on phone), icon 35 beside title 14 / note 12; the note stays on phone |
| P2 | `renderer.tsx:150-175` (`.rg-hand`, last in the DOM), `renderer.css:53` | hand at the bottom, after every tableau | hand directly under the phase strip (JSX order: info, phases, drawn, hand, empires), on felt, cards left-aligned in reading order |
| P3 | `renderer.tsx:131-142` (`ul.rg-empires`, seat order), `renderer.css:21-28` (`.rg-empire` grid, head centred, `.rg-row` centred) | one centred block per player, own block in seat order | one row per player, own first: a 120 label column (name, VP, cards, military, chips, hand) + the cards in one wrapping row |
| P4 | `renderer.tsx:35-49` (`GalaxyCard`), `renderer.css:32-33` (`--md` 5rem, `--sm` 3.7rem), `:36`, `:39-40`, `:43-50` (text 0.45–0.6rem), `:94` | hand 80 px, tableau 59 px, text 7–10 px | one size for hand and tableau: 158×222 (1920), 200×281 (≥2400), 120×168 (≤1599), 158 / 112 on phone; text in proportion to the card width (name ≈ 14 px at 158) |
| P5 | `renderer.css:57` (hover lift only) | no preview | hover or focus on a hand or tableau card shows the card at 300 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver |
| P6 | `renderer.tsx:108` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

##### 6.3 Assets delivered (owner's GPT batch, accepted by the leader 2026-11-29)
- **Delivered:** 28 text-free pictures `rg-c<id>.png` (246×345) for the card ids the pack lacked. Source: `GPT-ASSETS/OUT/race-galaxy/`.
- **Code item A1:** copy them into `games/race-galaxy/src/art/` with the same names. The renderer's HTML card frame (`.rg-card`) draws the name, cost and VP over or around the picture, so every card gets art. The artboards only use printed cards the pack already had, so no frame changed.

#### Res Arcana («جادوی کهن») v2 (`res-arcana`)

منبع: `games/res-arcana/REPORT.md`.

##### 6.2 Code changes, file:line (`games/res-arcana/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.css:17` (`.ra-card--md{6.4rem}`), `:18` (`--sm{4.6rem}`), `:19-26` (text .5–.68rem, gems .85rem), `:55` (≤480), `renderer.tsx:103` (rivals `ArcCard size="sm"`) | plates 102 / 74 px, text below 11 px | played, hand, monuments and rivals' cards 140×196; places 160×224 (`.ra-k--place`); ≤600 126×176 / 150×211; name 14 px, rows 11 px, gems 20 px; rivals at `md` |
| P2 | `renderer.css:28-32` (`.ra-rival`, centred heads), `:44` (`.ra-me{justify-items:center}`), `renderer.tsx:99-106`, `:120-153` | heads centred above the cards | ≥900: band = head column 150 (stacked) \| cards, gap 14; hand row on felt |
| P3 | `renderer.css:38-40` (`.ra-shelf` centred, gap .35rem), `renderer.tsx:108-118` (label h3 framed only, :109) | places and monuments mixed in one centred row | grouped places \| monuments with their labels in both branches; gap 16/14; count 13 px |
| P4 | `renderer.css:36` (`.is-tapped{transform:rotate(-8deg)}`) | a tapped card turns over its neighbours | no overlap: the slot turns 90° inside a 196×140 box (artboard `.ra2-tap`), or stays upright, dimmed, with «استفاده شد» (the proof does the latter) |
| P5 | `renderer.css:43` (`.ra-pick.is-can:hover` lift only) | no preview | hover/focus on any plate shows it at 330 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate`/`transform`; re-place on ResizeObserver |
| P6 | `renderer.tsx:96` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (shell CSS); `p.ra-round` (:97) kept, the bar does not show the round |

#### Space Base («اسپیس بیس») v2 (`space-base`)

منبع: `games/space-base/REPORT.md`.

##### 6.2 Code changes, file:line (`games/space-base/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.css:9` (`.sb-ship--md{5rem}`), `:11` (art 2.2rem), `:13-18` (text .52–.68rem), `:90` (≤480 4.3rem) | ships 80 px, tiny text | 96×216 at every desktop and tablet size, art 96 tall, text 12–13 px; ≤600: 66×150 (BGA phone 44×100) |
| P2 | `renderer.css:75-77`, `:112` (`.sb-yard__lvl{3.2rem}`) | deck stack 51 px, rows centred | deck stack at ship width; rows start-aligned, gap 10 / 14 |
| P3 | `renderer.tsx:197-206`, `renderer.css:69-71`, `:100` (`.sb-die-img{54px}`) | console is a row above the shop | dice column 230 beside the shop rows (one grid: `"dice yard" "me me" "riv riv"`); dice 84; buttons full width |
| P4 | `renderer.css:103` (`.sb-bays--board` = 100% of `.sb-me`), `:32` (station art 1.7rem), `:33` (names .55rem) | board stretches with the felt, stations tiny | board `min(100%, 1600px)` centred; station art 72 (52 at ≤1599); names and tucks 12 px |
| P5 | `renderer.tsx:181-195` (`.sb-rivals`, `Bays compact`), `renderer.css:56` (auto-fit 22rem) | rivals side by side, compact text bays | one full-width band per rival with the printed board (`Bays` non-compact), like mine |
| P6 | `renderer.tsx:75`, `:108` (`wideScreen()` → `<details open>`) | rivals closed below 720 | open at every width (the tab holds them; no fold needed) |
| P7 | `renderer.tsx:179` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden |
| P8 | `renderer.css:81` (`.sb-pick--can:hover` lift only), native `title` (tsx:136, 143) | no preview | hover/focus on a shop ship or bay shows a preview at 200 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate`/`transform` |

#### Splendor («کهربا») v2 (`splendor`)

منبع: `games/splendor/REPORT.md`.

##### 6.2 Code changes, file:line (`games/splendor/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.css:40-41`, `:150` (`.sp__table>.sp__market{inline-size:min(100%,24rem)}`), `:67` (`.sp-card--md{min-block-size:5.2rem}`) | market 384 px wide, so cards are about 73×102 (smaller than BGA's 124×164) | desktop: market column `5 × 136px + 4 × 14px`; rows gap 20; cards 136 wide, aspect 5/7; cost bubbles 1.6rem, points 1.6rem |
| P1b | `renderer.tsx:183-219` (`.sp` > `.sp__nobles` then `.sp__table`) and `renderer.css:148,160-161` | nobles in a row above, bank + market in a flex row | desktop order = BGA: market \| bank column \| nobles column (LTR), action bars under it, ledgers under that. Either reorder the JSX or keep it and use the proof's grid (`.sp__table{display:contents}`). |
| P2 | `renderer.css:149` (`.sp__table>.sp__bank`), `:151` (`.sp-chip--md img{2rem}`) | 32 px tokens | tokens 82 px in a column |
| P3 | `renderer.css:28`, `:139` (`.sp-noble__face{3.2rem}`) | 51 px faces in a row | nobles column, faces 110 px, need badges 1.5rem |
| P4 | `renderer.tsx:240-245` (`.sp__players`), `renderer.css:99`, `:122` (`.sp-pl__res .sp-slot{4.2rem}`), `:68` (`.sp-card--sm`) | ledgers in auto-fit 15rem columns; reserved cards 45 px (unreadable) | own ledger first; reserved cards full size (136, aspect 5/7); bonus and token badges 2rem / 2.6rem |
| P5 | `renderer.css:57` (`.sp-slot--buy:hover` lift only) | no preview | hover or focus on a market or reserved card shows a preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver and image load |
| P6 | `renderer.tsx:184` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |

#### Star Realms («قلمرو ستارگان») v2 (`star-realms`)

منبع: `games/star-realms/REPORT.md`.

##### 6.2 Code changes, file:line (`games/star-realms/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.css:93`, `:110` (`.sr-card--face.sr-card--md{5.4rem → 5.8rem}`), `:9` (`.sr-card--md{5.2rem}`), `:37` (`.sr-empty`), `:57` (≤480 4.2rem) | faces 93 px at every desktop size | one size token: 160 at 1600–2399, 200 at ≥2400, 130 at 900–1599, 150 on tablet, 112 at ≤600; face height from the art (149/181); text cards and `.sr-empty` get min height `cw × 181/149` and 12 px text |
| P2 | `renderer.css:27` (`.sr-side`), `:29` (`.sr-side__head` centred row), `renderer.tsx:148-159`, `:216-224` | head centred above (opp) or between (me) the cards | ≥900: side = head column 150 \| cards; head stacked (name 15, authority 30, counts, «حمله»); show `.sr-piles` (tsx:151-154, 219-222) in the tutorial too |
| P3 | `renderer.tsx:194-203` (`.sr-fleet`, `SrCard size="sm"` at :198), `renderer.css:34` | cards in play 51 px, outside my row | in-play cards at row size (`size="md"`), rendered inside `section.sr-side--me` after the bases («در بازی») |
| P4 | `renderer.tsx:242-245` (`p.sr-last`), `:139` (`TurnIndicator`), both `!framed` | repeat the log and the shell's status | hidden (merged bar = status, `.tbl-moves` = last event) |
| P5 | `renderer.css:42` (`.sr-pick--can:hover` lift only) | no preview | hover/focus on a trade, base, fleet or hand card shows its face at 320 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate`/`transform`; re-place on ResizeObserver and image load |
| P6 | `renderer.css:34` (`.sr-bases, .sr-hand, .sr-fleet, .sr-row{gap:.35rem; justify-content:center}`) | 5.6 px gaps, centred | gaps 12 (8 on phone), rows start-aligned after the head column |

#### Ticket to Ride («بلیت قطار», Iran map) v2 (`ticket-to-ride`)

منبع: `games/ticket-to-ride/REPORT.md`.

##### 6.2 Code changes, file:line (`games/ticket-to-ride/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.tsx:419-426` (`.ttr-main`, `.ttr-board-wrap`), `renderer.css:15-16` (`@container (min-width:1100px)` 1.7fr / 320px), `:21`, `:258-259` | map width from a container query on `.ttr` (`container-type:inline-size`, css:6); not height-capped | map height-led: `svg.ttr-map` `block-size: calc(100vh − 110px)`, width from the board's aspect (Iran ≈ 1.03:1), the strip beside it; no container query needed; keep no size containment |
| P2 | `renderer.tsx:502-527` (`section.ttr-market`), `renderer.css:96-108` (`.ttr-cards` `repeat(6,…)`, `.ttr-cardart{max-inline-size:84px}`, `.ttr-deck` 84) | 6-column rack under the side panel, cards ≤ 84 px | a strip column beside the map (LTR: map left, strip right): deck first, then the 5 face-up cards stacked, 172 wide (238 at ≥2400, 136 at ≤1599); the ticket / pass buttons under them |
| P3 | `renderer.tsx:530-558` (`.ttr-duo`), `renderer.css:116-118` (`.ttr-handcard` 54×100), `:124-125` (tickets ≥ 228 × 58), `:135` (`.ttr-mini` 54), `:191` | small hand cards; tickets in the side column | hand + tickets under the map (1.4fr / 1fr): hand cards at strip size with the ×n badge; tickets ≥ 258 wide, 92 tall, mini map 80 |
| P4 | `renderer.tsx:449-462` (`.ttr-panel--decide` inline when `!framed`) | in the side column | full width under the map row (or BGA's dialog once tutorials use the framed path) |
| P5 | `renderer.tsx:412-418` (`.ttr__meta`), `:425` (help line), `:587-619` (`ul.ttr-players`), `:621-634` (`details.ttr-log`) | repeat the shell (rail cards, `.tbl-moves`, the bar's status) | removed when `!framed` too (the shell has them) |
| P6 | `renderer.css:103`, `:131` (hover lift only) | no preview | hover or focus on a face-up card or a ticket shows a 320 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re-place on ResizeObserver |
| P7 | `renderer.tsx:429` (`TurnIndicator` when `!framed`) | repeats the shell's status | hidden (the merged bar carries the status) |
| P8 | `packages/ui/src/zoom.tsx:8` (`MIN = 1`) | the map can't be zoomed out below its column width | MIN 0.5, as in the fit plan (optional; the proof doesn't need it) |

##### 6.3 Assets delivered (owner's GPT batch, accepted by the leader 2026-11-29)
- **Delivered:** `ttr-card-0..8.png` (400×256), `ttr-back.png` (256×368), `ttr-ticket.png` (600×400, a blank ticket template). Source: `GPT-ASSETS/OUT/ticket-to-ride/`.
- **Code item A1:** copy them into `games/ticket-to-ride/src/art/` with the same names. They replace the 125×80 cards and the 96×138 back, so the strip and hand art are no longer scaled up. **The ticket template replaces the broken ticket art** (the old `ttr-ticket-*.png` had a □□□ glyph row). The `Ticket` component (`renderer.tsx:246-262`) draws it as the background and writes the two city names into the plates (top 11.75%, plates at left 43.3% and 5.8%, each 34.7% wide) and the points into the circle (left 81.2%, top 8.5%). Aspect 3:2, 1.5 × the card width. CP2 artboards re-rendered with the new art: `compare/cp2-ttr-*`.

#### Unmatched («آنمچد») v2 (`unmatched`)

منبع: `games/unmatched/REPORT.md`.

##### 6.2 Code changes, file:line (`games/unmatched/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.css:69-71` (`.um-main` + `@container (min-width:1150px)` 1.7fr / 1fr), `:77` (`svg.um-board` 100 %, uncapped), `renderer.tsx:573-581` | map takes 1.7fr of the container, any height | map width `min(free column, (100vh − 96px) × 1.5437)` from viewport math, floored at 912 when the column allows; ≥1900: decision panel \| map columns; below: panel under the map. No container query or size containment near `.zb` |
| P2 | `renderer.tsx:567-569` (`.um-players` above the map), `renderer.css:16` (auto-fit 300) | hero panels push the map to y ≈ 600 | ≥1900: hero column left of the map; below: a row under the hand |
| P3 | `renderer.css:231-234` (`.um-cards--hand` nowrap + `overflow-x:auto`, −34 px fan, rotate), `:186` (`.um-card{148px}`) | overlapping fan that scrolls sideways | wrap, row gap 24 and top room 26 (a selected card lifts 22), column gap 14, no negative margin, no rotation; cards 170 / 190 / 150, two per row at ≤600 |
| P4 | `renderer.css:150` (`.um-choices--compact{max-block-size:200px;overflow-y:auto}`), used at tsx:694, 703, 712 | the move list scrolls inside itself | no cap, the list wraps |
| P5 | `renderer.tsx:561-565` (`.um__meta`), `:786-790` (`.um-log`), `:571` (`TurnIndicator`), all `!framed` | repeat the bar and the log | hidden |
| P6 | `renderer.tsx:153-180` (`UmCard`), `renderer.css:4-7` (`--um-*` on `.um`), `:212` (hover lift only) | no preview | hover/focus on a hand card or hero card shows it at 300 / 440 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`, `bgvPlaceLayer`); the `--um-*` vars move to a class shared by `.um` and the portal |
| P7 | `renderer.css:7` (`.um{container-type:inline-size}`) | inline-size container | keep as is (never `size`); nothing new near `.zb` |

#### 7 Wonders Duel («عجایب هفت‌گانه (`wonders-duel`)

منبع: `games/wonders-duel/REPORT.md`.

##### 6.2 Code changes, file:line (`games/wonders-duel/src/`)
| # | file:line | today | change |
| --- | --- | --- | --- |
| P1 | `renderer.css:66` (`.wd-pyr{--cw:4.6rem;--ch:6.2rem}`), `:88` (≤480), `:13`, `:15`, `:21` (card text, cost icons) | pyramid cards 74×99 | `--cw` 105 at 1600–2399, 120 at ≥2400, 88 at ≤1599 and tablet, `min(88px, (100vw − 48px)/6.56)` on phone; `--ch = --cw × 183/120`; band `cw/9.5`, name `cw/8.5`, icons `cw/6` |
| P2 | `renderer.tsx:180-257`, `:95-112` (`City`), `renderer.css:2` (`.wd` one column) | everything stacked and centred | ≥1200: three columns (wonders \| middle \| board), LTR like BGA: each city's wonders go to the wonder column (opponent's top, own bottom), its head and strip to the middle |
| P3 | `renderer.tsx:193-207`, `renderer.css:120` (`.wd-board{inline-size:min(100%,44rem)}`) | horizontal strip | ≥1200: vertical board column, long side `min(100vh − 96px, 1100px) × 0.9`, opponent's capital on top; flat at the column width below |
| P4 | `renderer.css:31` (`.wd-wonder--sm{5.6rem;opacity:.85}`), `renderer.tsx:106` | wonders 90 px, dimmed | 200 / 230 / 150 in a 2-column grid (1 column at 1200–1365), full opacity; phone: 2 per row at 768, full row at ≤600 |
| P5 | `renderer.css:12` (`.wd-card--sm{3.2rem × 2.4rem}`), `:43` (stack gap 2px), `renderer.tsx:107-112` | built cards 51×38 | `cw × 0.62` wide, aspect 120/183 (65×99 at 1920), text 10 px, stack gap 4, strip gap 8 |
| P6 | `renderer.tsx:254-256` (`p.wd-last`), `:181` (`TurnIndicator`), both `!framed` | repeat the log and the status | hidden; the city head's name + coins (tsx:102-103) stay as the strip label (the artboard has them) |
| P7 | `renderer.css:71` (`button.wd-slot:hover` lift), native `title` (tsx:74, 104, 110, 203-204) | no preview | hover/focus on a pyramid card, wonder or built card shows a preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate`/`transform` |

##### 6.3 Assets delivered (owner's GPT batch, accepted by the leader 2026-11-29)
- **Delivered:** `wd-w3, w4, w7, w8, w10, w11, w12.png` (480×314); they are renderer `WONDERS` ids 0, 1, 4, 5, 7, 9 and 11 (Appian Way, Circus Maximus, Great Lighthouse, Hanging Gardens, Piraeus, Sphinx, Temple of Artemis). Source: `GPT-ASSETS/OUT/wonders-duel/`.
- **Code item A1:** copy them into `games/wonders-duel/src/art/` with the same names, and map wonder id → file (0→w3, 1→w4, 4→w7, 5→w8, 7→w10, 9→w11, 11→w12, plus the existing w1/w2/w5/w6/w9). The artboard's three «not in the art pack» placeholders are gone: Nilufar now shows Colossus (w2), Appian Way (w3), Hanging Gardens (w8) and Sphinx (w11). CP2 artboards re-rendered: `compare/cp2-wonders-duel-*`.

## ۴. کپی تصویرهای تحویلی (A0)

تصویرهای تازه (درخواست GPT مالک، دسته‌های ۲ و ۳، ۸ آذر) در `design/fit/assets/OUT/<game>/` هستند و منبع هر فایل در `design/fit/assets/SOURCES.md` آمده. هر فایل با **همان اسم** به `games/<slug>/src/art/` (یا زیرپوشه‌ای که ردیف گزارش گفته) می‌رود و فایل کم‌کیفیت قبلی را جایگزین می‌کند. فهرست فایل‌به‌فایل: `design/fit/assets/COPY-MAP.json`. اجرا از ریشهٔ ریپو:

```
node design/fit/assets/copy-assets.mjs --dry   # فقط شمارش
node design/fit/assets/copy-assets.mjs         # همهٔ بازی‌های این بسته
node design/fit/assets/copy-assets.mjs set skull # فقط چند بازی
```

بعد از کپی، تغییر رندرر هر بازی (ردیف A1، A2 و … در §۳) تصویرها را وصل می‌کند؛ کپی تنها کافی نیست.

| بازی (slug) | گروه | فایل‌ها | مقصد | ردیف REPORT | وضعیت |
| --- | --- | --- | --- | --- | --- |
| `abalone` | a | 3 | `games/abalone/src/art/` | AB-A1 | در این بسته |
| `amlak` | b | 21 | `games/amlak/src/art/` | A1 | در این بسته |
| `backgammon` | a | 12 | `games/backgammon/src/art/` | BG-A1 | در این بسته |
| `bohnanza` | c1 | 10 | `games/bohnanza/src/art/` | A1 | در این بسته |
| `camel-up` | b | 23 | `games/camel-up/src/art/` | A1، A2 | در این بسته |
| `checkers` | a | 5 | `games/checkers/src/art/` | CK-A1 | در این بسته |
| `cockroach-poker` | c1 | 9 | `games/cockroach-poker/src/art/` | A1 | در این بسته |
| `coup` | c1 | 6 | `games/coup/src/art/` | A1 | در این بسته |
| `crew-deep-sea` | c1 | 112 | `games/crew-deep-sea/src/art/` | A1 | در این بسته |
| `for-sale` | c1 | 27 | `games/for-sale/src/art/` | A1 | در این بسته |
| `go` | a | 5 | `games/go/src/art/` | GO-A1 | در این بسته |
| `hanabi` | c1 | 5 | `games/hanabi/src/art/` | A1 | در این بسته |
| `high-society` | c1 | 26 | `games/high-society/src/art/gc/` | A1 | در این بسته |
| `hive` | a | 20 | `games/hive/src/art/` | HV-A1 | در این بسته |
| `jaipur` | c1 | 27 | `games/jaipur/src/art/`، `games/jaipur/src/art/gc/` | A1، A2 | در این بسته |
| `line-three` | a | 1 | `games/line-three/src/art/` | LT-A1 | در این بسته |
| `ludo` | b | 4 | `games/ludo/src/art/` | **A1** | در این بسته |
| `machi-koro` | d2 | 23 | `games/machi-koro/src/art/` | A1 | در این بسته |
| `onitama` | a | 21 | `games/onitama/src/art/` | ON-A1 | در این بسته |
| `othello` | a | 3 | `games/othello/src/art/` | OT-A1 | در این بسته |
| `point-salad` | c2 | 120 | `games/point-salad/src/art/` | A1 | در این بسته |
| `quoridor` | a | 7 | `games/quoridor/src/art/` | QD-A1 | در این بسته |
| `race-galaxy` | d2 | 32 | `games/race-galaxy/src/art/` | A1 | در این بسته |
| `risk` | b | 32 | `games/risk/src/art/` | A1 | در این بسته |
| `santorini` | a | 1 | `games/santorini/src/art/` | SA-A1 | در این بسته |
| `scout` | c2 | 96 | `games/scout/src/art/` | A1 | در این بسته |
| `sea-salt-paper` | c2 | 55 | `games/sea-salt-paper/src/art/` | A1 | در این بسته |
| `sealed-bids` | c2 | 10 | `games/sealed-bids/src/art/` | A1 | در این بسته |
| `set` | c2 | 81 | `games/set/src/art/` | A1 | در این بسته |
| `six-nimmt` | c2 | 109 | `games/six-nimmt/src/art/` | A1 | در این بسته |
| `skull` | c2 | 22 | `games/skull/src/art/` | A1 | در این بسته |
| `sushi-go` | c2 | 4 | `games/sushi-go/src/art/` | A1 | در این بسته |
| `tak` | a | 3 | `games/tak/src/art/` | TK-A1 | در این بسته |
| `the-crew` | c2 | 86 | `games/the-crew/src/art/` | A1 | در این بسته |
| `the-mind` | c2 | 6 | `games/the-mind/src/art/` | A1 | در این بسته |
| `ticket-to-ride` | d2 | 11 | `games/ticket-to-ride/src/art/` | A1 | در این بسته |
| `uno` | c2 | 55 | `games/uno/src/art/` | A1 | در این بسته |
| `wonders-duel` | d2 | 7 | `games/wonders-duel/src/art/` | A1 | در این بسته |
| `yahtzee` | b | 1 | `games/yahtzee/src/art/` | A1 | در این بسته |

## ۵. موردهای باز (بازبینی مستقل ۶۲ بازی، ۹ آذر؛ `qa/RECHECK-GROUPS.md`)

بازبینی مستقل هر ۶۲ بازی گروه‌ها را روی میز آموزشی زنده در پنج اندازه و همهٔ زبانه‌ها دوباره سنجید: **همه با قاعدهٔ ۲ سبزند** و عددهای هر گروه با گزارش خودش یکی است. تنها پرچم، ریسک در ۲۵۶۰×۱۲۱۵ است که پذیرفته شد. این‌ها کار کد یا تصمیم باز است:

| # | کجا | مورد | ردیف |
| --- | --- | --- | --- |
| O1 | دایس ترون، گوشی و تبلت | صفحهٔ توانایی‌ها هنوز تصویر است (۳۱۳×۱۱۱ در گوشی، ۶۷۹×۲۴۱ در تبلت). رندرر یک فهرست HTML از توانایی‌ها لازم دارد | REPORT دایس ترون §6.2؛ بازبینی D1-2 |
| O2 | هیت، ۱۴۴۰ | پیست ۱۰۲۷ پیکسل در برابر ۱۰۳۱ BGA (٪۰٫۴ کم)؛ تنها کمبود دسکتاپ در ۶۲ بازی | بازبینی D1-1 |
| O3 | پوسته (SH17) | صفحهٔ ریسک در ۱۹۲۰ و ۱۴۴۰ و صفحه‌های گوشی ۱۲ تا ۱۵ پیکسل زیر BGA‌اند، فقط به‌خاطر اسکرول‌بار ۱۵ پیکسلی iframe سنجش. اندازه از عرض ظرف قطعی است؛ `scrollbar-gutter: stable` پیشنهاد است و منتظر تأیید | SH17؛ بازبینی B-2، B-3 |
| O4 | اونیتاما، گوشی (ON2) | کارت‌ها ۱۰۵×۶۱ می‌مانند (آرت‌بورد ۱۶۹)، چون قاعده‌های گوشی رندرر (`renderer.css:15-30`) برنده‌اند | ON2 و یادداشت ادغام اونیتاما |
| O5 | کندو، دسکتاپ (HV3) | در کندوی تازه خانه‌ها ۳۱۹ و ۲۷۱ پیکسل می‌شوند؛ کمینهٔ عرض viewBox لازم است | HV3 |
| O6 | اتللو (OT2) | تعداد مهره‌ها در کارت ریل هر بازیکن (`RailSlot`)، نه ردیفی بالای صفحه؛ در بازبینی پنل سفید ۶۱ پیکسل روی بلوک امتیاز بود و در اثبات درست شد | OT2 |
| O7 | پوسته (SH16) | در آموزش، زبانه‌ای باز شود که کار همان مرحله در آن است | SH16 |
| O8 | پوسته (SH6) | میز واقعی بازی‌های گروه‌ها هم با نسخهٔ BGA از `GameView`. میز واقعی در بازبینی باز نشد؛ با گزینهٔ A پوستهٔ آموزش همان پوستهٔ نهایی است | SH6 |
| O9 | ریسک، ۲۵۶۰×۱۲۱۵ | نقشه در عرض BGA از پنجره بلندتر است (`boardWhole` ٪۸۵). پذیرفته شد؛ اگر توسعه‌دهنده بخواهد، نقشه به ارتفاع پنجره (حدود ۱۱۹۹ عرض) محدود شود | بازبینی B-1 |

فقط روی آرت‌بورد اثبات شده (در مرحلهٔ اول آموزش خالی‌اند): کارت‌های رزرو کهربا، تاس ماچی کورو، ناوگان قلمرو ستارگان، پنل پرداخت مسیر بلیت قطار، کارت‌های بازی‌شدهٔ سوشی، دست دور کرو، پشته‌های جمجمه، کپهٔ ذهن، دسته‌های ست، چیپ‌های مزایده، شوی اسکات، سندهای املاک، شبکهٔ ده‌نفرهٔ اونو، و چند ناحیهٔ خالی گروه ج۱.

## ۶. فهرست بر اساس فایل (خودکار از گزارش‌ها، «tools/code_index_v3.py» (فایل کارگاه طراحی؛ در این زیپ نیست))

## A. فایل‌های مشترک (قاب، پوسته، DS)


### `apps/web/src/pages/Table.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 701 | Tutorials render in `GameView` without the BGA variant (`Table.tsx:701`, renderer at `:744`). | «workers/group-a-v2/cp3/games/backgammon/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 701 | `GameView` without the BGA variant (`Table.tsx:701`), `DockSlot` inline (`Table.tsx:744`). Real tables: option A, §6.1 SH6. | «workers/group-b-v2/cp3/games/yahtzee/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 702–703 | C1 / `apps/web/src/pages/Table.tsx:702-703` (`.tbl-top` / `<GameBar>`) and `games/terraforming-mars/src/renderer.tsx:912` (`{!phone && bar}`) / the action bar is a 200 px card in the felt, sticky at `--z-dock` (`renderer.css:30`) / `GameBar` gets a `TopSlot… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 702–718 | `apps/web/src/pages/Table.tsx:702-718` (GameBar): render a `BarSlotHost` node between the title and `actions`; `Table.tsx:744` passes it to the renderer next to `RailSlotHost`. | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 702–718 | SH1 + SH2 / `Table.tsx:702-718` (`GameBar`), `:760-774` (`ActionDock`) / the dock (status, clock, tutorial buttons) is a row under the felt / one merged top bar: the status, clock and tutorial buttons go into the game bar (`BarSlot`); `.tbl-top` sticky. The… | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 703 | `packages/ui/src/dock.tsx:29-35` (`RailSlot` pattern) + `apps/web/src/pages/Table.tsx:703` (`<GameBar …>`) / add `BarCtx` / `BarSlotHost` / `BarSlot` like `RailSlot`; `GameBar` gets a `middle` slot node that `Table.tsx` fills from the renderer / | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 703 | `renderer.tsx:625-633` (`.bdr-top`: tabs + فا/EN) and `Table.tsx:703` GameBar meta/latin / desktop: tabs are phone-only already; move فا/EN into the GameBar ⋮ menu, so the row disappears on desktop. At L (<1800) the GameBar meta line and Latin name also go … | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 703 | `apps/web/src/pages/Table.tsx:703` (`GameBar`) + `:538–545` (portal pattern) / gamebar and action bar are two rows / Bar slot in `GameBar`; the renderer portals `bar` (`renderer.tsx:972`) into it: **one row**. Under 1800 the Latin subtitle is hidden; the ga… | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | `apps/web/src/pages/Table.tsx:702-718` (GameBar): render a `BarSlotHost` node between the title and `actions`; `Table.tsx:744` passes it to the renderer next to `RailSlotHost`. | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | Live table:** the tutorial `/tables/7c837d3d-a5e0-42f9-9c63-37c08f17e6e7` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`). | «workers/group-a-v2/cp3/games/abalone/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | B4 / `renderer.tsx` `.bgm__actions` + `Table.tsx:744` / tutorials pass `DockSlotHost value={null}`, so the buttons sit under the board / pass the bar slot in tutorials too (`BarSlot`, SH1), so roll / undo / confirm are in the merged bar / | «workers/group-a-v2/cp3/games/backgammon/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | `DockSlot` renders its buttons inline (`DockSlotHost value={g.tutorial ? null : toDock}`, `Table.tsx:744`). | «workers/group-a-v2/cp3/games/backgammon/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | Live table:** the tutorial `/tables/6ed7f8af-b1b9-4be0-9fe0-7028d780b073` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`). | «workers/group-a-v2/cp3/games/checkers/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | Live table:** the tutorial `/tables/3402a4c7-db78-49c4-b5da-96b3405bc31e` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`). | «workers/group-a-v2/cp3/games/go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | Live table:** the tutorial `/tables/a8b777f2-0380-479f-958d-7216b86dc433` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`). | «workers/group-a-v2/cp3/games/hive/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | Live table:** the tutorial `/tables/2329441b-aa05-4b71-bfc5-a90918e0fe6d` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`). | «workers/group-a-v2/cp3/games/line-three/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | Live table:** the tutorial `/tables/fb0b56d0-5af4-4e54-8fc9-0e7dbce515b3` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`). | «workers/group-a-v2/cp3/games/onitama/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | Live table:** the tutorial `/tables/9c4e7d32-d8b3-408b-9bff-f520c1812573` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`). | «workers/group-a-v2/cp3/games/othello/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | Live table:** the tutorial `/tables/61752fab-07bf-46a9-8b2b-3014c21e75bb` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`). | «workers/group-a-v2/cp3/games/quoridor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | Live table:** the tutorial `/tables/de0fc8df-16f4-4d15-a9d8-db6ff02ca304` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`). | «workers/group-a-v2/cp3/games/santorini/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | Live table:** the tutorial `/tables/f336aca3-b952-43a4-bed5-a3780302b6a3` («workers/group-a/tables.json» (فایل کارگاه طراحی؛ در این زیپ نیست)). It renders in `GameView`, not framed, with `DockSlot` inline (`Table.tsx:744`). | «workers/group-a-v2/cp3/games/tak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | `GameView` without the BGA variant (`Table.tsx:701`), `DockSlot` inline (`Table.tsx:744`). Real tables: option A, §6.1 SH6. | «workers/group-b-v2/cp3/games/yahtzee/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | «ارتباط (یک بار)» in the merged bar: in tutorials `Dock` renders inline (`DockSlotHost` is null, `Table.tsx:744`). | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | Step 0:** buy phase, round 1. Properties 8 and 25 are on the table; the learner bids first and is asked to bid 2 (`rules.ts:154`, `:258`). Both players hold 18 coins and no properties, so the own-properties row is empty («هنوز ملکی ندارید»). In tutorials th… | «workers/group-c1-v2/cp3/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | Step 0:** late game. The yacht (9) is on auction, 2 of 4 red cards are out, and no one has bid yet (`rules.ts:174-183`). The learner has won the perfume (5) and a prestige, the rival the piano (7), the horse (8) and a prestige. The learner's hand is 1, 2, 6… | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | «روی سفر …» and «دور بینداز» in the merged bar. In tutorials `DockSlotHost` is null (`Table.tsx:744`), so they stay inline in `.lc__actions` (`renderer.tsx:140`). | «workers/group-c1-v2/cp3/games/lost-cities/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | «برمی‌دارم» and «نه، مرسی!» in the merged bar. In tutorials `DockSlotHost` is null (`Table.tsx:744`), so they stay inline in `.nt__actions` (`renderer.tsx:84`). | «workers/group-c1-v2/cp3/games/no-thanks/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | C1 / `apps/web/src/pages/Table.tsx:702-703` (`.tbl-top` / `<GameBar>`) and `games/terraforming-mars/src/renderer.tsx:912` (`{!phone && bar}`) / the action bar is a 200 px card in the felt, sticky at `--z-dock` (`renderer.css:30`) / `GameBar` gets a `TopSlot… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 760 | `apps/web/src/pages/Table.tsx:760` (tutorial `ActionDock`; component `packages/ui/src/bgv/bgv.js:1024`) / on desktop the tutorial card shows the whole step text: 686 px tall at 240 wide, so the rail's player panels start at y 774 / **Leader decision 2026-11… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 760 | `apps/web/src/pages/Table.tsx:760` / tutorial `ActionDock` is a 243 px row under the felt (y 4826 on a 5081 page) / Desktop BGA tables: render the tutorial card at the top of the rail column (row 2, col 1). Buttons size to their text; the «حرکت با شماست» li… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 760 | `apps/web/src/pages/Table.tsx:760` (`<ActionDock className="tbl-dock">` for tutorials; component `packages/ui/src/bgv/bgv.js:1024`) / desktop: the tutorial card renders at the foot of the rail (GLOBAL-SPEC §2). Collapsed by default to the step title + «بیشت… | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 760 | C8 / `table.css:85` (`.tbl-dock--bga{display:none}`) and `Table.tsx:760` / the tutorial dock is a 268 px row under the felt / unchanged by this redesign (S10: the tutorial card goes into the rail, collapsible). / | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 760–774 | `apps/web/src/pages/Table.tsx:760-774` (tutorial ActionDock): on desktop, render the tutorial card at the foot of the rail instead of under the felt (GLOBAL-SPEC §2). | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 760–774 | SH5 / `Table.tsx:760-774` (`.tbl-tutorial` in the dock) / the tutorial card is a full-width row under the table / foot of the rail, under the player cards; collapsed to title + «بیشتر ▾». When open, capped at `min(33dvh, free space)` and only its text scrol… | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 760–774 | SH5 / `Table.tsx:760-774` (`.tbl-tutorial` in the dock) / full-width row under the table / foot of the rail, collapsed to title + «بیشتر ▾»; open = text capped at `min(33dvh, free space)`, only the text scrolls / | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 760–774 | SH5 / `Table.tsx:760-774` (`.tbl-tutorial`) / full-width row under the table / foot of the rail, collapsed to title + «بیشتر ▾»; open = text capped at `min(33dvh, free space)`, only the text scrolls / | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `apps/web/src/styles/table.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 29 | `#right-side` / player panels (240×199), then the log / 240, sticky / rail **sticky**: player cards (rage, cards, rage/axes/horns x/max, glory), then the **log feed** (the only inner scroll); 300 at XL, **240 at L** (D2), compact cards at L; the tutorial ca… | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 29 | `apps/web/src/styles/table.css:29` `.tbl-rail{overflow-y:auto}` and `:81` `--rail-w: 300px` / BGA shell + blood-rage: rail `position: sticky; top: gamebar + 12; max-block-size: 100dvh − …`, only `.tbl-moves` scrolls (feed); `@media (max-width: 1799px) { --r… | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 29 | `apps/web/src/styles/table.css:29` / `.tbl-rail { overflow-y: auto }` / Gaia: sticky `top: 8px`, `align-self: start`; the log is a fixed list of the latest entries / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 29–30 | `apps/web/src/styles/table.css:29-30`: for `.tbl-screen--brass` the rail drops `overflow-y: auto` (no max height); panels show whole, and only `.tbl-moves` / `.br-log` scroll (feed, ≤ 300 px). It is sticky only when its whole content fits the viewport (a me… | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 29–30 | SH3 + SH4 + SH11 / `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` / rail 296; it scrolls inside itself; names are cut by an ellipsis / rail 240; `overflow: visible`, only `.tbl-moves` is a fe… | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 29–30 | SH3 + SH4 + SH11 / `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `table.css:29-30`, `bundle.css:432` / rail 296, scrolls inside itself, names cut / rail 240, `overflow: visible`, only `.tbl-moves` scrolls; sticky only when it fits; names wrap / | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 29–30 | SH3 + SH4 + SH11 / `packages/ui/src/bgv/tokens.css:355`, `apps/web/src/styles/table.css:29-30`, `bundle.css:432` / rail 296, scrolls inside, names ellipsized / rail 240, `overflow: visible`, only `.tbl-moves` a feed, sticky only when it fits, names wrap / | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 80 | `apps/web/src/styles/table.css:80`: add `.tbl-screen--brass { --rail-w: 260px; }` (BGA's rail is 240; ours fits the Persian panel). | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 80 | C7 / `apps/web/src/styles/table.css:80` (`.tbl-screen--bga{--rail-w:360px}`) and `:29` (`.tbl-rail{overflow-y:auto}`) / rail 360, scrolls inside / TM rail 240 (BGA). `position: sticky; top: 80px; overflow: visible`. At 900–1699 the rail is static (flows wit… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 81 | `apps/web/src/styles/table.css:81` / `.tbl-screen--ark-nova { --rail-w: 300px }` (shared with Gaia and Blood Rage) / Split it out: `.tbl-screen--ark-nova { --rail-w: 240px; }` (BGA `#right-side` = 240). / | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 81 | `apps/web/src/styles/table.css:81` / `--rail-w: 300px` for Gaia / `240px` (BGA). Gutters 8 on the Gaia table (`packages/ui/src/bgv/bundle.css:345`, padding / gap `--space-3` → 8 px) / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 85 | `apps/web/src/pages/Table.tsx:760` (`<ActionDock className="tbl-dock">` for tutorials; component `packages/ui/src/bgv/bgv.js:1024`) / desktop: the tutorial card renders at the foot of the rail (GLOBAL-SPEC §2). Collapsed by default to the step title + «بیشت… | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 85 | C8 / `table.css:85` (`.tbl-dock--bga{display:none}`) and `Table.tsx:760` / the tutorial dock is a 268 px row under the felt / unchanged by this redesign (S10: the tutorial card goes into the rail, collapsible). / | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 86 | : `apps/web/src/styles/table.css:86`: show the Gaia rail on tablet (2 columns, on top). | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 94 | `apps/web/src/styles/table.css:94` and the app shell (`.bgv-app__main` padding 32 px; `.bgv-tablescreen--desk` padding and gap 12 px) / at 2560 the table loses 44 px on each side; the left scrollbar (RTL page scroll) takes 15 px more, so the map ended under… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 94 | `apps/web/src/styles/table.css:94` / desk grid `var(--rail-w) minmax(0,1fr)`; rows from `.bgv-tablescreen--desk` (`gamebar minmax(0,1fr) auto`) / For `.tbl-screen--ark-nova`: `grid-template-rows: var(--gamebar-h) auto 1fr; align-items: start; block-size: au… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 94 | SH9 + SH10 + SH13–SH15 / `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) / wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs / gutter… | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 94 | SH9 + SH10 + SH13–SH15 / `.bgv-app__main` / `bundle.css:345`, `table.css:94`, `bundle.css:786-791` / wide gutters, rows stretched, no phone tabs / gutters 8 + 4 on phone; rows `gamebar auto 1fr`; phone/tablet header = game bar + tab bar, sticky; per-game ta… | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `crew-deep-sea/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 96–107 | Step 0:** task draft (`crew-deep-sea/src/rules.ts:96-107`). Three open tasks: «دست‌کم یک ۹ ببرید» (no art, a text label), «دقیقاً ۱ دست ببرید» and «دست آخر را ببرید» (task art). The learner is commander and is asked to take the nine task (`rules.ts:113`). T… | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `packages/ui/src/bgv/bgv.js`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 1024 | `apps/web/src/pages/Table.tsx:760` (tutorial `ActionDock`; component `packages/ui/src/bgv/bgv.js:1024`) / on desktop the tutorial card shows the whole step text: 686 px tall at 240 wide, so the rail's player panels start at y 774 / **Leader decision 2026-11… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 1024 | `apps/web/src/pages/Table.tsx:760` (`<ActionDock className="tbl-dock">` for tutorials; component `packages/ui/src/bgv/bgv.js:1024`) / desktop: the tutorial card renders at the foot of the rail (GLOBAL-SPEC §2). Collapsed by default to the step title + «بیشت… | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `packages/ui/src/bgv/bundle.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 345 | `apps/web/src/styles/table.css:81` / `--rail-w: 300px` for Gaia / `240px` (BGA). Gutters 8 on the Gaia table (`packages/ui/src/bgv/bundle.css:345`, padding / gap `--space-3` → 8 px) / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 345 | SH9 + SH10 + SH13–SH15 / `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) / wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs / gutter… | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 345 | SH9 + SH10 + SH13–SH15 / `.bgv-app__main` / `bundle.css:345`, `table.css:94`, `bundle.css:786-791` / wide gutters, rows stretched, no phone tabs / gutters 8 + 4 on phone; rows `gamebar auto 1fr`; phone/tablet header = game bar + tab bar, sticky; per-game ta… | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 432 | `packages/ui/src/bgv/bundle.css:432` / `.bgv-pcard__name b` nowrap with ellipsis / In a 240 rail: wraps at 13 px; league shown as its shield / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 432 | SH3 + SH4 + SH11 / `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` / rail 296; it scrolls inside itself; names are cut by an ellipsis / rail 240; `overflow: visible`, only `.tbl-moves` is a fe… | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 432 | SH3 + SH4 + SH11 / `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `table.css:29-30`, `bundle.css:432` / rail 296, scrolls inside itself, names cut / rail 240, `overflow: visible`, only `.tbl-moves` scrolls; sticky only when it fits; names wrap / | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 432 | SH3 + SH4 + SH11 / `packages/ui/src/bgv/tokens.css:355`, `apps/web/src/styles/table.css:29-30`, `bundle.css:432` / rail 296, scrolls inside, names ellipsized / rail 240, `overflow: visible`, only `.tbl-moves` a feed, sticky only when it fits, names wrap / | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | SH9 + SH10 + SH13–SH15 / `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) / wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs / gutter… | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 786–791 | SH9 + SH10 + SH13–SH15 / `.bgv-app__main` / `bundle.css:345` gutters, `table.css:94` grid rows, `bundle.css:786-791` (phone) / wide gutters; the table is stretched to the window height; on phone the rail strip scrolls sideways and there are no tabs / gutter… | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 786–791 | SH9 + SH10 + SH13–SH15 / `.bgv-app__main` / `bundle.css:345`, `table.css:94`, `bundle.css:786-791` / wide gutters, rows stretched, no phone tabs / gutters 8 + 4 on phone; rows `gamebar auto 1fr`; phone/tablet header = game bar + tab bar, sticky; per-game ta… | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `packages/ui/src/bgv/tokens.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 355 | SH3 + SH4 + SH11 / `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `apps/web/src/styles/table.css:29-30`, `bundle.css:432` / rail 296; it scrolls inside itself; names are cut by an ellipsis / rail 240; `overflow: visible`, only `.tbl-moves` is a fe… | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 355 | SH3 + SH4 + SH11 / `packages/ui/src/bgv/tokens.css:355` (`--rail-w:296px`), `table.css:29-30`, `bundle.css:432` / rail 296, scrolls inside itself, names cut / rail 240, `overflow: visible`, only `.tbl-moves` scrolls; sticky only when it fits; names wrap / | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 355 | SH3 + SH4 + SH11 / `packages/ui/src/bgv/tokens.css:355`, `apps/web/src/styles/table.css:29-30`, `bundle.css:432` / rail 296, scrolls inside, names ellipsized / rail 240, `overflow: visible`, only `.tbl-moves` a feed, sticky only when it fits, names wrap / | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `packages/ui/src/dock.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 29–35 | `packages/ui/src/dock.tsx:29-35` (`RailSlot` pattern) + `apps/web/src/pages/Table.tsx:703` (`<GameBar …>`) / add `BarCtx` / `BarSlotHost` / `BarSlot` like `RailSlot`; `GameBar` gets a `middle` slot node that `Table.tsx` fills from the renderer / | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 30–36 | `packages/ui/src/dock.tsx:30-36` (RailCtx / RailSlot): add the same pair for the top row, `BarCtx` / `BarSlot`, so a renderer can put its status bar into the GameBar (decision C). | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `packages/ui/src/zoom.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 2 | B1 / `packages/ui/src/zoom.css:2,8` (`.zb`, `.zb__controls`) / controls in a row above the board / for BGA-layout games: `.zb` is a centred LTR grid `auto auto`; `.zb__controls` is a column at the board's left edge (desktop only) / | «workers/group-a-v2/cp3/games/backgammon/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 7 | A5 / `packages/ui/src/zoom.css:7` (`.zb__controls` above the board, `order:-1`) / toolbar row above the board / on the board's left margin (column), as in Ludo's proof; never over the board / | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 7 | L3 / `packages/ui/src/zoom.css:7` (`.zb__controls` above the board) / a toolbar row above the board / on the board's empty left margin (GLOBAL-SPEC §0.11) / | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 7 | R3 / `packages/ui/src/zoom.css:7` (`.zb__controls` above the board) / toolbar row above the map / on the map's west ocean (left 0.6 %, top 20 %), as Small World's pan/zoom tools; never over a territory; phone and tablet keep the row above the map / | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 7 | S5 / `packages/ui/src/zoom.css:7` (`.zb__controls` above the board) / takes a row above the board / desktop: a column on the board's empty left margin (GLOBAL-SPEC §0.11) / | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 8 | B / zoom column (+ / −) on the board's left edge / `.zb__controls`, a row above the board (`zoom.css:8`) / a column left of the board (`ga-board.css`) / B1 / | «workers/group-a-v2/cp3/games/backgammon/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 8 | renderer.tsx:180 / @bg/ui zoom.css:8 / the ZoomBoard toolbar is − + ⟲, above the board on the right / CP2: − + «کل نقشه» in the band, left side / | «workers/group-d1-v2/games/cryptid/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `packages/ui/src/zoom.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 8 | P8 / `packages/ui/src/zoom.tsx:8` (`MIN = 1`) / the map can't be zoomed out below its column width / MIN 0.5, as in the fit plan (optional; the proof doesn't need it) / | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 108–116 | Lint: `node ../../tools/lint.js snakes-ladders` finds all 33 classes in the live code (0 missing). Game classes checked by hand against the JSX: `.sl` :125, `.sl-main` :150, `.sl-board` :152, `.sl-token` :160, `.sl-side` :173, `.sl-roll` :186, `.sl-die` :43… | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

## B. فایل‌های هر بازی


### `games/abalone/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 16 | AB1 / `renderer.css:16` (`.abl-board`) / capped by `--gf-b` / `inline-size: max(520px, min(<free column>, (100dvh − bar − 48px) × 705/659))` / | «workers/group-a-v2/cp3/games/abalone/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 16 | B / one fixed board, centred (Reversi) / `svg.abl-board` capped (`renderer.css:16`) / `var(--fp-board)` with aspect 705/659, centred; zoom column left / AB1, B1 / | «workers/group-a-v2/cp3/games/abalone/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/abalone/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 118–126 | AB2 / `renderer.tsx:118-126` / sides row above the board / pushed-off tray + marbles on the board in each rail card / | «workers/group-a-v2/cp3/games/abalone/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 118–126 | C / counts in the panels / `.abl__bar` (sides with the pushed-off tray) above the board (`renderer.tsx:118-126`) / moved to the top of the rail / AB2 / | «workers/group-a-v2/cp3/games/abalone/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 180–182 | AB3 / `renderer.tsx:180-182` / tutorial: actions inline / bar slot in tutorials too (SH1) / | «workers/group-a-v2/cp3/games/abalone/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/amlak/src/board-art.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 85–112 | A6 / `board-art.tsx:85-112` (pawn tokens, SVG) / no preview / hover or focus on a deed (side panel, square card, deeds row) or a pawn shows a preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`): the deed at 340, or the pawn's art … | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 85–112 | Hover on pawn tokens:** the tokens are SVG `<g>` inside the board (`board-art.tsx:85-112`). Cloning them into an HTML portal draws nothing, so the proof previews deeds only (A6). | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/amlak/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 8 | Freeze guard:** v1's renderer froze under `container-type: size`. The proof adds no container query and no size containment. `.am`'s own `container-type: inline-size` (`renderer.css:8`) stays; its `@container` rule (`:10`) is overridden with `!important`. T… | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 9–10 | A1 / `renderer.css:9-10` (`.am-main`, `@container (min-width:900px)` `minmax(0,660px) minmax(280px,1fr)`), `:15` (`.amb` `min(100%, 660px)`) / board capped at 660 at every size / `.am-main` = `[minmax(44px,1fr) \/ board \/ minmax(240px,300px)]` LTR, gap 28,… | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 10 | The board is capped at 660 (`renderer.css:10`, `:15`) at every desktop size: 46 % of the window height at 2560, 61 % at 1920. | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 221–232 | A3** / `renderer.tsx:252-259` (`section.am-fan`, framed branch only), `renderer.css:221-232` (fan: 128 wide, −36 overlap, 92 tall, `overflow: hidden`), `:235` (phone `overflow-x: auto`, an inner scroller) / your deeds as cards exist only in the framed dock … | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/amlak/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 252–259 | A3** / `renderer.tsx:252-259` (`section.am-fan`, framed branch only), `renderer.css:221-232` (fan: 128 wide, −36 overlap, 92 tall, `overflow: hidden`), `:235` (phone `overflow-x: auto`, an inner scroller) / your deeds as cards exist only in the framed dock … | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 252–259 | The own-deeds row under the board** (design: deeds 200 wide, in a wrapping row, sets outlined). `.am-fan` exists only in the framed `DockSlot` (`renderer.tsx:252-259`). The tutorial branch has no element listing your deeds as cards (A3). | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 253 | D / (BGA: a player's hand under the board) / **own-deeds row under the board: not in the tutorial DOM.** `.am-fan` renders only in the framed branch (`renderer.tsx:253`). Not faked. / – / **A3** / | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 266–404 | Lint: `node ../../tools/lint.js amlak` finds all 34 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the non-framed branch (`renderer.tsx:266-404`), because the lint regex matches substrings and also p… | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 274 | A7 / `renderer.tsx:274` (`SquareCard`, `:410-413`) / the picked square's card sits under the board / keep it under the board inside `.am-boardcol` (the proof leaves it there); it must not push the board's top off the first screen / | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 277–366 | A4 / `renderer.tsx:277-366` (`.am-side`) / decision panel, manage and trade panels stacked, 799 wide at 1920 / the decision column, 300 (256 at ≤ 1440): drawn card, decision panel, then manage and trade; the deed for a buy shown full width inside the panel / | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 295 | The side column shows the decision panel with «تاس بریز» inline (`DockSlot` renders inline in tutorials, `renderer.tsx:295`). It also shows «مدیریت املاک» (`:355`, open because mortgaging is allowed) and «پیشنهاد معامله» (`:361`). | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 369–395 | A2 / `renderer.tsx:369-395` (`ul.am-wallets`), `:398-401` (`details.am-log`), `:269` (`TurnIndicator`) / repeat the shell (rail cards, `.tbl-moves`, the bar's status) / removed when `!framed` too / | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 417 | Code item A1:** copy them into `games/amlak/src/art/` with the same names (with the 7 already in the repo), add a deed-art map by square id and render it in `Deed` (`renderer.tsx:417`, today a CSS deed), so every deed (side panel, square card, the own-deeds… | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/amlak/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 780 | Step 0 (likely shown):** phase `roll` (`rules.ts:780`). Both pawns are on «شروع». The learner has 500 and «خیابان شوش»; the bot has 5 and «خیابان مولوی». | «workers/group-b-v2/cp3/games/amlak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/ark-nova/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 16–18 | `games/ark-nova/src/renderer.css:16-18` / `.an-desk` grid `1fr 300px`, `.an-main` flex column / `.an-cols { display:grid; direction:ltr; grid-template-columns: minmax(0,56.5fr) minmax(0,43.5fr); gap: 8px 12px; align-items:start }`, children `direction: rtl`… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 65 | `games/ark-nova/src/renderer.tsx:889-893` / `.an-zoom` rendered in place, `position: fixed` at the bottom-left corner (`renderer.css:65`) / `createPortal(zoom, document.body)` with `data-layer="hover"` and `data-trigger`. In a layout effect: `bgvPlaceLayer(… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 95 | `games/ark-nova/src/renderer.css:95` / `.an-folder .an-card{--cw:calc(100% - 14px)}` / `calc(100% - 6px)` with folder padding `0 3px 4px` (keeps the card ≥ BGA at 1440: 91 px). Hide `.an-folder__cost` and the display zone's head on desktop; the range is the… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 101–112 | `games/ark-nova/src/renderer.css:101-112` (association block) / `.an-assoc2` centres its items: the 100%-wide project tiles collapse to 0 inside it; `.an-pslot` keeps `inline-size: var(--pw)` and the 400/176 aspect / `.an-assoc2{justify-items:stretch}`, `.a… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 112 | `games/ark-nova/src/renderer.css:112` / `.an-pbot{inline-size:var(--pw,230px);max-inline-size:44vw}` / Inside the cons zone: `.an-projband{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}` (phone: 2), `.an-pbot{inline-size:100%;max-inline-size:no… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 163–165 | `games/ark-nova/src/renderer.css:163-165` / `.an-stack2` 2 × 120 with `.an-stackcard` margin `-1.395 × .82` (cards overlap, 18% visible) / `.an-stack2{grid-template-columns:repeat(2,150px);gap:6px}`, `.an-stack2 .an-card{--cw:150px}`, no negative margin. BG… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 175 | `games/ark-nova/src/renderer.css:175` / `.an-acts` grid with `gap:1.6%; padding-inline:2%; margin-block-start:-3.4%` (the clip strip) / Desktop: flex, `gap:8px`, `margin:0; padding:0`, `.an-act{flex:1 1 0}`. Hide `.an-clips`. The action cards then fill the … | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 245–262 | `games/ark-nova/src/renderer.tsx:221-227` + `renderer.css:245-262` (`.an-bpi` row of `.an-bc` counters in the rail panel) / the audit's `noOverlap` flags 4 hits of `img` + `b.an-num` (12×13 px): the money / X-token / reputation numbers are drawn on or again… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 331–333 | `games/ark-nova/src/renderer.tsx:874-878` / 3 tabs: `zoo`/«باغ‌وحش من», `boards`/«بوردها», `players`/«بازیکنان» / 4 tabs:<br>• `table` «میز و باغ‌وحش» = display + zoo + action cards<br>• `assoc` «انجمن» = cons zone<br>• `cards` «کارت‌های من» = hand + played… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 338 | `games/ark-nova/src/renderer.css:338` / phone `.an-bar{order:99;max-block-size:60dvh;overflow:auto}` / `position:static; order:0; max-block-size:none; overflow:visible`: a normal row at the top of the tab, like the desktop status line. As a sticky foot it w… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 340 | `games/ark-nova/src/renderer.css:340, 343` / phone `.an-bar .an-options{overflow-x:auto}`, `.an-phonestat{overflow-x:auto}` / `flex-wrap: wrap; overflow: visible`. / | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 357–359 | `games/ark-nova/src/renderer.css:357-359` / phone `.an-pool{grid-template-columns:repeat(6,150px);overflow-x:auto}`, `.an-rep{min-inline-size:900px}`, `.an-zone:has(.an-rep){overflow-x:auto}` / `.an-pool`: 3 columns (phone), 6 (tablet). Remove `min-inline-s… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 357–364 | `games/ark-nova/src/renderer.css:357-364` (phone sizes) / hand 104, played 64 overlapping / Hand: 3 per row (phone), 128 (tablet). Played 150, 2 columns, full. / | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/ark-nova/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 221–227 | `games/ark-nova/src/renderer.tsx:221-227` + `renderer.css:245-262` (`.an-bpi` row of `.an-bc` counters in the rail panel) / the audit's `noOverlap` flags 4 hits of `img` + `b.an-num` (12×13 px): the money / X-token / reputation numbers are drawn on or again… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 377 | `games/ark-nova/src/renderer.tsx:377` (`Played` stack card) / `CardImg cw={120}` → inline `--cw:120px` on each played card / `cw={150}` (154 at ≥ 2400, from the owner's BGA shot), full card, no overlap (see #14). / | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 612 | `games/ark-nova/src/renderer.tsx:612` / hand `CardImg cw={128}` (rendered as inline `style="--cw:128px"`, so a stylesheet can only beat it with `!important`) / `cw="var(--an-card)"`, where `--an-card` = the display card's width (BGA's «hand above played car… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 628 | `games/ark-nova/src/renderer.tsx:628` / `.an-pool bgv-scroll-x` / Drop `bgv-scroll-x`; the display never scrolls sideways. / | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 744 | `games/ark-nova/src/renderer.tsx:744` / `.an-maptext` paragraph under the map / Desktop: an (i) tooltip on the notebook (`.an-note2`), as BGA's «?». Phone: keep the paragraph. / | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 745 | `games/ark-nova/src/renderer.tsx:745` / `<Played …/>` inside `zooZone` / Lift it to a `played` const; render it in `.an-colM` (desktop) and in tab «کارت‌های من» (phone). / | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 863–886 | `games/ark-nova/src/renderer.tsx:863-886` / `.an-main` = bar, phonestat, tabs, result, draft, **hand, display, cons, zoo** in one column / Desktop: `<div className="an-cols"><div className="an-colL">{displayZone}{zooZone}</div><div className="an-colM">{cons… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 874–878 | `games/ark-nova/src/renderer.tsx:874-878` / 3 tabs: `zoo`/«باغ‌وحش من», `boards`/«بوردها», `players`/«بازیکنان» / 4 tabs:<br>• `table` «میز و باغ‌وحش» = display + zoo + action cards<br>• `assoc` «انجمن» = cons zone<br>• `cards` «کارت‌های من» = hand + played… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 889–893 | `games/ark-nova/src/renderer.tsx:889-893` / `.an-zoom` rendered in place, `position: fixed` at the bottom-left corner (`renderer.css:65`) / `createPortal(zoom, document.body)` with `data-layer="hover"` and `data-trigger`. In a layout effect: `bgvPlaceLayer(… | «workers/ark-nova-v2/games/ark-nova/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/azul/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 109–110 | renderer.css:109-110 / Opponent boards `min(100%, 27rem)`, own `min(100%, 38rem)` (608 px, wall tiles 48) / Every board the same size: 804 px with this art (wall tiles 63; CP2 754/63, BGA 62) / | «workers/group-d1-v2/games/azul/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 152–158 | renderer.tsx:165-183, renderer.css:152-158 / Factories on a ring (inline `left/top` %, absolute, `translate(-50%,-50%)`), centre absolutely centred with `overflow: auto` / BGA/CP2 grid of factory discs (3 per row) and the centre pool as its own plate under … | «workers/group-d1-v2/games/azul/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 157 | renderer.css:157, 159 / Factory tiles `clamp(1rem, 6.2cqi, 1.9rem)` (≤ 30 px), centre tiles ≤ 24 px / 68 px factory tiles at 1920 (CP2), centre ≈ 45 px / | «workers/group-d1-v2/games/azul/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/azul/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 153–158 | renderer.tsx:153-158 / Row / floor / cancel buttons only via DockSlot when framed; in the tutorial GameView you place by tapping a line / CP2 bar: «به کف», «انصراف». CSS cannot add them / | «workers/group-d1-v2/games/azul/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 160 | renderer.tsx:160 / TurnIndicator in the felt when not framed / Status into the merged bar (CP2: «نوبت شما · گذاشتن کاشی» + hint). CP2 also has a «در دست شما: [tiles] …» line above your board showing the picked tiles; the live DOM has no picked-tiles view / | «workers/group-d1-v2/games/azul/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 161 | renderer.tsx:161 / `.az__round` text only / Bag art (`azul-bag.png` is already shipped, used only when framed at line 184) with «N کاشی در کیسه» / | «workers/group-d1-v2/games/azul/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 165–183 | renderer.tsx:165-183, renderer.css:152-158 / Factories on a ring (inline `left/top` %, absolute, `translate(-50%,-50%)`), centre absolutely centred with `overflow: auto` / BGA/CP2 grid of factory discs (3 per row) and the centre pool as its own plate under … | «workers/group-d1-v2/games/azul/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 267 | renderer.tsx:267 / `open` defaults to false for opponents under 40 rem, so on phone their boards are folded to a summary and the «حریفان» tab shows no board / Open by default (CP2 phone «حریفان» shows whole boards); keep the fold button / | «workers/group-d1-v2/games/azul/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 274–275 | renderer.tsx:274-275 / «در نوبت» pill + score pill inside a centred pill header / CP2: full-width name strip, name and «شما» on the right, «N امتیاز» on the left, seat-colour edge / | «workers/group-d1-v2/games/azul/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 284 | renderer.tsx:284 / ScoreTrack drawn above every board when not framed / Drop it in GameView (CP2: score in the board's header strip) / | «workers/group-d1-v2/games/azul/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/backgammon/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 17 | B2 / `renderer.css:17` (`.bgm-board`) / `max-inline-size: min(980px, var(--gf-b))` (v1 cap, 720–760 px live) / `inline-size: max(726px, min(<free column>, (100dvh − bar − 48px) × 1.354)); max-inline-size: none`; phone and tablet 100 % / | «workers/group-a-v2/cp3/games/backgammon/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 17 | C / drawn board 726×536, fixed / `svg.bgm-board`, `max-inline-size: min(980px, var(--gf-b))` (`renderer.css:17`) / `inline-size: var(--fp-board)` = max(726, min(free column, (100vh − bar − 48) × 1.354)); centred / B2 / | «workers/group-a-v2/cp3/games/backgammon/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/backgammon/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 12–13 | BG6 / `renderer.tsx:12-13`, `:287` / cube art for faces 1 and 2 only; higher faces are a plain square / import `backgammon-cube-{4,8,16,32,64}.png` and map the value to its face. **Leader decision (2026-11-29): the cube starts on 64**, as a physical doublin… | «workers/group-a-v2/cp3/games/backgammon/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 174–190 | B3 / `renderer.tsx:174-190` (`.bgm__players`) / players row above the board when not framed / in the BGA layout, render pip / borne off / cube through `RailSlot` into each player's card (or skip the row and let the rail card show them) / | «workers/group-a-v2/cp3/games/backgammon/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 214 | BG7 / `renderer.tsx:214` (landing marker) / `backgammon-possible.png` 16 px drawn at 25 / the delivered marker is 128 px; same name, no code change / | «workers/group-a-v2/cp3/games/backgammon/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/battleship/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 4–5 | B4 / `renderer.css:4-5`, `:15-18`, `:53-56` (light ink for the felt) / light on felt / paper sheet, dark ink (BGA's paper look) / | «workers/group-b-v2/cp3/games/battleship/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 12–13 | B1 / `renderer.tsx:174-184` (`.bs-seas`, own chart in an unclassed `div`), `renderer.css:12-13` (64rem cap, auto-fit grid), `:87-95` (`100cqb` caps, 1.6fr / 1fr) / two charts side by side, height-capped by container units / one sheet: own chart small top-le… | «workers/group-b-v2/cp3/games/battleship/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 53–56 | B2 / `renderer.tsx:212-221` (`ul.bs-fleets`), `renderer.css:53-56` / full-width text strip / two lists top-right; each row the ship art (`SHIPS`, already imported :9-18) + name + length; hover preview (SH7) / | «workers/group-b-v2/cp3/games/battleship/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 89 | B5 / `renderer.tsx:186-210`, `renderer.css:89`, `:97` (`.bs-tray__ships` `overflow-x: auto`), `:100` / chart capped by `100cqb`, tray row scrolls / placement: own chart large, tray a column beside it, no scroll / | «workers/group-b-v2/cp3/games/battleship/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 89–92 | Freeze guard:** no container query, no size containment; the charts' `100cqb` caps (`renderer.css:89-92`) are overridden. | «workers/group-b-v2/cp3/games/battleship/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 94 | Before (v1, `before-compact.txt`, 2026-11-26):** enemy chart 564×564 at 2560 and 1920, 548 at 1440, 302 at 768, 273 at 390; page scroll 0 / 166 / 328 / 217 / 892 px; charts side by side (1.6fr / 1fr, `renderer.css:94`) under a 64rem cap; fleets a full-width… | «workers/group-b-v2/cp3/games/battleship/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/battleship/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 166 | B6 / `renderer.tsx:166` (`TurnIndicator`) / repeats the status / hidden / | «workers/group-b-v2/cp3/games/battleship/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 167–172 | B3 / `renderer.tsx:167-172` / centred pill above the charts / bottom-left box of the sheet; no placeholder needed / | «workers/group-b-v2/cp3/games/battleship/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 172 | Phase: FIRE.** `rules.ts:106-120` places both fleets and sets `phase = 'fire'`; every step is a shot (`rules.ts:236-241`). Step 0: «به خانهٔ روشن در دریای حریف (ج۷) شلیک کنید.» `view.last` is null, so `.bs-report` is the hidden placeholder (`renderer.tsx:17… | «workers/group-b-v2/cp3/games/battleship/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 174–184 | B1 / `renderer.tsx:174-184` (`.bs-seas`, own chart in an unclassed `div`), `renderer.css:12-13` (64rem cap, auto-fit grid), `:87-95` (`100cqb` caps, 1.6fr / 1fr) / two charts side by side, height-capped by container units / one sheet: own chart small top-le… | «workers/group-b-v2/cp3/games/battleship/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 186–210 | B5 / `renderer.tsx:186-210`, `renderer.css:89`, `:97` (`.bs-tray__ships` `overflow-x: auto`), `:100` / chart capped by `100cqb`, tray row scrolls / placement: own chart large, tray a column beside it, no scroll / | «workers/group-b-v2/cp3/games/battleship/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 212–221 | B2 / `renderer.tsx:212-221` (`ul.bs-fleets`), `renderer.css:53-56` / full-width text strip / two lists top-right; each row the ship art (`SHIPS`, already imported :9-18) + name + length; hover preview (SH7) / | «workers/group-b-v2/cp3/games/battleship/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/battleship/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 106–120 | Phase: FIRE.** `rules.ts:106-120` places both fleets and sets `phase = 'fire'`; every step is a shot (`rules.ts:236-241`). Step 0: «به خانهٔ روشن در دریای حریف (ج۷) شلیک کنید.» `view.last` is null, so `.bs-report` is the hidden placeholder (`renderer.tsx:17… | «workers/group-b-v2/cp3/games/battleship/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 236–241 | Phase: FIRE.** `rules.ts:106-120` places both fleets and sets `phase = 'fire'`; every step is a shot (`rules.ts:236-241`). Step 0: «به خانهٔ روشن در دریای حریف (ج۷) شلیک کنید.» `view.last` is null, so `.bs-report` is the hidden placeholder (`renderer.tsx:17… | «workers/group-b-v2/cp3/games/battleship/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/blood-rage/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 35 | `#o-map` / sea + island, tokens; logo, zoom, Age + pager, Valhalla/archive/discard on the sea / 1673×**864** (80vh), map 950, island ≈830 / **map box 80dvh**; the board is 105% of the box height (crops only the art's transparent margin), so the island is 98… | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 35 | `games/blood-rage/src/renderer.css:35` `.bdr-mapbox{block-size:var(--mh,720px)}` / desktop: `block-size: 82dvh` (BGA `#o-map` is 80vh with the board at 110% of it; 82dvh with the board at 100% gives the same island and nothing overflows). `--mh` is never se… | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 45 | `renderer.css:45` `.bdr-map{top:10px;inline-size:calc(min(100% - 24px, 700px) * var(--zoom,1))}` / `inline-size: calc(min(100%, 82dvh) * var(--zoom,1)); top: 50%; transform: translate(-50%, -50%)` (zoomed: unchanged `:46`) / | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 87–88 | `renderer.css:87-88` (`.bdr-tip` absolute, shown by `:hover`) / the tip becomes a `createPortal(…, document.body)` layer, `position: fixed; z-index: var(--z-pop)`, placed with `bgvPlaceLayer` (reset `transform` and `translate`; re-place on ResizeObserver an… | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 240–253 | `renderer.css:240-253` (`@container (max-width:700px)`: `.bdr-hand` 3 × max 104 px, `.bdr-top`) and `:237` (`.bdr-sheetszone .bdr-slots{--cols:3}`) / tabs: keep the tab bar (only فا/EN moves to ⋮). Hand and draft use 3 full-width columns on phone (<600) and… | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/blood-rage/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 53 | `renderer.tsx:53` `matchMedia('(max-width: 760px)')` / the shared S breakpoint `useIsPhone()` = `(max-width: 899px)` (GLOBAL-SPEC §1) / | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 461–466 | `renderer.tsx:461-466` (pager: «بخش قبلی / بعدی» scroll the page, `:463-464`) / D3: the pair becomes a pressed toggle `view: 'map' \/ 'sheets'`; in `sheets` the map box shows every clan sheet fitted to the box (rows: header + 9 slots); the full 150 px sheet… | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 562–563 | `renderer.tsx:641-654` (`.bdr-draftzone`, `.bdr-handzone`) / one `<section className="bdr-cardrow">` with two groups (draft pack, hand + committed quests) whose titles are legends, cards `--cw:150px`, `flex-wrap: wrap`; then the «Reserve / Quests / Clan she… | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 625–633 | `renderer.tsx:625-633` (`.bdr-top`: tabs + فا/EN) and `Table.tsx:703` GameBar meta/latin / desktop: tabs are phone-only already; move فا/EN into the GameBar ⋮ menu, so the row disappears on desktop. At L (<1800) the GameBar meta line and Latin name also go … | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 635–638 | `renderer.tsx:635-638` (`<section className="bdr-bar">`) / desktop: render the status row through a new **`BarSlot`** into the GameBar's middle; the note goes into an (i) tooltip/plate / | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 641–654 | `renderer.tsx:641-654` (`.bdr-draftzone`, `.bdr-handzone`) / one `<section className="bdr-cardrow">` with two groups (draft pack, hand + committed quests) whose titles are legends, cards `--cw:150px`, `flex-wrap: wrap`; then the «Reserve / Quests / Clan she… | «workers/blood-rage-v2/games/blood-rage/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/bohnanza/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 20 | B4 / `renderer.tsx:192-206` (`ul.bn__rivals`, above the market), `:197` (hand icon + count), `renderer.css:20` (auto-fit 14rem) / rivals first, in an auto-fit grid / one player table per player in the right column, own first; rival hands as a row of backs w… | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 34 | B3 / `renderer.tsx:143-171` (`fieldsOf`), `:151` (rival fields `size="sm"`), `renderer.css:34`, `:38-39` (plots), `:84` (`.bn-mat` `min(100%, 36rem)`), `:93` (soil texture), `:131` (`.bn-card--sm.bn-card--art` 2.9rem); `art/bohnanza-field.png` not imported … | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 41–47 | B1 / `renderer.tsx:208-218` (`section.bn__market`), `:209` (`.bn-deck`), `renderer.css:41-47` (burlap strip, deck 3.2rem × 4.2rem, `.bn__faceup`), `:130` (`.bn-card--md.bn-card--art` 4.2rem) / a centred strip under the rivals; deck 51×67, face-up cards 67×9… | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 53 | B6 / `renderer.css:53` (`button.bn-pick:hover` lift only) / no preview / hover or focus on a bean shows a 200 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform` / | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 71–74 | B5 / `renderer.tsx:266-278` (`.bn__hand`), `renderer.css:71-74` (overlapping fan, negative margin), `:155` (`--w` 4.2rem), `:156` (hand above the fields on phone) / an overlapping fan of 67×94 cards / a flat row of 113×159 in planting order, 10 px apart, wr… | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 133–136 | B3b / `renderer.tsx:174-180` (`treasury`: up to 8 thalers), `renderer.css:133-136` (stacked with negative margins) / the coin images overlap / one 52 px thaler and the count (the audit counts the stack as overlap) / | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/bohnanza/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 18–27 | A1 / copy `OUT/bohnanza/bohnanza-*.png` → `games/bohnanza/src/art/` (replace); import `bohnanza-blackeye.png` beside `d_blue`… (`renderer.tsx:18-27`) instead of the 192 px icon (`:15`) / 9 faces at 84×118 (drawn at 113×159, soft), no black-eyed face / sharp… | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 65 | B5b / `renderer.tsx:65` (`FACE`: no black-eyed bean) / the black-eyed bean keeps the older drawn card / the printed face (asset note) / | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 143–171 | B3 / `renderer.tsx:143-171` (`fieldsOf`), `:151` (rival fields `size="sm"`), `renderer.css:34`, `:38-39` (plots), `:84` (`.bn-mat` `min(100%, 36rem)`), `:93` (soil texture), `:131` (`.bn-card--sm.bn-card--art` 2.9rem); `art/bohnanza-field.png` not imported … | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 174–180 | B3b / `renderer.tsx:174-180` (`treasury`: up to 8 thalers), `renderer.css:133-136` (stacked with negative margins) / the coin images overlap / one 52 px thaler and the count (the audit counts the stack as overlap) / | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 190 | B7 / `renderer.tsx:190` (`TurnIndicator` when `!framed`) / repeats the shell's status / hidden (the merged bar carries the status) / | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 192–206 | B4 / `renderer.tsx:192-206` (`ul.bn__rivals`, above the market), `:197` (hand icon + count), `renderer.css:20` (auto-fit 14rem) / rivals first, in an auto-fit grid / one player table per player in the right column, own first; rival hands as a row of backs w… | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 208–218 | B1 / `renderer.tsx:208-218` (`section.bn__market`), `:209` (`.bn-deck`), `renderer.css:41-47` (burlap strip, deck 3.2rem × 4.2rem, `.bn__faceup`), `:130` (`.bn-card--md.bn-card--art` 4.2rem) / a centred strip under the rivals; deck 51×67, face-up cards 67×9… | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 266–278 | B5 / `renderer.tsx:266-278` (`.bn__hand`), `renderer.css:71-74` (overlapping fan, negative margin), `:155` (`--w` 4.2rem), `:156` (hand above the fields on phone) / an overlapping fan of 67×94 cards / a flat row of 113×159 in planting order, 10 px apart, wr… | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/bohnanza/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 35 | B2 / `rules.ts:35` (`discard: number`, a count only); not rendered / no discard pile / show the discard as a pile with its count beside the deck / | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 147–155 | Step 0:** the last turn of a game, plant phase (`rules.ts:147-155`). The learner's fields hold red ×3 and blue ×2, the third field is locked, and the hand is red, blue, chili in planting order. The rival has soy ×1 and wax ×2, with 2 cards in hand. The deck… | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 354 | Step 0:** the last turn of a game, plant phase (`rules.ts:147-155`). The learner's fields hold red ×3 and blue ×2, the third field is locked, and the hand is red, blue, chili in planting order. The rival has soy ×1 and wax ×2, with 2 cards in hand. The deck… | «workers/group-c1-v2/cp3/games/bohnanza/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/brass/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 16 | `renderer.css:16` (`.br-bar`): desktop drops `position: sticky`, `max-block-size: 60dvh` and `overflow: auto`, and becomes one non-wrapping row inside the GameBar. When the bar would not fit its box (measure the row, e.g. with a ResizeObserver; not a fixed … | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 49–50 | `renderer.css:49-50` (`.br-hand` nowrap, `.br-card` `flex: 1 1 0; max-inline-size: 118px`): `.br-hand { flex-wrap: wrap; gap: 16px 12px }`, `.br-card { flex: 0 0 160px; inline-size: 160px }` (≥ BGA 150×210; wraps at 1440, never overlaps). | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 61 | `renderer.css:61, 195-197, 300` (`.br-maptools` row): on desktop, a column in the left margin; the era plate is a card (era, round, deck, coal and iron price). | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 201 | `renderer.css:201` (`.br-mapbox { inline-size: 100% }`): the board's size comes from its column (62 % of the game column), square. | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 229 | `.br-dock` targets lose their inner scroll (`renderer.css:229, 360`). | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 235–245 | `renderer.css:235-245, 316-320, 335-337` (phone blocks), plus `table.css` for the shell: | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 266 | `renderer.css:266` (`.br-bar .br-targets { max-block-size: min(30dvh,220px); overflow: auto }`): remove the inner scroll; the list sits in the left-margin card (item 7), and the shortfall bar's list shows in full. | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 329 | `renderer.css:329` (`.br-zoomfloat`, absolute over the board on phones): a static row above the board (decision D: the board is never covered). | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/brass/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 297 | `renderer.tsx:297` (`.br-tip` inside the board): render the tip through `createPortal(…, document.body)`, `position: fixed`, `z-index: var(--z-pop)`, placed with `bgvPlaceLayer` (`audit/hover-place.js`). Reset `transform` and `translate`; re-place on Resize… | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 349–358 | right:** a new `MatOverview` (my seat's next tile per industry, logic of `renderer.tsx:349-358`, labelled tiles) with «صفحهٔ کامل» → `openMat(mySeat)`. | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 775–781 | `renderer.tsx:777`: the first bar row becomes one short line, «نوبت شماست · اقدام ۱ از ۲»; the sentence «هر اقدام یک کارت…» moves to the help tip. The whole `bar` (`renderer.tsx:775-781`) renders through `<BarSlot>` on desktop, the waiting bar (`:781`) too. | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 777 | `renderer.tsx:777`: the first bar row becomes one short line, «نوبت شماست · اقدام ۱ از ۲»; the sentence «هر اقدام یک کارت…» moves to the help tip. The whole `bar` (`renderer.tsx:775-781`) renders through `<BarSlot>` on desktop, the waiting bar (`:781`) too. | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 778 | `renderer.tsx:778`: on desktop, `stepsRow`, `targetList`, `srcRows`, `gloucesterRow` and `sumRow` leave the top row. They render in the map box's left margin, under the era plate, as an «اقدام انتخاب‌شده» card that grows the page and never scrolls inside. T… | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 781 | > - 1440 off-turn, with the waiting bar built from the `renderer.tsx:781` markup, because the tutorial is always my turn; | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 826–859 | `renderer.tsx:826-859` (`mapZone`): three columns: | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 944–951 | `renderer.tsx:944-951` (desktop return): order `{seqCard}{scoreCard}{result}{mapZone}{handZone}`: map first, hand row under it (decision A). | «workers/brass-v2/games/brass/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/camel-up/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 13–17 | C1 / `renderer.css:13-17` (`.cu__track` `min(100%, 46rem)`), `:136` (`max-inline-size: calc((100cqb − 2.5rem) × 772/447)`), `renderer.tsx:172` / track 736×426 at every desktop size; the cqb cap has no size container in `GameView` / track `max(772px, min((10… | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 14 | The track is 736×426 at every desktop size (46rem cap, `renderer.css:14`): 44 % of the window height at 2560, 59 % at 1920. Page scroll 214 at 1440, 355 at 768, 689 at 390. | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 28 | C4 / `renderer.css:28` (`.cu-stack .cu-camel` 3.8rem, −2.1rem), `:39` (`.cu-die` 1.7rem), `:46`, `:51`, `:175` (centre texts in rem) / pieces fixed in rem while the track grows / scale with the track (camels about 7.5 % of the track width, overlap −55 %, or… | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 55–61 | C3 / `renderer.tsx:214-231` (`.cu__bets`), `renderer.css:55-61` (`.cu-legtile__face` 3.2rem), `:151` (2.8rem in the bar) / leg tiles 45 wide inside the bar / a leg-bet row under the track, its own section: tiles 120 wide (art 96), in a row that wraps (gap 1… | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 62 | C6 / `renderer.css:62` (tile hover lift), `renderer.tsx:184` (`.cu-stack`) / no preview / hover or focus on a camel stack or a leg tile shows a 200 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`): the stack bottom to top wi… | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 62 | SH7 + SH8 / the renderer's tile hover (a lift only, `renderer.css:62`) / no preview / the preview goes in a portal on `<body>`: `position: fixed`, `--z-pop`, placed by `bgvPlaceLayer`. Reset `translate`/`transform`; `__fixLeft` handles the RTL scrollbar; re… | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 118–128 | C2 / `renderer.tsx:212-266` (`div.cu__bar` with all four groups), `renderer.css:118-128`, `:144` (`flex-wrap: nowrap; overflow-x: auto`), `:147` (`.cu__grpbody` nowrap), `:148-150` (3.75rem square buttons) / one horizontal bar under the track that scrolls s… | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 136 | Freeze guard:** v1's renderer froze under `container-type: size`. The proof adds no container query and no size containment. The track's `cqb` cap (`renderer.css:136`, which falls back to the small viewport outside a size container) and its 46rem cap (`:14`… | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 144 | Inner scroll removed: `.cu__bar` is `overflow-x: auto` at ≥ 900 (`renderer.css:144`). With `display: contents` it has no box, so nothing scrolls. | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/camel-up/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 30 | Code item A2:** copy the 6 into `games/camel-up/src/art/` and add them to `BET_ART` (`renderer.tsx:30`), so no tile falls back to the drawn camel icon and value. | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 172 | C1 / `renderer.css:13-17` (`.cu__track` `min(100%, 46rem)`), `:136` (`max-inline-size: calc((100cqb − 2.5rem) × 772/447)`), `renderer.tsx:172` / track 736×426 at every desktop size; the cqb cap has no size container in `GameView` / track `max(772px, min((10… | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 184 | C6 / `renderer.css:62` (tile hover lift), `renderer.tsx:184` (`.cu-stack`) / no preview / hover or focus on a camel stack or a leg tile shows a 200 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`): the stack bottom to top wi… | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 212–266 | C2 / `renderer.tsx:212-266` (`div.cu__bar` with all four groups), `renderer.css:118-128`, `:144` (`flex-wrap: nowrap; overflow-x: auto`), `:147` (`.cu__grpbody` nowrap), `:148-150` (3.75rem square buttons) / one horizontal bar under the track that scrolls s… | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 214 | So every action group is in the DOM: leg bets (5 tiles, `renderer.tsx:214`), desert tile (`:243`), pyramid roll (`:252`) and final bet (`:260`). | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 214–231 | C3 / `renderer.tsx:214-231` (`.cu__bets`), `renderer.css:55-61` (`.cu-legtile__face` 3.2rem), `:151` (2.8rem in the bar) / leg tiles 45 wide inside the bar / a leg-bet row under the track, its own section: tiles 120 wide (art 96), in a row that wraps (gap 1… | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 290–301 | C5 / `renderer.tsx:290-301` (`ul.cu__players`), `:303` (`p.cu__log`), `:170` (`TurnIndicator`) / repeat the shell (rail cards, `.tbl-moves`, the bar's status) / removed when `!framed` too / | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/camel-up/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 145–153 | Step 0 (likely shown):** the end of leg 3, the learner's turn (`rules.ts:145-153`, steps `:266-271`). Camels: yellow and white on 9, orange on 10, green on 13, blue on 15. Green and blue dice are left; orange, yellow and white are already rolled. | «workers/group-b-v2/cp3/games/camel-up/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/carcassonne/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 28 | renderer.css:28 / `.cc__map { overflow:auto; max-block-size:min(62vh,34rem) }` → the map scrolls inside itself / no max-height, `overflow: visible` (keep a horizontal scroll only when the map is wider than the column) / | «workers/group-d1-v2/games/carcassonne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 55 | renderer.css:55 / `.cc__drawn-tile` 3.8 rem (60 px) / 128 px desktop, 96 at 1440, 80 tablet / | «workers/group-d1-v2/games/carcassonne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/carcassonne/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 88 | renderer.tsx:88 / unframed (tutorial/GameView) zoom starts at 1 → 64 px tiles / start at 1.5 on desktop (96 px; 1.5625 ≥ 2400 px → 100), 1.25 on tablet; on phone fit the board to the width / | «workers/group-d1-v2/games/carcassonne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 177–187 | renderer.tsx:177-187 / rotate / confirm / meeple tray go to the DockSlot only when framed; tutorial GameView passes `DockSlotHost value={null}` / put «بی‌پیاده» and «تأیید جا» in the merged bar as on CP2; CSS cannot move them out of `.cc__follow` / | «workers/group-d1-v2/games/carcassonne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 188 | renderer.tsx:188 / TurnIndicator (status/hint) drawn in the felt when not framed / send the hint to the merged top bar (GameView dock prompt) — the bar only says «نوبت شماست» today / | «workers/group-d1-v2/games/carcassonne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 190–199 | renderer.tsx:190-199 / `.cc__players` rendered whenever not framed: repeats the rail / do not render when a rail exists (GameView passes a RailSlot) / | «workers/group-d1-v2/games/carcassonne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 201–205 | renderer.tsx:201-205 / `.cc__news` (score news) repeats the rail log / same: skip when the rail log exists / | «workers/group-d1-v2/games/carcassonne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 208 | renderer.tsx:208 / column count only inside the inline `gridTemplateColumns` / also publish it as `--cols` (e.g. `style={{ …, ['--cols']: maxX-minX+1 }}`) so CSS can fit the board without JS / | «workers/group-d1-v2/games/carcassonne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 212–215 | renderer.tsx:212-215 / zoom: − and + only, − first / + , −, «وسط نقشه» (centre on origin), «تمام‌صفحه» as on CP2/BGA / | «workers/group-d1-v2/games/carcassonne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 220–221 | renderer.tsx:220-221 / one «چرخاندن ↻» button; counter is a small line inside the tile box / CP2: separate «N کاشی مانده» plate; two rotate buttons (⟲ ⟳) under the tile; hint «N جای مجاز روی نقشه نقطه‌چین شده است» / | «workers/group-d1-v2/games/carcassonne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 226 | renderer.tsx:226, 231 / follower chips and «گذاشتن کاشی» appear only after a spot is chosen, inside `.cc__follow` / CP2: «بی‌پیاده» + «تأیید جا» in the bar, the segment chips stay beside the tile plate / | «workers/group-d1-v2/games/carcassonne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/carcassonne/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 285 | rules.ts:285 / HUD stat label «سرباز» / «پیاده» (the term used in CP2 and the rest of the game UI says پیرو; pick one) and a 7-meeple row in the panel as on CP2 / | «workers/group-d1-v2/games/carcassonne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/catan/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 57–58 | C2 / `games/catan/src/renderer.tsx:408` (`.ct__meta`), `:459` (`.ct-main`), `:465` (`.ct-side`); `renderer.css:57-58` (`.ct-main` 2-column grid from 1100) / a meta line, then board and side panels in two columns / one surface `.ct { display: grid; grid-temp… | «workers/group-d1-v2/games/catan/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 61 | C3 / `renderer.css:61` (`.ct-board { max-inline-size: 720px }`) and `renderer.tsx:461` (`<ZoomBoard>`) / island capped at 720 / `.ct-board-wrap { inline-size: calc(var(--ct-hex) * 6.154) }` with `--ct-hex` 120 / 146 / 166 (column < 1500 / ≥ 1500 / ≥ 2150), … | «workers/group-d1-v2/games/catan/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 149–166 | C5 / `renderer.tsx:551-600` (`.ct-hand`, `.ct-cards`, `.ct-devs`); `renderer.css:149-166` (`.ct-cards` 5-column grid, `.ct-dev` 56 px art in a row) / resource tiles in a 5-column grid of the side column; dev cards as rows with 56 px art / `.ct-hand` is a fu… | «workers/group-d1-v2/games/catan/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/catan/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 408 | C2 / `games/catan/src/renderer.tsx:408` (`.ct__meta`), `:459` (`.ct-main`), `:465` (`.ct-side`); `renderer.css:57-58` (`.ct-main` 2-column grid from 1100) / a meta line, then board and side panels in two columns / one surface `.ct { display: grid; grid-temp… | «workers/group-d1-v2/games/catan/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 415 | C4 / `renderer.tsx:415` (`{!framed && <ul className="ct-players">`) and `:204` (`ct-costcard` inside it) / an in-felt player list duplicating the rail; costs card inside my player row / desktop: drop `.ct-players` (the rail has it). Render `<CostCard />` an… | «workers/group-d1-v2/games/catan/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 461 | C3 / `renderer.css:61` (`.ct-board { max-inline-size: 720px }`) and `renderer.tsx:461` (`<ZoomBoard>`) / island capped at 720 / `.ct-board-wrap { inline-size: calc(var(--ct-hex) * 6.154) }` with `--ct-hex` 120 / 146 / 166 (column < 1500 / ≥ 1500 / ≥ 2150), … | «workers/group-d1-v2/games/catan/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 551–600 | C5 / `renderer.tsx:551-600` (`.ct-hand`, `.ct-cards`, `.ct-devs`); `renderer.css:149-166` (`.ct-cards` 5-column grid, `.ct-dev` 56 px art in a row) / resource tiles in a 5-column grid of the side column; dev cards as rows with 56 px art / `.ct-hand` is a fu… | «workers/group-d1-v2/games/catan/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 609 | C5b / `renderer.tsx:609` (`.ct-log`, `{!framed &&}`) / an events list in the felt / drop on desktop (duplicate of the rail log) / | «workers/group-d1-v2/games/catan/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/century/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 9–11 | renderer.css:9–11, 94 / Cube and spice icons in rem (9–19 px) / Size them in em inside the card (1.75em) so cards and the hover zoom scale (proof lines 5–12). / | «workers/group-d1-v2/games/century/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 16 | renderer.css:16 / `.ct-card, .ct-order { inline-size: 100%; padding: .3rem }` without `box-sizing` / Add `box-sizing: border-box`. Today each face is 9 px wider than its slot, so neighbours overlap. / | «workers/group-d1-v2/games/century/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 27–28 | renderer.css:27–28, 57, 69, 114–115 / Order and merchant grids squeezed to 38rem/30rem, hand slots 4.4rem, cards 4rem tall / Use fixed 124×172 cards in wrapping flex rows (proof lines 15–16, 23–24). / | «workers/group-d1-v2/games/century/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 37–38 | renderer.css:37–38 / Coins at −0.4rem outside the slot / Place them inside the card corner (proof lines 17–18). / | «workers/group-d1-v2/games/century/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/century/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 65 | renderer.tsx:65 / Upgrade card shows only `▲▲` / Add the caption «{n} بار یک ادویه را یک پله بالا ببرید», as on CP2. / | «workers/group-d1-v2/games/century/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 73 | renderer.tsx:73 / Order card has no caption / Add «امتیاز» under the cubes. / | «workers/group-d1-v2/games/century/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 176 | renderer.tsx:176 / `TurnIndicator` inside the felt when not framed (the tutorial GameView) / Hide it when the table shell shows the status in the bar. / | «workers/group-d1-v2/games/century/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 178–200 | renderer.tsx:178–200 (new section) / No spice or coin bank on the board / Add `.ct__bank` beside the rows: the 4 spice art images (`century-spice-*.png`, 96 px) with names, then gold ×`view.gold` and silver ×`view.silver`. This is CP2's «ادویه‌ها و سکه‌ها» … | «workers/group-d1-v2/games/century/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 180–199 | renderer.tsx:180–199 / Orders and merchants are drawn with no draw piles / Add a deck card (back plus count) at the start of each row: «سفارش» and «تاجر». The counts must be exposed in `CenturyView` (rules.ts `project`). / | «workers/group-d1-v2/games/century/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 185–186 | renderer.tsx:185–186 / Coin count drawn on top of the coin art, which already prints «1» / Show the count as a small badge beside the coin, or drop it (the coin art is enough). / | «workers/group-d1-v2/games/century/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 216 | renderer.tsx:216 / Won orders shown only as a count («۵ سفارش · ۳۲ امتیاز») / Render `view.won[me].map((id) => <OrderCard id={id} />)` in the own zone as «سفارش‌های تکمیل‌شده». / | «workers/group-d1-v2/games/century/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 260 | renderer.tsx:260 / Played pile is a separate faded strip labelled «بازی‌شده:» / Draw played cards inside the hand row, faded, and add a hint like «۲ کارت کم‌رنگ بازی شده‌اند؛ «استراحت» آن‌ها را برمی‌گرداند». / | «workers/group-d1-v2/games/century/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/checkers/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 19 | B / board ≈636 fixed, centred / `svg.ck-board` capped at 720 (`renderer.css:19`) / `var(--fp-board)` (side column subtracted), centred with the side / CK1, B1 / | «workers/group-a-v2/cp3/games/checkers/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 19 | CK1 / `renderer.css:19` (`.ck-board`) / `max-inline-size: min(720px, var(--gf-b))` / `inline-size: max(636px, min(<free column − 122px>, 100dvh − bar − 48px))` / | «workers/group-a-v2/cp3/games/checkers/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/checkers/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 170 | CK3 / `renderer.tsx:170,246` / tutorial: actions inline under the board / bar slot in tutorials too (SH1) / | «workers/group-a-v2/cp3/games/checkers/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 171–183 | C / captured pile beside the board / `.ck__bar` (both sides: count, captured pieces, variant) above the board (`renderer.tsx:171-183`) / kept in the felt as the side column right of the board (grid `auto 110px`), one card per side / CK2 / | «workers/group-a-v2/cp3/games/checkers/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 171–183 | CK2 / `renderer.tsx:171-183` + `renderer.css` (`.ck`, `.ck__bar`) / sides row above the board / desktop: `.ck` grid `auto 110px`, the sides as a column beside the board (BGA pile); phone: a strip under it / | «workers/group-a-v2/cp3/games/checkers/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 255 | CK4 / `renderer.tsx:255` (`.ck__history`) / a second move list under the board / drop it in the BGA layout (the rail log is the feed) / | «workers/group-a-v2/cp3/games/checkers/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/citadels/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 10–11 | renderer.css:10–11, 72–73 / District cards 4.2rem (hand) / 2.9rem (city) / Both 149 px wide (proof line 12). / | «workers/group-d1-v2/games/citadels/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 19 | renderer.css:19, 23, 64 / Track: `repeat(8, 1fr)` squeezed into 36rem, tokens max 4rem / `repeat(4, 149px)` (proof line 14). / | «workers/group-d1-v2/games/citadels/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 42 | renderer.css:42 / Cities: `auto-fit minmax(17rem, 1fr)` side by side / One block per player stacked in a 720 column next to a 648 centre block (proof lines 36–64). / | «workers/group-d1-v2/games/citadels/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/citadels/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 9–16 | renderer.tsx:9–16, 19–35 (art imports) / Character art is 80×88 px and district art 80×104 px / At 149 px (CP2) and in the ×1.6 zoom these are 1.9–3× upscaled and blurry. Ship ≥ 300 px faces, or draw the cards as HTML (art square + name + colour line), as C… | «workers/group-d1-v2/games/citadels/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 54–58 | renderer.tsx:54–58 `CharToken` / Portrait image only; name printed in the art, no status line / Add the name and a status caption under the art («اکنون · سارا», «کشته شد», «کنار گذاشته (رو)»). Today only the holder shows (line 107). / | «workers/group-d1-v2/games/citadels/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 99 | renderer.tsx:99 / `TurnIndicator` in the felt (GameView, not framed) / Hide it when the shell shows status in the bar. / | «workers/group-d1-v2/games/citadels/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 100 | renderer.tsx:100 / Round/crown/deck as one text line / Draw the district deck as a card back with the count («۴۱ کارت بنا») and the rules note beside it (CP2 centre block). / | «workers/group-d1-v2/games/citadels/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 144–158 | renderer.tsx:144–158 / Opponent hands are a count only («۲ کارت», line 151, and only when not framed) / Render a row of card backs per opponent (CP2 «۳ کارت در دست»). / | «workers/group-d1-v2/games/citadels/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 147–154 | renderer.tsx:147–154 / Strip has no current character / Add «شخصیت: …» (or «پنهان») to the strip. / | «workers/group-d1-v2/games/citadels/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 160–174 | renderer.tsx:160–174 / Your hand is a separate section after all cities / Render your hand inside your own city block, above the strip (CP2 hand row / strip / city row). / | «workers/group-d1-v2/games/citadels/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/cockroach-poker/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 20–22 | C1 / `renderer.tsx:92-98` (`section.crp__play`), `renderer.css:20-22`, `:67` (`.crp-card--art.crp-card--lg` 5.6rem × 7.3rem) / a centred column; the passed card 90×117 / the table centre in a left column (330 wide): the card 150×197, the claim bubble, who h… | «workers/group-c1-v2/cp3/games/cockroach-poker/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 27 | C3 / `renderer.tsx:114` (hand as a count), `:122-126` (stacks: `size="sm"` card + «×n» text), `renderer.css:27` (auto-fit 14rem), `:40-41`, `:69` (`.crp-card--art.crp-card--sm` 1.8rem) / penalty cards 29×38 with the count beside them / one table per player;… | «workers/group-c1-v2/cp3/games/cockroach-poker/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 49–50 | C4 / `renderer.tsx:158-165` (`.crp__hand`), `renderer.css:49-50` (overlapping fan, negative margin), `:68` (`.crp-card--art.crp-card--md` 3.5rem), `:73-76` (phone overlap −0.75rem) / an overlapping fan of 56×74 cards / a flat row of 114×149, 8 px apart, wra… | «workers/group-c1-v2/cp3/games/cockroach-poker/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 52 | C5 / `renderer.css:52` (`.crp-pick:hover` raises it only) / no preview / hover or focus on a penalty or hand card shows a 200 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` a… | «workers/group-c1-v2/cp3/games/cockroach-poker/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/cockroach-poker/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 7–15 | A1 / copy `OUT/cockroach-poker/*.png` → `games/cockroach-poker/src/art/` (replace; same names, so `renderer.tsx:7-15` needs no change) / 100×131 art drawn at 114×149 / sharp at 114×149 (from 200×262) / | «workers/group-c1-v2/cp3/games/cockroach-poker/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 76 | C2 / `renderer.tsx:76` (`order`: own seat last), `:106-130` (`ul.crp__players`), `:132-167` (`section.crp__me`, a separate block) / own penalties in the list, the hand below everything / one own table first in the right column: name, penalties, then the han… | «workers/group-c1-v2/cp3/games/cockroach-poker/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 90 | C7 / `renderer.tsx:90` (`TurnIndicator` when `!framed`) / repeats the shell's status / hidden (the merged bar carries the status) / | «workers/group-c1-v2/cp3/games/cockroach-poker/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 92–98 | C1 / `renderer.tsx:92-98` (`section.crp__play`), `renderer.css:20-22`, `:67` (`.crp-card--art.crp-card--lg` 5.6rem × 7.3rem) / a centred column; the passed card 90×117 / the table centre in a left column (330 wide): the card 150×197, the claim bubble, who h… | «workers/group-c1-v2/cp3/games/cockroach-poker/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 114 | C3 / `renderer.tsx:114` (hand as a count), `:122-126` (stacks: `size="sm"` card + «×n» text), `renderer.css:27` (auto-fit 14rem), `:40-41`, `:69` (`.crp-card--art.crp-card--sm` 1.8rem) / penalty cards 29×38 with the count beside them / one table per player;… | «workers/group-c1-v2/cp3/games/cockroach-poker/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 134–140 | C6 / `renderer.tsx:134-140` (`.crp__respond`), `:141-156` (claim picker, give button) / the answer and give controls sit above the hand / «راست می‌گوید», «دروغ می‌گوید» and «نگاه کن و رد کن» in the merged bar (`DockSlot`), as on the artboard / | «workers/group-c1-v2/cp3/games/cockroach-poker/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 158–165 | C4 / `renderer.tsx:158-165` (`.crp__hand`), `renderer.css:49-50` (overlapping fan, negative margin), `:68` (`.crp-card--art.crp-card--md` 3.5rem), `:73-76` (phone overlap −0.75rem) / an overlapping fan of 56×74 cards / a flat row of 114×149, 8 px apart, wra… | «workers/group-c1-v2/cp3/games/cockroach-poker/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/cockroach-poker/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 79–88 | Step 0:** a two-player endgame (`rules.ts:79-88`). The rival has passed the learner a face-down card claiming «مگس», and the instruction asks for «دروغ می‌گوید» (`rules.ts:209`). The passed card shows its back, with the claim bubble under it. The rival has … | «workers/group-c1-v2/cp3/games/cockroach-poker/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 209 | Step 0:** a two-player endgame (`rules.ts:79-88`). The rival has passed the learner a face-down card claiming «مگس», and the instruction asks for «دروغ می‌گوید» (`rules.ts:209`). The passed card shows its back, with the claim bubble under it. The rival has … | «workers/group-c1-v2/cp3/games/cockroach-poker/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/coup/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 95–96 | C1 / `renderer.css:95-96` (`.cp-card--md` img 4.6rem × 6.3rem, `.cp-card--sm` 2.6rem × 3.6rem), `:16` (`.cp__court` auto-fit 8.4rem) / influences 74 and 42 px wide (reference 114) / every influence 114×156 (aspect 102/140); opponents' boxes in a centred row… | «workers/group-c1-v2/cp3/games/coup/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/coup/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 7–12 | A1 / copy `OUT/coup/*.png` → `games/coup/src/art/` (replace; same names, `renderer.tsx:7-12` unchanged) / 102×140 art drawn at 114×156 and 145×199 / sharp at every size / | «workers/group-c1-v2/cp3/games/coup/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 86–93 | C3 / `renderer.tsx:86-93` (`.cp-claim`: a text banner with a 1.2rem thumb) / the action on the table is text only / the claimed character's card at 145×199 beside the text, in the centre row, as on the artboard / | «workers/group-c1-v2/cp3/games/coup/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 103–108 | C2 / `renderer.tsx:103-108` (`.cp-center` only when `framed`) / tutorials show no court deck and no treasury / render the centre row in tutorials too: court deck (a back, 114×156, with the count) + treasury (coins, `50 − Σ coins`) / | «workers/group-c1-v2/cp3/games/coup/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 103–108 | Not rendered at step 0: `.cp-claim` (only after a claim) and `.cp-center` (court deck + treasury, only when framed: `renderer.tsx:103-108`). | «workers/group-c1-v2/cp3/games/coup/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 155–177 | The actions and answers in the merged top bar (artboard): the renderer has no `DockSlot`, so the tiles and buttons stay in the own area even in the frame (`renderer.tsx:155-177`). | «workers/group-c1-v2/cp3/games/coup/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 155–183 | C4 / `renderer.tsx:155-183` (answers, actions, then the influences) / the own influences sit under the 7 action tiles / influences first (the own box), then the answers and actions; on desktop the actions and answers go to the merged top bar via `DockSlot` … | «workers/group-c1-v2/cp3/games/coup/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 188–192 | C6 / `renderer.tsx:188-192` (`.cp-log` when `!framed`), `:102` (`TurnIndicator` when `!framed`) / repeat the shell's move log and status / removed once tutorials use the BGA frame / | «workers/group-c1-v2/cp3/games/coup/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/coup/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 256–263 | Step 0:** phase `action`, the learner's turn (`rules.ts:256-263`). The learner holds the Duke and the Ambassador with 2 coins; the opponent has 3 coins and 2 hidden influences. The learner must take «درآمد» (`rules.ts:404`). | «workers/group-c1-v2/cp3/games/coup/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 404 | Step 0:** phase `action`, the learner's turn (`rules.ts:256-263`). The learner holds the Duke and the Ambassador with 2 coins; the opponent has 3 coins and 2 hidden influences. The learner must take «درآمد» (`rules.ts:404`). | «workers/group-c1-v2/cp3/games/coup/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/cryptid/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 29 | renderer.css:29 / `.cr-zoom { max-inline-size: 52rem }` gives an 832 px map / 1113 px (1240 at ≥ 2400 px wide), 100 % under 900 px / | «workers/group-d1-v2/games/cryptid/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 71 | renderer.css:71 / `.cr-log ol { max-block-size: 10rem; overflow-y: auto }` scrolls inside itself / drop it; also see the next row / | «workers/group-d1-v2/games/cryptid/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/cryptid/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 132 | renderer.tsx:132 / TurnIndicator in the felt when not framed / send the status («نوبت شما · پرسیدن» plus the hint) to the merged top bar / | «workers/group-d1-v2/games/cryptid/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 135–140 | renderer.tsx:135-140 / the clue is text on parchment.webp / CP2 shows it as a clue card («clue-010.png» (تصویر در این زیپ نیست؛ متن کافی است)). Keep the text version if the owner prefers (see e) / | «workers/group-d1-v2/games/cryptid/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 152–170 | renderer.tsx:152-170, 172-178 / modes, targets and «ثبت» sit in the felt. The DockSlot path is framed-only (line 172), and the tutorial GameView passes `DockSlotHost value={null}` / CP2 puts «پرسیدن», «جست‌وجو», «از <نام>» and «ثبت» in the merged bar. CSS c… | «workers/group-d1-v2/games/cryptid/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 180 | renderer.tsx:180 / @bg/ui zoom.css:8 / the ZoomBoard toolbar is − + ⟲, above the board on the right / CP2: − + «کل نقشه» in the band, left side / | «workers/group-d1-v2/games/cryptid/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 233–242 | renderer.tsx:233-242 / legend lists 14 items (5 terrains, 2 territories, 2 structure kinds, 3–4 colours, disc, cube) / CP2 legend has 5: شاید (دیسک) · نه (مکعب) · کلبه · سنگ · قلمرو حیوان. Terrains are self-evident on the map / | «workers/group-d1-v2/games/cryptid/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 244–255 | renderer.tsx:244-255 / `.cr-players` shows «قرمز (شمارهٔ ۱) · N دیسک · N مکعب» / CP2 «یادداشت‌ها»: «<نام>: N شاید، N نه» with the player's disc icon, plus a heading. The proof adds the heading with CSS `content` / | «workers/group-d1-v2/games/cryptid/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 257–259 | renderer.tsx:257-259 / `.cr-log` drawn whenever not framed, repeating the rail log / don't render it when the GameView rail log exists / | «workers/group-d1-v2/games/cryptid/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/dice-throne/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 5–6 | renderer.css:5–6 / Board `--bw: 340px` (opponent 260) / 1012 for both (proof line 5). / | «workers/group-d1-v2/games/dice-throne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 13–16 | renderer.css:13–16 / HP 72 / CP text-only / HP 88 and CP 64 rings (proof lines 8–11). / | «workers/group-d1-v2/games/dice-throne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 33–34 | renderer.css:33–34 / Dice 60 / 64 (proof line 23). / | «workers/group-d1-v2/games/dice-throne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 49–56 | renderer.css:49–56 / At ≤ 480 the HP/CP turn into pills; with the larger rings the numbers fall outside / Keep the rings (proof's phone block). / | «workers/group-d1-v2/games/dice-throne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/dice-throne/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 55–95 | renderer.tsx:55–95 (`HeroBoard`) / Board drawn only as the 874×310 image; ability text exists only inside the image (plus hotspot `aria-label`s for lit abilities) / **Required for tablet/phone (CP2 rule):** render an HTML ability list from `hero.abilities` … | «workers/group-d1-v2/games/dice-throne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 66 | renderer.tsx:66 / The block's only title is the section `aria-label` / Add a visible header: name, hero, status chips («زخم ×۲», «سپر ×۱»). The proof prints the `aria-label`. / | «workers/group-d1-v2/games/dice-throne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 150 | renderer.tsx:150 / `TurnIndicator` in the felt / Hide it in the table shell (the bar shows it). / | «workers/group-d1-v2/games/dice-throne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 151 | renderer.tsx:151, 167, 197 / Order: opponent board, tray, your board / CP2 order: dice strip first, then opponent, combat strip, you. The proof uses `order`. / | «workers/group-d1-v2/games/dice-throne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 198 | renderer.tsx:198 / Combat line is the last-3 log, only when not framed / Add a real combat strip: attacker, ability, damage/heal, «X بعد از حمله با تاس‌های دفاع جواب می‌دهد». / | «workers/group-d1-v2/games/dice-throne/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/dominion/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 7–8 | renderer.css:7–8, 17, 35 / Cards 70 (supply), 58 (base), 84 (hand), 46 (in play) / 130 for the supply, 140 for hand and in play (proof lines 9–10). / | «workers/group-d1-v2/games/dominion/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 13–16 | renderer.css:13–16, 78–79 / Supply has no surface; opponent panels beside it / Green supply surface spanning the column; opponents only in the rail. / | «workers/group-d1-v2/games/dominion/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 34 | renderer.css:34 / Hand `direction: ltr` / RTL as CP2 (proof line 34). / | «workers/group-d1-v2/games/dominion/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 49–59 | renderer.css:49–59, 94–99 / Phone cards 44/56 px, six base piles in one row / 3 columns of 110 for every pile; hand 110. / | «workers/group-d1-v2/games/dominion/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/dominion/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 31–42 | renderer.tsx:31–42 (`ART`, `DomCard`) / Card faces are 100×128 px images with the text baked in / At 130/140 px (CP2) they are upscaled and soft, and the baked text is small. Either ship ≥ 280 px faces, or draw the card as HTML from `CARDS` (art band, name,… | «workers/group-d1-v2/games/dominion/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 141 | renderer.tsx:141 / `TurnIndicator` in the felt / Hide it in the table shell. / | «workers/group-d1-v2/games/dominion/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 143–154 | renderer.tsx:143–154 / In-felt player list (unframed) duplicates the rail / Drop it in the table shell (keep only what the own zone needs). / | «workers/group-d1-v2/games/dominion/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 160 | renderer.tsx:160 / Base piles in cost order (copper, silver, gold, estate, duchy, province) on a 2-column grid / Order them treasure / victory by rows: gold+province, silver+duchy, copper+estate (proof lines 20–22). / | «workers/group-d1-v2/games/dominion/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 192 | renderer.tsx:192 / «در بازی» label only when framed / Always show it. / | «workers/group-d1-v2/games/dominion/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 204–209 | renderer.tsx:204–209 / Deck and discard piles (`dm__mine`) only when framed / Render them in the GameView too: a deck card back with count and the discard top card with count, at the hand row's ends (CP2: «دسته» right, «دور ریخته» left). The proof falls bac… | «workers/group-d1-v2/games/dominion/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/el-dorado/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 3 | renderer.css:3 / Map `min(372px, 100%)` / 620 (700 at ≥ 2400) on desktop, 100 % on tablet/phone (proof `--mw`). / | «workers/group-d1-v2/games/el-dorado/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 14–15 | renderer.css:14–15, 34 / Hand cards 108, market cards 54 in 5 columns / Hand 150, market 120 in 6 columns (proof lines 14–15, 22). / | «workers/group-d1-v2/games/el-dorado/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 19–21 | renderer.css:19–21 / Hand fan, `margin-inline-start: -40px` (cards overlap) / No overlap: wrap with a 14 px gap (proof lines 19, 21). / | «workers/group-d1-v2/games/el-dorado/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/el-dorado/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 31 | renderer.tsx:31, 46–47 / Map is a 372×553 image with an SVG overlay / At 620/700 px (CP2) it is upscaled 1.7–1.9× and soft. Ship a ≥ 1000 px map image, or draw the hexes in SVG (CP2 draws them with costs), keeping the same `center()` grid. / | «workers/group-d1-v2/games/el-dorado/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 35–42 | renderer.tsx:35–42 (`EdCard`) / Card faces 108×142 px / At 150 px (hand) and in the ×1.8 zoom they are soft. Ship ≥ 300 px faces, or draw the cards as HTML (art, name, symbol + value, cost, «یک‌بار»). CP2 cards are 120×168 and 150×210; ours are 120×158 and … | «workers/group-d1-v2/games/el-dorado/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 155–164 | renderer.tsx:155–164 / `TurnIndicator` and crew list in the felt / Drop both in the table shell (the bar and rail show them). / | «workers/group-d1-v2/games/el-dorado/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 170–201 | renderer.tsx:170–201, 203–218 / Market renders after your hand / Render the market next to the map, before your hand (CP2 race block). The proof uses grid placement. / | «workers/group-d1-v2/games/el-dorado/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 177–193 | renderer.tsx:177–193 / Hand has no deck or discard piles / Add a deck back with count and the discard top with count at the hand row's ends (CP2). Counts exist (`view.explorers[me].deck/discard`). / | «workers/group-d1-v2/games/el-dorado/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 205 | renderer.tsx:205 / Market title has no stock note / Add «هر نوع ۳ کارت · کارت‌های کم‌رنگ تمام شده‌اند». Show sold-out types faded, not as greyed-out buyable ones. / | «workers/group-d1-v2/games/el-dorado/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/for-sale/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 5 | F3 / `renderer.tsx:144-156` (`ul.fs__players`, only when `!framed`), `:86` (`Coins`: one coin + total), `:151` (the bid as a number), `renderer.css:5` (auto-fit 8.5rem) / small pills in an auto-fit grid / one box per player, 3 per row, 109 tall: «X پیشنهاد … | «workers/group-c1-v2/cp3/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 21–22 | F1 / `renderer.tsx:158-165` (`.fs__market`), `renderer.css:21-22`, `:25`, `:32-33` (sprite svg 5.2rem), `:79-80` (`.fs-card--art` img 5rem × 7.75rem) / the offer row is centred under a text line; cards are 80×124 / the offer band, left-aligned, cards 100×15… | «workers/group-c1-v2/cp3/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 49 | F4 / `renderer.tsx:185-211` (`.fs__me`), `renderer.css:49` (dashed divider), `:54`, `:80` (`.fs-card--sm` img 3.3rem) / own properties at 53×82 / the own band under the bid boxes; own properties 100×155; the stepper and pass in the merged bar once tutorials… | «workers/group-c1-v2/cp3/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 58 | F5 / `renderer.css:58` (`button.fs-sell:hover`, a ring only) / no preview / hover or focus on a property shows a 200 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `trans… | «workers/group-c1-v2/cp3/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/for-sale/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 31 | F1b / `renderer.tsx:31` (`PROP_ART`, 12 of 30 values), `:48-58` (sprite fallback) / 18 values, including 25 at step 0, draw the older sprite at 86:120 / the full printed set (asset note) / | «workers/group-c1-v2/cp3/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 142 | F6 / `renderer.tsx:142` (`TurnIndicator` when `!framed`) / repeats the shell's status / hidden (the merged bar carries the status) / | «workers/group-c1-v2/cp3/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 144–156 | F3 / `renderer.tsx:144-156` (`ul.fs__players`, only when `!framed`), `:86` (`Coins`: one coin + total), `:151` (the bid as a number), `renderer.css:5` (auto-fit 8.5rem) / small pills in an auto-fit grid / one box per player, 3 per row, 109 tall: «X پیشنهاد … | «workers/group-c1-v2/cp3/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 158–165 | F1 / `renderer.tsx:158-165` (`.fs__market`), `renderer.css:21-22`, `:25`, `:32-33` (sprite svg 5.2rem), `:79-80` (`.fs-card--art` img 5rem × 7.75rem) / the offer row is centred under a text line; cards are 80×124 / the offer band, left-aligned, cards 100×15… | «workers/group-c1-v2/cp3/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 160 | A1 / copy `OUT/for-sale/*.png` → `games/for-sale/src/art/`; import them beside `p3`… and complete the property and cheque maps; drop the `props.webp` sprite fallback; use the existing `for-sale-property-back.png` for the deck block (`renderer.tsx:160`) / 12… | «workers/group-c1-v2/cp3/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 160 | F2 / `renderer.tsx:160` (`.fs__deck` text); `art/for-sale-property-back.png` is in the folder but not imported (`:8-27`) / the deck is a sentence / a deck card (the back, 100×155) with a «×N» badge; the phase and highest bid go to the status line / | «workers/group-c1-v2/cp3/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 185–211 | F4 / `renderer.tsx:185-211` (`.fs__me`), `renderer.css:49` (dashed divider), `:54`, `:80` (`.fs-card--sm` img 3.3rem) / own properties at 53×82 / the own band under the bid boxes; own properties 100×155; the stepper and pass in the merged bar once tutorials… | «workers/group-c1-v2/cp3/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 187–199 | Step 0:** buy phase, round 1. Properties 8 and 25 are on the table; the learner bids first and is asked to bid 2 (`rules.ts:154`, `:258`). Both players hold 18 coins and no properties, so the own-properties row is empty («هنوز ملکی ندارید»). In tutorials th… | «workers/group-c1-v2/cp3/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/for-sale/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 154 | Step 0:** buy phase, round 1. Properties 8 and 25 are on the table; the learner bids first and is asked to bid 2 (`rules.ts:154`, `:258`). Both players hold 18 coins and no properties, so the own-properties row is empty («هنوز ملکی ندارید»). In tutorials th… | «workers/group-c1-v2/cp3/games/for-sale/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/gaia-project/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 23 | `renderer.tsx:37–38` (`Tip`) + `renderer.css:23,27` / `.gp-tip` absolute, `translate: -50%`, `z-index: 3`, opens upward only / Portal on `body`, `bgvPlaceLayer`, `translate: none`, measured while shown, re-placed on resize and image load (one shared observe… | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 38 | `renderer.css:38` / `.gp-actbar` sticky, column, 204 px / Desktop: static, one line inside the gamebar; hint and reasons go to a tooltip / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 77 | `renderer.css:77` / `:166` / `.gp-pboards` gap 18; `.gp-fboard-grid` booster column 11.6% / Gap 16 / 8; booster column 9% / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 81 | `renderer.css:81` / `:156` / `:145` / scoring split 1.1 : 1; boosters 7 × 1fr; federation tokens 64 px / 1 : 1; boosters 4 per row at BGA width (0.0705 × (vw − 247)), free first; federation tokens 80 px / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 86 | `renderer.tsx:1128` + `renderer.css:86` / `.gp-tabs` phone only, 4 tabs / Desktop: BGA's 3 tabs (`map` · `factions` · `scoring`); each tab renders only its zones (`:1132`, `:1137`, `:1152`) / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 117 | `renderer.css:117` + `renderer.tsx:357` / `.gp-mapscroll { overflow: auto; max-block-size: 80dvh }` / Box = the map's aspect ratio. `overflow: hidden` at zoom 1, `auto` when zoom > 1. Map at 97% at fit / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 133 | `renderer.css:133` / `.gp-zoom` top-right, stacked / Top-left, in a row (BGA) / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 180 | `renderer.css:180` / owned tiles ~72 px / 98 px tall (BGA tile 130×98) / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 224–226 | : `renderer.css:224–226`: `.gp-pchips` as a 2-column grid, not `bgv-hscroll`. | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 263 | : `renderer.css:263`: `.gp-bottom` fixed, with reserved padding. | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 263 | F3 / `.gp-bottom` (sticky, in flow, `renderer.css:263`) sits over `.gp-top` and the scoring zone / `.gp-bottom { position: fixed }` at the bottom; `.gp` reserves `--gp2-dock-h` (JS, ResizeObserver) / n/a (renderer dock) / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/gaia-project/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 37–38 | `renderer.tsx:37–38` (`Tip`) + `renderer.css:23,27` / `.gp-tip` absolute, `translate: -50%`, `z-index: 3`, opens upward only / Portal on `body`, `bgvPlaceLayer`, `translate: none`, measured while shown, re-placed on resize and image load (one shared observe… | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 304 | : `renderer.tsx:304`: phone zoom default 1. | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 304 | F3 / Map tab opens at `width: 200%` and scrolls inside (`renderer.tsx:304`, `useState(phone ? 2 : 1)`) / The proof taps «جا شدن» once on phone; the map box keeps the map's aspect ratio, with the map at 97%; it pans only after zoom. Code: phone default zoom … | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 357 | `renderer.css:117` + `renderer.tsx:357` / `.gp-mapscroll { overflow: auto; max-block-size: 80dvh }` / Box = the map's aspect ratio. `overflow: hidden` at zoom 1, `auto` when zoom > 1. Map at 97% at fit / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 454 | `renderer.tsx:454` / research board `lazy` / eager (it's at the top of the page) / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 972 | `apps/web/src/pages/Table.tsx:703` (`GameBar`) + `:538–545` (portal pattern) / gamebar and action bar are two rows / Bar slot in `GameBar`; the renderer portals `bar` (`renderer.tsx:972`) into it: **one row**. Under 1800 the Latin subtitle is hidden; the ga… | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 975 | `games/gaia-project/src/renderer.tsx:975` (`.gp-actbar__say`) / full sentence / In the merged row it may ellipsize: `data-clip-ok` + `title` with the full text (GLOBAL-SPEC §7) / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 1055 | `renderer.tsx:1055` (`.gp-free`) / a second row of the bar / «تبدیل‌ها ▾» popover (`--z-pop`) / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 1128 | `renderer.tsx:1128` + `renderer.css:86` / `.gp-tabs` phone only, 4 tabs / Desktop: BGA's 3 tabs (`map` · `factions` · `scoring`); each tab renders only its zones (`:1132`, `:1137`, `:1152`) / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 1132 | `renderer.tsx:1132` (gp-top) / width follows the felt, height uncapped / Cap to the first screen: width = (viewport − top − 36) × (0.932 + map ratio) + 42, never under BGA's row (0.376 × (vw − 247)). In code: ResizeObserver / `useFitScale` / | «workers/gaia-v2/games/gaia-project/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/go/src/definition.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 70 | To fill at the Chrome turn with `await __gdAll('go')`. Expected (artboards): 1131 / 996 / 816 square at 2560×1215 / 1920 / 1440; 760 / 382 at 768 / 390 (Reversi 520). The tutorial is 9×9 (`definition.ts:70`); the box is the same for every n. The board is wh… | «workers/group-a-v2/cp3/games/go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/go/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 16 | B / fixed square board, centred (Reversi) / `svg.go-board` capped at 760 (`renderer.css:16`) / `var(--fp-board)`, centred; zoom column left / GO1, B1 / | «workers/group-a-v2/cp3/games/go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 16 | GO1 / `renderer.css:16` (`.go-board`) / `max-inline-size: min(760px, var(--gf-b))` / `inline-size: max(520px, min(<free column>, 100dvh − bar − 48px)); max-inline-size: none` / | «workers/group-a-v2/cp3/games/go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/go/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 89 | GO3 / `renderer.tsx:89,140` / tutorial: pass button inline under the board / bar slot in tutorials too (SH1) / | «workers/group-a-v2/cp3/games/go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 90–100 | C / counts in the panels / `.go__bar` (captures, komi, score) above the board (`renderer.tsx:90-100`) / moved to the top of the rail / GO2 / | «workers/group-a-v2/cp3/games/go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 90–100 | GO2 / `renderer.tsx:90-100` (`.go__bar`) / sides row above the board / captures / komi / score in each rail card / | «workers/group-a-v2/cp3/games/go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/hanabi/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 10 | H5 / `renderer.tsx:12` (`fuse` = `hanabi-fuse-1.png`, the 600×312 mistakes-board picture, used as a 1.3 rem fuse icon), `renderer.css:10` / the board picture is shrunk to an icon; tokens are 1.3 rem / fuses use `fuse.webp`. The board picture (600×312; 494×2… | «workers/group-c1-v2/cp3/games/hanabi/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 14 | H1 / `renderer.tsx:139-147` (`.hb-stack`: burst + number), `renderer.css:14` / each pile is a small tile showing its number / each pile shows its top card as a `Firework` card, 81×232 (72×206 at ≤1599); an empty pile is a dashed slot / | «workers/group-c1-v2/cp3/games/hanabi/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 23 | H2 / `renderer.css:23` (`.hb-card--md{2.2rem×4.4rem}`), `:46` (`.hb-mine{3.6rem}`), `:77` (art `object-fit: contain`) / hand cards are 35 px wide / teammates' and own cards 81×232 (72×206 at ≤1599); the 93×244 face art fills the card (it has a 6 px transpar… | «workers/group-c1-v2/cp3/games/hanabi/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 39 | H6 / `renderer.css:39` (`.hb-know{0.55rem}`) / what a teammate knows is 8.8 px text / 12.5 px, bold, on a dark chip under the card (on the card for side hands) / | «workers/group-c1-v2/cp3/games/hanabi/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/hanabi/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 12 | H5 / `renderer.tsx:12` (`fuse` = `hanabi-fuse-1.png`, the 600×312 mistakes-board picture, used as a 1.3 rem fuse icon), `renderer.css:10` / the board picture is shrunk to an icon; tokens are 1.3 rem / fuses use `fuse.webp`. The board picture (600×312; 494×2… | «workers/group-c1-v2/cp3/games/hanabi/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 14–34 | A1 / copy `OUT/hanabi/hanabi-{b4,b5,g2,w3,y3}.png` → `games/hanabi/src/art/`; import them beside `d_b1`… (`renderer.tsx:14-34`) and add them to `FACE` (`:48`) / 20 of 25 faces; the other 5 draw the numeral on the sprite / all 25 cards use a printed face; th… | «workers/group-c1-v2/cp3/games/hanabi/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 115 | H3 / `renderer.tsx:115` (`others` in seat-index order), `:157-181` (the `.hb__team` list) / teammates in a list / seats clockwise from you (`(me + i) % n`); cross layout: 1 teammate on top; 2 left and right; 3 left, top, right; 4 left, two on top, right (le… | «workers/group-c1-v2/cp3/games/hanabi/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 127 | H9 / `renderer.tsx:127` (`TurnIndicator` when `!framed`), `:137` (score) / repeats the shell's status / hidden (the merged bar carries the status); the team score moves into the clue box / | «workers/group-c1-v2/cp3/games/hanabi/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 133 | H4 / `renderer.tsx:133` (`دسته: n`, text in `.hb__tokens`) / the deck is a count in the token row / the deck is a card back, 81×232, left of the piles, with the count on it (BGA) / | «workers/group-c1-v2/cp3/games/hanabi/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 139–147 | H1 / `renderer.tsx:139-147` (`.hb-stack`: burst + number), `renderer.css:14` / each pile is a small tile showing its number / each pile shows its top card as a `Firework` card, 81×232 (72×206 at ≤1599); an empty pile is a dashed slot / | «workers/group-c1-v2/cp3/games/hanabi/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 174–178 | H10 / `renderer.tsx:174-178` (`.hb-clues` under the chosen teammate) / the clue buttons sit under the teammate's hand / the colour and number buttons go into the merged top bar's `BarSlot` (leader, CP1); on phone a 5-column grid with 44 px targets / | «workers/group-c1-v2/cp3/games/hanabi/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 206 | H7 / `renderer.tsx:206` (`.hb__discard`: a flat row of small cards) / discards in a row under everything / a box bottom left (400 / 329 px): one line per colour with the discarded numbers (BGA's grid), «تنظیمات نمایش» in its header / | «workers/group-c1-v2/cp3/games/hanabi/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/hanabi/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 93–107 | Step 0** (`rules.ts:93-107`, `:218-230`): a late-game teaching position. | «workers/group-c1-v2/cp3/games/hanabi/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/heat/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 112 | renderer.css:112 / Mat art `mat-dash.webp` stretched `100% 100%` / CP2 uses the four coloured BGA mats («mat-e52927/376bbe/26a54e/face0d.jpg» (تصویر در این زیپ نیست؛ متن کافی است)) at their 1200×793 ratio / | «workers/group-d1-v2/games/heat/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 142–143 | renderer.css:142-143, 159 / Deck / discard piles 1.9×2.6 rem / CP2 piles are card-sized slots on the mat (≈ 112×180) / | «workers/group-d1-v2/games/heat/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 153 | renderer.css:153 / `.ht-pile, .ht-engine { inline-size: 100% }` on padded content-box elements (phone) / Add `box-sizing: border-box`; today they overflow the grid cell and overlap by 6 px (audit `noOverlap`) / | «workers/group-d1-v2/games/heat/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 176–180 | «constructor-N-speed-0..5.png» (تصویر در این زیپ نیست؛ متن کافی است) (upgrade / starting cards for speeds 0 and 5; the renderer shows a placeholder for these, renderer.css:176-180). | «workers/group-d1-v2/games/heat/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 183–185 | renderer.css:183-185 / Hand cards 3.3 rem (53 px) on desktop / 225×363 at ≥ 1920, 212×342 at 1440 (CP2 / BGA) / | «workers/group-d1-v2/games/heat/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 212 | renderer.css:212 (and 31) / `.ht__hand { flex-wrap: nowrap }` inside the frame / Wrap, no overlap (needed at 225 px) / | «workers/group-d1-v2/games/heat/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/heat/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 285 | renderer.tsx:285 / TurnIndicator drawn in the felt when not framed / Status goes into the merged bar. CP2 bar: «برنامه‌ریزی · نوبت همه», the hint, the gear buttons «دنده ۱…۴» and «تأیید (N کارت)» / | «workers/group-d1-v2/games/heat/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 287–294 | renderer.tsx:287-294 / `.ht__bar` chips are a centred row / CP2: a weather card plate («هوا» + effect) and a «ترتیب مسابقه · دور N از M» list on the left of the circuit / | «workers/group-d1-v2/games/heat/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 312–341 | renderer.tsx:312-341 / Rivals are compact rows inside `ol.ht__racers`. Only your own mat exists (`.ht__cockpit`, line 343) / CP2 / BGA show one dashboard block per racer: board art, deck / engine / discard, gear, and played cards («کارت‌های بازی‌شده · سرعت … | «workers/group-d1-v2/games/heat/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 397–398 | renderer.tsx:397-398, 410 / Plan / end-turn buttons are wrapped in DockSlot, but the tutorial GameView passes `DockSlotHost value={null}`, so they render inside the mat / On the tutorial table they stay in the mat; CP2 puts them in the bar / | «workers/group-d1-v2/games/heat/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 416–420 | renderer.tsx:416-420 / `.ht__log` (last 8 events) drawn when not framed, repeating the rail log / Don't render it when a rail log exists / | «workers/group-d1-v2/games/heat/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/high-society/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 6–7 | H1 / `renderer.tsx:100-110` (`section.hs__stage`: lamps, card, terms, deck in one centred column), `renderer.css:6-7`, `:21`, `:32` (stage card 8rem × 11rem at ≥900) / a centred column; the card 128×176 / the offer band: card 134×176 left (never below the l… | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 22 | H3 / `renderer.tsx:118-140` (`ul.hs__players`), `:135` (bid notes `size="sm"`), `:136` (won cards `size="sm"`), `renderer.css:22` (`.hs-card--sm` 2.6rem × 3.5rem), `:37`, `:40` (auto-fit 12rem), `:86` (`.hs-note--img.hs-note--sm` 2.2rem) / won cards 42×56 a… | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 32 | The card on auction is never smaller than today:** the live stage card is 128×176 on desktop (`renderer.css:32`). The approved artboard has 118×156, but the proof keeps 134×176 (the art's 116/153 aspect at the live height), so nothing shrinks. | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 60–62 | H4 / `renderer.tsx:142-159` (`.hs__me`, `.hs__fan`), `renderer.css:60-62`, `:85` (notes 3.6rem), `:92-93` (`nowrap` + negative margin: the notes overlap by 14/66), `:97-99` (phone grid at 3rem) / an overlapping row of 58 px notes / a flat strip of 92×64 not… | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 64–66 | H5 / `renderer.css:64-66` (`.hs-pick` lift and ring only) / no preview / hover or focus on a status card (on auction or won) shows a 240 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `t… | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/high-society/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 7 | A1 / copy `OUT/high-society/*.png` → `games/high-society/src/art/gc/` (the glob at `renderer.tsx:7` picks them up); remove the CSS-banknote fallback note at `:40`; draw the deck with `high-society-back.png` / money 6/12 drawn in CSS; 66×46 money drawn at 92… | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 40 | H4b / `renderer.tsx:40` (`money-6`, `money-12` not delivered) / drawn CSS notes / the printed notes (asset note) / | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 40 | Step 0:** late game. The yacht (9) is on auction, 2 of 4 red cards are out, and no one has bid yet (`rules.ts:174-183`). The learner has won the perfume (5) and a prestige, the rival the piano (7), the horse (8) and a prestige. The learner's hand is 1, 2, 6… | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 92 | H6 / `renderer.tsx:92` (`TurnIndicator` when `!framed`) / repeats the shell's status / hidden (the merged bar carries the status) / | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 100–110 | H1 / `renderer.tsx:100-110` (`section.hs__stage`: lamps, card, terms, deck in one centred column), `renderer.css:6-7`, `:21`, `:32` (stage card 8rem × 11rem at ≥900) / a centred column; the card 128×176 / the offer band: card 134×176 left (never below the l… | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 108 | H2 / `renderer.tsx:108` (`.hs__deck`, a counter line) / no deck card; no back art in `art/` / a deck card (the back) with the count; the back art is on the asset note / | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 118–140 | H3 / `renderer.tsx:118-140` (`ul.hs__players`), `:135` (bid notes `size="sm"`), `:136` (won cards `size="sm"`), `renderer.css:22` (`.hs-card--sm` 2.6rem × 3.5rem), `:37`, `:40` (auto-fit 12rem), `:86` (`.hs-note--img.hs-note--sm` 2.2rem) / won cards 42×56 a… | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 142–159 | H4 / `renderer.tsx:142-159` (`.hs__me`, `.hs__fan`), `renderer.css:60-62`, `:85` (notes 3.6rem), `:92-93` (`nowrap` + negative margin: the notes overlap by 14/66), `:97-99` (phone grid at 3rem) / an overlapping row of 58 px notes / a flat strip of 92×64 not… | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 155 | Step 0:** late game. The yacht (9) is on auction, 2 of 4 red cards are out, and no one has bid yet (`rules.ts:174-183`). The learner has won the perfume (5) and a prestige, the rival the piano (7), the horse (8) and a prestige. The learner's hand is 1, 2, 6… | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/high-society/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 174–183 | Step 0:** late game. The yacht (9) is on auction, 2 of 4 red cards are out, and no one has bid yet (`rules.ts:174-183`). The learner has won the perfume (5) and a prestige, the rival the piano (7), the horse (8) and a prestige. The learner's hand is 1, 2, 6… | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 272 | Step 0:** late game. The yacht (9) is on auction, 2 of 4 red cards are out, and no one has bid yet (`rules.ts:174-183`). The learner has won the perfume (5) and a prestige, the rival the piano (7), the horse (8) and a prestige. The learner's hand is 1, 2, 6… | «workers/group-c1-v2/cp3/games/high-society/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/hive/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 4 | B / play surface = the whole column / `svg.hv-board`, `max-block-size: 70vh` (`renderer.css:4`); viewBox fitted to the hive (`renderer.tsx:104-111`) / `var(--fp-board)` with aspect 1.6, the 70vh cap removed / HV1, HV3 / | «workers/group-a-v2/cp3/games/hive/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 4 | HV1 / `renderer.css:4` (`.hv-board`) / `max-block-size: 70vh`, width capped / `inline-size: max(900px, min(<free column>, (100dvh − bar − 48px) × 1.6))`; aspect 1.6; no 70vh cap / | «workers/group-a-v2/cp3/games/hive/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/hive/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 74 | HV2 / `renderer.tsx:74`, `:141-154`, `:197` / reserves above and below the board / each reserve in its player's rail card (`RailSlot`); on phone your reserve under the board at 54 px (CP2) / | «workers/group-a-v2/cp3/games/hive/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 104–111 | B / play surface = the whole column / `svg.hv-board`, `max-block-size: 70vh` (`renderer.css:4`); viewBox fitted to the hive (`renderer.tsx:104-111`) / `var(--fp-board)` with aspect 1.6, the 70vh cap removed / HV1, HV3 / | «workers/group-a-v2/cp3/games/hive/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 104–111 | HV3 / `renderer.tsx:104-111` (fitted viewBox) / the view fits the hive, so a young hive shows ~200 px tiles on desktop / minimum viewBox width = board px ÷ 1.22 (R = 46), measured with ResizeObserver, so a hex stays ≈98 px; phone keeps the fit (leader-appro… | «workers/group-a-v2/cp3/games/hive/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 141–154 | C / reserves in the rail panels / `.hv-reserve--small` (the opponent's, before the board) and `.hv-reserve` (yours, buttons, after it) (`renderer.tsx:141-154`, `:197`) / both moved to the top of the rail, yours first (leader-approved). Moves run at every wi… | «workers/group-a-v2/cp3/games/hive/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/jaipur/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 16 | J4 / `renderer.tsx:141` (`.jp-stall__herd`), `:180-189` (`.jp__herd`), `renderer.css:16` (`.jp-card--sm` 1.6rem × 2.1rem) / herds are a 26 px camel icon with ×n / the herd as a camel card 124×172 with a count badge, on the right of the hand row (BGA paddock) / | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 33 | J2 / `renderer.tsx:140` (`.jp-stall__hand` as `<i>`), `renderer.css:33` (0.95rem × 1.35rem stripes) / the opponent's hand is a row of small stripes / one back per card at 124×172 drawn with the existing art `art/gc/jaipur-back.png` (already imported as `dec… | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 40–43 | J8 / `renderer.css:40-43` (`.jp-pick` pick lift only) / no preview / hover or focus on a market or hand card shows a 220 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `t… | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 51 | J3 / `renderer.css:51` and `:103` (hand fan margins), `:49` (`.jp__hand --w`) / the hand overlaps / every card free, wrapping; 7 cards fit in two rows at worst / | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 84–86 | J1 / `renderer.css:84-86` (`.jp-card--md` 4.2rem; 5.9rem from 900 px), `:106-107` (deck 4.2rem / 5.9rem), `:108-115` (≤600 px: 3.6rem), `:73` (`.jp-coin` 2rem), `:23` (bonus coin 1.6rem) / cards 94 px wide on desktop, coins 32 (BGA 124 and 78) / card pictur… | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/jaipur/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 8 | J2 / `renderer.tsx:140` (`.jp-stall__hand` as `<i>`), `renderer.css:33` (0.95rem × 1.35rem stripes) / the opponent's hand is a row of small stripes / one back per card at 124×172 drawn with the existing art `art/gc/jaipur-back.png` (already imported as `dec… | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 15 | A1 / copy `OUT/jaipur/jaipur-t-*.png` → `games/jaipur/src/art/gc/` (the glob at `renderer.tsx:15` picks them up by name) / only the top token of each stack has art / every token value has art; a stack can show its real top token after every sale / | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 129–134 | J6 / `renderer.tsx:129-134` (bonus stacks 3, 4, 5 only) / no camel bonus token / the camel token (5) beside the bonus piles, art `art/gc/jaipur-t-camel_bonus-5.png` (exists) / | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 140 | J2 / `renderer.tsx:140` (`.jp-stall__hand` as `<i>`), `renderer.css:33` (0.95rem × 1.35rem stripes) / the opponent's hand is a row of small stripes / one back per card at 124×172 drawn with the existing art `art/gc/jaipur-back.png` (already imported as `dec… | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 141 | J4 / `renderer.tsx:141` (`.jp-stall__herd`), `:180-189` (`.jp__herd`), `renderer.css:16` (`.jp-card--sm` 1.6rem × 2.1rem) / herds are a 26 px camel icon with ×n / the herd as a camel card 124×172 with a count badge, on the right of the hand row (BGA paddock) / | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 148 | A2 / copy `OUT/jaipur/jaipur-board.png` → `games/jaipur/src/art/`; use it as the background of `.jp__carpet` (`renderer.tsx:148`) at ≥1600, at least 1275×861 / CSS stripes and colours / the board picture as on BGA / | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 154 | J5 / `rules.ts:42-61` (`JaipurView`: no discard), `renderer.tsx:154` (`.jp__deck` alone) / the game keeps no discard pile / **withdrawn** (leader, CP3 2026-11-29): no discard pile in the design either; an owner question if they want one added later / | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 158–165 | J7 / `renderer.tsx:158-165` (`.jp__last` when `!framed`), `:112` (`TurnIndicator` when `!framed`) / repeat the shell's move log and status / removed once tutorials use the BGA frame / | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 190–201 | J9 / `renderer.tsx:190-201` (`.jp__actions` inline) / the action row sits over the own hand / in the merged top bar (`DockSlot`, not imported today: `:6`), as on the artboard / | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 190–201 | The action row («یک کالا / شترها / معاوضه / فروش» + «تأیید») in the merged top bar (artboard): the renderer has no `DockSlot`, so it stays on top of the own hand (`renderer.tsx:190-201`). | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/jaipur/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 42–61 | J5 / `rules.ts:42-61` (`JaipurView`: no discard), `renderer.tsx:154` (`.jp__deck` alone) / the game keeps no discard pile / **withdrawn** (leader, CP3 2026-11-29): no discard pile in the design either; an owner question if they want one added later / | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 136–151 | Step 0:** the end of a round; the diamond and gold tokens are gone (`rules.ts:136-151`). The market holds 3 camels and 2 spices; the learner must take all the camels (`rules.ts:294`). | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 294 | Step 0:** the end of a round; the diamond and gold tokens are gone (`rules.ts:136-151`). The market holds 3 camels and 2 spices; the learner must take all the camels (`rules.ts:294`). | «workers/group-c1-v2/cp3/games/jaipur/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/king-of-tokyo/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 18 | renderer.css:18 / `.kt__burst { inset-inline-start: 50%; translate: -50% 0 }` / In RTL this puts the burst 1.5 widths off-centre, so it gets clipped by the arena (audit `offBoard`). Use `left: 50%` (physical) or `inset-inline-start: 50%; translate: 50% 0` i… | «workers/group-d1-v2/games/king-of-tokyo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 88 | renderer.css:88, 130 / `.kt__market` columns `minmax(0,1fr)` inside `min(100%, 36rem)` gives 163 px cards / 174×185 desktop (CP2) / | «workers/group-d1-v2/games/king-of-tokyo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 93 | renderer.css:93 / `.kt-card` has no `box-sizing`, so it overflows its button by 10 px (audit spill) / `box-sizing: border-box` / | «workers/group-d1-v2/games/king-of-tokyo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 104 | renderer.css:104, 118-119 / Dice 3.3 rem (53 px); arena `min(100%, 24rem, …)` / Dice 60 px, arena 420 px on desktop / | «workers/group-d1-v2/games/king-of-tokyo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/king-of-tokyo/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 105 | renderer.tsx:105 / TurnIndicator in the felt when not framed / Status into the merged bar. CP2 shows «نوبت شما · تاس‌ها» plus the hint there, and the dice strip shows «پرتاب ۲ از ۳» plus the running total / | «workers/group-d1-v2/games/king-of-tokyo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 124–139 | renderer.tsx:124-139 / One `ul.kt__monsters`: me first and big, the others compact (`.kt-mon--me` only) / Per-player tables of equal size (CP2: BGA monster board 300×235 with the dials on it), each with its kept cards. The proof sizes them all the same with… | «workers/group-d1-v2/games/king-of-tokyo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 136 | renderer.tsx:136 / Kept cards are name chips (`<small title=…>`) / Render the real `PowerCard` (name, cost, effect) at 174×185, as in the shop. The proof fakes this with `attr(title)` / | «workers/group-d1-v2/games/king-of-tokyo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 141–160 | renderer.tsx:141-160 / Dice and the roll / «همین‌ها» bar are separate blocks / One dice strip: «تاس‌های شما · پرتاب N از ۳», dice, summary («تا اینجا: …»), buttons. CP2 also marks kept dice «نگه‌داشته» / | «workers/group-d1-v2/games/king-of-tokyo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 157–158 | renderer.tsx:157-158, 178-179 / Buttons wrapped in `DockSlot`, but the tutorial GameView passes `DockSlotHost value={null}`, so they render in the felt / Fine on the tutorial table (the proof puts them in the strip). On live tables the dock gets them: check… | «workers/group-d1-v2/games/king-of-tokyo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 168–174 | renderer.tsx:168-174 / Market: 3 cards plus a small pile, no heading / Heading «فروشگاه کارت», deck with «N کارت در دسته» and «عوض کردن (۲ انرژی)» inside the shop / | «workers/group-d1-v2/games/king-of-tokyo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/kingdomino/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 14–15 | P1 / `renderer.tsx:227-239` (`.kd__realm`, `.kd__others`), `:73-110` (`Kingdom`, `big` only for me), `renderer.css:14-15` (`.kd-sq--md{2rem}`, `.kd-sq--sm{0.95rem}`), `:18-20` (crowns), `:41`, `:51`, `:67` / one centred column; my cells 32, rivals 15 / desk… | «workers/group-d2-v2/cp3/games/kingdomino/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 22–34 | P2 / `renderer.tsx:182-196` (`line`), `:204-209` (`.kd__lines`), `renderer.css:22-34`, `:76` (`.kd-dom--img img{84px}`), `:83-84`, `:115-118` / two flex rows of 84×42 dominoes, number beside, small king dot / pick board 440 in column 2: «این دور» and «دور ب… | «workers/group-d2-v2/cp3/games/kingdomino/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 36–37 | P3 / `renderer.tsx:211-225` (`.kd__tools`), `renderer.css:36-37` / my domino 84×42 and the buttons in a centred row above the realms / under the pick board; my domino 200×100; the buttons go to the merged bar once SH1 lands (framed already uses `DockSlot`, … | «workers/group-d2-v2/cp3/games/kingdomino/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/kingdomino/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 69 | P5 / `renderer.tsx:69` (`Domino`, `aria-label` only), `:189` (`title` on the king) / no preview / hover or focus on a domino shows a 400 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `t… | «workers/group-d2-v2/cp3/games/kingdomino/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 182–196 | P2 / `renderer.tsx:182-196` (`line`), `:204-209` (`.kd__lines`), `renderer.css:22-34`, `:76` (`.kd-dom--img img{84px}`), `:83-84`, `:115-118` / two flex rows of 84×42 dominoes, number beside, small king dot / pick board 440 in column 2: «این دور» and «دور ب… | «workers/group-d2-v2/cp3/games/kingdomino/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 202 | P6 / `renderer.tsx:202` (`TurnIndicator` when `!framed`) / repeats the shell's status / hidden (the merged bar carries the status) / | «workers/group-d2-v2/cp3/games/kingdomino/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 211–225 | P3 / `renderer.tsx:211-225` (`.kd__tools`), `renderer.css:36-37` / my domino 84×42 and the buttons in a centred row above the realms / under the pick board; my domino 200×100; the buttons go to the merged bar once SH1 lands (framed already uses `DockSlot`, … | «workers/group-d2-v2/cp3/games/kingdomino/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 221–222 | Rotate and confirm in the merged bar: in tutorials they are plain inline Buttons (`renderer.tsx:221-222`), so they stay in `.kd__tools`. | «workers/group-d2-v2/cp3/games/kingdomino/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 227–239 | P1 / `renderer.tsx:227-239` (`.kd__realm`, `.kd__others`), `:73-110` (`Kingdom`, `big` only for me), `renderer.css:14-15` (`.kd-sq--md{2rem}`, `.kd-sq--sm{0.95rem}`), `:18-20` (crowns), `:41`, `:51`, `:67` / one centred column; my cells 32, rivals 15 / desk… | «workers/group-d2-v2/cp3/games/kingdomino/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 247 | P7 / `renderer.tsx:247` (rivals folded below 40rem) / rivals start folded on phones / keep; in the «قلمروها» tab the fold is a tap, not a scroll / | «workers/group-d2-v2/cp3/games/kingdomino/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 263–266 | P4 / `renderer.tsx:263-266` (`ul.kd-tally` when `!framed`) / tally under every kingdom (crowns, largest area, filled) / removed (the shell's player cards carry the score; crowns are on the map) / | «workers/group-d2-v2/cp3/games/kingdomino/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/kingdomino/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 145 | Step 0:** the last two rounds of a 2-player game, 2 kings each. Place domino 23 (wheat + mine) next to the castle or wheat, then pick domino 37 from «دور بعد» and confirm (`rules.ts:145`, `:253-259`). Both domino lines, the bag count, `.kd__tools` (my domin… | «workers/group-d2-v2/cp3/games/kingdomino/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/line-three/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 5–7 | B / one fixed board, centred (Reversi) / `.lt__board` `min(100%, calc(var(--gf-b, 572px) × 372/420))` (`renderer.css:5-7`); no ZoomBoard / `var(--fp-board)` with aspect 372/420, centred / LT1 / | «workers/group-a-v2/cp3/games/line-three/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 5–7 | LT1 / `renderer.css:5-7` (`.lt__board`) / capped by `--gf-b` (572) and, in the frame, by the stage height / `inline-size: max(520px, min(<free column>, (100dvh − bar − 48px) × 372/420))`; phone 100 % / | «workers/group-a-v2/cp3/games/line-three/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/line-three/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 85–89 | D / – / ActionBar with «یک خانه خالی را بزنید» under the board (`renderer.tsx:85-89`) / hidden (the bar's status says it) / LT2 / | «workers/group-a-v2/cp3/games/line-three/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 85–89 | LT2 / `renderer.tsx:85-89` / ActionBar hint under the board / drop it in the BGA layout / | «workers/group-a-v2/cp3/games/line-three/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/lost-cities/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 13 | L1 / `renderer.css:13` (`.lc-card--md` 3.6rem × 5.2rem), `:47` (`.lc__hand --w:3.6rem`), `:50` (hand fan margin), `:76-79` (pile `calc(3.6rem + 0.4rem)`), `:80-84` (≤600 px shrinks to 2.9rem) / hand and pile cards are 58 px wide (BGA 113); the hand overlaps… | «workers/group-c1-v2/cp3/games/lost-cities/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 14 | L2 / `renderer.css:14` (`.lc-card--sm` 2.9rem × 2.1rem), `:28` (overlap `-0.85rem`), `:67` (art `inset-block-start: -3%`) / expedition cards are 46×34 strips / expedition cards 116 wide; all but the top card shown as a 30 px strip (20 px below 600 px), the … | «workers/group-c1-v2/cp3/games/lost-cities/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 23–25 | L3 / `renderer.tsx:82-107` (`.lc__board`, one `.lc-col` per colour, each its own 3-row grid: `renderer.css:23-25`), `:109-117` (`.lc__deckrow` after the board) / each column sizes its own rows, so the piles don't line up once the columns differ; the deck si… | «workers/group-c1-v2/cp3/games/lost-cities/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 52–54 | L7 / `renderer.css:52-54` (`.lc-pick` hover / pick lift only) / no preview / hover or focus on a hand, pile or expedition card shows a 200 px preview of the whole card in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvP… | «workers/group-c1-v2/cp3/games/lost-cities/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/lost-cities/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 70 | L6 / `renderer.tsx:70` (`TurnIndicator` when `!framed`) / repeats the shell's status / hidden (the merged bar carries the status) / | «workers/group-c1-v2/cp3/games/lost-cities/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 82–107 | L3 / `renderer.tsx:82-107` (`.lc__board`, one `.lc-col` per colour, each its own 3-row grid: `renderer.css:23-25`), `:109-117` (`.lc__deckrow` after the board) / each column sizes its own rows, so the piles don't line up once the columns differ; the deck si… | «workers/group-c1-v2/cp3/games/lost-cities/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 89 | L4 / `renderer.tsx:89` (opponent's score before the cards), `:102` (own score after the cards) / the score chip sits on the far side of each column / the chip on the board side, as on the artboard / | «workers/group-c1-v2/cp3/games/lost-cities/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 115 | L5 / `renderer.tsx:115` (`.lc__last` when `!framed`) / repeats the shell's move log / removed once tutorials use the BGA frame / | «workers/group-c1-v2/cp3/games/lost-cities/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 140 | «روی سفر …» and «دور بینداز» in the merged bar. In tutorials `DockSlotHost` is null (`Table.tsx:744`), so they stay inline in `.lc__actions` (`renderer.tsx:140`). | «workers/group-c1-v2/cp3/games/lost-cities/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/lost-cities/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 129–138 | Step 0:** the last turn of the round, with one card left in the deck (`rules.ts:129-138`). The learner must put «صحرا ۹» on the desert expedition (`rules.ts:249`). | «workers/group-c1-v2/cp3/games/lost-cities/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 249 | Step 0:** the last turn of the round, with one card left in the deck (`rules.ts:129-138`). The learner must put «صحرا ۹» on the desert expedition (`rules.ts:249`). | «workers/group-c1-v2/cp3/games/lost-cities/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/love-letter/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 41 | LL7 / `renderer.css:41` (`button.ll-card:hover` lift only) / no preview / hover or focus on a hand, face-up or discard card shows a 240 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `tr… | «workers/group-c1-v2/cp3/games/love-letter/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 63–64 | LL1 / `renderer.css:63-64` (`.ll-card--md` 7.5rem, `.ll-card--sm` 3.2rem), `:17` (`.ll-deck` 3.6rem × 5rem), `:66` (`.ll-deck__back` 3.2rem) / deck and face-up cards 51 px wide (BGA 143 and 80) / hand 116×156, discards and face-up cards 81×109, deck 145×195… | «workers/group-c1-v2/cp3/games/love-letter/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/love-letter/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 105–129 | LL2 / `renderer.tsx:105-129` (`ul.ll__players`, own box inside it), `:154-162` (`.ll__hand` after the table) / the own box sits in the top list with the opponents; the hand is a separate row under the table / BGA order: opponents' boxes in a row on top, the… | «workers/group-c1-v2/cp3/games/love-letter/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 111–126 | LL3 / `renderer.tsx:111-126` (`li.ll-pl`: head + discards only) / no face-down hand card in an opponent's box / one back per card in hand (`view.handCounts`, already in the view: `rules.ts:47`), 116×156, art `art/gc/love-letter-back.png` / | «workers/group-c1-v2/cp3/games/love-letter/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 131–136 | LL4 / `renderer.tsx:131-136` (`.ll__table`: deck + face-up only) / no set-aside back and no last-played card / centre row = set-aside back (67×91; needs a flag in `LoveLetterView`, `rules.ts:44-61`, since the card itself is secret) + deck + the last played … | «workers/group-c1-v2/cp3/games/love-letter/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 144–152 | LL8 / `renderer.tsx:144-152` (`.ll__guess` inline) / the Guard's guess picker sits under the hand / in the merged top bar (`DockSlot`), as on the artboard; 44 px targets on phone / | «workers/group-c1-v2/cp3/games/love-letter/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 144–152 | The Guard's guess picker in the merged bar (artboard): it is inline `.ll__guess` (`renderer.tsx:144-152`), and the renderer has no `DockSlot`. | «workers/group-c1-v2/cp3/games/love-letter/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 164 | LL6 / `renderer.tsx:164` (`.ll__log` when `!framed`), `:97` (`TurnIndicator` when `!framed`) / repeat the shell's move log and status / removed once tutorials use the BGA frame / | «workers/group-c1-v2/cp3/games/love-letter/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/love-letter/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 44–61 | LL4 / `renderer.tsx:131-136` (`.ll__table`: deck + face-up only) / no set-aside back and no last-played card / centre row = set-aside back (67×91; needs a flag in `LoveLetterView`, `rules.ts:44-61`, since the card itself is secret) + deck + the last played … | «workers/group-c1-v2/cp3/games/love-letter/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 47 | LL3 / `renderer.tsx:111-126` (`li.ll-pl`: head + discards only) / no face-down hand card in an opponent's box / one back per card in hand (`view.handCounts`, already in the view: `rules.ts:47`), 116×156, art `art/gc/love-letter-back.png` / | «workers/group-c1-v2/cp3/games/love-letter/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 218–226 | Step 0:** the last round of the game, 6–5 in tokens out of 7 (`rules.ts:218-226`). The learner holds the Countess (7) and the Prince (5) and must play the Countess (`rules.ts:330`). | «workers/group-c1-v2/cp3/games/love-letter/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 330 | Step 0:** the last round of the game, 6–5 in tokens out of 7 (`rules.ts:218-226`). The learner holds the Countess (7) and the Prince (5) and must play the Countess (`rules.ts:330`). | «workers/group-c1-v2/cp3/games/love-letter/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/ludo/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 3–5 | L1 / `renderer.css:3-5` (`.ld-main` `minmax(0,560px)` under `@container (min-width:820px)`; `.ld-board{inline-size:min(100%,560px)}`), `renderer.tsx:172-200`; `renderer.css:51` (`.ld-main:not(:has(.ld-side > *)){display:block}`) / board capped at 560 / `.ld… | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 4–5 | Before (v1 audit of this tutorial, «workers/group-b/data/before-compact.txt» (فایل کارگاه طراحی؛ در این زیپ نیست)):** the board is 560×560 at every desktop size (`renderer.css:4-5`): 39 % of the window height at 2560, 52 % at 1920; page scroll 203 px at 1440; 301 px wide at 390 (BGA 385). | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 26–28 | L2 / `renderer.css:26-28` (`.ld-side`, `.ld-roll`, `.ld-die` 72), `renderer.tsx:202-233` / side column under or beside a 560 board / dice column right of the board, 236 wide, vertically centred; die 84; move buttons full width, wrapping / | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 51 | L1 / `renderer.css:3-5` (`.ld-main` `minmax(0,560px)` under `@container (min-width:820px)`; `.ld-board{inline-size:min(100%,560px)}`), `renderer.tsx:172-200`; `renderer.css:51` (`.ld-main:not(:has(.ld-side > *)){display:block}`) / board capped at 560 / `.ld… | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/ludo/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 10–13 | A1** / `renderer.tsx:10-13` imports `./art/pawn-{red,green,yellow,blue}.png` / 32×32 pawns, blurred at the grown board size / copy `E:/AI/Claude/bgv-layout/GPT-ASSETS/OUT/ludo/pawn-{red,blue,green,yellow}.png` (128×128, accepted 2026-11-29) over `games/ludo… | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 171 | L4 / `renderer.tsx:171` (`TurnIndicator`), `:235-248` (`ul.ld-players`, `details.ld-log`) / repeat the shell when `!framed` / removed when `!framed` too / | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 172–200 | L1 / `renderer.css:3-5` (`.ld-main` `minmax(0,560px)` under `@container (min-width:820px)`; `.ld-board{inline-size:min(100%,560px)}`), `renderer.tsx:172-200`; `renderer.css:51` (`.ld-main:not(:has(.ld-side > *)){display:block}`) / board capped at 560 / `.ld… | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 186–197 | L5 / `renderer.tsx:186-197` (pieces, `.ld-piece` at :192) / no hover preview / optional: hover/focus on a piece shows its place in a portal on `<body>` (`bgvPlaceLayer`), as the artboard / | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 202–233 | L2 / `renderer.css:26-28` (`.ld-side`, `.ld-roll`, `.ld-die` 72), `renderer.tsx:202-233` / side column under or beside a 560 board / dice column right of the board, 236 wide, vertically centred; die 84; move buttons full width, wrapping / | «workers/group-b-v2/cp3/games/ludo/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/machi-koro/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 6 | P2 / `renderer.tsx:158-182` (`.mk__dice`, three `.mk__bar`s), `renderer.css:6`, `:8` (`.mk-die{42px}`), `:72` / dice row above the market, collapsed when empty; bars centred under it / dice tray beside the market, fixed 200 wide and at least 96 tall, dice 8… | «workers/group-d2-v2/cp3/games/machi-koro/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 22 | P1 / `renderer.tsx:185-198` (`.mk__top > .mk__supply`), `renderer.css:22` (`repeat(5,auto)`, `direction:ltr`), `:24` (`.mk-buy .mk-card{84px}`), `:50`, `:59` (`.mk-buy__left` 22 px) / market 84 px cards, LTR, no board panel / desktop: one felt board (market… | «workers/group-d2-v2/cp3/games/machi-koro/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 22 | The market is LTR (`renderer.css:22`); the cities sit in auto-fit 16rem columns with your city last. | «workers/group-d2-v2/cp3/games/machi-koro/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 28 | P5 / `renderer.tsx:63` (`title={CARD_FA[k]}` on `.mk-card`), `renderer.css:28` (hover outline only) / native title only / hover or focus on a market, city or landmark card shows a 300 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `-… | «workers/group-d2-v2/cp3/games/machi-koro/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 33–34 | P3 / `renderer.tsx:143-148` (`city`), `:210-213` (order `[...others, me]`), `renderer.css:33-34`, `:41` (`.mk-lm img{40px}`), `:43` (`.mk-pl__cards` LTR, `min-block-size:80px`), `:18`, `:51` (`.mk-card{58px / 42px}`), `:20` / cities in auto-fit 16rem column… | «workers/group-d2-v2/cp3/games/machi-koro/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 72 | Step 0:** late game; the learner only lacks the Shopping Mall and must roll 2 dice (`rules.ts:153-157`, `:284-290`). The market and all three cities are visible. The dice tray is empty and collapsed (`renderer.css:72`), and the roll bar `.mk__bar` is shown. | «workers/group-d2-v2/cp3/games/machi-koro/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/machi-koro/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 63 | P5 / `renderer.tsx:63` (`title={CARD_FA[k]}` on `.mk-card`), `renderer.css:28` (hover outline only) / native title only / hover or focus on a market, city or landmark card shows a 300 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `-… | «workers/group-d2-v2/cp3/games/machi-koro/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 143–148 | P3 / `renderer.tsx:143-148` (`city`), `:210-213` (order `[...others, me]`), `renderer.css:33-34`, `:41` (`.mk-lm img{40px}`), `:43` (`.mk-pl__cards` LTR, `min-block-size:80px`), `:18`, `:51` (`.mk-card{58px / 42px}`), `:20` / cities in auto-fit 16rem column… | «workers/group-d2-v2/cp3/games/machi-koro/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 156 | P6 / `renderer.tsx:156` (`TurnIndicator` when `!framed`) / repeats the shell's status / hidden (the merged bar carries the status) / | «workers/group-d2-v2/cp3/games/machi-koro/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 158–182 | P2 / `renderer.tsx:158-182` (`.mk__dice`, three `.mk__bar`s), `renderer.css:6`, `:8` (`.mk-die{42px}`), `:72` / dice row above the market, collapsed when empty; bars centred under it / dice tray beside the market, fixed 200 wide and at least 96 tall, dice 8… | «workers/group-d2-v2/cp3/games/machi-koro/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 185–198 | P1 / `renderer.tsx:185-198` (`.mk__top > .mk__supply`), `renderer.css:22` (`repeat(5,auto)`, `direction:ltr`), `:24` (`.mk-buy .mk-card{84px}`), `:50`, `:59` (`.mk-buy__left` 22 px) / market 84 px cards, LTR, no board panel / desktop: one felt board (market… | «workers/group-d2-v2/cp3/games/machi-koro/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 194 | P4 / `renderer.tsx:194` (`.mk-buy__cost` when `!framed`) / a cost line under each market card / removed (the cost is on the art; framed already omits it) / | «workers/group-d2-v2/cp3/games/machi-koro/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/machi-koro/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 153–157 | Step 0:** late game; the learner only lacks the Shopping Mall and must roll 2 dice (`rules.ts:153-157`, `:284-290`). The market and all three cities are visible. The dice tray is empty and collapsed (`renderer.css:72`), and the roll bar `.mk__bar` is shown. | «workers/group-d2-v2/cp3/games/machi-koro/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/no-thanks/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 13 | N1 / `renderer.css:13` (`.nt-card--big` 9rem × 12.5rem), `:17` (`.nt-card--empty`), `:5` (`.nt-deck` 4.6rem × 6.6rem) / the card up for grabs 144×200, the deck 74×106 / the card up for grabs 150×228 and the deck 102×155 (aspect 118/179), side by side in the… | «workers/group-c1-v2/cp3/games/no-thanks/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 26 | N2 / `renderer.css:26` (`.nt__players` auto-fit 16rem) / boxes as many per row as fit / one box per player, 3 per row on desktop (For Sale), one per row on phone / | «workers/group-c1-v2/cp3/games/no-thanks/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 40 | N3 / `renderer.css:40` (`.nt-card--small` 2.2rem × 3rem), `:39` (run overlap `-0.9rem`) / run cards 35×48, overlapped / run cards 102×155, each free (gap 6, runs 18 apart) / | «workers/group-c1-v2/cp3/games/no-thanks/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/no-thanks/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 13 | N4 / `renderer.tsx:102` (run card: `gc(c)` picture if one exists, else a hue gradient with the number) / only 6, 25, 26 and 27 have picture files (`art/gc/`), so most run cards are coloured tiles / draw every card from the sprite `art/cards.webp`, as the ca… | «workers/group-c1-v2/cp3/games/no-thanks/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 62–71 | N7 / `renderer.tsx:62-71` (the card with its chips only) / no line about the offer / the artboard's offer text beside the card («۲۱ با ۳ ژتون»: what taking or refusing means), optional / | «workers/group-c1-v2/cp3/games/no-thanks/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 84 | «برمی‌دارم» and «نه، مرسی!» in the merged bar. In tutorials `DockSlotHost` is null (`Table.tsx:744`), so they stay inline in `.nt__actions` (`renderer.tsx:84`). | «workers/group-c1-v2/cp3/games/no-thanks/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 102 | N4 / `renderer.tsx:102` (run card: `gc(c)` picture if one exists, else a hue gradient with the number) / only 6, 25, 26 and 27 have picture files (`art/gc/`), so most run cards are coloured tiles / draw every card from the sprite `art/cards.webp`, as the ca… | «workers/group-c1-v2/cp3/games/no-thanks/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 102 | Run cards as card art: most run cards have no picture file and are drawn as coloured number tiles (`renderer.tsx:102`); CSS can only size them (N4). | «workers/group-c1-v2/cp3/games/no-thanks/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 112 | N5 / `renderer.tsx:112` (`.nt__last` when `!framed`), `:49` (`TurnIndicator` when `!framed`) / repeat the shell's move log and status / removed once tutorials use the BGA frame / | «workers/group-c1-v2/cp3/games/no-thanks/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/no-thanks/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 121–126 | Step 0:** the end of the game, 3 cards left (`rules.ts:121-126`). Card 21 is up with 3 chips on it; the learner must take it («برمی‌دارم», `rules.ts:201`). | «workers/group-c1-v2/cp3/games/no-thanks/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 201 | Step 0:** the end of the game, 3 cards left (`rules.ts:121-126`). Card 21 is up with 3 chips on it; the learner must take it («برمی‌دارم», `rules.ts:201`). | «workers/group-c1-v2/cp3/games/no-thanks/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/onitama/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 2 | D / card width / `--cw` from `--gf-b` (`renderer.css:2`) / `--cw` 220 / 260 (≥2400) / 170 (<1600) / ON3 / | «workers/group-a-v2/cp3/games/onitama/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 2 | ON3 / `renderer.css:2` (`--cw`) / derived from `--gf-b` / 220 at 1920, 260 at ≥2400, 170 under 1600 (both of your cards on the first screen at 1440) / | «workers/group-a-v2/cp3/games/onitama/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 2–9 | ON2 / `renderer.css:2-9`, `renderer.tsx:107-172` / hands above and below, the spare beside the board / desktop: one grid of board + card column (theirs, spare, yours, choice); phone: cards under the board, 2 per row / | «workers/group-a-v2/cp3/games/onitama/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 11 | B / board 628 fixed, centred (Quoridor) / `svg.oni-board` in `.oni__middle` (`renderer.css:11`, `:82`) / `var(--fp-board)` minus the card column, centred; zoom column left / ON1 / | «workers/group-a-v2/cp3/games/onitama/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 11 | ON1 / `renderer.css:11`, `:82` (`.oni-board`) / capped by `--gf-b` / `inline-size: max(628px, min(<free column − card column>, 100dvh − bar − 48px))` / | «workers/group-a-v2/cp3/games/onitama/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 15–30 | T01:58:00+03:30 after 768x1024 [board+cards] page 1429 cards 218x128 (mine 236x157) => PASS / [players] => PASS; after 390x844 [board+cards] page 915 cards 105x61 (mine 110x84; artboard 169: renderer phone rules renderer.css:15-30 win; ON2 code note) => PAS… | «workers/group-a-v2/cp3/games/onitama/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/onitama/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 13–22 | ON4 / `renderer.tsx:13-22` (`CARD_ART`) / 7 of the 16 cards have art; the other 9 draw a plain card / import the 9 new faces (`crab, crane, dragon, eel, goose, horse, ox, rooster, tiger`) and add them to `CARD_ART`; the plain-card fallback then never shows.… | «workers/group-a-v2/cp3/games/onitama/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 107–172 | C / cards beside the board (game content) / `.oni__hand--them`, `.oni__side`, `.oni__hand--mine`, `.oni__choice` around the board (`renderer.tsx:107-172`) / no moves: a grid places them as one card column beside the board (theirs, spare, yours, then the cho… | «workers/group-a-v2/cp3/games/onitama/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 107–172 | ON2 / `renderer.css:2-9`, `renderer.tsx:107-172` / hands above and below, the spare beside the board / desktop: one grid of board + card column (theirs, spare, yours, choice); phone: cards under the board, 2 per row / | «workers/group-a-v2/cp3/games/onitama/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/othello/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 14 | B / board 520 fixed, centred / `svg.oth-board` capped at 720 (`renderer.css:14,51`) / `var(--fp-board)` = max(520, min(free column, (100vh − bar − 48))), centred; zoom column at its left (shared) / OT1, B1 / | «workers/group-a-v2/cp3/games/othello/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 14 | OT1 / `renderer.css:14,51` (`.oth-board`) / `max-inline-size: min(720px, var(--gf-b))` / `inline-size: max(520px, min(<free column>, 100dvh − bar − 48px)); max-inline-size: none`; phone 100 % / | «workers/group-a-v2/cp3/games/othello/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/othello/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 77–86 | C / disc counts in the panels / `.oth__score` (sides + share bar) above the board (`renderer.tsx:77-86`) / moved to the top of the rail (config `moves`) / OT2 / | «workers/group-a-v2/cp3/games/othello/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 77–86 | OT2 / `renderer.tsx:77-86` (`.oth__score`) / counts row above the board when not framed / in the BGA layout, the counts go into each player's rail card (`RailSlot`); no row above the board / | «workers/group-a-v2/cp3/games/othello/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/patchwork/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 9 | P3 / `renderer.tsx:154-166` (`.pw-track`, first in the DOM), `renderer.css:9` (`min(100%,26rem)`) / track 416 at the top / track 462 placed between my quilt and the rival's (DOM order: market, tools/actions, my quilt, track, rival's quilt) / | «workers/group-d2-v2/cp3/games/patchwork/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 17–25 | P1 / `renderer.tsx:168-184` (`.pw__market`, after the track), `:53-60` (`Shape`, cell 0.7rem), `renderer.css:17-25`, `:86` (`.pw-patch__art{max-inline-size:6rem}`) / patches capped at 96 px, under the track / the band goes first (BGA: circle on top); art at… | «workers/group-d2-v2/cp3/games/patchwork/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 30–31 | P4 / `renderer.tsx:186-192` (`.pw__tools`), `:206-209` (`.pw__actions`), `renderer.css:30-31` / tool row and advance row in the column / full-width rows under the band; the preview at cell 42; «بدوز» and «جلو رفتن» go to the merged bar once SH1 lands / | «workers/group-d2-v2/cp3/games/patchwork/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 50–51 | P2 / `renderer.tsx:195-202` (`.pw__quilts`), `:244-285` (`QuiltBoard`, pocket beside the quilt), `renderer.css:50-51` (`.pw-quilt{11.5rem}`, `--big{17.5rem}`), `:47`, `:60`, `:74-75` / my quilt 280, rival's 184; pocket as a column beside my quilt / both qui… | «workers/group-d2-v2/cp3/games/patchwork/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/patchwork/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 58 | Shapes without art are scaled with `zoom` (their cell is an inline rem value, `renderer.tsx:58`); in code, pass `cell` instead. | «workers/group-d2-v2/cp3/games/patchwork/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 152 | P6 / `renderer.tsx:152` (`TurnIndicator` when `!framed`) / repeats the shell's status / hidden (the merged bar carries the status) / | «workers/group-d2-v2/cp3/games/patchwork/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 154–166 | P3 / `renderer.tsx:154-166` (`.pw-track`, first in the DOM), `renderer.css:9` (`min(100%,26rem)`) / track 416 at the top / track 462 placed between my quilt and the rival's (DOM order: market, tools/actions, my quilt, track, rival's quilt) / | «workers/group-d2-v2/cp3/games/patchwork/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 168–184 | P1 / `renderer.tsx:168-184` (`.pw__market`, after the track), `:53-60` (`Shape`, cell 0.7rem), `renderer.css:17-25`, `:86` (`.pw-patch__art{max-inline-size:6rem}`) / patches capped at 96 px, under the track / the band goes first (BGA: circle on top); art at… | «workers/group-d2-v2/cp3/games/patchwork/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 169 | The neutral pawn and the 7×7 bonus tile in the band are framed-only (`renderer.tsx:169`, `:194`); in the tutorial the 7×7 state sits in the pocket. | «workers/group-d2-v2/cp3/games/patchwork/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 174–178 | P5 / `renderer.tsx:174-178` (`aria-label` on `.pw-patch`) / no preview / hover or focus on a patch shows a 300 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`;… | «workers/group-d2-v2/cp3/games/patchwork/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 186–192 | P4 / `renderer.tsx:186-192` (`.pw__tools`), `:206-209` (`.pw__actions`), `renderer.css:30-31` / tool row and advance row in the column / full-width rows under the band; the preview at cell 42; «بدوز» and «جلو رفتن» go to the merged bar once SH1 lands / | «workers/group-d2-v2/cp3/games/patchwork/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 195–202 | P2 / `renderer.tsx:195-202` (`.pw__quilts`), `:244-285` (`QuiltBoard`, pocket beside the quilt), `renderer.css:50-51` (`.pw-quilt{11.5rem}`, `--big{17.5rem}`), `:47`, `:60`, `:74-75` / my quilt 280, rival's 184; pocket as a column beside my quilt / both qui… | «workers/group-d2-v2/cp3/games/patchwork/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/patchwork/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 130 | Step 0:** end of the game; the learner is on time square 40, the opponent on 45, with 10 buttons. Buy the Z patch (3 buttons, 4 time), rotate once, tap the target cell, sew (`rules.ts:130`, `:261-267`). At step 0 the time track (both pawns), the offered pat… | «workers/group-d2-v2/cp3/games/patchwork/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/point-salad/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 2 | P1 / `renderer.tsx:107-160` (`.ps` children: market, bar, players), `:92` (own seat first), `renderer.css:2` (`.ps` one centred column) / market on top, players under it, own first / desktop = BGA: player column (own area at the bottom) at the inline-start … | «workers/group-c2-v2/cp3/games/point-salad/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 8 | P2 / `renderer.tsx:107-132` (`.ps__market`), `:142` (`.ps__bar`), `renderer.css:8`, `:13` and `:18` (empty pile / slot 4.2rem), `:57` (`.ps-vegcard{inline-size:4.2rem}`), `:60-64` (phone 3.3rem) / market cards 67×91 (smaller than BGA's 100×140) / market car… | «workers/group-c2-v2/cp3/games/point-salad/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 21 | P3 / `renderer.tsx:150-157` (`.ps-pl__rules`), `renderer.css:21` (`.ps-rule` min 5.5rem × 3.4rem token), `:42` / point cards as small token boxes / point cards at the card size (120×163), aspect 112/152, points badge on the corner, Persian caption under each / | «workers/group-c2-v2/cp3/games/point-salad/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 31 | P4 / `renderer.tsx:149` (`.ps-pl__veg`), `:20` (`VegIcon` inline size 1.2rem), `renderer.css:31` (auto-fit 16rem), `:33`, `:36`, `:39` / veggie counts as 19 px icons; areas in auto-fit columns / one full-width area per player; the veggie row as 6 cascading … | «workers/group-c2-v2/cp3/games/point-salad/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/point-salad/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 20 | `VegIcon` sizes are inline styles (`renderer.tsx:20`), so the proof sizes them with `!important`. | «workers/group-c2-v2/cp3/games/point-salad/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 98 | P6 / `renderer.tsx:98` (`TurnIndicator` when `!framed`) / repeats the bar's status / hidden (merged bar) / | «workers/group-c2-v2/cp3/games/point-salad/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 107–132 | P2 / `renderer.tsx:107-132` (`.ps__market`), `:142` (`.ps__bar`), `renderer.css:8`, `:13` and `:18` (empty pile / slot 4.2rem), `:57` (`.ps-vegcard{inline-size:4.2rem}`), `:60-64` (phone 3.3rem) / market cards 67×91 (smaller than BGA's 100×140) / market car… | «workers/group-c2-v2/cp3/games/point-salad/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 107–160 | P1 / `renderer.tsx:107-160` (`.ps` children: market, bar, players), `:92` (own seat first), `renderer.css:2` (`.ps` one centred column) / market on top, players under it, own first / desktop = BGA: player column (own area at the bottom) at the inline-start … | «workers/group-c2-v2/cp3/games/point-salad/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 149 | P4 / `renderer.tsx:149` (`.ps-pl__veg`), `:20` (`VegIcon` inline size 1.2rem), `renderer.css:31` (auto-fit 16rem), `:33`, `:36`, `:39` / veggie counts as 19 px icons; areas in auto-fit columns / one full-width area per player; the veggie row as 6 cascading … | «workers/group-c2-v2/cp3/games/point-salad/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 150–157 | P3 / `renderer.tsx:150-157` (`.ps-pl__rules`), `renderer.css:21` (`.ps-rule` min 5.5rem × 3.4rem token), `:42` / point cards as small token boxes / point cards at the card size (120×163), aspect 112/152, points badge on the corner, Persian caption under each / | «workers/group-c2-v2/cp3/games/point-salad/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/point-salad/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 126–135 | Step 0** (`rules.ts:126-135`, steps at `:225`): 2 players, your turn, three rounds left. Market: pile 1 = one point card («+2 per tomato, −1 per lettuce», hinted), pile 2 = a point card over 2 more, pile 3 empty («خالی»); 6 veggies under them. You: 1 tomato… | «workers/group-c2-v2/cp3/games/point-salad/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/quoridor/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 14 | B / board 628×603 fixed, centred / `svg.qd-board`, `min(100%, var(--gf-b, 760px))` (`renderer.css:14`) / `var(--fp-board)`, centred; zoom column left (shared) / QD1, B1 / | «workers/group-a-v2/cp3/games/quoridor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 14 | QD1 / `renderer.css:14` (`.qd-board`) / `inline-size: min(100%, var(--gf-b, 760px))` / `inline-size: max(628px, min(<free column>, (100dvh − bar − 48px) × 1.041))`; phone 100 % / | «workers/group-a-v2/cp3/games/quoridor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/quoridor/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 127–138 | C / walls left + goal arrow in the panels / `ul.qd__players` above the board (`renderer.tsx:127-138`) / moved to the top of the rail / QD2 / | «workers/group-a-v2/cp3/games/quoridor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 127–138 | QD2 / `renderer.tsx:127-138` (`.qd__players`) / players row above the board / walls left + steps to goal in each rail card (`RailSlot`) / | «workers/group-a-v2/cp3/games/quoridor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 208 | QD3 / `renderer.tsx:208` (`tools`) / `framed ? <DockSlot> : tools` — inline in tutorials / in the BGA layout always into the bar slot (`BarSlot`, SH1); the keyboard hint moves to the tooltip / | «workers/group-a-v2/cp3/games/quoridor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/race-galaxy/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 2–3 | `.rg` keeps its own space-art panel (`renderer.css:2-3`); the artboard puts the rows straight on the page. Visual only, not a zone change. | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 8–13 | P1 / `renderer.tsx:111-127` (`.rg-phases`), `renderer.css:8-13` (`repeat(5,…)`, title 0.75rem, note 0.52rem), `:63` (note hidden ≤480), `:68` / 5-column grid of small phase cards / a wrapping strip: buttons ≥ 150 wide (any width on phone), icon 35 beside ti… | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 21–28 | P3 / `renderer.tsx:131-142` (`ul.rg-empires`, seat order), `renderer.css:21-28` (`.rg-empire` grid, head centred, `.rg-row` centred) / one centred block per player, own block in seat order / one row per player, own first: a 120 label column (name, VP, cards… | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 32–33 | P4 / `renderer.tsx:35-49` (`GalaxyCard`), `renderer.css:32-33` (`--md` 5rem, `--sm` 3.7rem), `:36`, `:39-40`, `:43-50` (text 0.45–0.6rem), `:94` / hand 80 px, tableau 59 px, text 7–10 px / one size for hand and tableau: 158×222 (1920), 200×281 (≥2400), 120×… | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 53 | P2 / `renderer.tsx:150-175` (`.rg-hand`, last in the DOM), `renderer.css:53` / hand at the bottom, after every tableau / hand directly under the phase strip (JSX order: info, phases, drawn, hand, empires), on felt, cards left-aligned in reading order / | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 57 | P5 / `renderer.css:57` (hover lift only) / no preview / hover or focus on a hand or tableau card shows the card at 300 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `transform`; re… | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 70–72 | The artboard's seven phase cards: the engine has five (RULES E4/E7, `renderer.css:70-72` comment). | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/race-galaxy/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 33 | E / – / card text (HTML cards; only one printed face, `renderer.tsx:33`) sized from the card width (name 9 %, tag 7.5 %, cost / VP 8 %) / CSS `calc(var(--cw) * …)` / P4 / | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 35–49 | P4 / `renderer.tsx:35-49` (`GalaxyCard`), `renderer.css:32-33` (`--md` 5rem, `--sm` 3.7rem), `:36`, `:39-40`, `:43-50` (text 0.45–0.6rem), `:94` / hand 80 px, tableau 59 px, text 7–10 px / one size for hand and tableau: 158×222 (1920), 200×281 (≥2400), 120×… | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 108 | P6 / `renderer.tsx:108` (`TurnIndicator` when `!framed`) / repeats the shell's status / hidden (the merged bar carries the status) / | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 111–127 | P1 / `renderer.tsx:111-127` (`.rg-phases`), `renderer.css:8-13` (`repeat(5,…)`, title 0.75rem, note 0.52rem), `:63` (note hidden ≤480), `:68` / 5-column grid of small phase cards / a wrapping strip: buttons ≥ 150 wide (any width on phone), icon 35 beside ti… | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 131–142 | P3 / `renderer.tsx:131-142` (`ul.rg-empires`, seat order), `renderer.css:21-28` (`.rg-empire` grid, head centred, `.rg-row` centred) / one centred block per player, own block in seat order / one row per player, own first: a 120 label column (name, VP, cards… | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 133 | Lint: `node ../../tools/lint.js race-galaxy` finds all 39 classes used by the proof in the live code (0 missing). Each game class was also checked by hand against the JSX, because the lint regex matches substrings and skips `is-*` (`.is-me` is set at `rende… | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 150–175 | P2 / `renderer.tsx:150-175` (`.rg-hand`, last in the DOM), `renderer.css:53` / hand at the bottom, after every tableau / hand directly under the phase strip (JSX order: info, phases, drawn, hand, empires), on felt, cards left-aligned in reading order / | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/race-galaxy/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 41–47 | Step 0:** late game; the learner has 9 worlds out and 5 cards in hand, and needs 3 more tableau cards. Step 0 is «توسعه»: stage `select`, the 5 `.rg-phase` buttons are live (`rules.ts:41-47`, `:180`, `:308-312`). There is no drawn/keep panel yet; the hand a… | «workers/group-d2-v2/cp3/games/race-galaxy/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/res-arcana/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 17 | P1 / `renderer.css:17` (`.ra-card--md{6.4rem}`), `:18` (`--sm{4.6rem}`), `:19-26` (text .5–.68rem, gems .85rem), `:55` (≤480), `renderer.tsx:103` (rivals `ArcCard size="sm"`) / plates 102 / 74 px, text below 11 px / played, hand, monuments and rivals' cards… | «workers/group-d2-v2/cp3/games/res-arcana/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 28–32 | P2 / `renderer.css:28-32` (`.ra-rival`, centred heads), `:44` (`.ra-me{justify-items:center}`), `renderer.tsx:99-106`, `:120-153` / heads centred above the cards / ≥900: band = head column 150 (stacked) \/ cards, gap 14; hand row on felt / | «workers/group-d2-v2/cp3/games/res-arcana/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 36 | P4 / `renderer.css:36` (`.is-tapped{transform:rotate(-8deg)}`) / a tapped card turns over its neighbours / no overlap: the slot turns 90° inside a 196×140 box (artboard `.ra2-tap`), or stays upright, dimmed, with «استفاده شد» (the proof does the latter) / | «workers/group-d2-v2/cp3/games/res-arcana/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 38–40 | P3 / `renderer.css:38-40` (`.ra-shelf` centred, gap .35rem), `renderer.tsx:108-118` (label h3 framed only, :109) / places and monuments mixed in one centred row / grouped places \/ monuments with their labels in both branches; gap 16/14; count 13 px / | «workers/group-d2-v2/cp3/games/res-arcana/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 43 | P5 / `renderer.css:43` (`.ra-pick.is-can:hover` lift only) / no preview / hover/focus on any plate shows it at 330 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate`/`transform`; re-place o… | «workers/group-d2-v2/cp3/games/res-arcana/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/res-arcana/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 96 | P6 / `renderer.tsx:96` (`TurnIndicator` when `!framed`) / repeats the shell's status / hidden (shell CSS); `p.ra-round` (:97) kept, the bar does not show the round / | «workers/group-d2-v2/cp3/games/res-arcana/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 99–106 | P2 / `renderer.css:28-32` (`.ra-rival`, centred heads), `:44` (`.ra-me{justify-items:center}`), `renderer.tsx:99-106`, `:120-153` / heads centred above the cards / ≥900: band = head column 150 (stacked) \/ cards, gap 14; hand row on felt / | «workers/group-d2-v2/cp3/games/res-arcana/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 103 | P1 / `renderer.css:17` (`.ra-card--md{6.4rem}`), `:18` (`--sm{4.6rem}`), `:19-26` (text .5–.68rem, gems .85rem), `:55` (≤480), `renderer.tsx:103` (rivals `ArcCard size="sm"`) / plates 102 / 74 px, text below 11 px / played, hand, monuments and rivals' cards… | «workers/group-d2-v2/cp3/games/res-arcana/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 108–118 | P3 / `renderer.css:38-40` (`.ra-shelf` centred, gap .35rem), `renderer.tsx:108-118` (label h3 framed only, :109) / places and monuments mixed in one centred row / grouped places \/ monuments with their labels in both branches; gap 16/14; count 13 px / | «workers/group-d2-v2/cp3/games/res-arcana/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/res-arcana/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 136 | Step 0:** play «جام زندگی» (`rules.ts:139-157`, steps `:271-277`). Learner: «جادوگر آتش» on the table, hand of 3, 5 gold / 1 life / 1 calm, 7 VP of 10. Rival: «کاهن سایه» on the table, 3 in hand, 7 VP. Shelf: every place of power (`rules.ts:136`) + 2 monume… | «workers/group-d2-v2/cp3/games/res-arcana/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 139–157 | Step 0:** play «جام زندگی» (`rules.ts:139-157`, steps `:271-277`). Learner: «جادوگر آتش» on the table, hand of 3, 5 gold / 1 life / 1 calm, 7 VP of 10. Rival: «کاهن سایه» on the table, 3 in hand, 7 VP. Shelf: every place of power (`rules.ts:136`) + 2 monume… | «workers/group-d2-v2/cp3/games/res-arcana/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/risk/src/art.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 29 | Code item A1:** copy them into `games/risk/src/art/` with the same names and add them to the card-art imports in `art.tsx:29` and its map (today only 0, 1, 2, 12, 16, 19, 21, 24, 29, 35 and 42 are imported). The new faces are 2.8× the old 92×113 ones at the… | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 149 | Hover on army tokens:** the tokens are SVG `<g>` inside the map (`renderer.tsx:233-237`, `art.tsx:149`). Cloning them into an HTML portal draws nothing, so the proof previews cards only (R6). | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/risk/src/geometry.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 50 | Zoom tools vs territories:** the tools are 36 × 120 px. At 1440 (map 1179, 1.142 px per map unit) they cover map x −10…22, y 103…208 of the 1032×598 view box; at wider sizes they cover less. The lowest land near the west edge is the Alaska peninsula tip at … | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/risk/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 6 | Freeze guard:** v1's renderer froze under `container-type: size`. The proof adds no container query and no size containment. `.rk`'s own `container-type: inline-size` (`renderer.css:6`) stays; its `@container` rule (`:17`) is overridden with `!important`. T… | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 16–19 | R1 / `renderer.tsx:485-491` (`.rk__meta`), `:493-633` (`.rk-main` > `.rk-board-wrap` (map + `DiceTray`) and `.rk-side` (panels, hand)), `renderer.css:16-19` / map and tray in one column, panels in a 1fr column beside it (under it below 1100) / the top block… | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 17 | R2 / `renderer.css:17` (`@container (min-width:1100px)` `1.7fr / minmax(320px,1fr)`), `:22` (`.rk-map` 100 %), `:221` (`--zb-aspect: 1.6`; the real aspect is 1032/598 = 1.726) / map 919 wide at 1920 / the map spans the whole felt column under the top block … | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 17 | The map is width-led in a 1.7fr column beside a 1fr panel (`renderer.css:17`, `@container (min-width:1100px)`). | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 150–152 | R4 / `renderer.css:150-152` (`.rk-cards li` −12 px and rotated, a fan), `:153` (`.rk-card` 78), `:135` (`.rk-card__img` 72), `:160` (`.rk-card__art` 62×50), `:206` (70 on phone) / small fanned cards that overlap / cards 128 wide (art 104×84) in a row that w… | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 151 | Two overlaps at every size: the fanned cards (`renderer.css:151`). | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 157 | R6 / `renderer.css:157` (card hover lift), `renderer.tsx:233-237` (army tokens, SVG) / no preview / hover or focus on a card or an army token shows a preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`): the card at 230, or the ter… | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 157 | SH7 + SH8 / the renderer's card hover (a lift only, `renderer.css:157`) / no preview / the preview goes in a portal on `<body>`: `position: fixed`, `--z-pop`, placed by `bgvPlaceLayer`. Reset `translate`/`transform`; `__fixLeft` handles the RTL scrollbar; r… | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/risk/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 233–237 | Hover on army tokens:** the tokens are SVG `<g>` inside the map (`renderer.tsx:233-237`, `art.tsx:149`). Cloning them into an HTML portal draws nothing, so the proof previews cards only (R6). | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 233–237 | R6 / `renderer.css:157` (card hover lift), `renderer.tsx:233-237` (army tokens, SVG) / no preview / hover or focus on a card or an army token shows a preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`): the card at 230, or the ter… | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 299 | The last-battle panel at step 0:** it is not in the DOM before a battle (`renderer.tsx:299`). The design shows it with an earlier battle; the live top block has two panels until the first attack. | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 485–491 | R1 / `renderer.tsx:485-491` (`.rk__meta`), `:493-633` (`.rk-main` > `.rk-board-wrap` (map + `DiceTray`) and `.rk-side` (panels, hand)), `renderer.css:16-19` / map and tray in one column, panels in a 1fr column beside it (under it below 1100) / the top block… | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 507 | The panel «نیروی کمکی» (`renderer.tsx:507`) is in the DOM, and so is «کارت‌های شما» with 3 cards and «معاوضه دسته» (`:598-630`). | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 634–661 | R5 / `renderer.tsx:634-661` (`ul.rk-players`), `:663-666` (`details.rk-log`), `:502` (`TurnIndicator`) / repeat the shell (rail cards, `.tbl-moves`, the bar's status) / removed when `!framed` too / | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/risk/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 449–466 | Step 0 (likely shown):** phase `reinforce`, the learner's turn (`rules.ts:449-466`, steps `:694-702`). The learner holds 29 territories (the Americas, Asia, Australia) and three infantry cards: Alaska (card art), Alberta and Western US (drawn in CSS). The s… | «workers/group-b-v2/cp3/games/risk/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/santorini/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 10 | B / sea scene across the column, island ≈660 centred / `svg.sto-board` capped (`renderer.css:10`) / the island by `var(--fp-board)` (floor 660), centred on a CSS gradient sea across `.zb` (leader-approved) / SA1, SA2 / | «workers/group-a-v2/cp3/games/santorini/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 10 | SA2 / `renderer.css:10` (`.sto-board`) / capped by `--gf-b` / `inline-size: max(660px, min(<free column>, (100dvh − bar − 48px) × 712/742))` / | «workers/group-a-v2/cp3/games/santorini/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/santorini/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 89–107 | C / god cards in the panels / `.sto__bar` (two side pills) and `.sto__supply` (block counts) above the board (`renderer.tsx:89-107`) / moved to the top of the rail; our live game has no god powers / SA3 / | «workers/group-a-v2/cp3/games/santorini/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 89–107 | SA3 / `renderer.tsx:89-107` / sides + supply rows above the board / workers, highest level and block supply in the rail cards (`RailSlot`) / | «workers/group-a-v2/cp3/games/santorini/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 154–156 | SA4 / `renderer.tsx:154-156` / tutorial: actions inline / bar slot in tutorials too (SH1) / | «workers/group-a-v2/cp3/games/santorini/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/scout/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 3–7 | P1 / `renderer.tsx:77-169` (`.sc` children order), `renderer.css:3-7` / circus backdrop; round line, players, ring, hand, log in one centred column / desktop = compass grid, 2 columns LTR: opponents in the corners, middle row round box + show mat, you botto… | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 8 | P3 / `renderer.tsx:85` (`.sc__round`), `:165-168` (`.sc__log`), `renderer.css:8`, `:48-49` / a 0.82rem line; the score table under the hand / the round book (520): «دست n از m», starter, the score sheet, the three show-strength rules / | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 12 | P5 / `renderer.tsx:128-163` (`.sc__me`), `renderer.css:12` (`.sc-card--md{3.4rem}` = 54×78), `:42`, `:72-77`, `:86-87`, `:100-101`, `:106-107`, `:114-120` / hand cards 54×78 in one row that overlaps (`margin-inline-start` down to −60 %) and only wraps on ph… | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 15–17 | P6 / `renderer.css:15-17`, `:96-98`, `:111` (`.sc-card--ph` numbers 1.2rem / 0.75rem) / numbers sized for a 54 px card / numbers scale with the card (top ≈ 0.4 × width, bottom ≈ 0.22 ×) / | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 17 | The bottom number upright with «⇅» (artboard, approved at CP2); the live placeholder keeps it upside down (`renderer.css:17`). | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 19–27 | P2 / `renderer.tsx:87-98` (`ul.sc__players`, `li.sc-pl`), `renderer.css:19-27` / one auto-fit row of small pills (`minmax(14rem, 1fr)`) / one seat area per player (560 at 1920): name bar + score, tiles for hand count, won cards, chips, «د+ن»; opponent hand … | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 29–36 | P4 / `renderer.tsx:100-118` (`.sc__ring`, `.sc__show`), `renderer.css:29-36` (elliptical candy ring) / an ellipse with 54 px cards / the show mat (≥ 500) beside the round book: owner, the cards 112×162 (96 / 136), «دیدبانی» on the two end cards / | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/scout/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 17–20 | A2 / renderer / All 45 pairs in both orientations: `scout-<lo>-<hi>-up<top>.png` (280×404), the back `scout-back.png` (280×404) and the denominations «scout-score-1/2/5/10/20.png» (تصویر در این زیپ نیست؛ متن کافی است) (144×144, now with their values). The renderer's number-card placeholder (`re… | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 72 | Seat placement uses `nth-child` for the opponents only (1st top-left, 2nd top-right, 3rd bottom-left, 4th under it at 5p) and the role class for you, because the renderer always lists you last (`renderer.tsx:72`). | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 77–169 | P1 / `renderer.tsx:77-169` (`.sc` children order), `renderer.css:3-7` / circus backdrop; round line, players, ring, hand, log in one centred column / desktop = compass grid, 2 columns LTR: opponents in the corners, middle row round box + show mat, you botto… | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 84 | P8 / `renderer.tsx:84` (`TurnIndicator` when `!framed`) / repeats the bar's status / hidden (merged bar) / | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 85 | P3 / `renderer.tsx:85` (`.sc__round`), `:165-168` (`.sc__log`), `renderer.css:8`, `:48-49` / a 0.82rem line; the score table under the hand / the round book (520): «دست n از m», starter, the score sheet, the three show-strength rules / | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 87–98 | P2 / `renderer.tsx:87-98` (`ul.sc__players`, `li.sc-pl`), `renderer.css:19-27` / one auto-fit row of small pills (`minmax(14rem, 1fr)`) / one seat area per player (560 at 1920): name bar + score, tiles for hand count, won cards, chips, «د+ن»; opponent hand … | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 100–118 | P4 / `renderer.tsx:100-118` (`.sc__ring`, `.sc__show`), `renderer.css:29-36` (elliptical candy ring) / an ellipse with 54 px cards / the show mat (≥ 500) beside the round book: owner, the cards 112×162 (96 / 136), «دیدبانی» on the two end cards / | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 128–163 | P5 / `renderer.tsx:128-163` (`.sc__me`), `renderer.css:12` (`.sc-card--md{3.4rem}` = 54×78), `:42`, `:72-77`, `:86-87`, `:100-101`, `:106-107`, `:114-120` / hand cards 54×78 in one row that overlaps (`margin-inline-start` down to −60 %) and only wraps on ph… | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 133–134 | P9 / `renderer.tsx:133-134` (orientation previews, `aria-label` only) / the two preview rows have no visible caption / a visible caption «همین‌طور» / «برگردانده» over each preview (the proof shows the `aria-label` with `::before`) / | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/scout/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 148 | Tutorial step 0** (`rules.ts:148` deal, `:269-279` steps): 2 players, round 1 of 2, the orientation choice. The table shows the two preview hands of 7 (`.sc__orient`: «همین‌طور» and «برگردانده»), the two buttons (`.sc__bar`, not framed), an empty ring («حلق… | «workers/group-c2-v2/cp3/games/scout/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/sea-salt-paper/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 2 | P1 / `renderer.tsx:107-195` (`.sp2` children: round, players, sea, choice, me, log), `renderer.css:2` (`.sp2` one centred column) / round line, players, piles, choice, hand, all stacked and centred / desktop = BGA block: table centre in a `max-content` colu… | «workers/group-c2-v2/cp3/games/sea-salt-paper/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 12 | P2 / `renderer.tsx:130-147` (`.sp2__sea`), `renderer.css:12` (`.sp2-card--md` 3.4×4.6rem), `:60` and `:79` (4.4rem), `:31` (`.sp2-deck, .sp2-pile`), `:33` (`.sp2-deck__back` 3.4×4.6rem) / pile and hand cards ≈70×98 (smaller than BGA's 149×208) / every card … | «workers/group-c2-v2/cp3/games/sea-salt-paper/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 13 | P5 / `renderer.tsx:119-127` (`.sp2__players`, `.sp2-pl__head`, `.sp2-pl__played`), `renderer.css:13` (`.sp2-card--sm` 1.6×2.1rem), `:18` (auto-fit 14rem), `:19`, `:26-27`, `:61` / players in auto-fit columns; played duos 26×34 / one table per player, own fi… | «workers/group-c2-v2/cp3/games/sea-salt-paper/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 37 | P3 / `renderer.tsx:150-163` (`.sp2__choice`), `renderer.css:37` / the drawn cards in a centred strip / the pick row under the piles (BGA), gold ring, cards 160 / | «workers/group-c2-v2/cp3/games/sea-salt-paper/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 39 | P4 / `renderer.tsx:166-189` (`.sp2__me`, `.sp2__hand`), `renderer.css:39`, `:42` / hand centred under a dashed line / own table at the top of the players column: name strip, hand row (wraps), then the duos row / | «workers/group-c2-v2/cp3/games/sea-salt-paper/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/sea-salt-paper/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 106 | P7 / `renderer.tsx:106` (`TurnIndicator` when `!framed`) / repeats the bar's status / hidden (merged bar) / | «workers/group-c2-v2/cp3/games/sea-salt-paper/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 107–195 | P1 / `renderer.tsx:107-195` (`.sp2` children: round, players, sea, choice, me, log), `renderer.css:2` (`.sp2` one centred column) / round line, players, piles, choice, hand, all stacked and centred / desktop = BGA block: table centre in a `max-content` colu… | «workers/group-c2-v2/cp3/games/sea-salt-paper/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 119–127 | P5 / `renderer.tsx:119-127` (`.sp2__players`, `.sp2-pl__head`, `.sp2-pl__played`), `renderer.css:13` (`.sp2-card--sm` 1.6×2.1rem), `:18` (auto-fit 14rem), `:19`, `:26-27`, `:61` / players in auto-fit columns; played duos 26×34 / one table per player, own fi… | «workers/group-c2-v2/cp3/games/sea-salt-paper/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 130–147 | P2 / `renderer.tsx:130-147` (`.sp2__sea`), `renderer.css:12` (`.sp2-card--md` 3.4×4.6rem), `:60` and `:79` (4.4rem), `:31` (`.sp2-deck, .sp2-pile`), `:33` (`.sp2-deck__back` 3.4×4.6rem) / pile and hand cards ≈70×98 (smaller than BGA's 149×208) / every card … | «workers/group-c2-v2/cp3/games/sea-salt-paper/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 150–163 | P3 / `renderer.tsx:150-163` (`.sp2__choice`), `renderer.css:37` / the drawn cards in a centred strip / the pick row under the piles (BGA), gold ring, cards 160 / | «workers/group-c2-v2/cp3/games/sea-salt-paper/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 166–189 | P4 / `renderer.tsx:166-189` (`.sp2__me`, `.sp2__hand`), `renderer.css:39`, `:42` / hand centred under a dashed line / own table at the top of the players column: name strip, hand row (wraps), then the duos row / | «workers/group-c2-v2/cp3/games/sea-salt-paper/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/sea-salt-paper/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 180–190 | Step 0** (`rules.ts:180-190`, steps at `:357`): 2 players, your turn, draw phase. Your hand: 6 cards (crab, 2 boats, 2 shells, mermaid); pile 1 = one crab (hinted: «take it»), pile 2 = 3 cards (fish on top); the deck shows its count. `.sp2__players` lists b… | «workers/group-c2-v2/cp3/games/sea-salt-paper/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/sealed-bids/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 4–6 | S2 / `renderer.tsx:41-49` (`.sb__round`), `renderer.css:4-6` / a space-between line: «دور n از ۵» + «جایزه n» 1.25rem / the this-round box (300) at the band's end: prize big, sealed envelopes so far, «n از m پیشنهاد مهر شد» / | «workers/group-c2-v2/cp3/games/sealed-bids/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 13 | S4 / `renderer.tsx:96-102` (`.sb-reveal`), `:103-122` (`details.sb__history`), `renderer.css:13` (`.sb-chip__img{3.75rem}`), `:23` / the last round's chips without names, then a history table / the revealed chips go into each player's bid box (S3); the hist… | «workers/group-c2-v2/cp3/games/sealed-bids/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 13 | S5 / `renderer.tsx:124-141` (`ActionBar`, `Hand`, `.sb-tok`), `renderer.css:13`, `:14` / tokens 60 px in the generic action bar / your token row under the boxes: tokens 88 (96 at ≥2400), 1 at the right, spent ones greyed with their round / | «workers/group-c2-v2/cp3/games/sealed-bids/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 16 | S1 / `renderer.tsx:51-64` (`.sb-prizes`, `framed &&`), `:66-76` (`.sb-seats`, `framed &&`), `renderer.css:16`, `:43-49` / the plaque strip and envelope row exist only in a frame; plaques 5.5rem (current 10rem), centred / render both in the tutorial too (opt… | «workers/group-c2-v2/cp3/games/sealed-bids/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/sealed-bids/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 41–49 | S2 / `renderer.tsx:41-49` (`.sb__round`), `renderer.css:4-6` / a space-between line: «دور n از ۵» + «جایزه n» 1.25rem / the this-round box (300) at the band's end: prize big, sealed envelopes so far, «n از m پیشنهاد مهر شد» / | «workers/group-c2-v2/cp3/games/sealed-bids/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 48 | S7 / `renderer.tsx:48` (`TurnIndicator` when `!framed`) / repeats the bar's status / hidden (merged bar) / | «workers/group-c2-v2/cp3/games/sealed-bids/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 51–64 | S1 / `renderer.tsx:51-64` (`.sb-prizes`, `framed &&`), `:66-76` (`.sb-seats`, `framed &&`), `renderer.css:16`, `:43-49` / the plaque strip and envelope row exist only in a frame; plaques 5.5rem (current 10rem), centred / render both in the tutorial too (opt… | «workers/group-c2-v2/cp3/games/sealed-bids/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 51–76 | Important:** the plaque strip (`.sb-prizes`) and the envelope row (`.sb-seats`) are rendered only when framed (`renderer.tsx:51-76`), so the tutorial has **no prize plaques**. The proof uses `.sb__round` as the band and turns the score table rows into the b… | «workers/group-c2-v2/cp3/games/sealed-bids/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 77–93 | S3 / `renderer.tsx:77-93` (`.table-wrap > table.table`), `:84` (own row by inline weight) / a score table / one bid box per player, 3 per row, RTL (`li.sb-box--me` for your own): name, score, revealed chips per past round (60, winner ★), this round's envelo… | «workers/group-c2-v2/cp3/games/sealed-bids/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 96–102 | S4 / `renderer.tsx:96-102` (`.sb-reveal`), `:103-122` (`details.sb__history`), `renderer.css:13` (`.sb-chip__img{3.75rem}`), `:23` / the last round's chips without names, then a history table / the revealed chips go into each player's bid box (S3); the hist… | «workers/group-c2-v2/cp3/games/sealed-bids/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 124–141 | S5 / `renderer.tsx:124-141` (`ActionBar`, `Hand`, `.sb-tok`), `renderer.css:13`, `:14` / tokens 60 px in the generic action bar / your token row under the boxes: tokens 88 (96 at ≥2400), 1 at the right, spent ones greyed with their round / | «workers/group-c2-v2/cp3/games/sealed-bids/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/sealed-bids/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 204–213 | Tutorial step 0** (`rules.ts:204-213`): 2 players, round 1 of 5 (prize 1), your five tokens all playable, nothing revealed yet. On the table: `.sb__round` («دور ۱ از ۵», «جایزه ۱ امتیاز»), the score table (2 rows), the action bar with the 5 tokens. `need` =… | «workers/group-c2-v2/cp3/games/sealed-bids/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/set/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 2 | T1 / `renderer.tsx:75-152` (`.set` children order), `renderer.css:2` / one centred column: status, board, claim bar, players under it / desktop = Point Salad block: found sets per player (left, own last) \/ the market column (right) / | «workers/group-c2-v2/cp3/games/set/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 5–8 | T3 / `renderer.tsx:92-104` (`.set__status`, `.set__deck`, `:101` deck stack when not framed), `:121-135` (`.set__count`, `.set__bar`), `renderer.css:5-8`, `:32-34` (`.set__bar` sticky at the bottom) / status line above, a sticky claim bar below / one market… | «workers/group-c2-v2/cp3/games/set/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 14–17 | T2 / `renderer.tsx:108-119` (`.set__board`), `renderer.css:14-17` (4 columns, `min(100%, 34rem)`), `:19-22` (`.set-card`) / 4 × 3 grid capped at 34rem: cards ≈ 125 wide at most / 3 × 4 grid, cards 150×186 (116 below 1800, 176 at ≥2400), fixed per tier; phon… | «workers/group-c2-v2/cp3/games/set/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 36–46 | T4 / `renderer.tsx:137-151` (`.set__players`, `section.set-seat`), `:147` (flat tray), `renderer.css:36-46` (`auto-fill minmax(150px)`, `.set-mini{1.4rem}`) / small boxes in an auto-fill grid; found cards 22 px wide in one flat row / one area per player sta… | «workers/group-c2-v2/cp3/games/set/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/set/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 75–152 | T1 / `renderer.tsx:75-152` (`.set` children order), `renderer.css:2` / one centred column: status, board, claim bar, players under it / desktop = Point Salad block: found sets per player (left, own last) \/ the market column (right) / | «workers/group-c2-v2/cp3/games/set/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 92–104 | T3 / `renderer.tsx:92-104` (`.set__status`, `.set__deck`, `:101` deck stack when not framed), `:121-135` (`.set__count`, `.set__bar`), `renderer.css:5-8`, `:32-34` (`.set__bar` sticky at the bottom) / status line above, a sticky claim bar below / one market… | «workers/group-c2-v2/cp3/games/set/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 93–99 | T6 / `renderer.tsx:93-99` (`TurnIndicator` when `!framed`) / repeats the bar's status / hidden (merged bar) / | «workers/group-c2-v2/cp3/games/set/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 108–119 | T2 / `renderer.tsx:108-119` (`.set__board`), `renderer.css:14-17` (4 columns, `min(100%, 34rem)`), `:19-22` (`.set-card`) / 4 × 3 grid capped at 34rem: cards ≈ 125 wide at most / 3 × 4 grid, cards 150×186 (116 below 1800, 176 at ≥2400), fixed per tier; phon… | «workers/group-c2-v2/cp3/games/set/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 137–151 | T4 / `renderer.tsx:137-151` (`.set__players`, `section.set-seat`), `:147` (flat tray), `renderer.css:36-46` (`auto-fill minmax(150px)`, `.set-mini{1.4rem}`) / small boxes in an auto-fill grid; found cards 22 px wide in one flat row / one area per player sta… | «workers/group-c2-v2/cp3/games/set/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/set/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 116 | Tutorial step 0** (`rules.ts:125` deal, `:234-242` steps): 2 players, real time, 12 cards on the table (`rules.ts:116`; 2 of them PNG faces, ids 2 and 57, the rest the renderer's vector cards), deck 3, nobody has a set yet (empty trays). `need` = `table` on… | «workers/group-c2-v2/cp3/games/set/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 125 | Tutorial step 0** (`rules.ts:125` deal, `:234-242` steps): 2 players, real time, 12 cards on the table (`rules.ts:116`; 2 of them PNG faces, ids 2 and 57, the rest the renderer's vector cards), deck 3, nobody has a set yet (empty trays). `need` = `table` on… | «workers/group-c2-v2/cp3/games/set/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/six-nimmt/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 2 | P1 / `renderer.tsx:78-128` (`.sn` children: scores, rows, reveal, hand, meta), `renderer.css:2` (`.sn` one centred column) / score pills, rows, reveal, hand, all stacked and centred / desktop = BGA: row board in a `max-content` column at the inline-start (L… | «workers/group-c2-v2/cp3/games/six-nimmt/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 4 | P5 / `renderer.tsx:78-86` (`.sn__scores`), `:108-116` (`.sn__reveal`), `renderer.css:4`, `:41`, `:44` (taken cards 24×34) / score pills and revealed cards centred / «this turn» panel under the hand (who has chosen, then the revealed cards in order); taken c… | «workers/group-c2-v2/cp3/games/six-nimmt/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 12–13 | P2 / `renderer.css:12-13` (`.sn__rows`, `.sn-row`), `:19` (`.sn-slot` 2.6×3.6rem), `:32` (`.sn-card--small` 2.6×3.6rem), `:63` (phone 2.1×3rem) / row cards ≈42×58 (smaller than BGA's 66×102) / row cards 92×142 (80 below 1800, 112 at ≥2400), aspect 66/102; b… | «workers/group-c2-v2/cp3/games/six-nimmt/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 17 | P3 / `renderer.tsx:96-97` (`.sn-slot--danger`, `.sn-row__heads`), `renderer.css:17` (`margin-inline-start:auto`) / the bull total trails the row after the red slot / the total sits on the red 6th slot (bottom), as on the artboard and BGA's bull slot / | «workers/group-c2-v2/cp3/games/six-nimmt/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 50 | P4 / `renderer.tsx:120-126` (`.sn__hand`), `renderer.css:50`, `:52`, `:103` (`margin-inline-start:min(-1rem,…)` fan), `:55` / hand 67×93 in one overlapping fan / hand 104×161 (92 / 124), side by side, wraps; panel on the felt with the seat ring, right of th… | «workers/group-c2-v2/cp3/games/six-nimmt/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 69 | The bull-head badge on each card (artboard `data-badge`): the live card renders the heads in HTML but hides them (`renderer.css:69`); the badge needs code if the leader wants it. | «workers/group-c2-v2/cp3/games/six-nimmt/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/six-nimmt/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 76 | P7 / `renderer.tsx:76` (`TurnIndicator` when `!framed`) / repeats the bar's status / hidden (merged bar) / | «workers/group-c2-v2/cp3/games/six-nimmt/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 78–128 | P1 / `renderer.tsx:78-128` (`.sn` children: scores, rows, reveal, hand, meta), `renderer.css:2` (`.sn` one centred column) / score pills, rows, reveal, hand, all stacked and centred / desktop = BGA: row board in a `max-content` column at the inline-start (L… | «workers/group-c2-v2/cp3/games/six-nimmt/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 78–86 | P5 / `renderer.tsx:78-86` (`.sn__scores`), `:108-116` (`.sn__reveal`), `renderer.css:4`, `:41`, `:44` (taken cards 24×34) / score pills and revealed cards centred / «this turn» panel under the hand (who has chosen, then the revealed cards in order); taken c… | «workers/group-c2-v2/cp3/games/six-nimmt/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 96–97 | P3 / `renderer.tsx:96-97` (`.sn-slot--danger`, `.sn-row__heads`), `renderer.css:17` (`margin-inline-start:auto`) / the bull total trails the row after the red slot / the total sits on the red 6th slot (bottom), as on the artboard and BGA's bull slot / | «workers/group-c2-v2/cp3/games/six-nimmt/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 120–126 | P4 / `renderer.tsx:120-126` (`.sn__hand`), `renderer.css:50`, `:52`, `:103` (`margin-inline-start:min(-1rem,…)` fan), `:55` / hand 67×93 in one overlapping fan / hand 104×161 (92 / 124), side by side, wraps; panel on the felt with the seat ring, right of th… | «workers/group-c2-v2/cp3/games/six-nimmt/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/six-nimmt/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 145–149 | Step 0** (`rules.ts:145-149`, steps at `:242`): 2 players, one round («یک دست»); your hand 5 · 29 · 50 · 72 (72 hinted); rows [10], [21 23 26 28], [40 41 44 46 47] (full: its 6th card takes it), [70]. `.sn__scores` shows both players; `.sn__reveal` is not r… | «workers/group-c2-v2/cp3/games/six-nimmt/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/skull/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 2–4 | K2 / `renderer.tsx:107-149` (`ul.sk-mats`, own mat last by `order` `:79`), `renderer.css:2-4` / one centred wrapping row of all mats (yours last), banner above them / opponents' boxes on top, banner in the middle, your mat + discs + bid strip at the bottom … | «workers/group-c2-v2/cp3/games/skull/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 7 | K3 / `renderer.tsx:118-137` (`.sk-mat__bg`, `.sk-mat__l` under the mat), `renderer.css:7` (`.sk-mat__bg{148px}`), `:39-46` (phone 78) / mat 148, caption under it / box per player: caption on top, mat 296 (278 below 1800, 352 at ≥2400) / | «workers/group-c2-v2/cp3/games/skull/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 9–10 | K4 / `renderer.tsx:120-130` (`.sk-stack`, `.sk-slot` `--k`), `:142` (`data-flip-anchor` only), `renderer.css:9-10` (one grid cell, `translateY(k × −5px)`), `:12` (`.sk-disc--md{108px}`), `:44` / the discs pile on top of each other / disc by disc, 2 per row,… | «workers/group-c2-v2/cp3/games/skull/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 13 | K6 / `renderer.tsx:151-160` (`.sk__mine`, `.sk__hand`), `:157` (`size="sm"`), `renderer.css:13` (`.sk-disc--sm{56px}`), `:26-27` / hand discs 56 under the mats / your discs 120 beside your mat, in your seat colour / | «workers/group-c2-v2/cp3/games/skull/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 23–25 | K5 / `renderer.tsx:103-105` (`.sk-banner`), `renderer.css:23-25` (pill, 44 px number) / a small pill above the mats / the middle row: the bid on a 96 px disc, who bid, discs on the table, who passed / | «workers/group-c2-v2/cp3/games/skull/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 31–33 | K7 / `renderer.tsx:161-168` (`.sk-bid`, `.sk-n`), `renderer.css:31-33` (`.sk-n{44px}`) / numbers 44, left to right in RTL flow / the bid strip under your box, numbers 52 (48 on phone), right to left / | «workers/group-c2-v2/cp3/games/skull/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/skull/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 101 | K1 / `renderer.tsx:101` (`TurnIndicator` when `!framed`) / repeats the bar's status / hidden (merged bar) / | «workers/group-c2-v2/cp3/games/skull/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 103–105 | K5 / `renderer.tsx:103-105` (`.sk-banner`), `renderer.css:23-25` (pill, 44 px number) / a small pill above the mats / the middle row: the bid on a 96 px disc, who bid, discs on the table, who passed / | «workers/group-c2-v2/cp3/games/skull/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 107–149 | K2 / `renderer.tsx:107-149` (`ul.sk-mats`, own mat last by `order` `:79`), `renderer.css:2-4` / one centred wrapping row of all mats (yours last), banner above them / opponents' boxes on top, banner in the middle, your mat + discs + bid strip at the bottom … | «workers/group-c2-v2/cp3/games/skull/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 118–137 | K3 / `renderer.tsx:118-137` (`.sk-mat__bg`, `.sk-mat__l` under the mat), `renderer.css:7` (`.sk-mat__bg{148px}`), `:39-46` (phone 78) / mat 148, caption under it / box per player: caption on top, mat 296 (278 below 1800, 352 at ≥2400) / | «workers/group-c2-v2/cp3/games/skull/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 120–130 | K4 / `renderer.tsx:120-130` (`.sk-stack`, `.sk-slot` `--k`), `:142` (`data-flip-anchor` only), `renderer.css:9-10` (one grid cell, `translateY(k × −5px)`), `:12` (`.sk-disc--md{108px}`), `:44` / the discs pile on top of each other / disc by disc, 2 per row,… | «workers/group-c2-v2/cp3/games/skull/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 151–160 | K6 / `renderer.tsx:151-160` (`.sk__mine`, `.sk__hand`), `:157` (`size="sm"`), `renderer.css:13` (`.sk-disc--sm{56px}`), `:26-27` / hand discs 56 under the mats / your discs 120 beside your mat, in your seat colour / | «workers/group-c2-v2/cp3/games/skull/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 161–168 | K7 / `renderer.tsx:161-168` (`.sk-bid`, `.sk-n`), `renderer.css:31-33` (`.sk-n{44px}`) / numbers 44, left to right in RTL flow / the bid strip under your box, numbers 52 (48 on phone), right to left / | «workers/group-c2-v2/cp3/games/skull/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/skull/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 169–171 | Tutorial step 0** (`rules.ts:169-171` deal, `:309-321` steps): 2 players (the unofficial 2-player game), phase «first», your turn, both on 1 point (each mat on its scored side), empty stacks, your 4 discs (3 roses, 1 skull). No bid banner and no bid strip y… | «workers/group-c2-v2/cp3/games/skull/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/snakes-ladders/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 3 | Freeze guard:** v1's renderer froze under `container-type: size`. The proof adds no container query and no size containment; the board is sized from `100vw` / `100vh` only. `.sl`'s own `container-type: inline-size` (`renderer.css:3`) is left as it is. | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 3–6 | S1 / `renderer.css:3-6` (inline-size container; `@container (min-width:820px)` grid `600px \/ side`; board ≤ 600) / board capped at 600 beside a side panel / centred column: board, tray, strip; board `max(609px, min(100vh − 226px, column − 120px))` from vie… | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 6 | Before (v1 audit, «workers/group-b/data/before-compact.txt» (فایل کارگاه طراحی؛ در این زیپ نیست), 2026-11-26):** board 600×600 at 2560 / 1920 / 1440 (capped by `renderer.css:6`), 679 wide at 768 (98.8 % visible), 301 at 390; page scroll 0 / 63 / 243 / 449 / 432 px; one clipped text at 390; the… | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 21–22 | S2 / `renderer.tsx:186-191`, `renderer.css:21-22` / die + button in the side panel / tray plate at board width under the board, die 72, min 96 tall; above the board on phone and tablet (die 56 on phone) / | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 24–25 | S3 / `renderer.tsx:193-201`, `renderer.css:24-25` / vertical list in the side panel / strip under the tray, one cell per seat in a row (2 per row on phone) / | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/snakes-ladders/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 148 | S6 / `renderer.tsx:148` (`TurnIndicator` when `!framed`) / repeats the bar's status / hidden / | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 160–167 | S7 / `renderer.tsx:160-167` (pawns) / no preview / 110 px pawn preview in a portal on `<body>` (SH7) / | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 186–191 | S2 / `renderer.tsx:186-191`, `renderer.css:21-22` / die + button in the side panel / tray plate at board width under the board, die 72, min 96 tall; above the board on phone and tablet (die 56 on phone) / | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 186–191 | Step 0:** learner on 66, opponent on 10 (`rules.ts:111-123`). No roll yet: the die is the empty «تاس هنوز ریخته نشده» die and «تاس بریز» is shown (`renderer.tsx:186-191`). Instruction «دکمهٔ تاس را بزنید…» (`rules.ts:197`). | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 193–201 | S3 / `renderer.tsx:193-201`, `renderer.css:24-25` / vertical list in the side panel / strip under the tray, one cell per seat in a row (2 per row on phone) / | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 203–206 | S4 / `renderer.tsx:203-206` (`details.sl-log`) / repeats the rail log / removed when `!framed` too / | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/snakes-ladders/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 111–123 | Step 0:** learner on 66, opponent on 10 (`rules.ts:111-123`). No roll yet: the die is the empty «تاس هنوز ریخته نشده» die and «تاس بریز» is shown (`renderer.tsx:186-191`). Instruction «دکمهٔ تاس را بزنید…» (`rules.ts:197`). | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 197 | Step 0:** learner on 66, opponent on 10 (`rules.ts:111-123`). No roll yet: the die is the empty «تاس هنوز ریخته نشده» die and «تاس بریز» is shown (`renderer.tsx:186-191`). Instruction «دکمهٔ تاس را بزنید…» (`rules.ts:197`). | «workers/group-b-v2/cp3/games/snakes-ladders/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/space-base/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 9 | P1 / `renderer.css:9` (`.sb-ship--md{5rem}`), `:11` (art 2.2rem), `:13-18` (text .52–.68rem), `:90` (≤480 4.3rem) / ships 80 px, tiny text / 96×216 at every desktop and tablet size, art 96 tall, text 12–13 px; ≤600: 66×150 (BGA phone 44×100) / | «workers/group-d2-v2/cp3/games/space-base/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 56 | P5 / `renderer.tsx:181-195` (`.sb-rivals`, `Bays compact`), `renderer.css:56` (auto-fit 22rem) / rivals side by side, compact text bays / one full-width band per rival with the printed board (`Bays` non-compact), like mine / | «workers/group-d2-v2/cp3/games/space-base/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 69–71 | P3 / `renderer.tsx:197-206`, `renderer.css:69-71`, `:100` (`.sb-die-img{54px}`) / console is a row above the shop / dice column 230 beside the shop rows (one grid: `"dice yard" "me me" "riv riv"`); dice 84; buttons full width / | «workers/group-d2-v2/cp3/games/space-base/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 75–77 | P2 / `renderer.css:75-77`, `:112` (`.sb-yard__lvl{3.2rem}`) / deck stack 51 px, rows centred / deck stack at ship width; rows start-aligned, gap 10 / 14 / | «workers/group-d2-v2/cp3/games/space-base/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 81 | P8 / `renderer.css:81` (`.sb-pick--can:hover` lift only), native `title` (tsx:136, 143) / no preview / hover/focus on a shop ship or bay shows a preview at 200 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLaye… | «workers/group-d2-v2/cp3/games/space-base/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 103 | P4 / `renderer.css:103` (`.sb-bays--board` = 100% of `.sb-me`), `:32` (station art 1.7rem), `:33` (names .55rem) / board stretches with the felt, stations tiny / board `min(100%, 1600px)` centred; station art 72 (52 at ≤1599); names and tucks 12 px / | «workers/group-d2-v2/cp3/games/space-base/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/space-base/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 75 | P6 / `renderer.tsx:75`, `:108` (`wideScreen()` → `<details open>`) / rivals closed below 720 / open at every width (the tab holds them; no fold needed) / | «workers/group-d2-v2/cp3/games/space-base/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 75 | Rivals fold in `<details>` that start closed below 720 px (`renderer.tsx:75`, `:108`): collapsible, not scrolling, but the «ایستگاه‌ها» tab shows them closed on phone (P6). | «workers/group-d2-v2/cp3/games/space-base/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 179 | P7 / `renderer.tsx:179` (`TurnIndicator` when `!framed`) / repeats the shell's status / hidden / | «workers/group-d2-v2/cp3/games/space-base/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 181–195 | P5 / `renderer.tsx:181-195` (`.sb-rivals`, `Bays compact`), `renderer.css:56` (auto-fit 22rem) / rivals side by side, compact text bays / one full-width band per rival with the printed board (`Bays` non-compact), like mine / | «workers/group-d2-v2/cp3/games/space-base/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 197–206 | P3 / `renderer.tsx:197-206`, `renderer.css:69-71`, `:100` (`.sb-die-img{54px}`) / console is a row above the shop / dice column 230 beside the shop rows (one grid: `"dice yard" "me me" "riv riv"`); dice 84; buttons full width / | «workers/group-d2-v2/cp3/games/space-base/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/space-base/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 119–136 | Step 0:** roll the dice (`rules.ts:119-136`, steps `:252-259`; dice fixed 3 + 4). Learner 36 VP / 9 credits / income 4, heavy ship in sector 7; opponent 33 VP with two ships deployed in sector 7; shop rows of 6 with the tutorial buy primed. Zones: rival lis… | «workers/group-d2-v2/cp3/games/space-base/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/splendor/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 28 | P3 / `renderer.css:28`, `:139` (`.sp-noble__face{3.2rem}`) / 51 px faces in a row / nobles column, faces 110 px, need badges 1.5rem / | «workers/group-d2-v2/cp3/games/splendor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 40–41 | P1 / `renderer.css:40-41`, `:150` (`.sp__table>.sp__market{inline-size:min(100%,24rem)}`), `:67` (`.sp-card--md{min-block-size:5.2rem}`) / market 384 px wide, so cards are about 73×102 (smaller than BGA's 124×164) / desktop: market column `5 × 136px + 4 × 1… | «workers/group-d2-v2/cp3/games/splendor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 57 | P5 / `renderer.css:57` (`.sp-slot--buy:hover` lift only) / no preview / hover or focus on a market or reserved card shows a preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `t… | «workers/group-d2-v2/cp3/games/splendor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 99 | P4 / `renderer.tsx:240-245` (`.sp__players`), `renderer.css:99`, `:122` (`.sp-pl__res .sp-slot{4.2rem}`), `:68` (`.sp-card--sm`) / ledgers in auto-fit 15rem columns; reserved cards 45 px (unreadable) / own ledger first; reserved cards full size (136, aspect… | «workers/group-d2-v2/cp3/games/splendor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 148 | P1b / `renderer.tsx:183-219` (`.sp` > `.sp__nobles` then `.sp__table`) and `renderer.css:148,160-161` / nobles in a row above, bank + market in a flex row / desktop order = BGA: market \/ bank column \/ nobles column (LTR), action bars under it, ledgers und… | «workers/group-d2-v2/cp3/games/splendor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 149 | P2 / `renderer.css:149` (`.sp__table>.sp__bank`), `:151` (`.sp-chip--md img{2rem}`) / 32 px tokens / tokens 82 px in a column / | «workers/group-d2-v2/cp3/games/splendor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/splendor/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 183–219 | P1b / `renderer.tsx:183-219` (`.sp` > `.sp__nobles` then `.sp__table`) and `renderer.css:148,160-161` / nobles in a row above, bank + market in a flex row / desktop order = BGA: market \/ bank column \/ nobles column (LTR), action bars under it, ledgers und… | «workers/group-d2-v2/cp3/games/splendor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 184 | P6 / `renderer.tsx:184` (`TurnIndicator` when `!framed`) / repeats the shell's status / hidden (the merged bar carries the status) / | «workers/group-d2-v2/cp3/games/splendor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 240–245 | P4 / `renderer.tsx:240-245` (`.sp__players`), `renderer.css:99`, `:122` (`.sp-pl__res .sp-slot{4.2rem}`), `:68` (`.sp-card--sm`) / ledgers in auto-fit 15rem columns; reserved cards 45 px (unreadable) / own ledger first; reserved cards full size (136, aspect… | «workers/group-d2-v2/cp3/games/splendor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/splendor/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 161–166 | Step 0:** take 3 different gems. The bank, market, nobles and ledgers are all visible; `.sp__takebar` appears after the pick (`rules.ts:161-166`). | «workers/group-d2-v2/cp3/games/splendor/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/star-realms/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 27 | P2 / `renderer.css:27` (`.sr-side`), `:29` (`.sr-side__head` centred row), `renderer.tsx:148-159`, `:216-224` / head centred above (opp) or between (me) the cards / ≥900: side = head column 150 \/ cards; head stacked (name 15, authority 30, counts, «حمله»);… | «workers/group-d2-v2/cp3/games/star-realms/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 34 | P3 / `renderer.tsx:194-203` (`.sr-fleet`, `SrCard size="sm"` at :198), `renderer.css:34` / cards in play 51 px, outside my row / in-play cards at row size (`size="md"`), rendered inside `section.sr-side--me` after the bases («در بازی») / | «workers/group-d2-v2/cp3/games/star-realms/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 34 | P6 / `renderer.css:34` (`.sr-bases, .sr-hand, .sr-fleet, .sr-row{gap:.35rem; justify-content:center}`) / 5.6 px gaps, centred / gaps 12 (8 on phone), rows start-aligned after the head column / | «workers/group-d2-v2/cp3/games/star-realms/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 42 | P5 / `renderer.css:42` (`.sr-pick--can:hover` lift only) / no preview / hover/focus on a trade, base, fleet or hand card shows its face at 320 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `transl… | «workers/group-d2-v2/cp3/games/star-realms/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 93 | P1 / `renderer.css:93`, `:110` (`.sr-card--face.sr-card--md{5.4rem → 5.8rem}`), `:9` (`.sr-card--md{5.2rem}`), `:37` (`.sr-empty`), `:57` (≤480 4.2rem) / faces 93 px at every desktop size / one size token: 160 at 1600–2399, 200 at ≥2400, 130 at 900–1599, 15… | «workers/group-d2-v2/cp3/games/star-realms/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/star-realms/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 148–159 | P2 / `renderer.css:27` (`.sr-side`), `:29` (`.sr-side__head` centred row), `renderer.tsx:148-159`, `:216-224` / head centred above (opp) or between (me) the cards / ≥900: side = head column 150 \/ cards; head stacked (name 15, authority 30, counts, «حمله»);… | «workers/group-d2-v2/cp3/games/star-realms/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 151–154 | The artboard's deck/discard piles per side exist only in the framed branch (`.sr-piles`, `renderer.tsx:151-154`, `:219-222`); the tutorial keeps the text counts in the head (P2). | «workers/group-d2-v2/cp3/games/star-realms/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 194–203 | P3 / `renderer.tsx:194-203` (`.sr-fleet`, `SrCard size="sm"` at :198), `renderer.css:34` / cards in play 51 px, outside my row / in-play cards at row size (`size="md"`), rendered inside `section.sr-side--me` after the bases («در بازی») / | «workers/group-d2-v2/cp3/games/star-realms/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 242–245 | P4 / `renderer.tsx:242-245` (`p.sr-last`), `:139` (`TurnIndicator`), both `!framed` / repeat the log and the shell's status / hidden (merged bar = status, `.tbl-moves` = last event) / | «workers/group-d2-v2/cp3/games/star-realms/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/star-realms/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 175–191 | Step 0:** press «بازی همه» (`rules.ts:175-191`, steps `:373-383`). Learner: authority 50, hand 4 Scouts + 1 Viper, **no base yet** (the Battle Station is in the deck; the inventory's "learner has a Battle Station" is wrong). Opponent: authority 10 behind th… | «workers/group-d2-v2/cp3/games/star-realms/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/sushi-go/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 2–4 | P1 / `renderer.tsx:126-174` (`.sg` children order), `renderer.css:2-4` / round line, players, scores, then the hand at the bottom, all centred / desktop = BGA block: `132px` margin column + fixed block (1092 at 1920); hand strip first, players under it, rou… | «workers/group-c2-v2/cp3/games/sushi-go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 5 | P3 / `renderer.tsx:130`, `renderer.css:5` / `.sg__round` a small centred line / the margin box «دور ۲ از ۳، ۸ کارت در هر دست» (deck pile with count once a back exists) / | «workers/group-c2-v2/cp3/games/sushi-go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 14 | P4 / `renderer.css:14` (`auto-fit minmax(14rem)`), `:28` (`.sg-tab__g > * + *{margin-inline-start:-0.7rem}`), `:63` (`.sg-plate--sm 48×70`), `:67` (`.sg-tab--mat` 26rem, aspect 1100/350), `:70` (phone 40×58) / players in a multi-column grid; plates 48×70 ov… | «workers/group-c2-v2/cp3/games/sushi-go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 41–46 | P2 / `renderer.css:41-46`, `:81-87`, `:62` (`.sg-plate--md .sg-plate__img{72x104}`), `:86` / hand plates 72×104 shrinking in one nowrap row / hand cards 124×180 (112 / 144 by width), wrap, never shrink; rule note visible on phone too (`:77` hides it) / | «workers/group-c2-v2/cp3/games/sushi-go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 66 | P5 / `renderer.tsx:141` (`.sg-pl__pud`), `renderer.css:66` (`.sg-pud-ic{18px}`) / 18 px icon / 32 px icon + count; BGA's fridge place at the row's end when a fridge asset exists / | «workers/group-c2-v2/cp3/games/sushi-go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/sushi-go/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 29–31 | A2 / renderer / `renderer.tsx:29-31`: add `maki1` and `salmon` to `ART` (imports `sushi-go-maki1.png`, `sushi-go-salmonnigiri.png`) and drop the `.sg-ph` placeholders. Deck: show `sushi-go-back.png` with the count (P3). Pudding: `sushi-go-fridge.png` with t… | «workers/group-c2-v2/cp3/games/sushi-go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 34–44 | P4b / `renderer.tsx:34-44` (`Plate` with `wasabi`) / nigiri on wasabi = gold ring / optional (artboard, CP1): draw the nigiri on its wasabi card, offset down, as BGA does / | «workers/group-c2-v2/cp3/games/sushi-go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 126–174 | P1 / `renderer.tsx:126-174` (`.sg` children order), `renderer.css:2-4` / round line, players, scores, then the hand at the bottom, all centred / desktop = BGA block: `132px` margin column + fixed block (1092 at 1920); hand strip first, players under it, rou… | «workers/group-c2-v2/cp3/games/sushi-go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 128 | P7 / `renderer.tsx:128` (`TurnIndicator` when `!framed`) / repeats the bar's status / hidden (merged bar) / | «workers/group-c2-v2/cp3/games/sushi-go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 130 | P3 / `renderer.tsx:130`, `renderer.css:5` / `.sg__round` a small centred line / the margin box «دور ۲ از ۳، ۸ کارت در هر دست» (deck pile with count once a back exists) / | «workers/group-c2-v2/cp3/games/sushi-go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 141 | P5 / `renderer.tsx:141` (`.sg-pl__pud`), `renderer.css:66` (`.sg-pud-ic{18px}`) / 18 px icon / 32 px icon + count; BGA's fridge place at the row's end when a fridge asset exists / | «workers/group-c2-v2/cp3/games/sushi-go/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/tak/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 10 | B / board 628 fixed, centred (Quoridor) / `svg.tak-board` capped (`renderer.css:10`) / `var(--fp-board)`, centred; zoom column left / TK1, B1 / | «workers/group-a-v2/cp3/games/tak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 10 | TK1 / `renderer.css:10` (`.tak-board`) / capped by `--gf-b` / `inline-size: max(628px, min(<free column>, 100dvh − bar − 48px))` / | «workers/group-a-v2/cp3/games/tak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/tak/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 137–157 | TK3 / `renderer.tsx:137-157`, `:204` / tutorial: tools inline / bar slot in tutorials too (SH1) / | «workers/group-a-v2/cp3/games/tak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 170–178 | C / stock in the panels / `.tak__bar` (stones / capstones left) above the board (`renderer.tsx:170-178`) / moved to the top of the rail / TK2 / | «workers/group-a-v2/cp3/games/tak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 170–178 | TK2 / `renderer.tsx:170-178` / sides row above the board / stones, capstone and flats in each rail card / | «workers/group-a-v2/cp3/games/tak/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/terraforming-mars/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 30 | C1 / `apps/web/src/pages/Table.tsx:702-703` (`.tbl-top` / `<GameBar>`) and `games/terraforming-mars/src/renderer.tsx:912` (`{!phone && bar}`) / the action bar is a 200 px card in the felt, sticky at `--z-dock` (`renderer.css:30`) / `GameBar` gets a `TopSlot… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 88–97 | C2 / `renderer.tsx:122-125` (`.tm-zoom` inside `TmCard`) and `renderer.css:88-97` / the preview is a child of the card with `z-index` 6 under the sticky bar (`--z-dock` 30); the comment "never over the action bar" / **S1:** `createPortal(<span className="tm… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 101 | C3 / `renderer.tsx:847` (`w={134}`), `:841-842` (`w={150}`), `:834` (`w={phone ? 160 : 250}`), `:838` (`w={phone ? 104 : 128}`), `renderer.css:101` (`.tm-hand--desk{justify-content:center}`) / hand 134, draft/research 150, generation-1 cards 128 in a separa… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 108 | C6 / `renderer.css:108` (`.tm-board{inline-size:100%}`) / the board takes the whole felt width: 1417×1192 at 1920, taller than the screen / `.tm-zone--mars{inline-size: var(--tm-board-w); justify-self: center}`: 980 at ≥1700, 820 at ≥900. At ≥2400 the board… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 208 | C5 / `renderer.tsx:114` (`TmCard` sets `--cw` inline on every card) and `renderer.tsx:351-357` (`SECS[].w`: hq 218, others 150) and `renderer.css:208` / played cards 150, corp 218 (below BGA's 162/228 at 1920) / `--tm-play-w` 190 / 174 / 140 and `--tm-corp-… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 278 | C9 / phone: HQ section `grid-column: 1 / -1` in the 2-column phone grid (`renderer.css:278`) and corporation card `max-inline-size: 100%` (F1); phone cards 130 / corp 280 under 600 px; section head `min-inline-size: 0`; board in the Mars tab edge to edge (t… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 278 | Cause:** the renderer's phone `.tm-secs` is a 2-column grid (`renderer.css:278`). The 300 px corporation card sat in a 152.5 px cell and spilled 169 px over «خودکار», whose toggle covered the HQ «≡». | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/terraforming-mars/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 114 | C5 / `renderer.tsx:114` (`TmCard` sets `--cw` inline on every card) and `renderer.tsx:351-357` (`SECS[].w`: hq 218, others 150) and `renderer.css:208` / played cards 150, corp 218 (below BGA's 162/228 at 1920) / `--tm-play-w` 190 / 174 / 140 and `--tm-corp-… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 114 | Card width.** Each `TmCard` carries its own inline `--cw` (`renderer.tsx:114`), so the override must target the card, not just the section (C5). | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 122–125 | C2 / `renderer.tsx:122-125` (`.tm-zoom` inside `TmCard`) and `renderer.css:88-97` / the preview is a child of the card with `z-index` 6 under the sticky bar (`--z-dock` 30); the comment "never over the action bar" / **S1:** `createPortal(<span className="tm… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 351–357 | C5 / `renderer.tsx:114` (`TmCard` sets `--cw` inline on every card) and `renderer.tsx:351-357` (`SECS[].w`: hq 218, others 150) and `renderer.css:208` / played cards 150, corp 218 (below BGA's 162/228 at 1920) / `--tm-play-w` 190 / 174 / 140 and `--tm-corp-… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 802 | C1b / `renderer.tsx:802` (`statusText`) and `:812` (`.tm-bar__hint`) / a long sentence plus a hint paragraph every turn / the status keeps only its first clause («نوبت شماست: کنش ۱ از ۲»); the rest and the hint go into an (i) tooltip / | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 847 | C3 / `renderer.tsx:847` (`w={134}`), `:841-842` (`w={150}`), `:834` (`w={phone ? 160 : 250}`), `:838` (`w={phone ? 104 : 128}`), `renderer.css:101` (`.tm-hand--desk{justify-content:center}`) / hand 134, draft/research 150, generation-1 cards 128 in a separa… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 912 | C1 / `apps/web/src/pages/Table.tsx:702-703` (`.tbl-top` / `<GameBar>`) and `games/terraforming-mars/src/renderer.tsx:912` (`{!phone && bar}`) / the action bar is a 200 px card in the felt, sticky at `--z-dock` (`renderer.css:30`) / `GameBar` gets a `TopSlot… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 912–915 | C4 / `renderer.tsx:912-915` (zone order) and `:874-877` (`playersZone`) / bar → hand → Mars → all players / desktop order: hand → **my area** → Mars → other areas. Render `PlayerArea(mySeat)` before `marsZone` and the others after it, or keep the DOM and us… | «workers/tm-v2/games/terraforming-mars/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/the-crew/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 2 | P1 / `renderer.tsx:97-159` (`.cw` children: tasks, crew, trick, me), `renderer.css:2` (`.cw` one centred column) / tasks, crew pills, trick, hand stacked and centred / desktop = BGA compass: corner areas (top-left / top-right / bottom-left / bottom-right), … | «workers/group-c2-v2/cp3/games/the-crew/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 2–4 | The renderer keeps its space backdrop (`renderer.css:2-4`) behind every zone, as on the artboard; the zones sit on dark translucent panels so the light text stays readable. | «workers/group-c2-v2/cp3/games/the-crew/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 12 | K4 / `renderer.tsx:131-138` (`section.cw-trick`, a row in play order), `renderer.css:12` (`.cw-card--md` 2.9rem × 4.1rem), `:45-46` / trick cards 46×66 / the trick mat (≥422 wide): one fixed slot per seat, cards 96×151 / | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 12 | P5 / `renderer.tsx:141-157` (`.cw-me`, `.cw-hand`), `renderer.css:12` (`.cw-card--md` 2.9×4.1rem), `:54`, `:56` (`margin-inline-start:min(-0.7rem,…)` fan), `:58`, `:68` (phone 2.45rem) / hand 46×66 in an overlapping fan (smaller than BGA's 84×132) / hand 11… | «workers/group-c2-v2/cp3/games/the-crew/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 13 | P3 / `renderer.tsx:101-116` (`.cw-tasks`, `.cw-task`), `:58` (`nineLabel`: a sm card), `renderer.css:13` (`.cw-card--sm` 1.8×2.5rem), `:19-20`, `:80` (`.cw-task__img` 56 px) / task cards ≈29×40 (sprite) or 56 px pictures in one centred list / task cards 84×… | «workers/group-c2-v2/cp3/games/the-crew/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 19–20 | K2 / `renderer.tsx:101-116` (`section.cw-tasks`, one common list), `:107` (task art or text), `renderer.css:19-20`, `:80` (`.cw-task__img` 56px) / tasks 56 wide in a common strip / open tasks in a strip on top while drafting (our choice: the capture has no … | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 35–36 | K3 / `renderer.tsx:118-129` (`ul.cw-crew` pills), `:123` (counts only when `!framed`), `renderer.css:35-36` / small pills in one centred row / one 402-wide row per player in BGA's corner order: tasks, communication zone (card 64 + radio token), name, the fa… | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 35–36 | P2 / `renderer.tsx:118-129` (`.cw-crew`, `.cw-mate`), `renderer.css:35-36` / one pill per player / one corner area per player: hidden hand (back + count), name bar with tricks won, that player's task cards, communicated card or radio token / | «workers/group-c2-v2/cp3/games/the-crew/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 45 | P4 / `renderer.tsx:131-138` (`.cw-trick`), `renderer.css:45` / the trick as a centred row of 46×66 cards / 2×2 mat by seat, cards 110×173 (96 / 128), «نوبت شما» in your empty slot / | «workers/group-c2-v2/cp3/games/the-crew/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 54–56 | K5 / `renderer.tsx:140-158` (`section.cw-me`), `:142-151` (`.cw-hand`), `renderer.css:54-56` (overlapping row, negative margin), `:68` (phone: 2.45rem cards) / an overlapping row of 46×66 cards / a flat row of 96×151 under the table, 10 px apart, wrapping; … | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 74 | K7 / `renderer.css:74` (`.cw--sea .cw-card` sprite needs the theme ancestor), `:59-62` (`.cw-pick` lift only) / no preview / previews in a portal on `<body>` that carries the theme class (or uses the card image), 200 px for cards and 220 px for tasks, place… | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/the-crew/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 4 | The renderer is shared.** `games/crew-deep-sea/src/renderer.tsx:4` imports `CrewTable` from `@bg/game-the-crew`, so every class and line in §6.2 lives in `games/the-crew/src/` (also used by The Crew: Planet Nine, `the-crew/src/renderer.tsx:168-170`). | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 27 | A1 / copy all `OUT/crew-deep-sea/*.png` → `games/crew-deep-sea/src/art/` (replace the 11 old faces); import them and give `cards` (`renderer.tsx:27`) all 40 cards + the back; build `task` (`:28`) from the condition and its argument (`task-card-<id>` for «wi… | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 27 | K9 / `games/crew-deep-sea/src/renderer.tsx:27` (11 of 40 card faces), `:28` (4 task arts) / the other cards keep the BGA sprite; other tasks are text / the full deep-sea set (asset note) / | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 27 | Step 0:** task draft (`crew-deep-sea/src/rules.ts:96-107`). Three open tasks: «دست‌کم یک ۹ ببرید» (no art, a text label), «دقیقاً ۱ دست ببرید» and «دست آخر را ببرید» (task art). The learner is commander and is asked to take the nine task (`rules.ts:113`). T… | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 97–159 | P1 / `renderer.tsx:97-159` (`.cw` children: tasks, crew, trick, me), `renderer.css:2` (`.cw` one centred column) / tasks, crew pills, trick, hand stacked and centred / desktop = BGA compass: corner areas (top-left / top-right / bottom-left / bottom-right), … | «workers/group-c2-v2/cp3/games/the-crew/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 98 | K8 / `renderer.tsx:98` (`TurnIndicator` when `!framed`) / repeats the shell's status / hidden (the merged bar carries the status) / | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 98 | P7 / `renderer.tsx:98` (`TurnIndicator` when `!framed`) / repeats the bar's status / hidden (merged bar) / | «workers/group-c2-v2/cp3/games/the-crew/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 101–116 | K2 / `renderer.tsx:101-116` (`section.cw-tasks`, one common list), `:107` (task art or text), `renderer.css:19-20`, `:80` (`.cw-task__img` 56px) / tasks 56 wide in a common strip / open tasks in a strip on top while drafting (our choice: the capture has no … | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 101–116 | P3 / `renderer.tsx:101-116` (`.cw-tasks`, `.cw-task`), `:58` (`nineLabel`: a sm card), `renderer.css:13` (`.cw-card--sm` 1.8×2.5rem), `:19-20`, `:80` (`.cw-task__img` 56 px) / task cards ≈29×40 (sprite) or 56 px pictures in one centred list / task cards 84×… | «workers/group-c2-v2/cp3/games/the-crew/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 118–129 | K3 / `renderer.tsx:118-129` (`ul.cw-crew` pills), `:123` (counts only when `!framed`), `renderer.css:35-36` / small pills in one centred row / one 402-wide row per player in BGA's corner order: tasks, communication zone (card 64 + radio token), name, the fa… | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 118–129 | P2 / `renderer.tsx:118-129` (`.cw-crew`, `.cw-mate`), `renderer.css:35-36` / one pill per player / one corner area per player: hidden hand (back + count), name bar with tricks won, that player's task cards, communicated card or radio token / | «workers/group-c2-v2/cp3/games/the-crew/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 131–138 | K4 / `renderer.tsx:131-138` (`section.cw-trick`, a row in play order), `renderer.css:12` (`.cw-card--md` 2.9rem × 4.1rem), `:45-46` / trick cards 46×66 / the trick mat (≥422 wide): one fixed slot per seat, cards 96×151 / | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 131–138 | P4 / `renderer.tsx:131-138` (`.cw-trick`), `renderer.css:45` / the trick as a centred row of 46×66 cards / 2×2 mat by seat, cards 110×173 (96 / 128), «نوبت شما» in your empty slot / | «workers/group-c2-v2/cp3/games/the-crew/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 140–158 | K5 / `renderer.tsx:140-158` (`section.cw-me`), `:142-151` (`.cw-hand`), `renderer.css:54-56` (overlapping row, negative margin), `:68` (phone: 2.45rem cards) / an overlapping row of 46×66 cards / a flat row of 96×151 under the table, 10 px apart, wrapping; … | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 141–157 | P5 / `renderer.tsx:141-157` (`.cw-me`, `.cw-hand`), `renderer.css:12` (`.cw-card--md` 2.9×4.1rem), `:54`, `:56` (`margin-inline-start:min(-0.7rem,…)` fan), `:58`, `:68` (phone 2.45rem) / hand 46×66 in an overlapping fan (smaller than BGA's 84×132) / hand 11… | «workers/group-c2-v2/cp3/games/the-crew/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 168–170 | The renderer is shared.** `games/crew-deep-sea/src/renderer.tsx:4` imports `CrewTable` from `@bg/game-the-crew`, so every class and line in §6.2 lives in `games/the-crew/src/` (also used by The Crew: Planet Nine, `the-crew/src/renderer.tsx:168-170`). | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/the-crew/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 19 | K1 / not rendered (`rules.ts:19` `mission`; task `difficulty` per task) / no mission strip / a 50 px strip on top: mission number, difficulty total, trick n of N, radio messages used / | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 113 | Step 0:** task draft (`crew-deep-sea/src/rules.ts:96-107`). Three open tasks: «دست‌کم یک ۹ ببرید» (no art, a text label), «دقیقاً ۱ دست ببرید» and «دست آخر را ببرید» (task art). The learner is commander and is asked to take the nine task (`rules.ts:113`). T… | «workers/group-c1-v2/cp3/games/crew-deep-sea/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 196–201 | Step 0** (`rules.ts:196-201`, steps at `:207`): 2 players, **draft phase**, you are the commander. Three unowned task cards are buttons: pink 3 (order 1, hinted), yellow 7 (order 2), green 6; none has a delivered task picture, so each shows its card from th… | «workers/group-c2-v2/cp3/games/the-crew/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/the-mind/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 2–3 | M7 / `renderer.css:2-3` (`.tmd` light text, centred) / the renderer's own colours / page tokens (`--text`, `--surface`), grid placement as above / | «workers/group-c2-v2/cp3/games/the-mind/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 5–9 | M3 / `renderer.tsx:65-71` (`.tmd__hud`), `renderer.css:5-9`, `:49` (`.tmd-ico{28px}`) / a stacked plate beside the pile / the lives + stars box top-right (≤ 400, icons 36); the level counter in the centre / | «workers/group-c2-v2/cp3/games/the-mind/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 11–19 | M4 / `renderer.tsx:64-82` (`.tmd__center`, `.tmd__pile`, `.tmd__under`, `.tmd__note`), `renderer.css:11-19`, `:48` (`.tmd-card--lg{120px}`) / pile + hud side by side, top card 120, earlier cards as text / centre: this level's cards side by side in order (11… | «workers/group-c2-v2/cp3/games/the-mind/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 21–27 | M2 / `renderer.tsx:84-94` (`ul.tmd__team`, `li.tmd-mate`), `renderer.css:21-27` (`.tmd-mate__cards img{1.1rem}`) / a centred row of small boxes under the centre; backs 18 px / teammates around the table (top / left / right as Hanabi), backs 84×118 (76 / 96)… | «workers/group-c2-v2/cp3/games/the-mind/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 28–29 | M5 / `renderer.tsx:96-106` (`.tmd__me`), `:98` (first card `md`, the rest `sm`), `renderer.css:28-29`, `:48` (`md 84`, `sm 64`), `:53` (phone 70 / 56) / hand 84 + 64 px / every hand card 150×201 (128 below 1800, 176 at ≥2400), the lowest marked by a ring in… | «workers/group-c2-v2/cp3/games/the-mind/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 42 | `.tmd-card` already has `container-type: inline-size` in the live renderer (`renderer.css:42`); the proof adds none. | «workers/group-c2-v2/cp3/games/the-mind/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/the-mind/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 49 | Placement uses `:only-child` / `nth-child` among the teammates (you are never in `.tmd__team`, `renderer.tsx:49`), not seat ids. | «workers/group-c2-v2/cp3/games/the-mind/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 60 | M1 / `renderer.tsx:60` (`TurnIndicator` when `!framed`) / repeats the bar's status / hidden (merged bar) / | «workers/group-c2-v2/cp3/games/the-mind/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 64–82 | M4 / `renderer.tsx:64-82` (`.tmd__center`, `.tmd__pile`, `.tmd__under`, `.tmd__note`), `renderer.css:11-19`, `:48` (`.tmd-card--lg{120px}`) / pile + hud side by side, top card 120, earlier cards as text / centre: this level's cards side by side in order (11… | «workers/group-c2-v2/cp3/games/the-mind/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 65–71 | M3 / `renderer.tsx:65-71` (`.tmd__hud`), `renderer.css:5-9`, `:49` (`.tmd-ico{28px}`) / a stacked plate beside the pile / the lives + stars box top-right (≤ 400, icons 36); the level counter in the centre / | «workers/group-c2-v2/cp3/games/the-mind/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 84–94 | M2 / `renderer.tsx:84-94` (`ul.tmd__team`, `li.tmd-mate`), `renderer.css:21-27` (`.tmd-mate__cards img{1.1rem}`) / a centred row of small boxes under the centre; backs 18 px / teammates around the table (top / left / right as Hanabi), backs 84×118 (76 / 96)… | «workers/group-c2-v2/cp3/games/the-mind/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 96–106 | M5 / `renderer.tsx:96-106` (`.tmd__me`), `:98` (first card `md`, the rest `sm`), `renderer.css:28-29`, `:48` (`md 84`, `sm 64`), `:53` (phone 70 / 56) / hand 84 + 64 px / every hand card 150×201 (128 below 1800, 176 at ≥2400), the lowest marked by a ring in… | «workers/group-c2-v2/cp3/games/the-mind/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/the-mind/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 110 | Tutorial step 0** (`rules.ts:110` deal, `:195-204` steps): 2 players, level 1 of 1, your hand 9 47 50 80 85 (5 cards), the teammate's 4 backs, 2 lives, 1 star, an empty pile («هنوز کارتی زمین نیامده»), «بگذار ۹» and «پیشنهاد ستاره پرتابی». `need` = `hand` +… | «workers/group-c2-v2/cp3/games/the-mind/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/ticket-to-ride/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 15–16 | P1 / `renderer.tsx:419-426` (`.ttr-main`, `.ttr-board-wrap`), `renderer.css:15-16` (`@container (min-width:1100px)` 1.7fr / 320px), `:21`, `:258-259` / map width from a container query on `.ttr` (`container-type:inline-size`, css:6); not height-capped / map… | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 96–108 | P2 / `renderer.tsx:502-527` (`section.ttr-market`), `renderer.css:96-108` (`.ttr-cards` `repeat(6,…)`, `.ttr-cardart{max-inline-size:84px}`, `.ttr-deck` 84) / 6-column rack under the side panel, cards ≤ 84 px / a strip column beside the map (LTR: map left, … | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 103 | P6 / `renderer.css:103`, `:131` (hover lift only) / no preview / hover or focus on a face-up card or a ticket shows a 320 px preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), placed with `bgvPlaceLayer`; reset `translate` and `… | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 116–118 | P3 / `renderer.tsx:530-558` (`.ttr-duo`), `renderer.css:116-118` (`.ttr-handcard` 54×100), `:124-125` (tickets ≥ 228 × 58), `:135` (`.ttr-mini` 54), `:191` / small hand cards; tickets in the side column / hand + tickets under the map (1.4fr / 1fr): hand car… | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/ticket-to-ride/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 246–262 | Code item A1:** copy them into `games/ticket-to-ride/src/art/` with the same names. They replace the 125×80 cards and the 96×138 back, so the strip and hand art are no longer scaled up. **The ticket template replaces the broken ticket art** (the old `ttr-ti… | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 412–418 | P5 / `renderer.tsx:412-418` (`.ttr__meta`), `:425` (help line), `:587-619` (`ul.ttr-players`), `:621-634` (`details.ttr-log`) / repeat the shell (rail cards, `.tbl-moves`, the bar's status) / removed when `!framed` too (the shell has them) / | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 419–426 | P1 / `renderer.tsx:419-426` (`.ttr-main`, `.ttr-board-wrap`), `renderer.css:15-16` (`@container (min-width:1100px)` 1.7fr / 320px), `:21`, `:258-259` / map width from a container query on `.ttr` (`container-type:inline-size`, css:6); not height-capped / map… | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 429 | P7 / `renderer.tsx:429` (`TurnIndicator` when `!framed`) / repeats the shell's status / hidden (the merged bar carries the status) / | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 449 | The ticket choice as BGA's dialog: in tutorials it is inline (`renderer.tsx:449`); the proof leaves it inline under the map row. | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 449–462 | P4 / `renderer.tsx:449-462` (`.ttr-panel--decide` inline when `!framed`) / in the side column / full width under the map row (or BGA's dialog once tutorials use the framed path) / | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 449–462 | Step 0:** phase `tickets`. The learner is offered 3 tickets (Tehran–Isfahan, Tehran–Shahrekord, Abadan–Chabahar) and must keep at least 2 (`rules.ts:639-646`). The ticket choice is the inline `.ttr-panel--decide` (`renderer.tsx:449-462`), not a Dialog. The … | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 502–527 | P2 / `renderer.tsx:502-527` (`section.ttr-market`), `renderer.css:96-108` (`.ttr-cards` `repeat(6,…)`, `.ttr-cardart{max-inline-size:84px}`, `.ttr-deck` 84) / 6-column rack under the side panel, cards ≤ 84 px / a strip column beside the map (LTR: map left, … | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 530–558 | P3 / `renderer.tsx:530-558` (`.ttr-duo`), `renderer.css:116-118` (`.ttr-handcard` 54×100), `:124-125` (tickets ≥ 228 × 58), `:135` (`.ttr-mini` 54), `:191` / small hand cards; tickets in the side column / hand + tickets under the map (1.4fr / 1fr): hand car… | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/ticket-to-ride/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 639–646 | Step 0:** phase `tickets`. The learner is offered 3 tickets (Tehran–Isfahan, Tehran–Shahrekord, Abadan–Chabahar) and must keep at least 2 (`rules.ts:639-646`). The ticket choice is the inline `.ttr-panel--decide` (`renderer.tsx:449-462`), not a Dialog. The … | «workers/group-d2-v2/cp3/games/ticket-to-ride/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/unmatched/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 4–7 | Hover preview: added offline after the live run (leader, 2026-11-29); not run live, the Sonnet re-check covers it.** Hand cards and hero cards are cloned into the portal on `<body>` (`config.js` `hover`, 320 px), placed by `bgvPlaceLayer` with `translate: n… | «workers/group-d2-v2/cp3/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 4–7 | P6 / `renderer.tsx:153-180` (`UmCard`), `renderer.css:4-7` (`--um-*` on `.um`), `:212` (hover lift only) / no preview / hover/focus on a hand card or hero card shows it at 300 / 440 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`, `bgv… | «workers/group-d2-v2/cp3/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 7 | Freeze guard (as TTR):** the proof adds no container query and no size containment. The map width comes from viewport math only (`100vw`, `100vh`), so `ZoomBoard` never re-lays out in a loop. `.um`'s own `container-type: inline-size` (`renderer.css:7`) is l… | «workers/group-d2-v2/cp3/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 7 | P7 / `renderer.css:7` (`.um{container-type:inline-size}`) / inline-size container / keep as is (never `size`); nothing new near `.zb` / | «workers/group-d2-v2/cp3/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 16 | P2 / `renderer.tsx:567-569` (`.um-players` above the map), `renderer.css:16` (auto-fit 300) / hero panels push the map to y ≈ 600 / ≥1900: hero column left of the map; below: a row under the hand / | «workers/group-d2-v2/cp3/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 69–71 | P1 / `renderer.css:69-71` (`.um-main` + `@container (min-width:1150px)` 1.7fr / 1fr), `:77` (`svg.um-board` 100 %, uncapped), `renderer.tsx:573-581` / map takes 1.7fr of the container, any height / map width `min(free column, (100vh − 96px) × 1.5437)` from … | «workers/group-d2-v2/cp3/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 150 | Inner scroll removed at every width: `.um-choices--compact` (`renderer.css:150`, 200 px + `overflow-y`) and `.um-cards--hand` (`:231`, `overflow-x`) wrap instead. | «workers/group-d2-v2/cp3/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 150 | P4 / `renderer.css:150` (`.um-choices--compact{max-block-size:200px;overflow-y:auto}`), used at tsx:694, 703, 712 / the move list scrolls inside itself / no cap, the list wraps / | «workers/group-d2-v2/cp3/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 231–234 | P3 / `renderer.css:231-234` (`.um-cards--hand` nowrap + `overflow-x:auto`, −34 px fan, rotate), `:186` (`.um-card{148px}`) / overlapping fan that scrolls sideways / wrap, row gap 24 and top room 26 (a selected card lifts 22), column gap 14, no negative marg… | «workers/group-d2-v2/cp3/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/unmatched/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 153–180 | P6 / `renderer.tsx:153-180` (`UmCard`), `renderer.css:4-7` (`--um-*` on `.um`), `:212` (hover lift only) / no preview / hover/focus on a hand card or hero card shows it at 300 / 440 in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`, `bgv… | «workers/group-d2-v2/cp3/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 561–565 | P5 / `renderer.tsx:561-565` (`.um__meta`), `:786-790` (`.um-log`), `:571` (`TurnIndicator`), all `!framed` / repeat the bar and the log / hidden / | «workers/group-d2-v2/cp3/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 567–569 | P2 / `renderer.tsx:567-569` (`.um-players` above the map), `renderer.css:16` (auto-fit 300) / hero panels push the map to y ≈ 600 / ≥1900: hero column left of the map; below: a row under the hand / | «workers/group-d2-v2/cp3/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 573–581 | P1 / `renderer.css:69-71` (`.um-main` + `@container (min-width:1150px)` 1.7fr / 1fr), `:77` (`svg.um-board` 100 %, uncapped), `renderer.tsx:573-581` / map takes 1.7fr of the container, any height / map width `min(free column, (100vh − 96px) × 1.5437)` from … | «workers/group-d2-v2/cp3/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/unmatched/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 1414–1435 | Step 0:** attack with Merlin on Sinbad with «Aid the Chosen One» (`rules.ts:1414-1435`, `:1592-1595`, steps `:1793`). Heroes are assigned (no hero pick); the `DecisionPanel` is inline (`modal={framed && …}`); hand of 5. | «workers/group-d2-v2/cp3/games/unmatched/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/uno/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 5–10 | P1 / `renderer.tsx:94-240` (`.uno` children: meta, opponents, table, status, alert, panels, hand, scores, log), `renderer.css:5-10` (`.uno`, `--card-w: 64px` at `:8`) / one column, cards 64 / 74 px / opponents' boxes on top, table centre, hand row; fixed ca… | «workers/group-c2-v2/cp3/games/uno/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 20 | P2 / `renderer.tsx:116-134` (`.uno-rail`), `renderer.css:20` (`overflow-x:auto`, scrolls inside itself below 900), `:21`, `:27` (fan 44×34), `:31` (`.uno-opp__name` 12ch + ellipsis) / a sideways-scrolling strip on phone; names cut / a wrapping grid at every… | «workers/group-c2-v2/cp3/games/uno/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 38 | P3 / `renderer.tsx:107-114` (`.uno__meta`), `:136-161` (`.uno-table`), `renderer.css:38`, `:85` (`.uno-card--lg` clamp(78px, 22vw, 108px)), `:66` and `:76` (aspect 5 / 7.4) / piles ≤ 108 px; the card box is narrower than the 132×184 art / piles 150×209 (132… | «workers/group-c2-v2/cp3/games/uno/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 62 | The discard top card is rotated (`renderer.css:62`, ±8°); it sits inside the board (`.uno-table`), where the overlap check does not run. | «workers/group-c2-v2/cp3/games/uno/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 119–120 | P4 / `renderer.tsx:198-220` (`.uno-hand`, `.uno-hand__cards`), `renderer.css:119-120` (`position: sticky` at the bottom), `:124` (`overflow-x:auto`), `:126` and `:196` (negative margins: the fan), `:127-128` / a sticky hand panel with an overlapping fan (sc… | «workers/group-c2-v2/cp3/games/uno/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 160 | P5 / `renderer.tsx:236-239` (`details.uno-log`), `renderer.css:160` / a second event list in the game column / removed (the rail log `.tbl-moves` is the feed) / | «workers/group-c2-v2/cp3/games/uno/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/uno/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 94–240 | P1 / `renderer.tsx:94-240` (`.uno` children: meta, opponents, table, status, alert, panels, hand, scores, log), `renderer.css:5-10` (`.uno`, `--card-w: 64px` at `:8`) / one column, cards 64 / 74 px / opponents' boxes on top, table centre, hand row; fixed ca… | «workers/group-c2-v2/cp3/games/uno/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 107–114 | P3 / `renderer.tsx:107-114` (`.uno__meta`), `:136-161` (`.uno-table`), `renderer.css:38`, `:85` (`.uno-card--lg` clamp(78px, 22vw, 108px)), `:66` and `:76` (aspect 5 / 7.4) / piles ≤ 108 px; the card box is narrower than the 132×184 art / piles 150×209 (132… | «workers/group-c2-v2/cp3/games/uno/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 116–134 | P2 / `renderer.tsx:116-134` (`.uno-rail`), `renderer.css:20` (`overflow-x:auto`, scrolls inside itself below 900), `:21`, `:27` (fan 44×34), `:31` (`.uno-opp__name` 12ch + ellipsis) / a sideways-scrolling strip on phone; names cut / a wrapping grid at every… | «workers/group-c2-v2/cp3/games/uno/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 163 | P7 / `renderer.tsx:163` (`TurnIndicator` when `!framed`) / repeats the bar's status / hidden (merged bar) / | «workers/group-c2-v2/cp3/games/uno/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 198–220 | P4 / `renderer.tsx:198-220` (`.uno-hand`, `.uno-hand__cards`), `renderer.css:119-120` (`position: sticky` at the bottom), `:124` (`overflow-x:auto`), `:126` and `:196` (negative margins: the fan), `:127-128` / a sticky hand panel with an overlapping fan (sc… | «workers/group-c2-v2/cp3/games/uno/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 236–239 | P5 / `renderer.tsx:236-239` (`details.uno-log`), `renderer.css:160` / a second event list in the game column / removed (the rail log `.tbl-moves` is the feed) / | «workers/group-c2-v2/cp3/games/uno/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/uno/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 359–364 | Step 0** (`rules.ts:359-364`, deal at `:199-207`, steps at `:651`): 2 players, your turn; top card red 5; your hand red 7 (hinted), green +2, wild, yellow 8, red 8 (red 7, red 8 and the wild are playable and lifted); the opponent box shows 7 cards; draw pil… | «workers/group-c2-v2/cp3/games/uno/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/wonders-duel/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 2 | P2 / `renderer.tsx:180-257`, `:95-112` (`City`), `renderer.css:2` (`.wd` one column) / everything stacked and centred / ≥1200: three columns (wonders \/ middle \/ board), LTR like BGA: each city's wonders go to the wonder column (opponent's top, own bottom)… | «workers/group-d2-v2/cp3/games/wonders-duel/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 12 | P5 / `renderer.css:12` (`.wd-card--sm{3.2rem × 2.4rem}`), `:43` (stack gap 2px), `renderer.tsx:107-112` / built cards 51×38 / `cw × 0.62` wide, aspect 120/183 (65×99 at 1920), text 10 px, stack gap 4, strip gap 8 / | «workers/group-d2-v2/cp3/games/wonders-duel/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 31 | P4 / `renderer.css:31` (`.wd-wonder--sm{5.6rem;opacity:.85}`), `renderer.tsx:106` / wonders 90 px, dimmed / 200 / 230 / 150 in a 2-column grid (1 column at 1200–1365), full opacity; phone: 2 per row at 768, full row at ≤600 / | «workers/group-d2-v2/cp3/games/wonders-duel/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 66 | P1 / `renderer.css:66` (`.wd-pyr{--cw:4.6rem;--ch:6.2rem}`), `:88` (≤480), `:13`, `:15`, `:21` (card text, cost icons) / pyramid cards 74×99 / `--cw` 105 at 1600–2399, 120 at ≥2400, 88 at ≤1599 and tablet, `min(88px, (100vw − 48px)/6.56)` on phone; `--ch = … | «workers/group-d2-v2/cp3/games/wonders-duel/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 71 | P7 / `renderer.css:71` (`button.wd-slot:hover` lift), native `title` (tsx:74, 104, 110, 203-204) / no preview / hover/focus on a pyramid card, wonder or built card shows a preview in a portal on `<body>` (`createPortal`, `position: fixed`, `--z-pop`), place… | «workers/group-d2-v2/cp3/games/wonders-duel/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 120 | P3 / `renderer.tsx:193-207`, `renderer.css:120` (`.wd-board{inline-size:min(100%,44rem)}`) / horizontal strip / ≥1200: vertical board column, long side `min(100vh − 96px, 1100px) × 0.9`, opponent's capital on top; flat at the column width below / | «workers/group-d2-v2/cp3/games/wonders-duel/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/wonders-duel/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 106 | P4 / `renderer.css:31` (`.wd-wonder--sm{5.6rem;opacity:.85}`), `renderer.tsx:106` / wonders 90 px, dimmed / 200 / 230 / 150 in a 2-column grid (1 column at 1200–1365), full opacity; phone: 2 per row at 768, full row at ≤600 / | «workers/group-d2-v2/cp3/games/wonders-duel/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 107–112 | P5 / `renderer.css:12` (`.wd-card--sm{3.2rem × 2.4rem}`), `:43` (stack gap 2px), `renderer.tsx:107-112` / built cards 51×38 / `cw × 0.62` wide, aspect 120/183 (65×99 at 1920), text 10 px, stack gap 4, strip gap 8 / | «workers/group-d2-v2/cp3/games/wonders-duel/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 180–257 | P2 / `renderer.tsx:180-257`, `:95-112` (`City`), `renderer.css:2` (`.wd` one column) / everything stacked and centred / ≥1200: three columns (wonders \/ middle \/ board), LTR like BGA: each city's wonders go to the wonder column (opponent's top, own bottom)… | «workers/group-d2-v2/cp3/games/wonders-duel/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 193–207 | P3 / `renderer.tsx:193-207`, `renderer.css:120` (`.wd-board{inline-size:min(100%,44rem)}`) / horizontal strip / ≥1200: vertical board column, long side `min(100vh − 96px, 1100px) × 0.9`, opponent's capital on top; flat at the column width below / | «workers/group-d2-v2/cp3/games/wonders-duel/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 254–256 | P6 / `renderer.tsx:254-256` (`p.wd-last`), `:181` (`TurnIndicator`), both `!framed` / repeat the log and the status / hidden; the city head's name + coins (tsx:102-103) stay as the strip label (the artboard has them) / | «workers/group-d2-v2/cp3/games/wonders-duel/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/wonders-duel/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 304–317 | Step 0:** pick «باغ‌ها», then «ساختن» (`rules.ts:304-317`, steps `:493-499`). Late Age III: 8 cards (4 face-down at row 0, 4 face-up at row 1), military 3 toward the opponent, coins 12 / 18, two wonders each (one built), 7 built cards each, 5 progress token… | «workers/group-d2-v2/cp3/games/wonders-duel/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/yahtzee/src/renderer.css`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 7–9 | Y1 / `renderer.tsx:190-222` (tray after the sheets), `renderer.css:7-9` (art on `.yz__tray`), `:20` (`.yz-die` 3.1rem), `:25-26`, `:69` / tray under the sheets, dice 50, buttons under the dice / when `!framed`, render the tray before `.yz__sheets`; tray art… | «workers/group-b-v2/cp3/games/yahtzee/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 28 | Y2 / `renderer.tsx:110-187` (two tables), `renderer.css:28` (`overflow-x: auto`), `:29-31` (0.85rem, padding .25rem), `:68` (two columns) / two half-width sheets, small rows, each a scroller / one table full width: one header, no section bands, `table-layou… | «workers/group-b-v2/cp3/games/yahtzee/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 32 | Y3 / `renderer.css:32`, `:35` (header `max-inline-size` + ellipsis) / long names cut / names whole / | «workers/group-b-v2/cp3/games/yahtzee/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/yahtzee/src/renderer.tsx`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 14 | A1 / `art/` / no die-face-2 art (SVG fallback, `renderer.tsx:14`) / add `yahtzee-die-2.png` (owner's GPT list) / | «workers/group-b-v2/cp3/games/yahtzee/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 14–15 | Code item A1:** copy it into `games/yahtzee/src/art/` and add face 2 to `DIE_ART` (`renderer.tsx:14-15`), so no face falls back to the SVG die. It is 2× the other faces (70×70); export the other five at 140 later for a uniform set (optional; at the 70 px di… | «workers/group-b-v2/cp3/games/yahtzee/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 101 | Y6 / `renderer.tsx:101` (`TurnIndicator`) / repeats the status / hidden / | «workers/group-b-v2/cp3/games/yahtzee/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 102–107 | Y4 / `renderer.tsx:102-107` (`p.yz__live`) / repeats the bar and the log / removed when `!framed` / | «workers/group-b-v2/cp3/games/yahtzee/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 110–187 | Y2 / `renderer.tsx:110-187` (two tables), `renderer.css:28` (`overflow-x: auto`), `:29-31` (0.85rem, padding .25rem), `:68` (two columns) / two half-width sheets, small rows, each a scroller / one table full width: one header, no section bands, `table-layou… | «workers/group-b-v2/cp3/games/yahtzee/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 121 | Y7 / `renderer.tsx:121`, `:159` (label `th`) / no preview / rule caption preview on hover/focus in a portal (SH7) / | «workers/group-b-v2/cp3/games/yahtzee/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 190–222 | Y1 / `renderer.tsx:190-222` (tray after the sheets), `renderer.css:7-9` (art on `.yz__tray`), `:20` (`.yz-die` 3.1rem), `:25-26`, `:69` / tray under the sheets, dice 50, buttons under the dice / when `!framed`, render the tray before `.yz__sheets`; tray art… | «workers/group-b-v2/cp3/games/yahtzee/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

### `games/yahtzee/src/rules.ts`

| خط | تغییر (متن گزارش) | منبع |
| --- | --- | --- |
| 131–138 | Step 0:** the learner (seat 0) has two open boxes (large straight, sixes); the opponent's sheet is complete at 226 (`rules.ts:131-138`). Instruction «نوبت شماست. «بریز» را بزنید تا هر ۵ تاس ریخته شود.» (`rules.ts:229`). No roll yet, so `.yz__felt` shows «هن… | «workers/group-b-v2/cp3/games/yahtzee/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |
| 229 | Step 0:** the learner (seat 0) has two open boxes (large straight, sixes); the opponent's sheet is complete at 226 (`rules.ts:131-138`). Instruction «نوبت شماست. «بریز» را بزنید تا هر ۵ تاس ریخته شود.» (`rules.ts:229`). No roll yet, so `.yz__felt` shows «هن… | «workers/group-b-v2/cp3/games/yahtzee/REPORT.md» (فایل کارگاه طراحی؛ در این زیپ نیست) |

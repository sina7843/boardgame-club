// راه ادویه renderer: a caravanserai on the spice road. Orders along the top (the first two carry gold and silver
// coins), the merchant market with spices left on its cards, and your caravan, hand and played pile. Tap a card to
// play it (trades take a count, upgrades the spices to raise), tap a market card to hire it (the cheapest spices are
// paid along the row), tap an order to deliver it.
import './renderer.css';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BarSlot, Button, RailSlot, T, TurnIndicator, tx, useFlip, useInBar, useInFrame, usePop, useTermsLang, type GameAction, type GameRendererProps, type Term, DockSlot } from '@bg/ui';
import spiceY from './art/century-spice-y.png';
import spiceR from './art/century-spice-r.png';
import spiceG from './art/century-spice-g.png';
import spiceB from './art/century-spice-b.png';
import cubeY from './art/century-cube-y.png';
import cubeR from './art/century-cube-r.png';
import cubeG from './art/century-cube-g.png';
import cubeB from './art/century-cube-b.png';
import { terms } from './terms.ts';
import { MERCHANTS, ORDERS, SPICES, scoreOf, upgrade, type Bag, type CenturyView, type Spice } from './rules.ts';

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');
const SPICE_T: Record<Spice, Term> = { y: terms.turmeric, r: terms.saffron, g: terms.cardamom, b: terms.cinnamon };

// Handoff art: spice cubes (large) and small cubes (for costs and trades).
const ART: Record<Spice, string> = { y: spiceY, r: spiceR, g: spiceG, b: spiceB };
const CUBE: Record<Spice, string> = { y: cubeY, r: cubeR, g: cubeG, b: cubeB };

/**
 * `fid` makes each cube a motion piece (id = fid + spice + index); `from` is the anchor a newly added cube flies in from,
 * `exit` where a cube that is spent goes.
 */
export function Cubes({ bag, size = 'md', fid, from, exit }: { bag: Bag; size?: 'sm' | 'md'; fid?: string; from?: string; exit?: string }) {
  useTermsLang();
  return (
    <span className={`ct-cubes ct-cubes--${size}`}>
      {SPICES.flatMap((s) => Array.from({ length: bag[s] }, (_, i) => size === 'sm'
        ? <img key={`${s}${i}`} className="ct-cube" src={CUBE[s]} alt={tx(SPICE_T[s])} draggable={false} title={tx(SPICE_T[s])} data-flip={fid ? `${fid}-${s}${i}` : undefined} data-flip-from={from} data-flip-exit={exit} />
        : <img key={`${s}${i}`} className="ct-spice" src={ART[s]} alt={tx(SPICE_T[s])} title={tx(SPICE_T[s])} draggable={false} data-flip={fid ? `${fid}-${s}${i}` : undefined} data-flip-from={from} data-flip-exit={exit} />))}
    </span>
  );
}

/**
 * The caravan card as printed: ten cube slots in two rows; cubes fill them cheapest first, empty slots stay dashed.
 * Cubes keep the same motion ids as `Cubes` (fid + spice + index).
 */
function Caravan({ bag, fid }: { bag: Bag; fid: string }) {
  useTermsLang();
  const list = SPICES.flatMap((s) => Array.from({ length: bag[s] }, (_, i) => [s, i] as const));
  const label = SPICES.filter((s) => bag[s] > 0).map((s) => `${fa(bag[s])} ${tx(SPICE_T[s])}`).join('، ') || 'خالی';
  return (
    <span className="ct-cv" role="img" aria-label={`${tx(terms.caravan)}: ${label} (${fa(list.length)} از ۱۰)`}>
      {Array.from({ length: Math.max(10, list.length) }, (_, k) => {
        const c = list[k];
        return (
          <span key={k} className={k >= 10 ? 'ct-cv__slot ct-cv__slot--over' : 'ct-cv__slot'}>
            {c && <img className="ct-spice" src={ART[c[0]]} alt="" draggable={false} data-flip={`${fid}-${c[0]}${c[1]}`} data-flip-exit="drop" />}
          </span>
        );
      })}
    </span>
  );
}

export function MerchantCard({ id }: { id: number }) {
  useTermsLang();
  const m = MERCHANTS[id]!;
  return (
    <span className={`ct-card ct-card--${m.kind}`}>
      {m.kind === 'spice' && <><small><T t={terms.spice} /></small><Cubes bag={m.gain} /></>}
      {m.kind === 'upgrade' && <><small><T t={terms.upgrade} /></small><b className="ct-up">{'▲'.repeat(m.n)}</b><small className="ct-cap">{fa(m.n)} بار یک <T t={terms.spice} /> را یک پله بالا ببرید</small></>}
      {m.kind === 'trade' && <><small><T t={terms.trade} /></small><span className="ct-trade"><Cubes bag={m.give} size="sm" /><b>⇣</b><Cubes bag={m.gain} size="sm" /></span></>}
    </span>
  );
}

export function OrderCard({ id }: { id: number }) {
  const o = ORDERS[id]!;
  return <span className="ct-order"><b className="ct-order__pts">{fa(o.points)}</b><Cubes bag={o.need} /><small className="ct-cap">امتیاز</small></span>;
}

/**
 * Undo-window preview: my move applied to the view with what the client already knows (the same arithmetic as the
 * rules). Hidden refills (the next merchant or order from the decks) wait for the server.
 */
function preview(v: CenturyView, me: number, q: GameAction | null | undefined): CenturyView {
  if (!q || me < 0) return v;
  const cubes = v.cubes.map((b) => ({ ...b })), c = cubes[me]!;
  const hands = v.hands.map((h) => h.slice()), played = v.played.map((h) => h.slice());
  const won = v.won.map((w) => w.slice()), coins = v.coins.map((x) => ({ ...x }));
  let { market, orders, gold, silver } = v;
  switch (q.type) {
    case 'play': {
      const m = MERCHANTS[q.card as number]!;
      if (m.kind === 'spice') for (const x of SPICES) c[x] += m.gain[x];
      else if (m.kind === 'trade') for (const x of SPICES) c[x] += (m.gain[x] - m.give[x]) * ((q.times as number | undefined) ?? 1);
      else Object.assign(c, upgrade(c, q.upgrades as Spice[]) ?? {});
      hands[me] = hands[me]!.filter((x) => x !== q.card);
      played[me]!.push(q.card as number);
      break;
    }
    case 'rest': hands[me]!.push(...played[me]!); played[me] = []; break;
    case 'acquire': {
      market = v.market.map((x) => ({ card: x.card, cubes: { ...x.cubes } }));
      (q.pay as Spice[]).forEach((x, i) => { c[x] -= 1; market[i]!.cubes[x] += 1; });
      const [slot] = market.splice(q.slot as number, 1);
      if (slot) { for (const x of SPICES) c[x] += slot.cubes[x]; hands[me]!.push(slot.card); }
      break;
    }
    case 'claim': {
      const id = v.orders[q.slot as number];
      if (id === undefined) break;
      orders = v.orders.filter((_, i) => i !== q.slot);
      for (const x of SPICES) c[x] -= ORDERS[id]!.need[x];
      won[me]!.push(id);
      if (q.slot === 0 && gold > 0) { gold -= 1; coins[me]!.gold += 1; }
      else if ((q.slot === 0 || (q.slot === 1 && gold > 0)) && silver > 0) { silver -= 1; coins[me]!.silver += 1; }
      break;
    }
    case 'discard': for (const x of q.cubes as Spice[]) c[x] -= 1; break;
    default: return v;
  }
  return { ...v, cubes, hands, played, won, coins, market, orders, gold, silver, scores: cubes.map((_, k) => scoreOf({ won, coins, cubes }, k)) };
}

/** A number that bumps only when it changed (the key remounts it so the animation replays). */
function Bump({ v, className, children }: { v: unknown; className: string; children: ReactNode }) {
  return <span key={String(v)} className={`${className} ${usePop(v)}`}>{children}</span>;
}

const cheapest = (bag: Bag, n: number) => { const b = { ...bag }; const out: Spice[] = []; for (let k = 0; k < n; k++) { const s = SPICES.find((x) => b[x] > 0); if (!s) break; b[s] -= 1; out.push(s); } return out; };

export default function CenturyRenderer({ view: served, legalActions, mySeat, seatName, busy, onAction: send, expected, queued }: GameRendererProps<CenturyView>) {
  useTermsLang(); // re-render when the terms language changes
  const me = mySeat ?? -1;
  const view = preview(served, me, queued);
  // Cards glide market → hand → played pile and back on rest; spice cubes fly onto market cards from the paying caravan.
  // My own move is previewed in the undo window (and animates back on undo).
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${served.seq}|${queued ? JSON.stringify(queued) : ''}`);
  const plays = new Map(legalActions.filter((a) => a.type === 'play').map((a) => [a.card as number, a]));
  const acquire = new Set(legalActions.filter((a) => a.type === 'acquire').map((a) => a.slot as number));
  const claims = new Set(legalActions.filter((a) => a.type === 'claim').map((a) => a.slot as number));
  const canRest = legalActions.some((a) => a.type === 'rest');
  const disc = legalActions.find((a) => a.type === 'discard') as { count: number } | undefined;
  const [pick, setPick] = useState<number | null>(null);
  const [times, setTimes] = useState(1);
  const [ups, setUps] = useState<Spice[]>([]);
  useEffect(() => { setPick(null); setTimes(1); setUps([]); }, [view.seq]);
  const onAction = (a: GameAction) => { setPick(null); send(a); };
  const hint = expected as unknown as { type: string; card?: number; slot?: number } | null;
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));
  const framed = useInFrame() !== null; // the shell draws seats, scores, turn and events
  const inBar = useInBar(); // BGA table: the status sits in the merged top bar
  const myCubes = me >= 0 ? view.cubes[me]! : null;
  const myTurn = plays.size > 0 || acquire.size > 0 || canRest || claims.size > 0 || !!disc;
  const tip = `${tx(terms.card)} ${tx(terms.playImp)}، ${tx(terms.merchant)} بگیرید، ${tx(terms.rest)} کنید یا ${tx(terms.order)} ${tx(terms.deliverImp)}`;
  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : disc ? { tone: 'mine' as const, text: `${tx(terms.caravan)} پر است: ${fa(disc.count)} ${tx(terms.spice)} ${tx(terms.discardImp)}` }
      : myTurn ? { tone: 'mine' as const, text: view.ending ? `${tx(terms.lastRound)}! ${tip}` : tip }
        : { tone: 'wait' as const, text: `نوبت ${who(view.current)}` };
  const tapHand = (id: number) => {
    const h = plays.get(id);
    if (!h || busy) return;
    const mc = MERCHANTS[id]!;
    if (mc.kind === 'spice') { onAction({ type: 'play', card: id }); return; }
    setPick(pick === id ? null : id); setTimes(1); setUps([]);
  };
  // The selection can outlive a state change for one render (the reset runs in an effect): only use it while legal.
  const pickHint = pick !== null ? plays.get(pick) : undefined;
  const pickM = pickHint ? MERCHANTS[pick!]! : null;
  const maxTimes = (pickHint?.max as number | undefined) ?? 1;
  const upPreview = myCubes && ups.length ? upgrade(myCubes, ups) : null;

  return (
    <div className={framed ? 'ct ct--framed' : 'ct'} ref={root} data-seq={served.seq} data-phase={view.phase}>
      {framed && (
        <RailSlot>
          {status && <p><b>{status.text}</b></p>}
          <p>هر نوبت یک کار: <T t={terms.card} /> <T t={terms.playImp} />، <T t={terms.merchant} /> بخرید (روی هر <T t={terms.card} /> قبلی یک <T t={terms.spice} /> می‌گذارید)، <T t={terms.order} /> <T t={terms.deliverImp} /> یا <T t={terms.rest} /> کنید. <T t={terms.caravan} /> بیش از {fa(10)} <T t={terms.spice} /> جا ندارد. بازی با ششمین <T t={terms.order} /> یک نفر وارد <T t={terms.lastRound} /> می‌شود.</p>
        </RailSlot>
      )}
      {!framed && status && (inBar
        ? <BarSlot><b className="ct__status" data-tone={status.tone}>{status.text}</b></BarSlot>
        : <TurnIndicator tone={status.tone}>{status.text}</TurnIndicator>)}

      {!view.outcome && (
        <div className="ct__table">
          <div className="ct__rows">
          <section className="ct__orders" aria-label={tx(terms.orders)}>
            <span className="ct-deckcard" aria-label={`${tx(terms.order)}: ${fa(view.odeckCount)} در دسته`}><b>{fa(view.odeckCount)}</b><small><T t={terms.order} /></small></span>
            {view.orders.map((id, i) => (
              <button key={id} type="button" data-flip={`o${id}`} data-flip-exit={`seat-${view.current}`} className={['ct-slot', claims.has(i) ? 'ct-slot--can' : '', hint?.type === 'claim' && hint.slot === i ? 'ct-hint' : ''].join(' ')}
                disabled={!claims.has(i) || busy} onClick={() => onAction({ type: 'claim', slot: i })} aria-label={`${tx(terms.deliver)} ${tx(terms.order)} ${fa(ORDERS[id]!.points)} امتیازی`}>
                <OrderCard id={id} />
                {i === 0 && view.gold > 0 && <span className="ct-coin ct-coin--gold" key={view.gold} role="img" aria-label={`${fa(view.gold)} ${tx(terms.gold)}`}><b className="ct-coin__n bg-pop">{fa(view.gold)}</b></span>}
                {i === (view.gold > 0 ? 1 : 0) && view.silver > 0 && <span className="ct-coin ct-coin--silver" key={view.silver} role="img" aria-label={`${fa(view.silver)} ${tx(terms.silver)}`}><b className="ct-coin__n bg-pop">{fa(view.silver)}</b></span>}
              </button>
            ))}
          </section>
          <section className="ct__market" data-fit-board="" aria-label={tx(terms.merchants)}>
            <span className="ct-deckcard" aria-label={`${tx(terms.merchant)}: ${fa(view.mdeckCount)} در دسته`}><b>{fa(view.mdeckCount)}</b><small><T t={terms.merchant} /></small></span>
            {view.market.map((x, i) => (
              <button key={x.card} type="button" data-flip={`m${x.card}`} data-flip-exit={`seat-${view.current}`} className={['ct-slot', acquire.has(i) ? 'ct-slot--can' : ''].join(' ')} disabled={!acquire.has(i) || busy}
                onClick={() => myCubes && onAction({ type: 'acquire', slot: i, pay: cheapest(myCubes, i) })} aria-label={`${tx(terms.hire)} ${tx(terms.merchant)} ${fa(i + 1)}${i > 0 ? `، ${fa(i)} ${tx(terms.spice)}` : '، رایگان'}`}>
                <MerchantCard id={x.card} />
                {x.cubes.y + x.cubes.r + x.cubes.g + x.cubes.b > 0 && <span className="ct-on"><Cubes bag={x.cubes} size="sm" fid={`mk${x.card}`} from={view.last?.kind === 'acquire' ? `seat-${view.last.seat}` : undefined} /></span>}
                <small className="ct-cost" aria-hidden>{fa(i)}</small>
              </button>
            ))}
          </section>
          </div>
          <aside className="ct__bank" aria-label="ادویه‌ها و سکه‌ها">
            <h3>ادویه‌ها و سکه‌ها</h3>
            <ul>
              {SPICES.map((x) => <li key={x}><img src={ART[x]} alt="" draggable={false} /><span>{tx(SPICE_T[x])}</span></li>)}
              <li><span className="ct-coin ct-coin--gold" aria-hidden="true" /><span>×{fa(view.gold)} <T t={terms.gold} /></span></li>
              <li><span className="ct-coin ct-coin--silver" aria-hidden="true" /><span>×{fa(view.silver)} <T t={terms.silver} /></span></li>
            </ul>
          </aside>
        </div>
      )}

      <ul className="ct__players" aria-label={tx(terms.caravans)}>
        {(view.outcome ? view.outcome.placements.map((x) => x.seat) : view.cubes.map((_, k) => k)).map((s) => (
          <li key={s} data-flip-anchor={`seat-${s}`} className={['ct-pl', view.current === s && !view.outcome ? 'ct-pl--turn' : '', s === mySeat ? 'ct-pl--me' : '', view.outcome?.placements[0]?.seat === s ? 'ct-pl--win' : ''].join(' ')}>
            <div className="ct-pl__head">
              <bdi className="ct-pl__name">{who(s)}</bdi>
              {!framed && <Bump className="ct-pl__score" v={view.scores[s]}>{fa(view.scores[s]!)} امتیاز</Bump>}
            </div>
            <div className="ct-pl__board">
              <div className={framed ? 'ct-pl__card ct-pl__card--mini' : 'ct-pl__card'}>
                <small className="ct-pl__cap"><T t={terms.caravan} /> <Bump className="ct-caravan__n" v={view.cubes[s]!.y + view.cubes[s]!.r + view.cubes[s]!.g + view.cubes[s]!.b}>{fa(view.cubes[s]!.y + view.cubes[s]!.r + view.cubes[s]!.g + view.cubes[s]!.b)}/۱۰</Bump></small>
                {framed && s !== mySeat ? <Cubes bag={view.cubes[s]!} size="sm" fid={`cv${s}`} /> : <Caravan bag={view.cubes[s]!} fid={`cv${s}`} />}
              </div>
              <div className="ct-pl__side">
                <span className="ct-pl__orders" title={tx(terms.deliveredOrders)}><b>{fa(view.won[s]!.length)}</b> <T t={terms.order} /><span className="bgv-sep" /> {fa(view.won[s]!.reduce((a, id) => a + ORDERS[id]!.points, 0))} امتیاز</span>
                <span className="ct-pl__coins">
                  <Bump className="ct-coin ct-coin--gold" v={view.coins[s]!.gold}>{fa(view.coins[s]!.gold)}</Bump><small><T t={terms.gold} /></small>
                  <Bump className="ct-coin ct-coin--silver" v={view.coins[s]!.silver}>{fa(view.coins[s]!.silver)}</Bump><small><T t={terms.silver} /></small>
                </span>
                <span className="ct-pl__cards">{fa(view.hands[s]!.length)} در <T t={terms.hand} /><span className="bgv-sep" /> {fa(view.played[s]!.length)} <T t={terms.played} /></span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {me >= 0 && !view.outcome && (
        <section className="ct__me" aria-label={`${tx(terms.hand)} شما`}>
          <div className="ct__hand" role="group" aria-label={`${tx(terms.cardsEz)} ${tx(terms.hand)}`}>
            {view.hands[me]!.map((id) => (
              <button key={id} type="button" data-flip={`m${id}`} data-flip-from={`seat-${me}`} className={['ct-slot', plays.has(id) ? 'ct-slot--can' : '', pick === id ? 'ct-slot--on' : '', hint?.type === 'play' && hint.card === id ? 'ct-hint' : ''].join(' ')}
                disabled={!plays.has(id) || busy} onClick={() => tapHand(id)} aria-pressed={pick === id}><MerchantCard id={id} /></button>
            ))}
            {view.played[me]!.map((id) => <span key={id} data-flip={`m${id}`} className="ct-slot ct-slot--played"><MerchantCard id={id} /></span>)}
          </div>
          {view.played[me]!.length > 0 && <p className="ct__hint">{fa(view.played[me]!.length)} کارت کم‌رنگ بازی شده‌اند؛ «<T t={terms.rest} />» آن‌ها را برمی‌گرداند</p>}
          {pickM?.kind === 'trade' && (
            <div className="ct__tool">
              <span>چند بار؟</span>
              <button type="button" onClick={() => setTimes(Math.max(1, times - 1))} disabled={times <= 1}>−</button><b>{fa(times)}</b>
              <button type="button" onClick={() => setTimes(Math.min(maxTimes, times + 1))} disabled={times >= maxTimes}>+</button>
              <Button size="sm" disabled={busy} onClick={() => onAction({ type: 'play', card: pick!, times })}><T t={terms.trade} /></Button>
            </div>
          )}
          {pickM?.kind === 'upgrade' && (
            <div className="ct__tool">
              <span><T t={terms.upgrade} /> ({fa(ups.length)} از {fa(pickM.n)}):</span>
              {(['y', 'r', 'g'] as Spice[]).map((x) => (
                <button key={x} type="button" className="ct-cube--btn" title={tx(SPICE_T[x])} aria-label={`${tx(terms.upgrade)} ${tx(SPICE_T[x])}`}
                  disabled={ups.length >= pickM.n || !upgrade(myCubes!, [...ups, x])} onClick={() => setUps([...ups, x])}><img src={ART[x]} alt="" draggable={false} /></button>
              ))}
              {upPreview && <span className="ct__preview">← <Cubes bag={upPreview} size="sm" /></span>}
              <Button size="sm" variant="secondary" onClick={() => setUps([])} disabled={!ups.length}>از نو</Button>
              <Button size="sm" disabled={!ups.length || busy} onClick={() => onAction({ type: 'play', card: pick!, upgrades: ups })}><T t={terms.upgrade} /></Button>
            </div>
          )}
          {view.won[me]!.length > 0 && (
            <div className="ct__won" role="group" aria-label="سفارش‌های تکمیل‌شده">
              <small>سفارش‌های تکمیل‌شده:</small>
              {view.won[me]!.map((id) => <span key={id} className="ct-slot ct-slot--won"><OrderCard id={id} /></span>)}
            </div>
          )}
          <div className="ct__actions">
            {canRest && <DockSlot><Button size="sm" variant="secondary" disabled={busy} className={hint?.type === 'rest' ? 'ct-hint' : ''} onClick={() => onAction({ type: 'rest' })}><T t={terms.rest} /> ({fa(view.played[me]!.length)} <T t={terms.card} /> برمی‌گردد)</Button></DockSlot>}
            {disc && myCubes && <Button size="sm" disabled={busy} onClick={() => onAction({ type: 'discard', cubes: cheapest(myCubes, disc.count) })}><T t={terms.discardV} /> {fa(disc.count)} <T t={terms.spiceEz} /> ارزان</Button>}
          </div>
        </section>
      )}
    </div>
  );
}

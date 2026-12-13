// پایگاه فضایی renderer: a hangar console. Your twelve sector bays sit in a strip (blue station reward on top, the
// red sum of deployed ships below); dice glow on the bays they hit; the shipyard shows three levels of ships with
// cost, sector, blue/red rewards and purchase bonus. Rivals appear as compact strips of their red income per sector.
import './renderer.css';
import ships from './art/ships.webp';
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { BarSlot, Button, HoverLayer, RailSlot, T, tx, useTermsLang, useFlip, useInFrame, usePop, type GameRendererProps, DockSlot } from '@bg/ui';
import back1 from './art/sb-back1.png';
import back50 from './art/sb-back50.png';
import back99 from './art/sb-back99.png';
import die2 from './art/sb-die-2.png';
import die3 from './art/sb-die-3.png';
import die4 from './art/sb-die-4.png';
import die5 from './art/sb-die-5.png';
import die6 from './art/sb-die-6.png';
import { terms } from './terms.ts';
import { GOAL, SHIPS, sectorsFor, type Reward, type SbView, type Ship } from './rules.ts';

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');
const rw = (r: Reward | undefined) => [r?.credits ? `${fa(r.credits)}¢` : '', r?.vp ? `${fa(r.vp)}★` : ''].filter(Boolean).join(' ') || '—';
// Die faces 2 to 6 ship as art; the 1 face has none yet and stays the pip placeholder.
const DIE_ART: Record<number, string> = { 2: die2, 3: die3, 4: die4, 5: die5, 6: die6 };
const DECK_BACK = [back1, back50, back99];
const PIPS: Record<number, number[]> = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };

// Ship paintings are cut from a generated sprite sheet (see DECISIONS.md); picked by cost tier (costs run 0-14).
// Ship pictures are the BGA Space Base client art (see DECISIONS.md): ships.webp holds, per level (rows: starting, 1, 2, 3),
// the ship of the printed card for each sector (columns 1–12), cut without its numbers.
const shipArt = (x: Ship): CSSProperties => ({ backgroundImage: `url(${ships})`, backgroundPosition: `${((x.sector - 1) / 11) * 100}% ${(x.level / 3) * 100}%` });

/** A die; `n` null = the roll is still pending (undo window / server), so it tumbles with no pips. */
export function Die({ n, i = 0 }: { n: number | null; i?: number }) {
  useTermsLang();
  if (n !== null && DIE_ART[n]) return <img className="sb-die-img bg-roll" style={{ ['--i' as string]: i }} src={DIE_ART[n]} alt={`${tx(terms.die)} ${fa(n)}`} draggable={false} />;
  return <span className={`sb-die ${n === null ? 'bg-tumble' : 'bg-roll'}`} style={{ ['--i' as string]: i }} aria-label={n === null ? `${tx(terms.die)} در حال چرخش` : `${tx(terms.die)} ${fa(n)}`}>{Array.from({ length: 9 }, (_, i) => <i key={i} data-pip="" className={n !== null && PIPS[n]!.includes(i) ? 'on' : ''} />)}</span>;
}

type Queued = { type: string; use?: 'separate' | 'sum'; ship?: number };

/** My queued buy applied to the view: only what I already know (the ship, its cost and buy bonus). The shop refill
 *  comes from a hidden deck, so the empty slot stays empty until the server answers. */
function preview(v: SbView, q: Queued | null | undefined, me: number): SbView {
  if (q?.type !== 'buy' || q.ship === undefined || me < 0) return v;
  const x = SHIPS[q.ship]!, i = x.sector - 1;
  return {
    ...v,
    shop: v.shop.map((row) => row.filter((id) => id !== q.ship)),
    boards: v.boards.map((b, s) => (s !== me ? b : {
      ...b, credits: b.credits - x.cost, income: b.income + (x.onBuy?.income ?? 0), vp: b.vp + (x.onBuy?.vp ?? 0),
      station: b.station.map((st, k) => (k === i ? q.ship! : st)), deployed: b.deployed.map((d, k) => (k === i ? [...d, b.station[i]!] : d))
    })),
    last: { seat: me, kind: 'buy', ship: q.ship }
  };
}

function Num({ v, className, children }: { v: number; className: string; children: ReactNode }) {
  const pop = usePop(v);
  return <span className={`${className} ${pop}`} key={v}>{children}</span>;
}

/** P8: hover/focus on a shop ship or bay shows the ship at 200 px in the shared HoverLayer (portal, --z-pop). */
function Peek({ id }: { id: number }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [on, setOn] = useState(false);
  const uid = useId();
  const trigger = (anchor?.closest('button') as HTMLElement | null) ?? anchor?.parentElement ?? null;
  useEffect(() => {
    if (!trigger) return;
    if (!trigger.id) trigger.id = `sb-${uid.replace(/:/g, '')}`;
    const show = () => setOn(true), hide = () => setOn(false);
    const ev: [string, () => void][] = [['mouseenter', show], ['mouseleave', hide], ['focusin', show], ['focusout', hide]];
    ev.forEach(([e, f]) => trigger.addEventListener(e, f));
    return () => ev.forEach(([e, f]) => trigger.removeEventListener(e, f));
  }, [trigger, uid]);
  return <><span ref={setAnchor} hidden /><HoverLayer trigger={trigger} open={on} className="sb sb-peek"><ShipCard id={id} peek={false} /></HoverLayer></>;
}

export function ShipCard({ id, size = 'md', peek = true }: { id: number; size?: 'sm' | 'md'; peek?: boolean }) {
  useTermsLang();
  const x = SHIPS[id]!;
  return (
    <span className={`sb-ship sb-ship--${size} sb-l--${x.level}`} aria-label={`${x.name}، ${tx(terms.sector)} ${fa(x.sector)}${x.cost ? `، ${fa(x.cost)} ${tx(terms.credits)}` : ''}`}>
      <span className="sb-ship__art" style={shipArt(x)} aria-hidden="true" />
      {peek && <Peek id={id} />}
      <b className="sb-ship__sec">{fa(x.sector)}</b>
      {x.cost > 0 && <b className="sb-ship__cost">{fa(x.cost)}</b>}
      <span className="sb-ship__name">{x.name}</span>
      <span className="sb-ship__blue">{rw(x.blue)}</span>
      {size === 'md' && <span className="sb-ship__red">{rw(x.red)}</span>}
      {size === 'md' && x.onBuy && <span className="sb-ship__buy">{tx(terms.buy)}: {[x.onBuy.income ? `+${fa(x.onBuy.income)} ${tx(terms.income)}` : '', x.onBuy.vp ? `${fa(x.onBuy.vp)}★` : ''].filter(Boolean).join(' ')}</span>}
    </span>
  );
}

type Hint = { type: string; use?: string; ship?: number } | null;

export default function SpaceBaseRenderer({ view: served, legalActions, mySeat, seatName, busy, onAction, expected, queued }: GameRendererProps<SbView>) {
  useTermsLang();
  const me = mySeat ?? 0;
  const q = queued as Queued | null | undefined;
  const view = preview(served, q, mySeat ?? -1);
  // My roll in the undo window or sent and unanswered: the dice tumble with no pips until the server rolls.
  const sent = useRef<Queued | null>(null);
  if (q) sent.current = q;
  else if (!busy) sent.current = null;
  const pend = q ?? (busy ? sent.current : null);
  const rolling = pend?.type === 'roll';
  // Ships glide shipyard → the bay of their sector (my queued buy at once), new shop ships drop in from their deck;
  // dice are thrown on the top layer once per roll.
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${view.seq}|${q ? JSON.stringify(q) : ''}|${rolling}`);
  const roll = useRef({ n: 0, phase: view.phase });
  if (view.phase === 'choose' && roll.current.phase !== 'choose') roll.current.n += 1;
  roll.current.phase = view.phase;
  const hint = expected as unknown as Hint;
  const has = (t: string) => legalActions.some((a) => a.type === t);
  const buyable = new Set(legalActions.filter((a) => a.type === 'buy').map((a) => a.ship as number));
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));
  const use = q?.type === 'choose' ? q.use : undefined; // my queued choice lights its bays at once
  const lit = view.dice ? (use ? sectorsFor(view.dice, use) : view.phase === 'choose' ? [...sectorsFor(view.dice, 'separate'), ...sectorsFor(view.dice, 'sum')] : view.last && (view.last.kind === 'sum' || view.last.kind === 'separate') ? sectorsFor(view.dice, view.last.kind) : []) : [];
  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : has('roll') ? { tone: 'mine' as const, text: `${tx(terms.dicePl)} را ${tx(terms.rollYou)}` }
      : has('choose') ? { tone: 'mine' as const, text: `دو ${tx(terms.sector)} جدا یا ${tx(terms.sum)} دو ${tx(terms.die)}؟` }
        : has('pass') ? { tone: 'mine' as const, text: `یک ${tx(terms.ship)} ${tx(terms.buyYou)} یا نوبت را تمام کنید` }
          : { tone: 'wait' as const, text: `نوبت ${seatName(view.current)}` };
  const gain = (s: number) => view.gains.find((g) => g.seat === s);
  const framed = useInFrame() !== null; // the shell draws the seat strip, scores, credits and whose turn

  // A bought ship keeps its motion id (s<id>) from the shop card to its bay, so it glides into its sector; the station
  // it replaces keeps its id too and slides under the bay as a deployed card. Starting ships share ids across boards and
  // never move, so they carry none.
  const flipOf = (st: number) => (SHIPS[st]!.level > 0 ? `s${st}` : undefined);
  const redSum = (ids: number[]) => ids.reduce((acc, id) => ({ credits: (acc.credits ?? 0) + (SHIPS[id]!.red.credits ?? 0), vp: (acc.vp ?? 0) + (SHIPS[id]!.red.vp ?? 0) }), {} as Reward);

  /** The printed player board: twelve sector slots in a row, each holding its station card (blue: paid on your turn)
   *  with deployed cards tucked beneath so only their red strip (paid on rivals' turns) shows. */
  const Bays = ({ seat, compact }: { seat: number; compact?: boolean }) => {
    const b = view.boards[seat]!;
    return (
      <div data-fit-board={compact || seat !== me ? undefined : ''} className={`sb-bays ${compact ? 'sb-bays--compact' : 'sb-bays--board'}`} dir="ltr" role="list" aria-label={`${tx(terms.sectorsPl)} ۱ تا ۱۲`}>
        {b.station.map((st, i) => {
          const x = SHIPS[st]!, dep = b.deployed[i]!;
          const label = `${tx(terms.sector)} ${fa(i + 1)}: ${x.name}، آبی ${rw(x.blue)}${dep.length ? `، ${fa(dep.length)} ${tx(terms.ship)} ${tx(terms.deployed)}، قرمز ${rw(redSum(dep))}` : ''}`;
          return (
            <span key={i} role="listitem" aria-label={label} className={`sb-bay ${lit.includes(i + 1) ? 'sb-bay--lit' : ''}`} data-flip={compact ? flipOf(st) : undefined}>
              <b className="sb-bay__n">{fa(i + 1)}</b>
              {compact ? (
                <>
                  <span className={`sb-bay__blue sb-l--${x.level}`}>{rw(x.blue)}</span>
                  <span className="sb-bay__red" key={dep.length}>{dep.length ? rw(redSum(dep)) : ''}</span>
                </>
              ) : (
                <>
                  <span className={`sb-station sb-l--${x.level}`} data-flip={flipOf(st)}>
                    <Peek id={st} />
                    <span className="sb-station__art" style={shipArt(x)} aria-hidden="true" />
                    <span className="sb-station__name">{x.name}</span>
                    <b className="sb-bay__blue">{rw(x.blue)}</b>
                  </span>
                  <span className="sb-tuck">
                    {dep.map((id, k) => (
                      <span key={`${id}-${k}`} className={`sb-tuck__card sb-l--${SHIPS[id]!.level} ${k === dep.length - 1 ? 'bg-land' : ''}`} data-flip={flipOf(id)}><Peek id={id} />{rw(SHIPS[id]!.red)}</span>
                    ))}
                  </span>
                  <span className="sb-bay__red" key={dep.length}>{dep.length > 1 ? `Σ ${rw(redSum(dep))}` : ''}</span>
                </>
              )}
            </span>
          );
        })}
      </div>
    );
  };

  /** The board's edge tracks: VP track to the goal with its marker, and the credit / income cubes. */
  const Ledger = ({ seat, compact }: { seat: number; compact?: boolean }) => {
    const b = view.boards[seat]!, g = gain(seat);
    return (
      <div className={`sb-ledger ${compact ? 'sb-ledger--compact' : ''}`}>
        <div className="sb-vptrack" role="meter" aria-valuemin={0} aria-valuemax={GOAL} aria-valuenow={Math.min(b.vp, GOAL)} aria-label={tx(terms.vp)}>
          <span className="sb-vptrack__fill" style={{ inlineSize: `${Math.min(b.vp, GOAL) / GOAL * 100}%` }} />
          {!compact && Array.from({ length: GOAL / 5 + 1 }, (_, k) => <i key={k} className="sb-vptrack__tick" style={{ insetInlineStart: `${k * 12.5}%` }}><small>{fa(k * 5)}</small></i>)}
          <span className="sb-vptrack__mark" style={{ insetInlineStart: `${Math.min(b.vp, GOAL) / GOAL * 100}%` }} />
        </div>
        <span className="sb-readouts">
          <Num className="sb-vp" v={b.vp}>★ {compact ? fa(b.vp) : `${fa(b.vp)} از ${fa(GOAL)} ${tx(terms.vp)}`}</Num>
          <Num className="sb-credits" v={b.credits}><i className="sb-cube" aria-hidden="true" />{fa(b.credits)}¢ <T t={terms.credits} /></Num>
          <Num className="sb-income" v={b.income}><i className="sb-cube sb-cube--inc" aria-hidden="true" /><T t={terms.income} /> {fa(b.income)}</Num>
          {g && (g.credits || g.vp) ? <span className="sb-gain">+{rw(g)}</span> : null}
        </span>
      </div>
    );
  };

  const btns = <>
    {has('roll') && <Button size="sm" disabled={busy} className={hint?.type === 'roll' ? 'sb-hint' : ''} onClick={() => onAction({ type: 'roll' })}><T t={terms.rollGer} /> <T t={terms.dicePl} /></Button>}
    {has('choose') && view.dice && <>
      <Button size="sm" variant="secondary" disabled={busy} className={hint?.use === 'separate' ? 'sb-hint' : ''} onClick={() => onAction({ type: 'choose', use: 'separate' })}><T t={terms.sector} /> {fa(view.dice[0])} و {fa(view.dice[1])}</Button>
      <Button size="sm" disabled={busy} className={hint?.use === 'sum' ? 'sb-hint' : ''} onClick={() => onAction({ type: 'choose', use: 'sum' })}><T t={terms.sector} /> {fa(view.dice[0] + view.dice[1])} (<T t={terms.sum} />)</Button>
    </>}
    {has('pass') && <Button size="sm" variant="secondary" disabled={busy} onClick={() => onAction({ type: 'pass' })}>پایان نوبت بدون <T t={terms.buy} /></Button>}
  </>;

  return (
    <div className="sb" ref={root} data-seq={view.seq} data-phase={view.phase}>
      {framed && <RailSlot>{status && <p><b>{status.text}</b></p>}<p>{`${tx(terms.die)} ${tx(terms.rollYou)} و ${tx(terms.sectorPl)} را ${tx(terms.activate)}؛ آبی در نوبت شما و قرمز در نوبت رقیبان پرداخت می‌شود. اول به ${fa(GOAL)} ${tx(terms.vp)} برسد می‌برد.`}</p></RailSlot>}
      {!framed && (status || has('roll') || has('choose') || has('pass')) && <BarSlot><div className="sb-barwrap">
        {status && <span className="sb-barwrap__text" data-clip-ok title={status.text}>{status.text}</span>}
        {btns}
      </div></BarSlot>}

      {!framed && <ul className="sb-rivals" aria-label="بازیکنان">
        {view.boards.map((b, k) => (k === me ? null : (
          <li key={k} className={`sb-rival sb-me sb-board ${k === view.current && !view.outcome ? 'sb-me--now' : ''}`}>
            <div className="sb-me__head"><bdi>{who(k)}</bdi></div>
            <Ledger seat={k} />
            <Bays seat={k} />
          </li>
        )))}
      </ul>}

      <section className="sb-console" aria-label={tx(terms.dicePl)}>
        {rolling ? <span className="sb-dice" key="pending"><Die n={null} /><Die n={null} i={1} /></span>
          : view.dice ? <span className="sb-dice" key={roll.current.n}><Die n={view.dice[0]} /><Die n={view.dice[1]} i={1} /></span> : <small>هنوز <T t={terms.diceOne} /> ریخته نشده</small>}
        {framed && <DockSlot>{btns}</DockSlot>}
      </section>

      <section className="sb-yard" aria-label={`${tx(terms.yard)} ${tx(terms.ship)}`}>
        {view.shop.map((row, l) => (
          <div key={l} className="sb-yard__row">
            <span className="sb-yard__lvl" data-flip-anchor={`deck-${l}`} role="img" aria-label={`${tx(terms.deckEz)} ${['سبک', 'میانه', 'سنگین'][l]}، ${fa(view.deckCounts[l]!)} ${tx(terms.ship)}`}><img src={DECK_BACK[l]} alt="" draggable={false} /><b>{fa(view.deckCounts[l]!)}</b></span>
            {row.map((id) => {
              const can = buyable.has(id);
              return <button key={id} type="button" data-flip={`s${id}`} data-flip-from={`deck-${l}`} disabled={busy || !can} onClick={() => onAction({ type: 'buy', ship: id })}
                className={['sb-pick', can ? 'sb-pick--can' : '', hint?.ship === id ? 'sb-hint' : ''].join(' ')}><ShipCard id={id} /></button>;
            })}
          </div>
        ))}
      </section>

      <section className={`sb-me sb-board ${view.current === me && !view.outcome ? 'sb-me--now' : ''}`} aria-label="پایگاه شما">
        {!framed && <div className="sb-me__head">
          <bdi>{who(me)}</bdi>
          <small>آبی: در نوبت شما<span className="bgv-sep" />قرمز: در نوبت رقیبان</small>
        </div>}
        {!framed && <Ledger seat={me} />}
        <Bays seat={me} />
      </section>
    </div>
  );
}

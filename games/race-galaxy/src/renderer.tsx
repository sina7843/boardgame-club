// رقابت کهکشانی renderer: a star-chart command deck. Five phase tiles for the secret choice, a phase track showing
// what runs this round, empire rows of planet cards (glowing dots for goods) and developments, and your hand where
// you pick a card to place and then the cards that pay for it.
import './renderer.css';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { BarSlot, Button, DockSlot, HoverLayer, RailSlot, T, tx, type Term, useTermsLang, useFlip, useInFrame, usePop, type GameRendererProps } from '@bg/ui';
import ph0 from './art/rg-ph0.png';
import faceAsteroid from './art/rg-c42.png';
import ph1 from './art/rg-ph1.png';
import ph2 from './art/rg-ph2.png';
import ph3 from './art/rg-ph3.png';
import ph4 from './art/rg-ph4.png';
import goodN from './art/good-n.webp';
import goodR from './art/good-r.webp';
import goodG from './art/good-g.webp';
import goodA from './art/good-a.webp';
import { terms } from './terms.ts';
import { CARDS, PHASES, type Good, type Phase, type RgView } from './rules.ts';

// Goods paintings are cut from a generated sprite sheet (see DECISIONS.md).
const GOOD_ART: Record<Good, string> = { n: goodN, r: goodR, g: goodG, a: goodA };

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');
const PHASE_T: Record<Phase, Term> = { explore: terms.explore, develop: terms.develop, settle: terms.settle, consume: terms.consume, produce: terms.produce };
export const phaseName = (p: Phase) => tx(PHASE_T[p]);
const phaseDesc = (p: Phase): string => ({
  explore: `دو ${tx(terms.card)} ${tx(terms.draw)}، یکی ${tx(terms.keepImp)} (${tx(terms.chooser)}: چهار)`, develop: `یک ${tx(terms.development)} ${tx(terms.placeImp)} (${tx(terms.chooser)}: ۱ ارزان‌تر)`,
  settle: `یک ${tx(terms.world)} ${tx(terms.placeImp)} (${tx(terms.chooser)}: یک ${tx(terms.card)} ${tx(terms.bonus)})`, consume: `${tx(terms.goodsPl)} ${tx(terms.vp)} می‌شوند (${tx(terms.chooser)}: دو برابر)`,
  produce: `${tx(terms.world)}‌های ${tx(terms.production)} کالا می‌گیرند (${tx(terms.chooser)}: ${tx(terms.windfall)}‌ها هم)`
} as Record<Phase, string>)[p];
const PHASE_ART: Record<Phase, string> = { explore: ph0, develop: ph1, settle: ph2, consume: ph3, produce: ph4 };
const powerName = (k: string): string => ({ devCost: `${tx(terms.develop)} −۱`, settleCost: `${tx(terms.settle)} −۱`, military: tx(terms.military), explore: `${tx(terms.explore)} +۱`, consume: `${tx(terms.consume)} +۱` } as Record<string, string>)[k]!;

// Printed BGA faces (art/rg-c*.png) only where the engine card is that card (same name, cost, kind, good and VP);
// every other engine card is invented (RULES S3/E2) and stays a labelled text card.
const PRINTED: Record<string, string> = { 'کمربند سیارکی': faceAsteroid };

/** P5: hover/focus on the card (or the button holding it) shows it at 300 px in the shared HoverLayer (portal, --z-pop). */
function Peek({ id, good }: { id: number; good?: boolean }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [on, setOn] = useState(false);
  const uid = useId();
  const trigger = (anchor?.closest('button') as HTMLElement | null) ?? anchor?.parentElement ?? null;
  useEffect(() => {
    if (!trigger) return;
    if (!trigger.id) trigger.id = `rg-${uid.replace(/:/g, '')}`;
    const show = () => setOn(true), hide = () => setOn(false);
    const ev: [string, () => void][] = [['mouseenter', show], ['mouseleave', hide], ['focusin', show], ['focusout', hide]];
    ev.forEach(([e, f]) => trigger.addEventListener(e, f));
    return () => ev.forEach(([e, f]) => trigger.removeEventListener(e, f));
  }, [trigger, uid]);
  return <><span ref={setAnchor} hidden /><HoverLayer trigger={trigger} open={on} className="rg-peek"><GalaxyCard id={id} good={good} peek={false} /></HoverLayer></>;
}

export function GalaxyCard({ id, good, size = 'md', peek = true }: { id: number; good?: boolean; size?: 'sm' | 'md'; peek?: boolean }) {
  useTermsLang();
  const c = CARDS[id]!;
  const face = PRINTED[c.name];
  if (face) return <span className={`rg-card rg-card--${size} rg-card--face`} aria-label={`${c.name}، ${tx(terms.cost)} ${fa(c.cost)}، ${fa(c.vp)} ${tx(terms.vp)}${good ? `، دارای ${tx(terms.goods)}` : ''}`}><img src={face} alt="" draggable={false} />{good && c.good && <img className="rg-good bg-land" src={GOOD_ART[c.good]} alt="" />}{peek && <Peek id={id} good={good} />}</span>;
  const tag = c.type === 'dev' ? (c.power ? `${powerName(c.power)}${c.mil ? ` +${fa(c.mil)}` : ''}` : tx(terms.development)) : c.kind === 'mil' ? `${tx(terms.military)} ${fa(c.cost)}` : c.kind === 'wind' ? tx(terms.windfall) : tx(terms.production);
  return (
    <span className={`rg-card rg-card--${size} ${c.type === 'dev' ? 'rg-dev' : `rg-w--${c.good} rg-k--${c.kind}`}`} aria-label={`${c.name}، ${tag}، ${tx(terms.cost)} ${fa(c.cost)}، ${fa(c.vp)} ${tx(terms.vp)}${good ? `، دارای ${tx(terms.goods)}` : ''}`}>
      <span className="rg-card__orb" aria-hidden>{c.type === 'dev' ? '⬢' : ''}{good && c.good && <img className="rg-good bg-land" src={GOOD_ART[c.good]} alt="" />}</span>
      {size === 'md' && c.good && <img className="rg-card__gt" src={GOOD_ART[c.good]} alt="" aria-hidden="true" />}
      <span className="rg-card__name">{c.name}</span>
      {size === 'md' && <small className="rg-card__tag">{tag}</small>}
      <b className="rg-card__cost">{fa(c.cost)}</b>
      <b className="rg-card__vp">{fa(c.vp)}★</b>
      {peek && <Peek id={id} good={good} />}
    </span>
  );
}

type Hint = { type: string; phase?: string; card?: number; pay?: number[] } | null;
type Queued = { type: string; phase?: Phase; card?: number; pay?: number[] };

/** My queued keep / place applied at once with what I already hold (no hidden draws, e.g. the settle bonus card). */
function preview(v: RgView, q: Queued | null | undefined, me: number): RgView {
  if (!q || me < 0 || !v.hand || q.card === undefined || q.card < 0) return v;
  const card = q.card;
  if (q.type === 'keep') return { ...v, drawn: null, hand: [...v.hand, card], empires: v.empires.map((e, k) => (k === me ? { ...e, hand: e.hand + 1 } : e)) };
  if (q.type !== 'place') return v;
  const pay = q.pay ?? [];
  const hand = v.hand.filter((c, i) => c !== card && !pay.includes(i));
  return {
    ...v, hand,
    empires: v.empires.map((e, k) => (k !== me ? e : { ...e, hand: hand.length, tableau: [...e.tableau, card], goods: CARDS[card]!.kind === 'wind' ? [...e.goods, card] : e.goods }))
  };
}

function Num({ v, className, children }: { v: number; className?: string; children: ReactNode }) {
  const pop = usePop(v);
  return <b key={v} className={`${className ?? ''} ${pop}`}>{children}</b>;
}

export default function RaceGalaxyRenderer({ view: served, legalActions, mySeat, seatName, busy, onAction, expected, queued }: GameRendererProps<RgView>) {
  useTermsLang();
  const me = mySeat ?? 0;
  const q = queued as Queued | null | undefined;
  const view = preview(served, q, mySeat ?? -1);
  const picked = q?.type === 'choose' ? q.phase : null; // my queued secret choice lights its tile at once
  // Cards glide deck → drawn → hand → tableau (my queued keep/place at once; undo glides them back); cards that leave
  // to the discard (unkept draws, payment) drop away; chosen phase tiles flip face-up when revealed; goods land.
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${view.seq}|${q ? JSON.stringify(q) : ''}`);
  const hint = expected as unknown as Hint;
  const [sel, setSel] = useState<number | null>(null);
  const [pay, setPay] = useState<number[]>([]);
  useEffect(() => { setSel(null); setPay([]); }, [view.seq]);
  useEffect(() => { if (hint?.type === 'place' && hint.card !== undefined && hint.card >= 0) { setSel(hint.card); setPay(hint.pay ?? []); } }, [hint?.type, hint?.card]); // eslint-disable-line react-hooks/exhaustive-deps
  const choosing = legalActions.some((a) => a.type === 'choose');
  const keeps = legalActions.filter((a) => a.type === 'keep').map((a) => a.card as number);
  const places = legalActions.filter((a) => a.type === 'place' && (a.card as number) >= 0) as unknown as { card: number; price: number }[];
  const placing = legalActions.some((a) => a.type === 'place');
  const price = places.find((x) => x.card === sel)?.price ?? 0;
  const hand = view.hand ?? [];
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));
  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : choosing ? { tone: 'mine' as const, text: `پنهانی یک ${tx(terms.phase)} انتخاب کنید` }
      : keeps.length ? { tone: 'mine' as const, text: `یکی از ${tx(terms.drawnCards)} را ${tx(terms.keepYou)}` }
        : placing ? { tone: 'mine' as const, text: sel === null ? `${tx(terms.cardOne)} برای ${phaseName(view.stage as Phase)} انتخاب کنید یا ${tx(terms.skipYou)}` : `${fa(price)} ${tx(terms.card)} برای ${tx(terms.pay)} انتخاب کنید` }
          : { tone: 'wait' as const, text: view.stage === 'select' ? 'منتظر انتخاب دیگران…' : `منتظر بقیه در ${tx(terms.phaseEz)} ${phaseName(view.stage as Phase)}` };
  const framed = useInFrame() !== null; // the shell draws the seat strip, scores and whose turn
  const chosenNow = view.stage !== 'select' ? new Set(view.chosen.flat()) : new Set<Phase>();

  const placeBtns = <>
    {sel !== null && <Button size="sm" disabled={busy || pay.length !== price} className={hint?.type === 'place' && (hint.card ?? -1) >= 0 ? 'rg-hint' : ''} onClick={() => onAction({ type: 'place', card: sel, pay })}><T t={terms.placeGer} /> {CARDS[sel]!.name} ({fa(pay.length)}/{fa(price)})</Button>}
    <Button size="sm" variant="secondary" disabled={busy} onClick={() => onAction({ type: 'place', card: -1, pay: [] })}><T t={terms.skip} /></Button>
  </>;

  return (
    <div className={framed ? 'rg rg--framed' : 'rg'} ref={root} data-seq={view.seq} data-stage={view.stage}>
      {framed && <RailSlot>{status && <p><b>{status.text}</b></p>}<p>{`هر نفر پنهانی یک ${tx(terms.phase)} انتخاب می‌کند؛ ${tx(terms.phasePlEz)} انتخاب‌شده برای همه اجرا می‌شود و ${tx(terms.chooser)} ${tx(terms.vp)} ویژه می‌گیرد. ${tx(terms.hand)} بیش از ۱۰ ${tx(terms.card)} در پایان ${tx(terms.round)} کم می‌شود.`}</p></RailSlot>}
      {!framed && (status || (placing && !view.outcome)) && <BarSlot><div className="rg-barwrap">
        {status && <span className="rg-barwrap__text" data-clip-ok title={status.text}>{status.text}</span>}
        {placing && !view.outcome && placeBtns}
      </div></BarSlot>}
      <p className={framed ? 'visually-hidden' : 'rg-info'} data-flip-anchor="deck"><T t={terms.round} /> {fa(view.round)}<span className="bgv-sep" /><T t={terms.vpBank} /> <Num v={view.pool}>{fa(view.pool)}</Num><span className="bgv-sep" /><T t={terms.deck} /> <Num v={view.deckCount}>{fa(view.deckCount)}</Num></p>

      <section className="rg-phases" aria-label={tx(terms.phasePl)}>
        {PHASES.map((ph) => {
          const active = view.stage === ph;
          const on = chosenNow.has(ph);
          const mine = view.myChoice === ph;
          return choosing ? (
            <button key={ph} type="button" disabled={busy} onClick={() => onAction({ type: 'choose', phase: ph })} aria-pressed={picked === ph} className={`rg-phase is-can ${hint?.phase === ph ? 'rg-hint' : ''} ${picked === ph ? 'is-mine' : ''}`}>
              <img className="rg-phase__ic" src={PHASE_ART[ph]} alt="" draggable={false} /><span><T t={PHASE_T[ph]} /></span><small>{phaseDesc(ph)}</small>
            </button>
          ) : (
            <span key={`${ph}${on}`} className={['rg-phase', on ? 'is-on bg-flip-in' : 'is-off', active ? 'is-active' : '', mine ? 'is-mine' : ''].join(' ')}>
              <img className="rg-phase__ic" src={PHASE_ART[ph]} alt="" draggable={false} /><span><T t={PHASE_T[ph]} /></span>
              {view.stage !== 'select' && <small>{view.chosen.map((c, k) => (c.includes(ph) ? who(k) : null)).filter(Boolean).join('، ') || '—'}</small>}
            </span>
          );
        })}
      </section>
      {/* Reference §1: the pile and VP-pool chips under the phase cards. */}
      {framed && <p className="rg-chips"><span className="rg-chip"><T t={terms.deck} />: <Num v={view.deckCount}>{fa(view.deckCount)}</Num></span><span className="rg-chip"><T t={terms.discard} />: <Num v={view.discardCount}>{fa(view.discardCount)}</Num></span><span className="rg-chip"><T t={terms.vpPool} />: <Num v={view.pool}>{fa(view.pool)}</Num></span></p>}

      {keeps.length > 0 && view.drawn && (
        <section className="rg-drawn" aria-label={tx(terms.drawnCards)}>
          {view.drawn.map((id) => <button key={id} type="button" data-flip={`g${id}`} data-flip-from="deck" data-flip-exit="drop" className="rg-pick is-can" disabled={busy} onClick={() => onAction({ type: 'keep', card: id })}><GalaxyCard id={id} /></button>)}
        </section>
      )}

      {view.hand && !view.outcome && (
        <section className="rg-hand" aria-label={tx(terms.handYou)}>
          <div className="rg-row">
            {hand.map((id, i) => {
              const placeable = places.some((x) => x.card === id);
              const isSel = sel === id;
              const isPay = pay.includes(i);
              const click = () => {
                if (!placing) return;
                if (sel === null || (isSel && !pay.length)) { if (placeable) setSel(isSel ? null : id); return; }
                if (isSel) return;
                setPay(isPay ? pay.filter((x) => x !== i) : pay.length < price ? [...pay, i] : pay);
              };
              return (
                <button key={id} type="button" data-flip={`g${id}`} data-flip-from="deck" data-flip-exit="drop" disabled={busy || !placing || (sel === null && !placeable)} onClick={click} aria-pressed={isSel || isPay}
                  className={['rg-pick', placeable && sel === null ? 'is-can' : '', isSel ? 'is-sel' : '', isPay ? 'is-pay' : ''].join(' ')}><GalaxyCard id={id} /></button>
              );
            })}
            {!hand.length && <small><T t={terms.handYour} /> خالی است</small>}
          </div>
          {placing && framed && <div className="rg-bar"><DockSlot>{placeBtns}</DockSlot></div>}
        </section>
      )}

      <ul className="rg-empires" aria-label={tx(terms.empires)}>
        {[...view.empires.keys()].sort((a, b) => (b === me ? 1 : 0) - (a === me ? 1 : 0)).map((k) => { const e = view.empires[k]!; return (
          <li key={k} data-flip-anchor={`seat-${k}`} data-fit-board={k === me ? '' : undefined} className={['rg-empire', k === me ? 'is-me' : '', (view.stage === 'select' ? !e.chose : !e.done) && !view.outcome ? 'is-waiting' : ''].join(' ')}>
            <div className="rg-empire__head">
              <bdi>{who(k)}</bdi><Num className="rg-vp" v={e.vp}>{fa(e.vp)}★</Num>
              <small>{fa(e.tableau.length)}/۱۲ <T t={terms.card} /><span className="bgv-sep" /><T t={terms.military} /> {fa(e.military)}<span className="bgv-sep" />{fa(e.chips)} <T t={terms.chip} /><span className="bgv-sep" /><T t={terms.hand} /> {fa(e.hand)}</small>
            </div>
            <div className="rg-row">{e.tableau.map((id) => <span key={id} className="rg-fly" data-flip={`g${id}`} data-flip-from={`seat-${k}`}><GalaxyCard id={id} size="sm" good={e.goods.includes(id)} /></span>)}</div>
          </li>
        ); })}
      </ul>
    </div>
  );
}

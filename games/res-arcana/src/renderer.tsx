// آرکانا renderer: an alchemist's table. Essences are the BGA essence tokens (fire, life, calm, death, gold) with counts; cards
// are vellum plates showing cost gems, what they collect each round and their power (pay → gain, ★ for points).
// Places of power and monuments wait on a velvet shelf; your mage and artifacts sit in front of you.
import './renderer.css';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { BarSlot, Button, HoverLayer, RailSlot, T, tx, type Term, useTermsLang, useFlip, useInFrame, usePop, type GameRendererProps, DockSlot } from '@bg/ui';
import artE from './art/ra-ess-elan.png';
import artL from './art/ra-ess-life.png';
import artC from './art/ra-ess-calm.png';
import artD from './art/ra-ess-death.png';
import artG from './art/ra-ess-gold.png';
import { terms } from './terms.ts';
import { CARDS, ESS, vpOf, type Ess, type Pile, type RaView } from './rules.ts';

// Painted crystals cut from a generated sheet (see DECISIONS.md), shown as round essence icons.
const art = (k: Ess) => ({ backgroundImage: `url(${{ e: artE, l: artL, c: artC, d: artD, g: artG }[k]})` });
const ESS_T: Record<Ess, Term> = { e: terms.elan, l: terms.life, c: terms.calm, d: terms.death, g: terms.gold };
const essName = (k: Ess) => tx(ESS_T[k]);
const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');
/** `pop` bumps a gem whose count changed (use for a player's essence pool, not for printed card costs). */
export function Gems({ pile, empty, pop }: { pile: Pile; empty?: string; pop?: boolean }) {
  useTermsLang();
  const items = ESS.flatMap((k) => (pile[k] ? [<span key={pop ? `${k}${pile[k]}` : k} className={pop ? 'ra-gem bg-pop' : 'ra-gem'} style={art(k)} aria-label={`${fa(pile[k]!)} ${essName(k)}`}>{fa(pile[k]!)}</span>] : []));
  return items.length ? <span className="ra-gems">{items}</span> : <small className="ra-none">{empty ?? '—'}</small>;
}

/** P5: hover/focus on the plate (or the button holding it) shows it at 330 px in the shared HoverLayer (portal, --z-pop). */
function Peek({ id }: { id: number }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [on, setOn] = useState(false);
  const uid = useId();
  const trigger = (anchor?.closest('button') as HTMLElement | null) ?? anchor?.parentElement ?? null;
  useEffect(() => {
    if (!trigger) return;
    if (!trigger.id) trigger.id = `ra-${uid.replace(/:/g, '')}`;
    const show = () => setOn(true), hide = () => setOn(false);
    const ev: [string, () => void][] = [['mouseenter', show], ['mouseleave', hide], ['focusin', show], ['focusout', hide]];
    ev.forEach(([e, f]) => trigger.addEventListener(e, f));
    return () => ev.forEach(([e, f]) => trigger.removeEventListener(e, f));
  }, [trigger, uid]);
  return <><span ref={setAnchor} hidden /><HoverLayer trigger={trigger} open={on} className="ra-peek"><ArcCard id={id} peek={false} /></HoverLayer></>;
}

export function ArcCard({ id, size = 'md', peek = true }: { id: number; size?: 'sm' | 'md'; peek?: boolean }) {
  useTermsLang();
  const c = CARDS[id]!;
  return (
    <span className={`ra-card ra-card--${size} ra-k--${c.kind}`} aria-label={c.name}>
      {peek && <Peek id={id} />}
      <span className="ra-card__name">{c.name}</span>
      {c.vp > 0 && <b className="ra-card__vp">{fa(c.vp)}★</b>}
      {size === 'md' && c.kind !== 'mage' && <span className="ra-card__row"><small><T t={terms.cost} /></small><Gems pile={c.cost} empty={tx(terms.free)} /></span>}
      {Object.keys(c.collect).length > 0 && <span className="ra-card__row"><small><T t={terms.collect} /></small><Gems pile={c.collect} /></span>}
      {c.power && <span className="ra-card__row ra-card__pw"><small><T t={terms.power} /></small><Gems pile={c.power.pay} empty="·" /><i>←</i><Gems pile={c.power.gain} empty="" />{c.power.vp ? <b>{fa(c.power.vp)}★</b> : null}</span>}
    </span>
  );
}

type Hint = { type: string; card?: number } | null;
type Queued = { type: string; card?: number; gain?: Ess };

/** My queued play / buy / discard / tap applied at once: every cost and gain is printed on the card. A pass draws a
 *  hidden card and a bought monument is replaced from a hidden deck, so those wait for the server. */
function preview(v: RaView, q: Queued | null | undefined, me: number): RaView {
  if (!q || me < 0 || q.card === undefined || !v.hand) return v;
  const id = q.card, c = CARDS[id]!, m = v.mages[me]!;
  const ess = { ...m.ess };
  const sub = (p: Pile) => ESS.forEach((k) => { ess[k] -= p[k] ?? 0; });
  let { table, vpTokens } = m, { hand, tapped, places, monuments } = v;
  if (q.type === 'play' || q.type === 'buy') {
    sub(c.cost); table = [...table, id]; hand = hand.filter((x) => x !== id);
    places = places.filter((x) => x !== id); monuments = monuments.filter((x) => x !== id);
  } else if (q.type === 'discard' && q.gain) {
    hand = hand.filter((x) => x !== id); ess[q.gain] += q.gain === 'g' ? 1 : 2;
  } else if (q.type === 'tap' && c.power) {
    sub(c.power.pay); ESS.forEach((k) => { ess[k] += c.power!.gain[k] ?? 0; });
    vpTokens += c.power.vp ?? 0; tapped = [...tapped, id];
  } else return v;
  return { ...v, hand, tapped, places, monuments, last: { seat: me, kind: q.type, card: id }, mages: v.mages.map((x, k) => (k !== me ? x : { ...x, ess, table, vpTokens, hand: hand.length, vp: vpOf({ table, vpTokens }) })) };
}

function Num({ v, className, children }: { v: number; className: string; children: ReactNode }) {
  const pop = usePop(v);
  return <b key={v} className={`${className} ${pop}`}>{children}</b>;
}

export default function ResArcanaRenderer({ view: served, legalActions, mySeat, seatName, busy, onAction, expected, queued }: GameRendererProps<RaView>) {
  useTermsLang();
  const me = mySeat ?? 0;
  const q = queued as Queued | null | undefined;
  const view = preview(served, q, mySeat ?? -1);
  // Cards glide shelf → table, hand → table, deck → hand (my queued move at once; undo glides it back); a discarded
  // card drops away; essences from a tapped card fly into its owner's pool.
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${view.seq}|${q ? JSON.stringify(q) : ''}`);
  const burst = (k: number) => {
    const l = view.last;
    const gain = l && l.seat === k && l.kind === 'tap' && l.card !== undefined ? CARDS[l.card]!.power?.gain : undefined;
    if (!l || !gain) return null;
    // Keyed by the tapped card (not seq), so my previewed tap does not burst a second time when the server confirms it.
    return ESS.flatMap((e) => Array.from({ length: gain[e] ?? 0 }, (_, i) => (
      <span key={`${e}${i}`} className="ra-gem" style={art(e)} aria-hidden="true" data-flip={`gain-${l.card}-${e}${i}`} data-flip-from={`c${l.card}`} />)));
  };
  // While my own move is queued or in flight the served legal actions and hint are stale: not my turn until the result.
  const hint = (q ? null : expected) as unknown as Hint;
  const can = (t: string, card: number) => !q && legalActions.some((a) => a.type === t && a.card === card);
  const myTurn = !q && legalActions.some((a) => a.type === 'pass');
  const [dropping, setDropping] = useState<number | null>(null);
  useEffect(() => { setDropping(null); }, [view.seq]);
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));
  const mine = view.mages[me]!;
  const framed = useInFrame() !== null; // the shell draws the seat strip, scores and whose turn
  const status = view.outcome ? null
    : myTurn ? { tone: 'mine' as const, text: dropping !== null ? `کدام ${tx(terms.essence)} را می‌خواهید؟` : `یک کار انجام دهید یا ${tx(terms.passYou)}` }
      : { tone: 'wait' as const, text: `نوبت ${seatName(view.current)}` };

  const passBtn = <Button size="sm" variant="secondary" disabled={busy} className={hint?.type === 'pass' ? 'ra-hint' : ''} onClick={() => onAction({ type: 'pass' })}>{`${tx(terms.pass)} (یک ${tx(terms.card)} ${tx(terms.drawYou)})`}</Button>;

  return (
    <div className={framed ? 'ra ra--framed' : 'ra'} ref={root} data-seq={view.seq}>
      {framed && <RailSlot>{status && <p><b>{status.text}</b></p>}<p>هر نوبت یک کار: <T t={terms.playGer} /> <T t={terms.card} />، <T t={terms.buyGer} /> <T t={terms.placeOfPower} /> یا <T t={terms.monument} />، <T t={terms.tap} /> <T t={terms.power} />، یا <T t={terms.discard} /> <T t={terms.card} /> برای <T t={terms.essence} />. با «<T t={terms.pass} />» از این <T t={terms.round} /> بیرون می‌روید. اول به ۱۰ <T t={terms.vp} /> برسد می‌برد.</p></RailSlot>}
      {!framed && (status || myTurn) && <BarSlot><div className="ra-barwrap">
        {status && <span className="ra-barwrap__text" data-clip-ok title={status.text}>{status.text}</span>}
        {myTurn && passBtn}
      </div></BarSlot>}
      {!framed && <p className="ra-round"><T t={terms.round} /> {fa(view.round)}</p>}

      <ul className="ra-rivals" aria-label={tx(terms.mages)}>
        {view.mages.map((g, k) => (k === me ? null : (
          <li key={k} data-flip-anchor={`seat-${k}`} className={['ra-rival', k === view.current && !view.outcome ? 'is-now' : '', g.passed ? 'is-passed' : ''].join(' ')}>
            <div className="ra-rival__head"><bdi>{who(k)}</bdi><Num className="ra-vp" v={g.vp}>{fa(g.vp)}★</Num><Gems pile={g.ess} empty={tx(terms.noEssence)} pop />{burst(k)}<small>{g.passed ? tx(terms.passed) : `${fa(g.hand)} ${tx(terms.card)}`}</small></div>
            <div className="ra-row">{g.table.map((id) => <span key={id} data-flip={`a${id}`} data-flip-from={`seat-${k}`} data-flip-anchor={`c${id}`} className={view.tapped.includes(id) ? 'is-tapped' : ''}><ArcCard id={id} /></span>)}</div>
          </li>
        )))}
      </ul>

      <section className="ra-shelf" aria-label={`${tx(terms.placesOfPower)} و ${tx(terms.monuments)}`}>
        <h3 className="ra-label"><T t={terms.placesOfPower} /> و <T t={terms.monuments} /></h3>
        {[...view.places, ...view.monuments].map((id) => {
          const ok = can('buy', id);
          return (
            <button key={id} type="button" data-flip={`a${id}`} disabled={busy || !ok} onClick={() => onAction({ type: 'buy', card: id })}
              className={['ra-pick', ok ? 'is-can' : '', hint?.type === 'buy' && hint.card === id ? 'ra-hint' : ''].join(' ')}><ArcCard id={id} /></button>
          );
        })}
        <small className="ra-shelf__left"><T t={terms.monumentsOf} /> دیگر: {fa(view.monumentsLeft)}</small>
      </section>

      <section data-flip-anchor={`seat-${me}`} className={`ra-me ${myTurn ? 'is-now' : ''}`} aria-label={tx(terms.table)}>
        <h3 className="ra-label"><T t={terms.table} /></h3>
        <div className={framed ? 'ra-me__head ra-me__head--framed' : 'ra-me__head'}><bdi>{who(me)}</bdi><Num className="ra-vp ra-vp--lg" v={mine.vp}>{fa(mine.vp)} از ۱۰ ★</Num><Gems pile={mine.ess} empty={tx(terms.noEssence)} pop />{burst(me)}</div>
        <div className="ra-row">
          {mine.table.map((id) => {
            const ok = can('tap', id);
            return (
              <span key={id} data-flip={`a${id}`} data-flip-from={`seat-${me}`} data-flip-anchor={`c${id}`} className={`ra-slot ${view.tapped.includes(id) ? 'is-tapped' : ''}`}>
                <ArcCard id={id} />
                {CARDS[id]!.power && <button type="button" className={`ra-mini ${hint?.type === 'tap' && hint.card === id ? 'ra-hint' : ''}`} disabled={busy || !ok} onClick={() => onAction({ type: 'tap', card: id })}>{view.tapped.includes(id) ? tx(terms.tapped) : tx(terms.tap)}</button>}
              </span>
            );
          })}
        </div>
        {view.hand && !view.outcome && (
          <div data-fit-board="" className="ra-hand" aria-label={tx(terms.hand)}>
            {view.hand.map((id) => (
              <span key={id} data-flip={`a${id}`} data-flip-from={`seat-${me}`} data-flip-exit="drop" className="ra-slot">
                <ArcCard id={id} />
                <span className="ra-slot__acts">
                  <button type="button" className={`ra-mini ${hint?.type === 'play' && hint.card === id ? 'ra-hint' : ''}`} disabled={busy || !can('play', id)} onClick={() => onAction({ type: 'play', card: id })}><T t={terms.play} /></button>
                  <button type="button" className="ra-mini" disabled={busy || !can('discard', id)} aria-pressed={dropping === id} onClick={() => setDropping(dropping === id ? null : id)}><T t={terms.discard} /></button>
                </span>
                {dropping === id && (
                  <span className="ra-drop">
                    {ESS.map((k: Ess) => <button key={k} type="button" className="ra-gem" style={art(k)} disabled={busy} aria-label={k === 'g' ? `۱ ${essName(k)}` : `۲ ${essName(k)}`} onClick={() => onAction({ type: 'discard', card: id, gain: k })}>{k === 'g' ? '۱' : '۲'}</button>)}
                  </span>
                )}
              </span>
            ))}
          </div>
        )}
        {myTurn && framed && <DockSlot>{passBtn}</DockSlot>}
      </section>
    </div>
  );
}

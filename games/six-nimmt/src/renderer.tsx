// گاو شش renderer: four rows of numbered cards (bull heads show the penalty), a fan of your cards to tap, the
// revealed choices in order, and rows that become buttons when you must take one.
import './renderer.css';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { BarSlot, HoverLayer, T, TurnIndicator, tx, useFlip, useTermsLang, type GameRendererProps } from '@bg/ui';
import { terms } from './terms.ts';
import { FACE, LAST_SLOT, ROW_INDICATOR, ROW_SLOT } from './art.ts';
import bull from './art/bull.webp';
import cardsArt from './art/cards.webp';
import { bullheads, type SixNimmtView } from './rules.ts';

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');
const tier = (c: number) => ({ 1: 't1', 2: 't2', 3: 't3', 5: 't5', 7: 't7' }[bullheads(c)] ?? 't1');

// Bull head art is cut from a generated sprite sheet (see DECISIONS.md).
function Bull() {
  return <img src={bull} className="sn-bull" alt="" aria-hidden="true" draggable={false} />;
}

/** cards.webp (BGA 6 nimmt! client art): 10 × 11 cells, card n at cell n − 1; the printed number and heads replace ours. */
const cardArt = (c: number) => ({ backgroundImage: `url(${cardsArt})`, backgroundPosition: `${(((c - 1) % 10) / 9) * 100}% ${(Math.floor((c - 1) / 10) / 10) * 100}%` });

/** P6: hover/focus preview at 300 px. Trigger = the button the card sits in, else its parent; the layer is the shared HoverLayer (portal, --z-pop). */
function Peek({ c }: { c: number }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [on, setOn] = useState(false);
  const trigger = (anchor?.closest('button') as HTMLElement | null) ?? anchor?.parentElement ?? null;
  useEffect(() => {
    if (!trigger) return;
    const show = () => setOn(true), hide = () => setOn(false);
    const ev: [string, () => void][] = [['mouseenter', show], ['mouseleave', hide], ['focusin', show], ['focusout', hide]];
    ev.forEach(([e, f]) => trigger.addEventListener(e, f));
    return () => ev.forEach(([e, f]) => trigger.removeEventListener(e, f));
  }, [trigger]);
  return <><span ref={setAnchor} hidden /><HoverLayer trigger={trigger} open={on} className="sn-peek"><Card c={c} peek={false} /></HoverLayer></>;
}

function Card({ c, small, onClick, state, hint, flip, flipFrom, exit, peek = true }: { peek?: boolean; flip?: string; flipFrom?: string; exit?: string; c: number; small?: boolean; onClick?: () => void; state?: 'take' | 'up'; hint?: boolean }) {
  useTermsLang();
  const b = bullheads(c);
  const face = FACE[c]; // published face if we have it, else the BGA sprite
  const body = (
    <>
      {face && <img className="sn-card__img" src={face} alt="" draggable={false} />}
      <span className="sn-card__heads" aria-hidden="true">{Array.from({ length: b }, (_, k) => <Bull key={k} />)}</span>
      <strong className="sn-card__n">{fa(c)}</strong>
      {peek && <Peek c={c} />}
    </>
  );
  const cls = ['sn-card', `sn-card--${tier(c)}`, small ? 'sn-card--small' : '', face ? 'sn-card--img' : '', state ? `sn-card--${state}` : '', hint ? 'sn-card--hint' : ''].join(' ');
  return onClick
    ? <button type="button" className={cls} style={face ? undefined : cardArt(c)} data-flip={flip} data-flip-from={flipFrom} data-flip-exit={exit} onClick={onClick} aria-label={`${tx(terms.card)} ${fa(c)}، ${fa(b)} ${tx(terms.bull)}`}>{body}</button>
    : <span className={cls} style={face ? undefined : cardArt(c)} data-flip={flip} data-flip-from={flipFrom} data-flip-exit={exit} aria-label={`${tx(terms.card)} ${fa(c)}، ${fa(b)} ${tx(terms.bull)}`}>{body}</span>;
}

export default function SixNimmtRenderer({ view, legalActions, mySeat, seatName, busy: sending, onAction, expected, queued }: GameRendererProps<SixNimmtView>) {
  useTermsLang();
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${view.seq}|${queued ? JSON.stringify(queued) : ''}`);
  const busy = sending || !!queued;
  const playable = new Set(legalActions.filter((a) => a.type === 'play').map((a) => a.card as number));
  const mustTake = legalActions.some((a) => a.type === 'takeRow');
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));
  // Undo window: my chosen card rises at once; a taken row moves to my reveal entry and my card starts the row.
  const myChoice = mySeat === null ? false : queued?.type === 'play' ? (queued.card as number) : view.chosen[mySeat];
  let { rows, reveal, upcoming } = view;
  if (queued?.type === 'takeRow' && view.pendingCard !== null && mySeat !== null) {
    const k = queued.row as number;
    reveal = [...reveal, { seat: mySeat, card: view.pendingCard, took: rows[k]! }];
    rows = rows.map((r, i) => (i === k ? [view.pendingCard!] : r));
    upcoming = upcoming.slice(1);
  }
  const hintCard = expected?.type === 'play' ? (expected.card as number) : null;
  const hintRow = expected?.type === 'takeRow' ? (expected.row as number) : null;
  const playedBy = new Map(reveal.map((r) => [r.card, r.seat]));

  const waitingFor = view.chosen.map((c, k) => (c === false ? k : -1)).filter((k) => k >= 0 && k !== mySeat);
  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : mustTake ? { tone: 'mine' as const, text: `${tx(terms.card)} ${fa(view.pendingCard!)} ${tx(terms.lowRest)}` }
      : playable.size ? { tone: 'mine' as const, text: tx(terms.pickCard) }
        : view.phase === 'takeRow' ? { tone: 'wait' as const, text: `${who(view.waitingRow!)} ${tx(terms.rowTakes)}` }
          : { tone: 'wait' as const, text: waitingFor.length ? `منتظر ${waitingFor.map(who).join('، ')}` : 'منتظر بقیه' };

  return (
    <div className="sn" ref={root} data-seq={view.seq} data-phase={view.phase} data-chosen={String(myChoice)}>
      {status && <BarSlot><TurnIndicator tone={status.tone}>{status.text}</TurnIndicator></BarSlot>}

      <div data-fit-board="" className="sn__rows" data-flip-anchor="deck" role="group" aria-label={tx(terms.rows)}>
        {rows.map((r, k) => {
          const heads = r.reduce((a, c) => a + bullheads(c), 0);
          const take = mustTake && !busy;
          const content = (
            <>
              {r.map((c) => <Card key={c} c={c} small flip={`c-${c}`} flipFrom={playedBy.has(c) ? `seat-${playedBy.get(c)}` : undefined} exit="drop" />)}
              {Array.from({ length: 5 - r.length }, (_, i) => <img key={`e${i}`} className="sn-slot" src={ROW_SLOT} alt="" draggable={false} />)}
              <span className="sn-slot sn-slot--danger"><img src={LAST_SLOT} alt="" draggable={false} /><span className="sn-row__heads"><Bull />{fa(heads)}</span></span>
              {take && <img className="sn-row__pick" src={ROW_INDICATOR} alt="" draggable={false} />}
            </>
          );
          return take
            ? <button key={k} type="button" className={['sn-row', 'sn-row--take', hintRow === k ? 'sn-row--hint' : ''].join(' ')} onClick={() => onAction({ type: 'takeRow', row: k })} aria-label={`${tx(terms.take)} ${tx(terms.row)} ${fa(k + 1)} با ${fa(heads)} ${tx(terms.bull)}`}>{content}</button>
            : <div key={k} className="sn-row" aria-label={`${tx(terms.row)} ${fa(k + 1)}: ${r.map(fa).join('، ')}`}>{content}</div>;
        })}
      </div>

      <div className="sn__side">
      {view.hand && !view.outcome && (
        <div className="sn__hand" role="group" aria-label={tx(terms.yourHand)} style={{ '--n': view.hand.length + (typeof myChoice === 'number' && !view.hand.includes(myChoice) ? 1 : 0) } as CSSProperties}>
          {/* The chosen card stays in its place in the sorted hand and only rises (QA round 3: it moved to the end and looked bigger). */}
          {[...view.hand, ...(typeof myChoice === 'number' && !view.hand.includes(myChoice) ? [myChoice] : [])].sort((x, y) => x - y).map((c) => (
            <Card key={c} c={c} flip={`c-${c}`} flipFrom="deck" state={myChoice === c ? 'up' : undefined} hint={hintCard === c}
              onClick={view.hand!.includes(c) && playable.has(c) && !busy ? () => onAction({ type: 'play', card: c }) : undefined} />
          ))}
        </div>
      )}
        <section className="sn__turn" aria-label="این دور">
      <ul className="sn__scores" aria-label="امتیازها">
        {view.totals.map((t, s) => (
          <li key={s} data-flip-anchor={`seat-${s}`} className={['sn-score', (s === mySeat ? myChoice : view.chosen[s]) !== false ? 'sn-score--ready' : '', view.waitingRow === s ? 'sn-score--turn' : ''].join(' ')}>
            <bdi>{who(s)}</bdi>
            <span className="sn-score__n"><Bull /><b key={t} className="bg-pop">{fa(t)}</b>{s === mySeat && view.myRound ? <small> (+{fa(view.myRound)})</small> : null}</span>
            {!view.outcome && view.phase === 'choose' && <span className="sn-score__state">{(s === mySeat ? myChoice : view.chosen[s]) !== false ? '✓' : '…'}</span>}
          </li>
        ))}
      </ul>
      {(reveal.length > 0 || upcoming.length > 0) && (
        <div className="sn__reveal" aria-label={tx(terms.revealedCards)}>
          {[...reveal.map((r) => ({ ...r, done: true })), ...upcoming.map((u) => ({ ...u, took: null, done: false }))].map((r, i) => (
            <span key={r.card} style={{ ['--i' as string]: i }} className={['sn-rev', r.done ? 'bg-flip-in' : 'sn-rev--waiting', r.took ? 'sn-rev--took' : ''].join(' ')}>
              <bdi>{who(r.seat)}</bdi><Card c={r.card} small flip={r.done ? undefined : `c-${r.card}`} />
              {r.took && <span className="sn-rev__took">{r.took.map((c) => <Card key={c} c={c} small flip={`c-${c}`} exit={`seat-${r.seat}`} />)}</span>}
              {r.took && <small>{fa(r.took.reduce((a, c) => a + bullheads(c), 0))} <T t={terms.tookBulls} /></small>}
            </span>
          ))}
        </div>
      )}

          <p className="sn__meta">{view.oneRound ? tx(terms.oneRound) : `${tx(terms.round)} ${fa(view.round)} — تا ۶۶ ${tx(terms.bull)}`}</p>
        </section>
      </div>
    </div>
  );
}

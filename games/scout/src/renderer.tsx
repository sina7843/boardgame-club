// سیرک renderer: a circus ring. Cards show their top number big and the other number upside down at the bottom;
// the show in the ring belongs to its owner; your hand keeps its order. Show: tap the first and last card of a run
// of neighbours. Scout: tap an end card of the ring's show (flip it if you like), then the gap where it goes.
import './renderer.css';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { BarSlot, Button, HoverLayer, RailSlot, T, TurnIndicator, tx, useFlip, useInFrame, useTermsLang, type GameRendererProps } from '@bg/ui';
import { terms } from './terms.ts';
import { ART } from './art.ts';
import { down, type HandCard, type ScoutView } from './rules.ts';

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');

/** P7: hover/focus preview. The hidden anchor's parent is the trigger; the layer is the shared HoverLayer (portal, --z-pop). */
function Peek({ children }: { children: ReactNode }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [on, setOn] = useState(false);
  const trigger = anchor?.parentElement ?? null;
  useEffect(() => {
    if (!trigger) return;
    const show = () => setOn(true), hide = () => setOn(false);
    const ev: [string, () => void][] = [['mouseenter', show], ['mouseleave', hide], ['focusin', show], ['focusout', hide]];
    ev.forEach(([e, f]) => trigger.addEventListener(e, f));
    return () => ev.forEach(([e, f]) => trigger.removeEventListener(e, f));
  }, [trigger]);
  return <><span ref={setAnchor} hidden /><HoverLayer trigger={trigger} open={on} className="sc-peek">{children}</HoverLayer></>;
}

export function Act({ c, size = 'md', flipped, flip, flipFrom, exit }: { c: HandCard; size?: 'sm' | 'md'; flipped?: boolean; flip?: string; flipFrom?: string; exit?: string }) {
  const top = flipped ? down(c) : c.up;
  const bot = flipped ? c.up : down(c);
  const img = ART[`scout-${Math.min(top, bot)}-${Math.max(top, bot)}-up${top}`];
  useTermsLang();
  const label = `${fa(top)} (${tx(terms.back)}: ${fa(bot)})`;
  // Only the faces in design/games/group-c/art/scout exist as images; any other face is a plain numbered placeholder.
  return (
    <span className={`sc-card sc-card--${size}${img ? '' : ` sc-card--ph sc-t--${top} sc-b--${bot}`}`} aria-label={label} data-flip={flip} data-flip-from={flipFrom} data-flip-exit={exit}>
      {img ? <img src={img} alt="" draggable={false} /> : <><b className="sc-card__top">{fa(top)}</b><small className="sc-card__bot">{fa(bot)}</small></>}
    </span>
  );
}

export default function ScoutRenderer({ view, legalActions, mySeat, seatName, busy: sending, onAction, expected, queued }: GameRendererProps<ScoutView>) {
  useTermsLang();
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${view.seq}|${queued ? JSON.stringify(queued) : ''}`);
  const framed = useInFrame() !== null;
  const isQueued = !!queued;
  const busy = sending || isQueued;
  const orient = legalActions.some((a) => a.type === 'orient');
  const showHint = legalActions.find((a) => a.type === 'show') as { options: { from: number; count: number }[] } | undefined;
  const scoutHint = legalActions.find((a) => a.type === 'scout') as { canShow: boolean } | undefined;
  const [range, setRange] = useState<[number, number] | null>(null);
  const [end, setEnd] = useState<'first' | 'last' | null>(null);
  const [flip, setFlip] = useState(false);
  const [andShow, setAndShow] = useState(false);
  useEffect(() => { setRange(null); setEnd(null); setFlip(false); setAndShow(false); }, [view.seq, isQueued]);
  const hint = expected as unknown as { type: string; flip?: boolean; from?: number; count?: number } | null;
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));
  // Undo window: my show / scout is shown at once from what I already hold (the cards and the ring); undo puts it back.
  let hand = view.hand ?? [];
  let t = view.table;
  if (queued?.type === 'show' && mySeat !== null) {
    const from = queued.from as number, count = queued.count as number;
    t = { cards: hand.slice(from, from + count), owner: mySeat };
    hand = [...hand.slice(0, from), ...hand.slice(from + count)];
  } else if (queued?.type === 'scout' && t?.cards.length) {
    const first = queued.end === 'first';
    const card = first ? t.cards[0]! : t.cards.at(-1)!;
    hand = [...hand];
    hand.splice(queued.at as number, 0, queued.flip ? { id: card.id, up: down(card) } : card);
    t = { cards: first ? t.cards.slice(1) : t.cards.slice(0, -1), owner: t.owner };
    if (!t.cards.length) t = null;
  }
  const sel = range ? { from: Math.min(...range), count: Math.abs(range[1] - range[0]) + 1 } : null;
  const showOk = !!sel && !!showHint?.options.some((o) => o.from === sel.from && o.count === sel.count);
  const tapHand = (i: number) => {
    if (!showHint || busy || end) return;
    if (!range) setRange([i, i]);
    else if (range[0] === i && range[1] === i) setRange(null);
    else setRange([range[0], i]);
  };
  const myTurn = !!showHint || !!scoutHint;
  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : orient ? { tone: 'mine' as const, text: tx(terms.orientQ) }
      : view.phase === 'orient' ? { tone: 'wait' as const, text: tx(terms.orientWait) }
        : myTurn ? { tone: 'mine' as const, text: view.phase === 'show' ? `حالا ${tx(terms.show)} بدهید` : end ? tx(terms.tapSpot) : `${tx(terms.show)} بدهید یا از ${tx(terms.show)} وسط ${tx(terms.scout)} کنید` }
          : { tone: 'wait' as const, text: `نوبت ${who(view.current)}` };
  const order = mySeat === null ? view.scores.map((_, k) => k) : [...view.scores.map((_, k) => k).filter((k) => k !== mySeat), mySeat];
  const inRange = (i: number) => !!sel && i >= sel.from && i < sel.from + sel.count;
  const hintRange = (i: number) => hint?.type === 'show' && !range && i >= hint.from! && i < hint.from! + hint.count!;

  return (
    <div className={`sc${framed ? ' sc--framed' : ''}`} ref={root} data-seq={view.seq} data-phase={view.phase}>
      {framed && (
        <RailSlot>
          {status && <p><b>{status.text}</b></p>}
          <p>ترتیب <T t={terms.handCards} /> عوض نمی‌شود. <T t={terms.scoutedCard} /> را هر جای <T t={terms.hand} /> می‌گذارید و می‌توانید <T t={terms.flipIt} />. هر <T t={terms.cardI} /> که آخر <T t={terms.hand} /> بماند ۱ امتیاز منفی است.</p>
        </RailSlot>
      )}
      {status && <BarSlot><TurnIndicator tone={status.tone}>{status.text}</TurnIndicator></BarSlot>}
      {/* P3: the round book: round n of m, the score sheet and the three show-strength rules */}
      <section className="sc__round" aria-label={tx(terms.round)}>
        <h3 className="sc__roundh"><T t={terms.round} /> {fa(view.round)} از {fa(view.rounds)}</h3>
        {view.roundLog.length > 0 && (
          <table className="sc__log"><thead><tr><th scope="col"><T t={terms.round} /></th>{view.scores.map((_, k) => <th key={k} scope="col"><bdi>{who(k)}</bdi></th>)}</tr></thead>
            <tbody>{view.roundLog.map((r, i) => <tr key={i}><th scope="row">{fa(i + 1)}</th>{r.map((v, k) => <td key={k}>{fa(v)}</td>)}</tr>)}</tbody></table>
        )}
        <ol className="sc__rules"><li>نمایش تازه باید کارت بیشتری از نمایش وسط داشته باشد.</li><li>با تعداد برابر، دسته‌ٔ هم‌عدد از ردیف پشت‌سرهم قوی‌تر است.</li><li>با نوع برابر، عدد بالاتر برنده است.</li></ol>
      </section>

      <ul className="sc__players" aria-label="بازیکنان">
        {(view.outcome ? view.outcome.placements.map((x) => x.seat) : order).map((s) => (
          <li key={s} data-flip-anchor={`seat-${s}`} className={['sc-pl', view.current === s && view.phase !== 'orient' && !view.outcome ? 'sc-pl--turn' : '', s === mySeat ? 'sc-pl--me' : '', view.outcome?.placements.find((x) => x.seat === s)?.place === 1 ? 'sc-pl--win' : ''].join(' ')}>
            <bdi className="sc-pl__name">{who(s)}</bdi>
            <span className="sc-pl__score bg-pop" key={view.scores[s]}>{fa(view.scores[s]!)}</span>
            <span>{fa(view.handCount[s]!)} <T t={terms.cards} /></span>
            <span key={`c${view.captured[s]}`} className="bg-pop"><T t={terms.captured} /> {fa(view.captured[s]!)}</span>
            <span className="sc-pl__chips bg-pop" key={`h${view.chips[s]}`}><T t={terms.chips} /> {fa(view.chips[s]!)}</span>
            {!view.usedSS[s] && <span className="sc-pl__ss" title={tx(terms.ssLeft)}><T t={terms.ssShort} /></span>}
          </li>
        ))}
      </ul>

      {!view.outcome && (
        <section data-fit-board="" className="sc__ring" data-flip-anchor="deck" aria-label={tx(terms.centerShow)}>
          {t ? (
            <>
              <span className="sc__owner"><T t={terms.show} /> <bdi>{who(t.owner)}</bdi></span>
              <div className="sc__show">
                {t.cards.map((c, i) => {
                  const e = i === 0 ? 'first' : i === t.cards.length - 1 ? 'last' : null;
                  const can = !!scoutHint && view.phase === 'play' && !!e && !busy && !range;
                  return can
                    ? <button key={i} type="button" className={`sc-end ${end === e ? 'sc-end--on' : ''}`} onClick={() => { setEnd(end === e ? null : e); setFlip(false); }} aria-pressed={end === e} aria-label={tx(e === 'first' ? terms.scoutFirst : terms.scoutLast)}>
                      <Act c={c} flipped={end === e && flip} flip={`c-${c.id}`} flipFrom={`seat-${t.owner}`} exit={`seat-${view.current}`} /><small className="sc-end__tag"><T t={terms.scout} /></small><Peek><Act c={c} flipped={end === e && flip} /></Peek></button>
                    : <span key={i} className="sc-shown" tabIndex={0}><Act c={c} flip={`c-${c.id}`} flipFrom={`seat-${t.owner}`} exit={`seat-${view.current}`} /><Peek><Act c={c} /></Peek></span>;
                })}
              </div>
            </>
          ) : <span className="sc__empty"><T t={terms.emptyRing} /></span>}
        </section>
      )}

      {myTurn && end && (
        <BarSlot><div className="sc__bar">
          <Button size="sm" variant="secondary" onClick={() => setFlip(!flip)}><T t={terms.flipCard} /></Button>
          {scoutHint?.canShow && <label className="sc__ss"><input type="checkbox" checked={andShow} onChange={(e) => setAndShow(e.target.checked)} /> <T t={terms.scoutAndShow} /></label>}
          <Button size="sm" variant="secondary" onClick={() => setEnd(null)}>لغو</Button>
        </div></BarSlot>
      )}

      {view.hand && !view.outcome && (
        <section className="sc__me" aria-label={tx(terms.yourHand)}>
          {orient && (
            <div className="sc__orient">
              {/* Both orientations as one-row fans; the two choices sit in the dock row so they stay above the own plate (QA round 2). */}
              <p className="sc__cap"><T t={terms.keep} /></p>
              <div className="sc__hand" style={{ '--n': hand.length } as CSSProperties} role="group" aria-label={tx(terms.keep)}>{hand.map((c, i) => <Act key={i} c={c} />)}</div>
              <p className="sc__cap"><T t={terms.flipped} /></p>
              <div className="sc__hand" style={{ '--n': hand.length } as CSSProperties} role="group" aria-label={tx(terms.flipped)}>{hand.slice().reverse().map((c, i) => <Act key={i} c={c} flipped />)}</div>
              {(() => {
                const btns = (
                  <>
                    <Button size="sm" variant="secondary" disabled={busy} className={hint?.type === 'orient' && hint.flip === false ? 'sc-hint' : ''} onClick={() => onAction({ type: 'orient', flip: false })}><T t={terms.keep} /></Button>
                    <Button size="sm" disabled={busy} className={hint?.type === 'orient' && hint.flip ? 'sc-hint' : ''} onClick={() => onAction({ type: 'orient', flip: true })}><T t={terms.flipHand} /></Button>
                  </>
                );
                return <BarSlot><div className="sc__bar">{btns}</div></BarSlot>;
              })()}
            </div>
          )}
          {!orient && (
            <div className={`sc__hand sc__hand--play${end ? ' sc__hand--gaps' : ''}`} style={{ '--n': hand.length } as CSSProperties} role="group" aria-label={tx(terms.handCards)} data-shows={showHint ? showHint.options.map((o) => `${o.from}:${o.count}`).join(' ') : undefined}>
              {hand.map((c, i) => (
                <span key={`${c.id}`} className="sc-slot">
                  {end && <button type="button" className="sc-gap" disabled={busy} onClick={() => onAction({ type: 'scout', end, flip, at: i, ...(andShow ? { andShow: true } : {}) })} aria-label={`${tx(terms.placeBefore)} ${fa(i + 1)}`}>+</button>}
                  <button type="button" className={['sc-pick', inRange(i) ? 'sc-pick--on' : '', hintRange(i) ? 'sc-hint' : ''].join(' ')} disabled={!showHint || busy || !!end} onClick={() => tapHand(i)} aria-pressed={inRange(i)}><Act c={c} flip={`c-${c.id}`} flipFrom="deck" /><Peek><Act c={c} /></Peek></button>
                </span>
              ))}
              {end && <button type="button" className="sc-gap" disabled={busy} onClick={() => onAction({ type: 'scout', end, flip, at: hand.length, ...(andShow ? { andShow: true } : {}) })} aria-label={tx(terms.placeLast)}>+</button>}
            </div>
          )}
          {showHint && !end && !orient && (
            <BarSlot><Button size="sm" disabled={!showOk || busy} className={hint?.type === 'show' && showOk ? 'sc-hint' : ''} onClick={() => sel && onAction({ type: 'show', from: sel.from, count: sel.count })}>
              <T t={terms.show} /> {sel ? fa(sel.count) : ''} <T t={terms.cards} />
            </Button></BarSlot>
          )}
        </section>
      )}

    </div>
  );
}


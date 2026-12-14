// نه، مرسی! renderer: the card in the middle with its pile of chips, every player's cards grouped in runs (only the
// lowest of a run scores), and two big buttons. Others' chip counts are secret until the end.
import './renderer.css';
import { useMemo, useRef } from 'react';
import { Button, DockSlot, RailSlot, T, tx, useFlip, useInBar, useInFrame, useTermsLang, type GameRendererProps } from '@bg/ui';
import { cardPoints, runs, type NoThanksView } from './rules.ts';
import cardsArt from './art/cards.webp';
import { Preview } from './preview.tsx';
import { terms } from './terms.ts';

const GC = import.meta.glob<string>('./art/gc/no-thanks-*.png', { eager: true, import: 'default' });
const gc = (n: string | number) => GC[`./art/gc/no-thanks-${n}.png`];

/** cards.webp (BGA No Thanks! client art): 10 × 4 cells, card n at cell n (cell 0 is the back). */
const cardArt = (n: number) => ({ backgroundImage: `url(${cardsArt})`, backgroundPosition: `${((n % 10) / 9) * 100}% ${(Math.floor(n / 10) / 3) * 100}%` });
const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');
/** One card face: the delivered picture when there is one, else the BGA sprite (every card has art). */
const face = (n: number) => (gc(n) ? { backgroundImage: `url(${gc(n)})`, backgroundSize: '100% 100%', backgroundPosition: 'center' } : { ...cardArt(n), backgroundSize: '1000% 400%' });
/** Warm-to-hot card colours: low cards cool, high cards red. */
const hue = (c: number) => 200 - ((c - 3) / 32) * 200;

export default function NoThanksRenderer({ view: real, legalActions, mySeat, seatName, busy, onAction, expected, queued }: GameRendererProps<NoThanksView>) {
  useTermsLang(); // re-render when the terms language changes
  // Undo-window preview: a taken card already lies in your row with its chips counted, a refusal already put your chip
  // on the card; undo returns them. The next card from the deck only comes with the server's answer.
  const pending = mySeat !== null && real.card !== null && (queued?.type === 'take' || queued?.type === 'pass') ? queued.type : null;
  const view = useMemo((): NoThanksView => {
    if (!pending || mySeat === null) return real;
    const chips = real.chips.map((c, s) => (s === mySeat && c !== null ? c + (pending === 'take' ? real.pot : -1) : c));
    return pending === 'take'
      ? { ...real, chips, card: null, pot: 0, cards: real.cards.map((cs, s) => (s === mySeat ? [...cs, real.card!].sort((a, b) => a - b) : cs)) }
      : { ...real, chips, pot: real.pot + 1 };
  }, [real, pending, mySeat]);
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${view.log.at(-1)?.seq ?? 0}|${pending ?? ''}`);
  const has = (t: string) => legalActions.some((a) => a.type === t);
  const myTurn = has('take');
  const hint = expected?.type;
  const last = view.log.at(-1);
  const passer = pending === 'pass' ? mySeat : last?.t === 'pass' ? last.seat : null;
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));
  const order = mySeat === null ? view.cards.map((_, k) => k) : [mySeat, ...view.cards.map((_, k) => k).filter((k) => k !== mySeat)];

  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : myTurn ? { tone: 'mine' as const, text: `نوبت شما: ${tx(terms.takeV)} یا ${tx(terms.passV)}` }
      : { tone: 'wait' as const, text: `نوبت ${view.current === null ? '' : seatName(view.current)}` };

  const framed = useInFrame() !== null; // the shell draws seats, scores, whose-turn and the events log
  const inBar = useInBar();
  const railOn = framed || inBar; // the rail hosts the hint in the frame and in the BGA table

  return (
    <div className="nt" ref={root} data-seq={last?.seq ?? 0}>
      {railOn && (
        <RailSlot>
          {status && <p><b>{status.text}</b></p>}
          <p><T t={terms.cards} /> امتیاز منفی‌اند. از هر <T t={terms.runEz} /> عدد پشت‌سرهم فقط کوچک‌ترین <T t={terms.card} /> حساب می‌شود و هر <T t={terms.chip} /> یک امتیاز کم می‌کند. <T t={terms.chipsEz} /> دیگران مخفی است.</p>
        </RailSlot>
      )}

      <div data-fit-board="" className="nt__middle">
        <div className="nt-deck" data-flip-anchor="deck" aria-label={`${fa(view.deckCount)} ${tx(terms.card)} در ${tx(terms.deck)}`}>
          {Array.from({ length: Math.min(5, view.deckCount) }, (_, k) => <span key={k} className="nt-deck__card" style={{ ['--k' as string]: k, backgroundImage: `url(${gc('back')})` }} />)}
          <span className="nt-deck__n">{fa(view.deckCount)}</span>
        </div>
        {view.card !== null ? (
          <div key={view.card} data-flip={`c-${view.card}`} data-flip-from="deck" className="nt-card nt-card--big nt-card--art" style={{ ['--h' as string]: hue(view.card), ...(gc(view.card) ? { backgroundImage: `url(${gc(view.card)})`, backgroundSize: '100% 100%', backgroundPosition: 'center' } : cardArt(view.card)) }} aria-label={`${tx(terms.card)} ${fa(view.card)} با ${fa(view.pot)} ${tx(terms.chip)} رویش`}>
            <span className="nt-card__corner">{fa(view.card)}</span>
            <strong className="nt-card__n">{fa(view.card)}</strong>
            <Preview className="nt-zoom"><span className="nt-card nt-card--art" style={face(view.card)} /></Preview>
            <span className="nt-pot" aria-hidden="true">
              {Array.from({ length: Math.min(view.pot, 12) }, (_, k) => <i key={k} style={{ ['--k' as string]: k, backgroundImage: `url(${gc('chip')})` }} data-flip={`chip-${k}`}
                data-flip-from={passer !== null && k === view.pot - 1 ? `seat-${passer}` : undefined} data-flip-exit={view.current === null ? 'drop' : `seat-${view.current}`} />)}
              {view.pot > 0 && <b key={view.pot} className="bg-pop">{fa(view.pot)}</b>}
            </span>
          </div>
        ) : <div className="nt-card nt-card--empty">{pending ? '' : 'پایان'}</div>}
        {view.card !== null && <p className="nt__offer">{fa(view.card)} با {fa(view.pot)} <T t={terms.chip} /></p>}
      </div>

      {myTurn && (() => { const btns = (
        <>
          <Button className={hint === 'take' ? 'nt-btn--take nt-btn--hint' : 'nt-btn--take'} disabled={busy} onClick={() => onAction({ type: 'take' })}>
            <T t={terms.takeMe} />{view.pot ? ` (${fa(view.pot)} ${tx(terms.chip)})` : ''}
          </Button>
          <Button variant="secondary" className={hint === 'pass' ? 'nt-btn--pass nt-btn--hint' : 'nt-btn--pass'} disabled={busy || !has('pass')} onClick={() => onAction({ type: 'pass' })}>
            <T t={terms.noThanks} /> (−{fa(1)})
          </Button>
        </>
      ); return framed ? <DockSlot>{btns}</DockSlot> : <div className="nt__actions">{btns}</div>; })()}

      <ul className="nt__players" aria-label="بازیکنان">
        {order.map((s) => {
          const cs = view.cards[s]!;
          const pts = cardPoints(cs);
          return (
            <li key={s} data-flip-anchor={`seat-${s}`} className={['nt-pl', s === view.current && !view.outcome ? 'nt-pl--turn' : '', view.active[s] ? '' : 'nt-pl--out', s === mySeat ? 'nt-pl--me' : ''].join(' ')}>
              <div className="nt-pl__head">
                <bdi className="nt-pl__name">{who(s)}</bdi>
                <span className="nt-pl__chips bg-pop" key={`h${view.chips[s]}`} aria-label={view.chips[s] === null ? `${tx(terms.chips)} مخفی` : `${fa(view.chips[s]!)} ${tx(terms.chip)}`}><img src={gc('chip')} alt="" aria-hidden="true" width={16} />{view.chips[s] === null ? '؟' : fa(view.chips[s]!)}</span>
                {!framed && <span className="nt-pl__pts"><T t={terms.cardPoints} /> {fa(pts)}</span>}
                {view.scores && <strong className="nt-pl__score">نهایی {fa(view.scores[s]!)}</strong>}
              </div>
              <div className="nt-pl__runs">
                {runs(cs).map((run) => (
                  <span key={run[0]} className="nt-run">
                    {run.map((c, k) => (
                      <span key={c} className={['nt-card', 'nt-card--small', 'nt-card--art', k === 0 ? 'nt-card--counts' : ''].join(' ')} data-flip={`c-${c}`} aria-label={fa(c)} style={{ ['--h' as string]: hue(c), ...face(c), color: 'transparent' }}>{fa(c)}<Preview className="nt-zoom"><span className="nt-card nt-card--art" style={face(c)} /></Preview></span>
                    ))}
                  </span>
                ))}
                {!cs.length && <span className="nt-pl__none">هنوز <T t={terms.cardYi} /> ندارد</span>}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

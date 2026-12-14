// هم‌فکر renderer: a quiet night table. The pile's top card glows in the middle, lives and throwing stars sit above,
// teammates show only how many cards they still hold; your cards are at the bottom with one big "play" button.
import './renderer.css';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BarSlot, HoverLayer, T, TurnIndicator, tx, useTermsLang, useFlip, type GameRendererProps } from '@bg/ui';
import cardBack from './art/the-mind-back.png';
import blank from './art/the-mind-blank.png';
import lifeOn from './art/the-mind-life-active.png';
import lifeOff from './art/the-mind-life-inactive.png';
import starOn from './art/the-mind-star-active.png';
import starOff from './art/the-mind-star-inactive.png';
import { terms } from './terms.ts';
import type { TheMindView } from './rules.ts';

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');

const Heart = ({ on }: { on: boolean }) => <img src={on ? lifeOn : lifeOff} alt="" className="tmd-ico" aria-hidden="true" />;
const Star = ({ on }: { on: boolean }) => <img src={on ? starOn : starOff} alt="" className="tmd-ico" aria-hidden="true" />;

/** M6: hover/focus preview. Trigger = the card; the layer is the shared HoverLayer (portal, --z-pop). */
function Peek({ n }: { n: number }) {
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
  return <><span ref={setAnchor} hidden /><HoverLayer trigger={trigger} open={on} className="tmd-peek"><Num n={n} size="lg" peek={false} /></HoverLayer></>;
}

/** A card: the delivered blank card with the number as text (four corners and the middle). */
export function Num({ n, size = 'md', flip, flipFrom, exit, peek = true }: { n: number; size?: 'sm' | 'md' | 'lg' | 'hand'; flip?: string; flipFrom?: string; exit?: string; peek?: boolean }) {
  const t = fa(n);
  return (
    <span className={['tmd-card', `tmd-card--${size}`].join(' ')} data-flip={flip} data-flip-from={flipFrom} data-flip-exit={exit} role="img" aria-label={t}>
      <img src={blank} alt="" draggable={false} />
      <b>{t}</b>
      {['a', 'b', 'c', 'd'].map((k) => <i key={k} className={`tmd-k tmd-k--${k}`}>{t}</i>)}
      {peek && <Peek n={n} />}
    </span>
  );
}

function Acts({ children }: { children: ReactNode }) {
  return <BarSlot><div className="tmd__actions">{children}</div></BarSlot>;
}

export default function TheMindRenderer({ view, legalActions, mySeat, seatName, busy: sending, onAction, expected, queued }: GameRendererProps<TheMindView>) {
  useTermsLang();
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${view.seq}|${queued?.type ?? ''}`);
  const busy = sending || !!queued;
  const play = legalActions.find((a) => a.type === 'play') as { card: number } | undefined;
  const star = legalActions.find((a) => a.type === 'star') as { on: boolean } | undefined;
  const hint = expected as unknown as { type: string } | null;
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));
  // Undo window: my lowest card (the one «بگذار» plays) lies on the pile at once; undo takes it back to the hand.
  const pending = queued?.type === 'play' ? play?.card : undefined;
  const hand = view.hand?.filter((n) => n !== pending) ?? null;
  const pile = pending === undefined ? view.pile : [...view.pile, pending];
  const top = pile.at(-1);
  const last = view.last;
  const others = view.handCount.map((_, k) => k).filter((k) => k !== mySeat);
  const voting = view.votes.some(Boolean);
  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : play ? { tone: 'mine' as const, text: tx(terms.playPrompt) }
      : { tone: 'wait' as const, text: tx(terms.outOfCards) };

  return (
    <div ref={root} className={`tmd ${last?.kind === 'mistake' ? 'tmd--oops' : ''}`} data-seq={view.seq} key={last?.kind === 'mistake' ? `oops-${view.seq}` : 'tmd'}>
      {status && <BarSlot><TurnIndicator tone={status.tone}>{status.text}</TurnIndicator></BarSlot>}

      {/* M3: lives + stars box, top right */}
      <div className="tmd__hud">
        <span className={last?.kind === 'mistake' ? 'tmd__lives bg-hit' : 'tmd__lives'} key={`l${view.lives}`} aria-label={`${fa(view.lives)} ${tx(terms.life)}`}>{Array.from({ length: Math.max(5, view.lives) }, (_, k) => <Heart key={k} on={k < view.lives} />)}</span>
        <small aria-hidden="true"><T t={terms.life} /></small>
        <span className="tmd__stars bg-pop" key={`s${view.stars}`} aria-label={`${fa(view.stars)} ${tx(terms.shuriken)}`}>{Array.from({ length: 3 }, (_, k) => <Star key={k} on={k < view.stars} />)}</span>
        <small aria-hidden="true"><T t={terms.shuriken} /></small>
      </div>

      {/* M4: the centre: level counter, this level's cards side by side in order (the top one larger), the level track under it */}
      <section className="tmd__center" aria-label={tx(terms.playedCards)}>
        <span className="tmd__level"><small><T t={terms.level} /></small><b key={view.level} className="bg-pop">{fa(view.level)}</b><small>از {fa(view.levels)}</small></span>
        <div data-fit-board="" className="tmd__pile" data-flip-anchor="deck">
          {pile.slice(0, -1).map((n) => <Num key={n} n={n} size="md" flip={`c-${n}`} />)}
          {top !== undefined ? <Num n={top} size="lg" key={top} flip={`c-${top}`} flipFrom={last?.card === top && last.seat !== undefined && last.seat !== mySeat ? `seat-${last.seat}` : 'deck'} /> : <span className="tmd__empty">{view.level > 1 && last?.kind === 'level' ? `${tx(terms.levelEz)} ${fa(view.level)} ${tx(terms.started)}` : tx(terms.noCardYet)}</span>}
        </div>
        <ol className="tmd__track" aria-hidden="true">{Array.from({ length: view.levels }, (_, k) => <li key={k} className={k + 1 < view.level ? 'is-done' : k + 1 === view.level ? 'is-now' : ''}>{fa(k + 1)}</li>)}</ol>
        {last && (last.kind === 'mistake' || last.kind === 'star') && (
          <p className={`tmd__note tmd__note--${last.kind}`} role="status" key={view.seq}>
            {last.kind === 'mistake' ? <><T t={terms.mistake} /> <bdi>{who(last.seat!)}</bdi> {fa(last.card!)} <T t={terms.mistakeRest} /> </> : <><T t={terms.shurikenThrown} /> </>}
            {last.lost!.map((x, i) => <span key={i} className="tmd__lost"><bdi>{who(x.seat)}</bdi> {fa(x.card)}</span>)}
          </p>
        )}
        {last && last.lost && last.lost.length > 0 && <div className="tmd__out" aria-hidden="true">{last.lost.map((x, i) => <Num key={i} n={x.card} size="sm" />)}</div>}
      </section>

      {/* M2: teammates around the table (top / left / right), their cards as backs */}
      <ul className="tmd__team" aria-label={tx(terms.teammates)}>
        {others.map((s, i) => (
          <li key={s} data-flip-anchor={`seat-${s}`} className={`tmd-mate tmd-mate--${['top', 'left', 'right'][i % 3]} ${view.handCount[s] ? '' : 'tmd-mate--done'}`}>
            <bdi className="tmd-mate__name">{who(s)}</bdi>
            <span className="tmd-mate__cards" aria-label={`${fa(view.handCount[s]!)} ${tx(terms.cards)}`}>
              {Array.from({ length: view.handCount[s]! }, (_, k) => <img key={k} src={cardBack} alt="" aria-hidden="true" />)}{!view.handCount[s] && 'تمام'}
            </span>
            {view.votes[s] && <span className="tmd-mate__vote"><Star on /> <T t={terms.agreeStar} /></span>}
          </li>
        ))}
      </ul>

      {hand && !view.outcome && (
        <section className="tmd__me" aria-label={tx(terms.yourCards)}>
          <div className="tmd__hand">{hand.map((n, i) => <span key={n} className={i === 0 ? 'tmd-lowest' : undefined}><Num n={n} size="hand" flip={`c-${n}`} flipFrom="deck" exit="drop" /></span>)}{!hand.length && <span className="tmd__empty"><T t={terms.noCards} /></span>}</div>
          <Acts>
            {play && pending === undefined && <button type="button" data-card={play.card} className={`bgv-btn bgv-btn--primary tmd-play ${hint?.type === 'play' ? 'tmd-hint' : ''}`} disabled={busy} onClick={() => onAction({ type: 'play' })}><T t={terms.play} /> <b>{fa(play.card)}</b></button>}
            {star && <button type="button" className="bgv-btn bgv-btn--secondary tmd-star" disabled={busy} aria-pressed={!star.on} onClick={() => onAction({ type: 'star', on: star.on })}>
              <Star on /> {star.on ? (voting ? tx(terms.agreeToo) : tx(terms.proposeStar)) : tx(terms.withdraw)}
            </button>}
          </Acts>
        </section>
      )}
    </div>
  );
}

// آتش‌بازی renderer: a night sky. Five firework stacks burst as they grow; clue tokens and fuses glow at the top;
// teammates' cards are visible with the clues they hold; your own cards show only what you have been told. Tap a
// teammate's card to give a colour or number clue, or one of your cards to play or discard it.
import './renderer.css';
import { useEffect, useRef, useState } from 'react';
import { TurnIndicator, BarSlot, Button, RailSlot, T, tx, useFlip, useInBar, useInFrame, usePop, useTermsLang, type GameAction, type GameRendererProps } from '@bg/ui';
import fwR from './art/fw-red.webp';
import fwY from './art/fw-yellow.webp';
import fwG from './art/fw-green.webp';
import fwB from './art/fw-blue.webp';
import fwW from './art/fw-white.webp';
import fuse from './art/fuse.webp';
import board from './art/hanabi-fuse-1.png';
import backArt from './art/hanabi-back.png';
import { Preview } from './preview.tsx';
import clue from './art/hanabi-clue.png';
import d_b1 from './art/hanabi-b1.png';
import d_b2 from './art/hanabi-b2.png';
import d_b3 from './art/hanabi-b3.png';
import d_g1 from './art/hanabi-g1.png';
import d_g3 from './art/hanabi-g3.png';
import d_g4 from './art/hanabi-g4.png';
import d_g5 from './art/hanabi-g5.png';
import d_r1 from './art/hanabi-r1.png';
import d_r2 from './art/hanabi-r2.png';
import d_r3 from './art/hanabi-r3.png';
import d_r4 from './art/hanabi-r4.png';
import d_r5 from './art/hanabi-r5.png';
import d_w1 from './art/hanabi-w1.png';
import d_w2 from './art/hanabi-w2.png';
import d_w4 from './art/hanabi-w4.png';
import d_w5 from './art/hanabi-w5.png';
import d_y1 from './art/hanabi-y1.png';
import d_y2 from './art/hanabi-y2.png';
import d_y4 from './art/hanabi-y4.png';
import d_y5 from './art/hanabi-y5.png';

import cardsArt from './art/cards.webp';
import { terms } from './terms.ts';
import { CARDS, COLORS, type Color, type HanabiView } from './rules.ts';

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');
// Bursts and tokens are cut from a generated sprite sheet; card faces are BGA client art (see DECISIONS.md).
const BURST: Record<Color, string> = { r: fwR, y: fwY, g: fwG, b: fwB, w: fwW };
export const COLOR_FA: Record<Color, string> = { r: 'قرمز', y: 'زرد', g: 'سبز', b: 'آبی', w: 'سفید' };

/** cards.webp (BGA Hanabi client art): 5 values × rows red, yellow, green, blue, white, multicolour, back. */
const ROW: Record<Color, number> = { r: 0, y: 1, g: 2, b: 3, w: 4 };
const cardArt = (c: Color, n: number | null) => ({ backgroundImage: `url(${cardsArt})`, backgroundPosition: `${((n ?? 1) - 1) * 25}% ${(ROW[c] * 100) / 6}%` });

// Design art (design/games/group-c/art/hanabi) where the handoff ships a face; the BGA sprite stays for the rest.
const FACE: Record<string, string> = { b1: d_b1, b2: d_b2, b3: d_b3, g1: d_g1, g3: d_g3, g4: d_g4, g5: d_g5, r1: d_r1, r2: d_r2, r3: d_r3, r4: d_r4, r5: d_r5, w1: d_w1, w2: d_w2, w4: d_w4, w5: d_w5, y1: d_y1, y2: d_y2, y4: d_y4, y5: d_y5 };

export function Firework({ c, n, size = 'md', peek }: { c: Color; n: number | null; size?: 'sm' | 'md'; peek?: boolean }) {
  return (
    <span className={`hb-card hb-card--${size} hb-c--${c}`} style={FACE[`${c}${n}`] ? undefined : cardArt(c, n)} aria-label={`${COLOR_FA[c]} ${n ? fa(n) : ''}`}>
      {FACE[`${c}${n}`] ? <img className="hb-card__art" src={FACE[`${c}${n}`]} alt="" aria-hidden="true" draggable={false} /> : n !== null && <b>{fa(n)}</b>}
      {peek && <Preview closest=".hb-slot, .hb-dc" className="hb-zoom"><Firework c={c} n={n} /></Preview>}
    </span>
  );
}

export default function HanabiRenderer({ view: served, legalActions, mySeat, seatName, busy, onAction: send, expected, queued }: GameRendererProps<HanabiView>) {
  useTermsLang(); // re-render when the terms language changes
  const me = mySeat ?? -1;
  // My card being played or discarded (undo window, or sent and not answered yet) leaves my hand face down at once;
  // whether it fits a firework is only known from the server's answer. Undo brings it back.
  const [asked, setAsked] = useState<{ index: number; seq: number } | null>(null);
  const lastIdx = useRef<number | null>(null);
  useEffect(() => { if (!busy) setAsked(null); }, [busy]);
  const pendingIdx = queued?.type === 'play' || queued?.type === 'discard' ? queued.index as number
    : busy && asked?.seq === served.seq ? asked.index : null;
  const onAction = (a: GameAction) => {
    if (a.type === 'play' || a.type === 'discard') setAsked({ index: a.index as number, seq: served.seq });
    setMine(null); setTarget(null);
    send(a);
  };
  // A clue is fully known (I see the teammate's cards): preview it — a clue token spent, the touched cards marked.
  const view: HanabiView = (() => {
    if (queued?.type !== 'clue' || me < 0) return served;
    const hand = served.hands[queued.to as number] ?? [];
    const touched = hand.flatMap((h, i) => (h.card && (queued.color ? h.card.c === queued.color : h.card.r === queued.rank) ? [i] : []));
    return { ...served, clues: served.clues - 1, last: { seat: me, kind: 'clue', to: queued.to as number, ...(queued.color ? { color: queued.color as Color } : { rank: queued.rank as number }), touched } };
  })();
  // My own cards carry no id in the view: keep a local id per slot. A played/discarded slot drops out and the refill
  // is a new card at the end (it flies in from the deck); the others keep their ids, so they slide along.
  const ids = useRef<{ seq: number; list: string[]; n: number } | null>(null);
  const myLen = me >= 0 ? served.hands[me]?.length ?? 0 : 0;
  if (!ids.current) ids.current = { seq: served.seq, list: Array.from({ length: myLen }, (_, i) => `m${i}`), n: myLen };
  else if (ids.current.seq !== served.seq) {
    const r = ids.current;
    const list = r.list.slice();
    if (served.last?.seat === me && served.last.kind !== 'clue') { list.splice(lastIdx.current ?? 0, 1); lastIdx.current = null; }
    while (list.length < myLen) list.push(`m${r.n++}`);
    list.length = Math.min(list.length, myLen);
    ids.current = { seq: served.seq, list, n: r.n };
  }
  const myIds = ids.current.list;
  if (pendingIdx !== null) lastIdx.current = pendingIdx;
  const canPlay = legalActions.some((a) => a.type === 'play');
  const canDiscard = legalActions.some((a) => a.type === 'discard');
  const canClue = legalActions.some((a) => a.type === 'clue');
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${served.seq}|${queued ? JSON.stringify(queued) : ''}|${pendingIdx ?? ''}`);
  const cluePop = usePop(view.clues);
  const [mine, setMine] = useState<number | null>(null);
  const [target, setTarget] = useState<number | null>(null);
  useEffect(() => { setMine(null); setTarget(null); }, [view.seq]);
  const hint = expected as unknown as { type: string; to?: number; rank?: number; color?: Color; index?: number } | null;
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));
  const myTurn = canPlay;
  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : myTurn ? { tone: 'mine' as const, text: view.finalLeft !== null ? `${tx(terms.deck)} تمام شد: ${fa(view.finalLeft)} نوبت مانده` : `${tx(terms.clue)} بدهید، ${tx(terms.card)} ${tx(terms.playV)} یا ${tx(terms.discardV)}` }
      : { tone: 'wait' as const, text: `نوبت ${who(view.current)}` };
  const last = view.last;
  const framed = useInFrame() !== null;
  const inBar = useInBar(); // clue buttons live in the merged top bar on a BGA desktop table
  const railOn = framed || inBar;
  // My played card was waiting face down in the pending spot: it is revealed from there.
  const lastFrom = last ? (last.seat === me ? 'pending' : `seat-${last.seat}`) : undefined;
  const n = view.hands.length;
  const others = me < 0 ? view.hands.map((_, k) => k) : Array.from({ length: n - 1 }, (_, i) => (me + 1 + i) % n); // clockwise from you (H3)
  const tHand = target !== null ? view.hands[target]! : [];
  const clueColors = COLORS.filter((c) => tHand.some((h) => h.card?.c === c));
  const clueRanks = [1, 2, 3, 4, 5].filter((r) => tHand.some((h) => h.card?.r === r));

  return (
    <div className="hb" ref={root} data-seq={served.seq}>
      {status && <BarSlot><TurnIndicator tone={status.tone}>{status.text}</TurnIndicator></BarSlot>}
      {railOn && (
        <RailSlot>
          <p><T t={terms.clue} /> فقط رنگ یا عدد <T t={terms.cardsEz} /> هم‌تیمی را نشان می‌دهد و یک <T t={terms.token} /> خرج می‌کند؛ <T t={terms.cardsEz} /> خودتان را نمی‌بینید.{view.finalLeft !== null ? ` ${tx(terms.deck)} تمام شد؛ ${fa(view.finalLeft)} نوبت مانده.` : ''}</p>
        </RailSlot>
      )}

      <section className="hb__sky" aria-label={tx(terms.fireworks)}>
        <div className="hb__tokens">
          <span className={`hb__clues ${cluePop}`} key={`c${view.clues}`} aria-label={`${fa(view.clues)} ${tx(terms.clueToken)}`}>{Array.from({ length: 8 }, (_, i) => <img key={i} src={clue} alt="" className={i < view.clues ? 'on' : ''} />)}</span>
          <span className={last?.kind === 'play' && !last.ok ? 'hb__fuses bg-hit' : 'hb__fuses'} key={`f${view.fuses}`} aria-label={`${fa(view.fuses)} ${tx(terms.fuse)}`}>{Array.from({ length: 3 }, (_, i) => <img key={i} src={fuse} alt="" className={i < view.fuses ? 'on' : ''} />)}</span>
          <span className="hb__pending" data-flip-anchor="pending">
            {pendingIdx !== null && myIds[pendingIdx] && <span data-flip={myIds[pendingIdx]} className="hb-mine hb-mine--pending" aria-label={`${tx(terms.card)} شما در راه`}><span className="hb-mine__face">?</span></span>}
          </span>
          <span className="hb__score">امتیاز <b key={view.score} className="bg-pop">{fa(view.score)}</b> از ۲۵</span>
        </div>
        <div data-fit-board="" className="hb__stacks" style={{ backgroundImage: `url(${board})` }}>
          <span className="hb-deck" data-flip-anchor="deck" role="img" aria-label={`${tx(terms.deck)}: ${fa(view.deckCount)}`}><img src={backArt} alt="" draggable={false} /><b key={view.deckCount} className="bg-pop">{fa(view.deckCount)}</b></span>
          {COLORS.map((c) => (
            <span key={c} className={`hb-stack hb-c--${c} ${view.stacks[c] ? 'hb-stack--lit' : 'hb-stack--empty'}`} aria-label={`${COLOR_FA[c]} ${view.stacks[c] ? fa(view.stacks[c]) : '–'}`}>
              <img className="hb-stack__burst" key={`burst${view.stacks[c]}`} src={BURST[c]} alt="" aria-hidden="true" />
              {view.stacks[c] ? <span key={view.stacks[c]} className="hb-stack__top bg-pop" data-flip={last?.kind === 'play' && last.ok && CARDS[last.card!]!.c === c ? `c-${last.card}` : undefined} data-flip-from={lastFrom}><Firework c={c} n={view.stacks[c]} /></span> : <small>{COLOR_FA[c]}</small>}
            </span>
          ))}
          <span className="hb__miss">خطا {fa(3 - view.fuses)} از ۳</span>
        </div>
      </section>

      <ul className="hb__team" aria-label="هم‌تیمی‌ها">
        {others.map((k) => (
          <li key={k} data-flip-anchor={`seat-${k}`} className={['hb-mate', view.current === k && !view.outcome ? 'hb-mate--turn' : '', target === k ? 'hb-mate--on' : ''].join(' ')}>
            <div className="hb-mate__head">
              <bdi className="hb-mate__name">{who(k)}</bdi>
              {canClue && !busy && <button type="button" className={`hb-clueBtn ${hint?.type === 'clue' && hint.to === k && target !== k ? 'hb-hint' : ''}`} onClick={() => { setTarget(target === k ? null : k); setMine(null); }}><T t={terms.clue} /> <T t={terms.giveImp} /></button>}
            </div>
            <div className="hb-mate__hand">
              {view.hands[k]!.map((h, i) => (
                <span key={h.id} data-flip={`c-${h.id}`} data-flip-from="deck" className={`hb-slot ${last?.kind === 'clue' && last.to === k && last.touched?.includes(i) ? 'hb-slot--touched' : ''}`}>
                  {h.card ? <Firework c={h.card.c} n={h.card.r} peek /> : null}
                  <small className="hb-know">{h.color ? COLOR_FA[h.color] : ''}{h.rank ? ` ${fa(h.rank)}` : ''}</small>
                </span>
              ))}
            </div>
            {target === k && (
              <BarSlot><div className="hb-clues" role="group" aria-label={tx(terms.clue)}>
                {clueColors.map((c) => <button key={c} type="button" className={`hb-cl hb-c--${c} ${hint?.color === c ? 'hb-hint' : ''}`} disabled={busy} onClick={() => onAction({ type: 'clue', to: k, color: c })}>{COLOR_FA[c]}</button>)}
                {clueRanks.map((r) => <button key={r} type="button" className={`hb-cl hb-cl--n ${hint?.rank === r ? 'hb-hint' : ''}`} disabled={busy} onClick={() => onAction({ type: 'clue', to: k, rank: r })}>{fa(r)}</button>)}
              </div></BarSlot>
            )}
          </li>
        ))}
      </ul>

      {me >= 0 && !view.outcome && (
        <section className="hb__me" data-flip-anchor="hand-me" aria-label={`${tx(terms.cardsEz)} شما`}>
          <div className="hb__hand">
            {view.hands[me]!.map((h, i) => (i === pendingIdx ? null :
              <button key={myIds[i] ?? i} type="button" data-flip={myIds[i]} data-flip-from="deck" className={['hb-mine', mine === i ? 'hb-mine--on' : '', h.color ? `hb-c--${h.color}` : '', hint?.type === 'play' && hint.index === i && mine !== i ? 'hb-hint' : ''].join(' ')}
                disabled={!myTurn || busy} aria-pressed={mine === i} onClick={() => { setMine(mine === i ? null : i); setTarget(null); }} aria-label={`${tx(terms.card)} ${fa(i + 1)} شما`}>
                <span className="hb-mine__face">{h.rank ? fa(h.rank) : '?'}</span>
                <small>{h.color ? COLOR_FA[h.color] : 'رنگ؟'}</small>
                {(h.notColors.length > 0 || h.notRanks.length > 0) && <small className="hb-mine__not">نه: {[...h.notColors.map((c) => COLOR_FA[c]), ...h.notRanks.map(fa)].join('، ')}</small>}
              </button>
            ))}
          </div>
          {mine !== null && (
            <div className="hb__bar">
              <Button size="sm" disabled={busy} className={hint?.type === 'play' ? 'hb-hint' : ''} onClick={() => onAction({ type: 'play', index: mine })}><T t={terms.playN} /></Button>
              <Button size="sm" variant="secondary" disabled={busy || !canDiscard} onClick={() => onAction({ type: 'discard', index: mine })}><T t={terms.discardN} /></Button>
            </div>
          )}
        </section>
      )}

      {view.outcome && (
        <div className="hb__final">{view.hands.map((h, k) => <div key={k} className="hb__finalHand"><bdi>{who(k)}</bdi>{h.map((x, i) => x.card ? <Firework key={i} c={x.card.c} n={x.card.r} size="sm" /> : null)}</div>)}</div>
      )}
      {view.discard.length > 0 && (
        <div className="hb__discard" aria-label={tx(terms.discards)}>
          <small className="hb__discard-h"><T t={terms.discarded} /></small>
          {COLORS.map((c) => {
            const ids = view.discard.filter((id) => CARDS[id]!.c === c).sort((a, b) => CARDS[a]!.r - CARDS[b]!.r);
            return ids.length ? <div key={c} className={`hb__dline hb-c--${c}`}><b>{COLOR_FA[c]}</b>{ids.map((id) => <span key={id} data-flip={`c-${id}`} data-flip-from={last?.card === id ? lastFrom : 'deck'} className="hb-dc">{fa(CARDS[id]!.r)}<Preview className="hb-zoom"><Firework c={c} n={CARDS[id]!.r} /></Preview></span>)}</div> : null;
          })}
        </div>
      )}
    </div>
  );
}

// نامه عاشقانه renderer: parchment cards with a wax seal and a drawn emblem per role; opponents with their tokens,
// protection and discards; your two cards — tap one, then (if needed) a target and, for the Guard, a guess.
import './renderer.css';
import { useEffect, useRef, useState } from 'react';
import { BarSlot, Button, RailSlot, T, tx, useFlip, useInBar, useInFrame, useTermsLang, type GameRendererProps, type Term } from '@bg/ui';
import { Preview } from './preview.tsx';
import { terms } from './terms.ts';
import { type LoveLetterView } from './rules.ts';

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');
const CARD_T: Record<number, Term> = { 1: terms.guard, 2: terms.priest, 3: terms.baron, 4: terms.handmaid, 5: terms.prince, 6: terms.king, 7: terms.countess, 8: terms.princess };
const cardFa = (v: number) => tx(CARD_T[v]!);
const EFFECT_FA = (): Record<number, string> => ({
  1: `${tx(terms.card)} یک نفر را ${tx(terms.guessV)}`, 2: `${tx(terms.hand)} یک نفر را ${tx(terms.lookV)}`, 3: `${tx(terms.handsPl)} را ${tx(terms.compareV)}`, 4: `تا نوبت بعد ${tx(terms.protectedV)}`,
  5: `یک نفر ${tx(terms.cardPos)} را عوض کند`, 6: `${tx(terms.handYour)} را ${tx(terms.tradeV)}`, 7: `با ${tx(terms.king)} یا ${tx(terms.prince)} باید ${tx(terms.playN)} شود`, 8: `${tx(terms.discardV)}، می‌بازید`
});
const effectFa = (v: number) => EFFECT_FA()[v];

// Portraits are cut from the BGA Love Letter client art (see DECISIONS.md); decorative, the card name and value stay as text.
const GC = import.meta.glob<string>('./art/gc/love-letter-*.png', { eager: true, import: 'default' });
const gc = (n: string) => GC[`./art/gc/love-letter-${n}.png`]!;
const ART = (v: number) => gc(`role-${v}`);

function LLCard({ v, size = 'md', onClick, selected, hint, disabled, flip, flipFrom, peek }: { flip?: string; flipFrom?: string; peek?: boolean; v: number; size?: 'sm' | 'md' | 'lg'; onClick?: () => void; selected?: boolean; hint?: boolean; disabled?: boolean }) {
  const body = (
    <>
      <img className="ll-card__img" src={ART(v)} alt="" aria-hidden="true" draggable={false} />
      {peek && <Preview className="ll-zoom"><img src={ART(v)} alt="" /></Preview>}
    </>
  );
  const cls = ['ll-card', `ll-card--${size}`, `ll-card--v${v}`, selected ? 'll-card--sel' : '', hint ? 'll-card--hint' : ''].join(' ');
  return onClick
    ? <button type="button" className={cls} data-flip={flip} data-flip-from={flipFrom} onClick={onClick} disabled={disabled} aria-pressed={selected} aria-label={`${cardFa(v)} (${fa(v)}): ${effectFa(v)}`}>{body}</button>
    : <span className={cls} data-flip={flip} data-flip-from={flipFrom} aria-label={`${cardFa(v)} (${fa(v)})`}>{body}</span>;
}

/** Hand card id: round, value and which copy of that value it is in the hand. */
const handId = (round: number, hand: number[], k: number) => `h-${round}-${hand[k]}-${hand.slice(0, k).filter((x) => x === hand[k]).length}`;

export default function LoveLetterRenderer({ view: served, legalActions, mySeat, seatName, busy, onAction, expected, queued }: GameRendererProps<LoveLetterView>) {
  useTermsLang(); // re-render when the terms language changes
  const me = mySeat ?? -1;
  // Undo-window preview: the card I play leaves my hand for my discard pile at once (its effect waits for the server).
  // The discarded copy keeps the hand card's id, so it flies there, flies back on undo, and stays put once confirmed.
  const alias = useRef<{ round: number; map: Map<string, { id: string; v: number }> }>({ round: served.round, map: new Map() });
  if (alias.current.round !== served.round) alias.current = { round: served.round, map: new Map() };
  const view: LoveLetterView = (() => {
    if (queued?.type !== 'play' || !served.hand || me < 0) return served;
    const k = served.hand.lastIndexOf(queued.card as number);
    if (k < 0) return served;
    alias.current.map.set(`d-${served.round}-${me}-${served.discards[me]!.length}`, { id: handId(served.round, served.hand, k), v: served.hand[k]! });
    return { ...served, hand: served.hand.filter((_, i) => i !== k), discards: served.discards.map((d, s) => (s === me ? [...d, served.hand![k]!] : d)) };
  })();
  const handIds = view.hand ? view.hand.map((_, k) => handId(view.round, view.hand!, k)) : [];
  const discardId = (s: number, k: number) => {
    const id = `d-${view.round}-${s}-${k}`, a = s === me ? alias.current.map.get(id) : undefined;
    return a && a.v === view.discards[s]![k] && !handIds.includes(a.id) ? a.id : id;
  };
  const plays = legalActions.filter((a) => a.type === 'play') as unknown as { card: number; targets: number[] }[];
  const myTurn = plays.length > 0;
  const [card, setCard] = useState<number | null>(null);
  const [target, setTarget] = useState<number | null>(null);
  const lastSeq = served.log.at(-1)?.seq ?? 0;
  useEffect(() => { setCard(null); setTarget(null); }, [lastSeq, view.round]);
  const hint = expected?.type === 'play' ? (expected as unknown as { card: number; target?: number; guess?: number }) : null;
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${lastSeq}|${queued ? JSON.stringify(queued) : ''}`);
  const lastEnd = view.log.at(-1);
  const knocked = lastEnd?.t === 'out' ? lastEnd.seat : -1;
  const chosen = plays.find((p) => p.card === card);

  const send = (c: number, t?: number, g?: number) => {
    onAction({ type: 'play', card: c, ...(t !== undefined ? { target: t } : {}), ...(g !== undefined ? { guess: g } : {}) });
    setCard(null); setTarget(null);
  };
  const pickCard = (c: number) => {
    const opt = plays.find((p) => p.card === c)!;
    if (!opt.targets.length) return send(c); // no target needed (or nobody can be targeted)
    setCard(c); setTarget(null);
  };
  const pickTarget = (t: number) => { if (card === 1) setTarget(t); else send(card!, t); };

  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : myTurn ? { tone: 'mine' as const, text: card === null ? `یک ${tx(terms.card)} را ${tx(terms.playV)}` : target === null ? `${tx(terms.target)} را انتخاب کنید` : `${tx(terms.card)} او را ${tx(terms.guessV)}` }
      : { tone: 'wait' as const, text: `نوبت ${view.current === null ? '' : seatName(view.current)}` };

  const framed = useInFrame() !== null; // the shell draws seats, tokens, whose-turn and the events log
  const inBar = useInBar();
  const railOn = framed || inBar; // the rail hosts the hint in the frame and in the BGA table
  // The 16 cards of the deck as tokens; the ones already seen (face-up, every discard, my hand) are faded (LL5).
  const seenCards = [...view.faceUp, ...view.discards.flat(), ...(view.hand ?? [])];
  const TOKENS = [1, 1, 1, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 7, 8];
  const left = new Map<number, number>();
  for (const c of seenCards) left.set(c, (left.get(c) ?? 0) + 1);
  const toks = TOKENS.map((v) => { const n = left.get(v) ?? 0; if (n > 0) left.set(v, n - 1); return { v, seen: n > 0 }; });
  const lastPlay = [...view.log].reverse().find((e) => e.t === 'play');

  return (
    <div className="ll" ref={root} data-seq={lastSeq}>
      {railOn && (
        <RailSlot>
          {status && <p><b>{status.text}</b></p>}
          <p>{card !== null ? effectFa(card) : `یک ${tx(terms.card)} ${tx(terms.playV)} و اثرش را اجرا کنید؛ در پایان ${tx(terms.round)} بالاترین ${tx(terms.card)} می‌برد. با ${tx(terms.prince)} یا ${tx(terms.king)}، ${tx(terms.princess)} را هرگز نگه ندارید.`}</p>
        </RailSlot>
      )}

      <ul className="ll__players" aria-label="بازیکنان">
        {view.tokens.map((t, s) => {
          const targetable = card !== null && chosen?.targets.includes(s) && target === null;
          // In the frame the seat plates carry name, tokens and protection: a band with no discard to show stays out (QA round 2).
          if (framed && !targetable && !view.discards[s]!.length) return null;
          return (
            <li key={s} data-flip-anchor={s === mySeat ? 'hand' : `seat-${s}`} className={['ll-pl', s === mySeat ? '' : 'll-pl--opp', s === knocked ? 'bg-hit' : '', s === view.current && !view.outcome ? 'll-pl--turn' : '', view.inRound[s] ? '' : 'll-pl--out', s === mySeat ? 'll-pl--me' : ''].join(' ')}>
              {framed ? <bdi className="ll-pl__name">{who(s)}</bdi> : <div className="ll-pl__head">
                <bdi className="ll-pl__name">{who(s)}</bdi>
                {view.protectedSeats[s] && <span className="ll-pl__shield" title={tx(terms.protectedTitle)}>🛡</span>}
                {!view.inRound[s] && view.active[s] && <span className="ll-pl__state">بیرون از <T t={terms.round} /></span>}
                <span className="ll-pl__tokens" aria-label={`${fa(t)} ${tx(terms.tokenN)} از ${fa(view.goal)}`}>
                  {Array.from({ length: view.goal }, (_, k) => <i key={`${k}-${k < t}`} className={k < t ? 'on bg-pop' : ''} />)}
                </span>
              </div>}
              {s !== mySeat && view.inRound[s] && <div className="ll-pl__hand" aria-label={`${fa(view.handCounts[s]!)} ${tx(terms.card)} در ${tx(terms.hand)}`}>{Array.from({ length: view.handCounts[s]! }, (_, k) => <img key={k} className="ll-pl__back" src={gc('back')} alt="" aria-hidden="true" draggable={false} />)}</div>}
              <div className="ll-pl__discards">{view.discards[s]!.map((c, k) => <LLCard key={k} v={c} size="sm" peek flip={discardId(s, k)} flipFrom={s === mySeat ? 'hand' : `seat-${s}`} />)}</div>
              {targetable && (
                <Button size="sm" className={hint?.target === s ? 'll-target--hint' : ''} disabled={busy} onClick={() => pickTarget(s)}>
                  {card === 5 && s === mySeat ? 'خودم' : `انتخاب ${who(s)}`}
                </Button>
              )}
            </li>
          );
        })}
      </ul>

      <div data-fit-board="" className="ll__table">
        {/* LL4: the set-aside card, face down (the view only says that it exists) */}
        {view.asideFaceDown && <div className="ll__aside" aria-label="یک کارت کنار گذاشته، رو به پایین"><img className="ll-aside__back" src={gc('back')} alt="" aria-hidden="true" /></div>}
        <div className="ll-deck" data-flip-anchor="deck" aria-label={`${fa(view.deckCount)} ${tx(terms.card)} در ${tx(terms.deck)}`}>
          <img className="ll-deck__back" src={gc('back')} alt="" aria-hidden="true" /><span className="ll-deck__n">{fa(view.deckCount)}</span>
        </div>
        {lastPlay && lastPlay.t === 'play' && <div className="ll__lastplay" aria-label="آخرین کارت بازی‌شده"><LLCard v={lastPlay.card} size="lg" peek /></div>}
        {view.faceUp.length > 0 && <div className="ll__faceup" aria-label={`${tx(terms.cardsEz)} رو کنار گذاشته`}>{view.faceUp.map((c, k) => <LLCard key={k} v={c} size="sm" peek flip={`f-${view.round}-${k}`} flipFrom="deck" />)}</div>}
      </div>

      <ul className="ll__tokens" aria-label="کارت‌های رو نشده">{toks.map((t, k) => <li key={k} className={t.seen ? 'is-seen' : ''}>{fa(t.v)}</li>)}</ul>

      {view.seen && (
        <p key={view.seen.seq} className="ll__seen" role="status">
          فقط شما می‌بینید: <T t={terms.card} /> <bdi>{who(view.seen.seat)}</bdi> «{cardFa(view.seen.card)}» است.
        </p>
      )}

      {card === 1 && target !== null && (
        <BarSlot><div className="ll__guess" role="group" aria-label={`${tx(terms.guessN)} ${tx(terms.card)}`}>
          {[2, 3, 4, 5, 6, 7, 8].map((g) => (
            <button key={g} type="button" className={hint?.guess === g ? 'll-guess ll-guess--hint' : 'll-guess'} disabled={busy} onClick={() => send(1, target, g)}>
              <img src={gc(`guess-${g}`)} alt="" aria-hidden="true" width={28} height={28} />{fa(g)} {cardFa(g)}
            </button>
          ))}
        </div></BarSlot>
      )}

      {view.hand && view.inRound[mySeat ?? 0] && !view.outcome && (
        <div className="ll__hand" data-flip-anchor="hand" role="group" aria-label={`${tx(terms.hand)} شما`}>
          {view.hand.map((c, k) => (
            <LLCard key={handIds[k]} flip={handIds[k]} flipFrom="deck" v={c} onClick={myTurn && plays.some((p) => p.card === c) && !busy ? () => pickCard(c) : undefined}
              selected={card === c} peek hint={hint?.card === c && card === null} />
          ))}
          {card !== null && <Button size="sm" variant="ghost" onClick={() => { setCard(null); setTarget(null); }}>انتخاب دوباره</Button>}
        </div>
      )}

    </div>
  );
}

// کاغذ و دریا renderer: origami on a paper sea. Folded-paper cards in their colour with a geometric creature, the
// deck and two discard piles, the private draw-two choice, and your hand where two cards make a duo. Once you have 7
// points «بس!» and «آخرین فرصت» appear.
import './renderer.css';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BarSlot, Button, HoverLayer, TurnIndicator, T, tx, type Term, useTermsLang, useFlip, usePrevious, type GameRendererProps } from '@bg/ui';
import { terms } from './terms.ts';
import { BACK, FACE } from './art.ts';
import photos from './art/photos.webp';
import { CARDS, duoKind, type Kind, type SspView } from './rules.ts';

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');
export const KIND_T: Record<Kind, Term> = {
  crab: terms.crab, boat: terms.boat, fish: terms.fish, swimmer: terms.swimmer, shark: terms.shark, shell: terms.shell, octopus: terms.octopus, penguin: terms.penguin,
  sailor: terms.sailor, lighthouse: terms.lighthouse, shoal: terms.shoal, colony: terms.colony, captain: terms.captain, mermaid: terms.mermaid
};
export const kindName = (k: Kind) => tx(KIND_T[k]);
// Origami photos are the BGA Sea Salt & Paper client art (see DECISIONS.md): photos.webp holds the picture part of its 55
// cards (10 × 6). A card shows the printed card of its kind and colour, or the first of its kind; its colour stays as the frame.
const PHOTO: Record<string, number> = { 'mermaid/white': 0, 'crab/navy': 1, 'crab/sky': 3, 'crab/black': 5, 'crab/yellow': 6, 'crab/green': 8, 'crab/gray': 9, 'boat/navy': 10, 'boat/sky': 12, 'boat/black': 14, 'boat/yellow': 16, 'fish/navy': 18, 'fish/sky': 20, 'fish/black': 21, 'fish/yellow': 23, 'fish/green': 24, 'swimmer/navy': 25, 'swimmer/sky': 26, 'swimmer/black': 27, 'swimmer/yellow': 28, 'swimmer/orange': 29, 'shark/navy': 30, 'shark/sky': 31, 'shark/black': 32, 'shark/green': 33, 'shark/purple': 34, 'shell/navy': 35, 'shell/sky': 36, 'shell/black': 37, 'shell/yellow': 38, 'shell/green': 39, 'shell/gray': 40, 'octopus/sky': 41, 'octopus/yellow': 42, 'octopus/green': 43, 'octopus/purple': 44, 'octopus/gray': 45, 'penguin/purple': 46, 'penguin/orange': 47, 'penguin/pink': 48, 'sailor/pink': 49, 'sailor/orange': 50, 'lighthouse/purple': 51, 'shoal/gray': 52, 'colony/green': 53, 'captain/orange': 54 };
const photo = (kind: Kind, color: string) => {
  const i = PHOTO[`${kind}/${color}`] ?? Object.entries(PHOTO).filter(([k]) => k.startsWith(`${kind}/`)).map(([, v]) => v).sort((x, y) => x - y)[0]!;
  return { backgroundImage: `url(${photos})`, backgroundPosition: `${((i % 10) / 9) * 100}% ${(Math.floor(i / 10) / 5) * 100}%` };
};

/** P6: hover/focus preview at 300 px. The trigger is the button the card sits in, else the card itself; the layer is the shared HoverLayer. */
function Peek({ children }: { children: ReactNode }) {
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
  return <><span ref={setAnchor} hidden /><HoverLayer trigger={trigger} open={on} className="sp2-peek">{children}</HoverLayer></>;
}

export function PaperCard({ id, size = 'md', from, exit, flip = true, peek = true }: { id: number; size?: 'sm' | 'md'; from?: string; exit?: string; flip?: boolean; peek?: boolean }) {
  useTermsLang();
  const c = CARDS[id]!;
  const face = FACE[PHOTO[`${c.kind}/${c.color}`] ?? -1];
  // A card whose kind and colour is not one of the 55 printed slots keeps the sprite picture in a coloured frame.
  if (face) return <span className={`sp2-card sp2-card--${size} sp2-card--face`} data-flip={flip ? `c-${id}` : undefined} data-flip-from={from} data-flip-exit={exit} aria-label={kindName(c.kind)}><img src={face} alt="" draggable={false} />{peek && <Peek><PaperCard id={id} flip={false} peek={false} /></Peek>}</span>;
  return (
    <span className={`sp2-card sp2-card--${size} sp2-c--${c.color}`} data-flip={flip ? `c-${id}` : undefined} data-flip-from={from} data-flip-exit={exit} aria-label={kindName(c.kind)}>
      <span className="sp2-card__art" style={photo(c.kind, c.color)} aria-hidden="true" />
      {size === 'md' && <small>{kindName(c.kind)}</small>}
      {peek && <Peek><PaperCard id={id} flip={false} peek={false} /></Peek>}
    </span>
  );
}

export default function SspRenderer({ view, legalActions, mySeat, seatName, busy: sending, onAction, expected, queued }: GameRendererProps<SspView>) {
  useTermsLang();
  const me = mySeat ?? -1;
  const isQueued = !!queued;
  const busy = sending || isQueued;
  const has = (t: string, call?: string) => legalActions.some((a) => a.type === t && (call === undefined || a.call === call));
  const takes = new Set(legalActions.filter((a) => a.type === 'take').map((a) => a.pile as number));
  const keep = legalActions.find((a) => a.type === 'keep') as { options: number[]; mustPile: number } | undefined;
  const [sel, setSel] = useState<number[]>([]);
  const [kept, setKept] = useState<number | null>(null);
  useEffect(() => { setSel([]); setKept(null); }, [view.seq, isQueued]);
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${view.seq}|${queued ? JSON.stringify(queued) : ''}`);
  const actor = view.last ? (view.last.seat === me ? 'hand' : `seat-${view.last.seat}`) : 'deck';
  // A pile's top card that was just put there comes from the actor; one uncovered by a take just appears.
  const prevCounts = usePrevious(view.seq, view.pileCounts);
  const prevHands = usePrevious(view.seq, view.handCount);
  // Undo window: my keep / take / duo / crab pick is shown at once with cards I can already see; undo puts them back.
  let hand = view.hand;
  let piles: [number | null, number | null] = view.piles;
  let drawn = view.drawn;
  let crabCards = view.crabCards;
  const played = view.played.slice();
  const covered: [boolean, boolean] = [false, false];
  if (queued && hand) {
    if (queued.type === 'keep') {
      const card = queued.card as number, pile = queued.pile as 0 | 1;
      hand = [...hand, card];
      piles = pile === 0 ? [drawn?.find((x) => x !== card) ?? piles[0], piles[1]] : [piles[0], drawn?.find((x) => x !== card) ?? piles[1]];
      drawn = null;
    } else if (queued.type === 'take') {
      const pile = queued.pile as 0 | 1, top = piles[pile];
      if (top !== null) {
        hand = [...hand, top];
        piles = pile === 0 ? [null, piles[1]] : [piles[0], null];
        covered[pile] = view.pileCounts[pile] > 1;
      }
    } else if (queued.type === 'duo') {
      const cards = queued.cards as number[];
      hand = hand.filter((x) => !cards.includes(x));
      played[me] = [...played[me]!, ...cards];
    } else if (queued.type === 'crabTake') {
      hand = [...hand, queued.card as number];
      crabCards = null;
    }
  }
  const hint = expected as unknown as { type: string; pile?: number; call?: string } | null;
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));
  const duo = sel.length === 2 ? duoKind(sel[0]!, sel[1]!) : null;
  const myTurn = view.current === mySeat && !view.outcome;
  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : myTurn ? {
      tone: 'mine' as const,
      text: view.phase === 'draw' ? (view.lastChance ? `${tx(terms.lastChance)}! ${tx(terms.drawPromptLast)}` : tx(terms.drawPrompt))
        : view.phase === 'choose' ? tx(terms.choosePrompt)
          : view.phase === 'crab' ? tx(terms.crabPrompt) : tx(terms.actPrompt)
    }
      : { tone: 'wait' as const, text: `نوبت ${who(view.current)}${view.lastChance ? ` (${tx(terms.lastChanceEz)} ${who(view.lastChance.caller)})` : ''}` };

  return (
    <div className={"sp2"} ref={root} data-seq={view.seq} data-phase={view.phase}>
      {status && <BarSlot><TurnIndicator tone={status.tone}>{status.text}</TurnIndicator></BarSlot>}
      <p className="sp2__round"><T t={terms.round} /> {fa(view.round)}، هدف {fa(view.target)} امتیاز</p>

      <ul className="sp2__players" aria-label="بازیکنان">
        {(view.outcome ? view.outcome.placements.map((x) => x.seat) : [...view.scores.map((_, k) => k)].sort((a, b) => Number(b === me) - Number(a === me))).map((s) => (
          <li key={s} data-flip-anchor={`seat-${s}`} className={['sp2-pl', view.current === s && !view.outcome ? 'sp2-pl--turn' : '', s === mySeat ? 'sp2-pl--me' : '', view.outcome?.placements[0]?.seat === s ? 'sp2-pl--win' : ''].join(' ')}>
            <div className="sp2-pl__head"><bdi className="sp2-pl__name">{who(s)}</bdi><span className="sp2-pl__score bg-pop" key={view.scores[s]}>{fa(view.scores[s]!)}</span><span key={`h${view.handCount[s]}`} className={prevHands && prevHands[s] !== view.handCount[s] ? 'bg-pop' : ''}>{fa(view.handCount[s]!)} <T t={terms.cardsInHand} /></span></div>
            {s !== me && view.handCount[s]! > 0 && <span className="sp2-pl__backs" aria-hidden="true"><img src={BACK} alt="" draggable={false} /><b>{fa(view.handCount[s]!)}</b></span>}
            {s !== me && view.last?.seat === s && view.last.kind === 'take' && <span className="sp2-pl__took" aria-label={tx(terms.tookFromPile)}><PaperCard id={Number(view.last.detail)} size="sm" /></span>}
            {played[s]!.length > 0 && <div className="sp2-pl__played">{played[s]!.map((id) => <PaperCard key={id} id={id} size="sm" from={s === me ? 'hand' : `seat-${s}`} />)}</div>}
          </li>
        ))}
      </ul>

      {!view.outcome && (
        <section data-fit-board="" className="sp2__sea" aria-label={tx(terms.deckAndPiles)}>
          <button type="button" data-flip-anchor="deck" className={['sp2-deck', hint?.type === 'draw' ? 'sp2-hint' : ''].join(' ')} disabled={!has('draw') || busy} onClick={() => onAction({ type: 'draw' })}>
            <img className="sp2-deck__img" src={BACK} alt="" draggable={false} /><span><T t={terms.deck} />: {fa(view.deckCount)}</span>
          </button>
          {([0, 1] as const).map((pile) => {
            const top = piles[pile];
            const placed = !prevCounts || view.pileCounts[pile] > prevCounts[pile];
            const canPut = keep && kept !== null && (keep.mustPile < 0 || keep.mustPile === pile);
            return (
              <button key={pile} type="button" className={['sp2-pile', takes.has(pile) || canPut ? 'sp2-pile--can' : '', hint?.type === 'take' && hint.pile === pile ? 'sp2-hint' : ''].join(' ')}
                disabled={busy || !(takes.has(pile) || canPut)} onClick={() => (canPut ? onAction({ type: 'keep', card: kept!, pile }) : onAction({ type: 'take', pile }))}
                aria-label={canPut ? `${tx(terms.placeOn)} ${fa(pile + 1)}` : `${tx(terms.takeFrom)} ${fa(pile + 1)}`}>
                {top !== null ? <PaperCard id={top} from={placed ? actor : undefined} /> : <span className="sp2-pile__empty">{covered[pile] ? '…' : tx(terms.empty)}</span>}
                <small>{fa(view.pileCounts[pile])} <T t={terms.card} /></small>
              </button>
            );
          })}
        </section>
      )}

      {drawn && keep && (
        <div className="sp2__choice" role="group" aria-label={tx(terms.drawnCards)}>
          {drawn.map((id) => (
            <button key={id} type="button" className={`sp2-pick ${kept === id ? 'sp2-pick--on' : ''}`} aria-pressed={kept === id} onClick={() => setKept(kept === id ? null : id)}><PaperCard id={id} from="deck" /></button>
          ))}
          <span className="sp2__note">{kept === null ? tx(terms.whichKeep) : tx(terms.tapPile)}</span>
        </div>
      )}

      {crabCards && (
        <div className="sp2__choice" role="group" aria-label={tx(terms.pileCards)}>
          {crabCards.map((id) => <button key={id} type="button" className="sp2-pick" disabled={busy} onClick={() => onAction({ type: 'crabTake', card: id })}><PaperCard id={id} from="deck" /></button>)}
        </div>
      )}

      {hand && !view.outcome && (
        <section className="sp2__me" aria-label={tx(terms.yourHand)}>
          <p className="sp2__pts"><T t={terms.roundPoints} /> <b>{fa(view.myPoints ?? 0)}</b></p>
          <div className="sp2__hand" data-flip-anchor="hand">
            {hand.map((id) => (
              <button key={id} type="button" className={`sp2-pick ${sel.includes(id) ? 'sp2-pick--on' : ''}`} aria-pressed={sel.includes(id)} disabled={!has('duo') || busy}
                onClick={() => setSel(sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id].slice(-2))}><PaperCard id={id} from="deck" exit={`seat-${view.current}`} /></button>
            ))}
            {!hand.length && <span className="sp2__note"><T t={terms.handEmpty} /></span>}
          </div>
          {has('duo') && duo && (
            <BarSlot><div className="sp2__bar">
              {duo === 'crab' && ([0, 1] as const).map((pile) => <Button key={pile} size="sm" disabled={busy || !view.pileCounts[pile]} onClick={() => onAction({ type: 'duo', cards: [sel[0]!, sel[1]!], pile })}><T t={terms.crabsPile} /> {fa(pile + 1)}</Button>)}
              {duo === 'shark' && view.scores.map((_, k) => k).filter((k) => k !== me && view.handCount[k]).map((k) => <Button key={k} size="sm" disabled={busy} onClick={() => onAction({ type: 'duo', cards: [sel[0]!, sel[1]!], target: k })}><T t={terms.steal} /> <bdi>{who(k)}</bdi></Button>)}
              {(duo === 'boat' || duo === 'fish') && <Button size="sm" disabled={busy || (duo === 'fish' && !view.deckCount)} onClick={() => onAction({ type: 'duo', cards: [sel[0]!, sel[1]!] })}><T t={terms.play} /> <T t={terms.duo} /> {duo === 'boat' ? tx(terms.parenExtra) : tx(terms.parenDraw)}</Button>}
            </div></BarSlot>
          )}
          {view.phase === 'act' && myTurn && (
            <BarSlot><div className="sp2__bar">
              <Button size="sm" variant="secondary" disabled={busy} className={hint?.type === 'end' && hint.call === 'pass' ? 'sp2-hint' : ''} onClick={() => onAction({ type: 'end', call: 'pass' })}>{view.extraTurn ? tx(terms.extraTurn) : 'پایان نوبت'}</Button>
              {has('end', 'stop') && <Button size="sm" disabled={busy} className={hint?.call === 'stop' ? 'sp2-hint' : ''} onClick={() => onAction({ type: 'end', call: 'stop' })}>{tx(terms.stop)}!</Button>}
              {has('end', 'last') && <Button size="sm" disabled={busy} onClick={() => onAction({ type: 'end', call: 'last' })}><T t={terms.lastChance} /></Button>}
            </div></BarSlot>
          )}
        </section>
      )}

      {view.roundLog.length > 0 && (
        <table className="sp2__log"><thead><tr><th scope="col"><T t={terms.round} /></th>{view.scores.map((_, k) => <th key={k} scope="col"><bdi>{who(k)}</bdi></th>)}</tr></thead>
          <tbody>{view.roundLog.map((r, i) => <tr key={i}><th scope="row">{fa(i + 1)} {r.call === 'stop' ? tx(terms.stop) : r.call === 'last' ? tx(terms.lastChance) : tx(terms.deckOut)}</th>{r.gains.map((g, k) => <td key={k}>{fa(g)}</td>)}</tr>)}</tbody></table>
      )}
    </div>
  );
}

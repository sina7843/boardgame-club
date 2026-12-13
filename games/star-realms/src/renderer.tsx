// نبرد ستاره‌ها renderer: a starfield bridge. Cards have faction-coloured frames (federation blue, blob green, cult
// red, empire gold), their effects as small icon rows (primary, ally ⟡, scrap ♻). Opponent and your own authority sit
// at either end; the trade row runs through the middle; played ships and bases form your fleet line.
import './renderer.css';
import { useEffect, useId, useRef, useState } from 'react';
import { BarSlot, Button, HoverLayer, RailSlot, T, tx, useTermsLang, useFlip, useInFrame, usePop, type GameRendererProps, DockSlot } from '@bg/ui';
import fed from './art/sr-f-fed.png';
import blob from './art/fac-blob.webp';
import cult from './art/sr-f-cult.png';
import emp from './art/sr-f-emp.png';
import { terms, cardName } from './terms.ts';
import { TYPE, type Faction, type Fx, type SrView } from './rules.ts';

// Faction emblems are cut from a generated sprite sheet (see DECISIONS.md); 'none' keeps the plain glyph.
const EMBLEM: Partial<Record<Faction, string>> = { fed, blob, cult, emp };

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');
const baseText = (b: { defense: number; outpost?: boolean }) => `، ${tx(terms.base)} ${fa(b.defense)}${b.outpost ? ` (${tx(terms.outpost)})` : ''}`;

export function fxText(fx: Fx | undefined) {
  if (!fx) return '';
  return [fx.trade ? `◈${fa(fx.trade)}` : '', fx.combat ? `✸${fa(fx.combat)}` : '', fx.authority ? `♥${fa(fx.authority)}` : '', fx.draw ? `+${fa(fx.draw)} ${tx(terms.card)}` : '',
    fx.scrap ? `${tx(terms.scrap)} ${fa(fx.scrap)}` : '', fx.scrapRow ? tx(terms.scrapRowFx) : '', fx.oppDiscard ? `${tx(terms.opp)} −۱ ${tx(terms.card)}` : ''].filter(Boolean).join(' ');
}

// Handoff card faces (design/games/group-d/art/star-realms): the printed name, cost and abilities of each engine type.
const FACE = import.meta.glob<string>('./art/sr-*.png', { eager: true, import: 'default' });
const faceOf = (k: string) => FACE[`./art/sr-${k}.png`];

/** P5: hover/focus on a card (or the button holding it) shows its face at 320 px in the shared HoverLayer (portal, --z-pop). */
function Peek({ k, size }: { k: string; size: 'sm' | 'md' }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [on, setOn] = useState(false);
  const uid = useId();
  const trigger = (anchor?.closest('button') as HTMLElement | null) ?? anchor?.parentElement ?? null;
  useEffect(() => {
    if (!trigger) return;
    if (!trigger.id) trigger.id = `sr-${uid.replace(/:/g, '')}`;
    const show = () => setOn(true), hide = () => setOn(false);
    const ev: [string, () => void][] = [['mouseenter', show], ['mouseleave', hide], ['focusin', show], ['focusout', hide]];
    ev.forEach(([e, f]) => trigger.addEventListener(e, f));
    return () => ev.forEach(([e, f]) => trigger.removeEventListener(e, f));
  }, [trigger, uid]);
  void size;
  return <><span ref={setAnchor} hidden /><HoverLayer trigger={trigger} open={on} className="sr sr-peek"><SrCard k={k} size="md" peek={false} /></HoverLayer></>;
}

export function SrCard({ k, size = 'md', peek = true }: { k: string; size?: 'sm' | 'md'; peek?: boolean }) {
  useTermsLang();
  const t = TYPE[k]!;
  const face = faceOf(k);
  if (face) return <span className={`sr-card sr-card--${size} sr-card--face`} aria-label={`${cardName(k)}${t.base ? baseText(t.base) : ''}: ${fxText(t.fx)}`}><img src={face} alt="" draggable={false} />{peek && <Peek k={k} size={size} />}</span>;
  return (
    <span className={`sr-card sr-card--${size} sr-f--${t.faction} ${t.base ? 'sr-card--base' : ''}`} aria-label={`${cardName(k)}${t.base ? baseText(t.base) : ''}: ${fxText(t.fx)}`}>
      {peek && <Peek k={k} size={size} />}
      {EMBLEM[t.faction] && <img className="sr-card__emb" src={EMBLEM[t.faction]} alt="" aria-hidden="true" />}
      {t.cost > 0 && <b className="sr-card__cost">{fa(t.cost)}</b>}
      <span className="sr-card__name">{cardName(k)}</span>
      <span className="sr-card__fx">{fxText(t.fx)}</span>
      {size === 'md' && t.ally && <span className="sr-card__ally">⟡ {fxText(t.ally)}</span>}
      {size === 'md' && t.scrapSelf && <span className="sr-card__scrap">♻ {fxText(t.scrapSelf)}</span>}
      {t.base && <i className={`sr-card__def ${t.base.outpost ? 'is-outpost' : ''}`}>{fa(t.base.defense)}</i>}
    </span>
  );
}

type Hint = { type: string; index?: number; base?: number } | null;
type Queued = { type: string; index?: number; slot?: number; base?: number; card?: number; from?: string };

/** A counter that pops only when it changed (and shakes when authority dropped). */
function Num({ n, hit, className = '' }: { n: number; hit?: boolean; className?: string }) {
  const last = useRef({ n, down: false });
  if (last.current.n !== n) last.current = { n, down: n < last.current.n };
  const pop = usePop(n);
  return <b key={n} className={`${className} ${hit && last.current.down ? 'bg-hit' : pop}`}>{fa(Math.max(0, n))}</b>;
}

/**
 * My queued move shown at once with what I already know: a played card moves to the fleet, a bought card to my
 * header chip (its slot stays empty — the replacement is a hidden draw), an end of turn clears hand and fleet to the
 * discard (the new hand is drawn by the server), an attack lowers authority or removes the base, scraps leave.
 */
function preview(v: SrView, q: Queued | null | undefined, me: number): { view: SrView; bought: number | null } {
  if (!q || !v.hand) return { view: v, bought: null };
  const hand = v.hand;
  switch (q.type) {
    case 'play': return { view: { ...v, hand: hand.filter((_, i) => i !== q.index), inPlay: [...v.inPlay, hand[q.index!]!] }, bought: null };
    case 'playAll': return { view: { ...v, hand: [], inPlay: [...v.inPlay, ...hand] }, bought: null };
    case 'buy': {
      const id = q.slot !== undefined && q.slot < 5 ? v.row[q.slot] : null;
      return id === null || id === undefined ? { view: v, bought: null } : { view: { ...v, row: v.row.map((x, i) => (i === q.slot ? null : x)) }, bought: id };
    }
    case 'endTurn': return { view: { ...v, hand: [], inPlay: [] }, bought: null };
    case 'discard': case 'scrapCard': return q.from === 'discard' ? { view: v, bought: null } : { view: { ...v, hand: hand.filter((_, i) => i !== q.index) }, bought: null };
    case 'scrapSelf': return { view: { ...v, inPlay: v.inPlay.filter((x) => x !== q.card), sides: v.sides.map((sd) => ({ ...sd, bases: sd.bases.filter((x) => x !== q.card) })) }, bought: null };
    case 'attack': return {
      view: { ...v, sides: v.sides.map((sd, s) => (s === me ? sd : q.base === -1 ? { ...sd, authority: sd.authority - v.pool.combat } : { ...sd, bases: sd.bases.filter((x) => x !== q.base) })) },
      bought: null
    };
    default: return { view: v, bought: null };
  }
}

export default function StarRealmsRenderer({ view: served, legalActions, mySeat, seatName, busy, onAction, expected, queued }: GameRendererProps<SrView>) {
  useTermsLang();
  const me = mySeat ?? 0;
  const q = queued as Queued | null | undefined;
  const { view, bought } = preview(served, q, me);
  // Cards glide: market → buyer's header chip, trade deck → market, hand → fleet/bases, opponent's plays from their
  // side, the draw pile → hand; cards that go to a discard pile fly there, scrapped market cards drop.
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${view.seq}|${q ? JSON.stringify(q) : ''}`);
  const opp = 1 - me;
  const framed = useInFrame() !== null; // the shell draws players, authority and whose-turn
  const hint = expected as unknown as Hint;
  const has = (t: string) => legalActions.some((a) => a.type === t);
  const attackable = new Set(legalActions.filter((a) => a.type === 'attack').map((a) => a.base as number));
  const buyable = new Set(legalActions.filter((a) => a.type === 'buy').map((a) => a.slot as number));
  const scrapSelf = new Set(legalActions.filter((a) => a.type === 'scrapSelf').map((a) => a.card as number));
  const discarding = has('discard');
  const myTurn = view.current === me && !view.outcome;
  const k = (id: number) => view.cards[id]!;
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));
  const mine = view.sides[me]!;
  const theirs = view.sides[opp]!;
  // The card a side just bought (or lost to a destroyed base) lands in a chip in its header: it is the visible discard.
  const chip = (seat: number) => {
    if (seat === me && bought !== null) return <span className="sr-chip" data-flip={`c${bought}`} data-flip-exit={`discard-${seat}`}>{cardName(k(bought))}</span>;
    const l = view.last;
    if (!l || l.card === undefined) return null;
    const got = l.kind === 'buy' ? l.seat === seat : l.kind === 'destroy' ? l.seat !== seat : false;
    if (!got) return null;
    const t = TYPE[k(l.card)]!;
    return <span className="sr-chip" data-flip={`c${l.card}`} data-flip-from={t.key === 'explorer' ? 'explorer' : undefined} data-flip-exit={`discard-${seat}`}>{cardName(k(l.card))}</span>;
  };

  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : discarding ? { tone: 'mine' as const, text: `${tx(terms.opp)} شما را مجبور کرده یک ${tx(terms.card)} ${tx(terms.discardV)}` }
      : myTurn ? { tone: 'mine' as const, text: view.hand?.length ? `${tx(terms.cards)} را ${tx(terms.play)} کنید، ${tx(terms.buyV)} و ${tx(terms.attack)} کنید` : `${tx(terms.buyV)}، ${tx(terms.attack)} کنید یا نوبت را تمام کنید` }
        : { tone: 'wait' as const, text: `نوبت ${seatName(view.current)}` };

  const Bases = ({ seat }: { seat: number }) => (
    <div className="sr-bases">
      {view.sides[seat]!.bases.map((b) => {
        const atk = seat === opp && attackable.has(b);
        const scrap = seat === me && scrapSelf.has(b);
        return (
          <span key={b} className="sr-slot" data-flip={`c${b}`} data-flip-from={`seat-${seat}`} data-flip-exit={`discard-${seat}`}>
            {atk ? <button type="button" className={`sr-pick sr-pick--atk ${hint?.type === 'attack' && hint.base === b ? 'sr-hint' : ''}`} disabled={busy} onClick={() => onAction({ type: 'attack', base: b })} aria-label={`${tx(terms.destroyN)} ${cardName(k(b))}`}><SrCard k={k(b)} /></button> : <SrCard k={k(b)} />}
            {scrap && <button type="button" className="sr-mini" disabled={busy} onClick={() => onAction({ type: 'scrapSelf', card: b })}>♻ <T t={terms.scrap} /></button>}
          </span>
        );
      })}
    </div>
  );

  const turnBtns = <>
    {has('playAll') && <Button size="sm" variant="secondary" disabled={busy} className={hint?.type === 'playAll' ? 'sr-hint' : ''} onClick={() => onAction({ type: 'playAll' })}><T t={terms.play} /> همه</Button>}
    <Button size="sm" variant="secondary" disabled={busy} onClick={() => onAction({ type: 'endTurn' })}><T t={terms.endTurn} /></Button>
  </>;

  return (
    <div className={framed ? 'sr sr--framed' : 'sr'} ref={root} data-seq={view.seq}>
      {!framed && (status || (myTurn && !discarding)) && <BarSlot><div className="sr-barwrap">
        {status && <span className="sr-barwrap__text" data-clip-ok title={status.text}>{status.text}</span>}
        {myTurn && !discarding && turnBtns}
      </div></BarSlot>}
      {framed && (
        <RailSlot>
          {status && <p><b>{status.text}</b></p>}
          <p><T t={terms.trade} /> برای <T t={terms.buyN} /> و <T t={terms.attack} /> برای ضربه است. <T t={terms.baseP} /> <T t={terms.outpost} /> را باید پیش از <T t={terms.authorityS} /> <T t={terms.opp} /> نابود کرد؛ <T t={terms.allyAbility} /> وقتی فعال می‌شود که <T t={terms.cardI} /> از همان <T t={terms.faction} /> بازی شده باشد.</p>
        </RailSlot>
      )}

      <section data-flip-anchor={`seat-${opp}`} className={`sr-side sr-side--opp ${view.current === opp && !view.outcome ? 'sr-side--now' : ''}`} aria-label={`${tx(terms.fleet)} ${who(opp)}`}>
        <div className="sr-side__head">
          {framed && <span className="sr-authp"><small><T t={terms.authority} /> <bdi>{who(opp)}</bdi></small><Num n={theirs.authority} hit /></span>}
          {!framed && <bdi className="sr-side__name">{who(opp)}</bdi>}
          {!framed && <Num n={theirs.authority} hit className="sr-auth" />}
          {<span className="sr-piles">
            <span className="sr-pile" aria-label={`${tx(terms.deck)} ${tx(terms.opp)}: ${fa(theirs.deck)} ${tx(terms.card)}`}><i className="sr-pile__back" /><small><T t={terms.deck} /> <Num n={theirs.deck} /></small></span>
            <span className="sr-pile" data-flip-anchor={`discard-${opp}`} aria-label={`${tx(terms.discard)} ${tx(terms.opp)}: ${fa(theirs.discard)} ${tx(terms.card)}`}>{theirs.top !== null ? <span className="sr-pile__top"><SrCard k={k(theirs.top)} size="sm" /></span> : <i className="sr-pile__back sr-pile__back--empty" />}<small><T t={terms.discard} /> <Num n={theirs.discard} /></small></span>
          </span>}
          {chip(opp)}
          {attackable.has(-1) && <Button size="sm" disabled={busy} className={hint?.type === 'attack' && hint.base === -1 ? 'sr-hint' : ''} onClick={() => onAction({ type: 'attack', base: -1 })}><T t={terms.attack} /> ({fa(view.pool.combat)})</Button>}
        </div>
        {theirs.bases.length > 0 && <Bases seat={opp} />}
      </section>

      <section data-fit-board="" className="sr-row" aria-label={tx(terms.tradeRow)}>
        {view.row.map((id, slot) => {
          if (id === null) return <span key={slot} className="sr-empty" />;
          const can = buyable.has(slot);
          return (
            <span key={`${slot}-${id}`} className="sr-slot sr-slot--row">
              <button type="button" data-flip={`c${id}`} data-flip-from="trade-deck" data-flip-exit="drop" className={`sr-pick ${can ? 'sr-pick--can' : ''}`} disabled={busy || !can} onClick={() => onAction({ type: 'buy', slot })}><SrCard k={k(id)} /></button>
              {view.pool.scrapRow > 0 && myTurn && <button type="button" className="sr-mini" disabled={busy} onClick={() => onAction({ type: 'scrapRow', slot })}>♻ <T t={terms.scrapRowBtn} /></button>}
            </span>
          );
        })}
        <span className="sr-slot sr-slot--row">
          <button type="button" data-flip-anchor="explorer" className={`sr-pick ${buyable.has(5) ? 'sr-pick--can' : ''}`} disabled={busy || !buyable.has(5)} onClick={() => onAction({ type: 'buy', slot: 5 })}><SrCard k="explorer" /></button>
          {!framed && <small className="sr-deckcount" data-flip-anchor="trade-deck"><T t={terms.market} /> <Num n={view.tradeDeckCount} /></small>}
        </span>
        {framed && (
          <span className="sr-rowinfo">
            <span className="sr-rowchip" data-flip-anchor="trade-deck"><T t={terms.tradeDeck} />: <Num n={view.tradeDeckCount} /></span>
            <span className="sr-rowchip"><T t={terms.scrapped} />: <Num n={view.scrapped.length} /></span>
            <small><T t={terms.explorer} /> همیشه هست، ۲ <T t={terms.trade} /></small>
          </span>
        )}
      </section>

      {myTurn && (
        <div className="sr-pool">
          <span className="sr-pool__trade"><T t={terms.trade} /> <Num n={view.pool.trade} /></span>
          <span className="sr-pool__combat"><T t={terms.combat} /> <Num n={view.pool.combat} /></span>
          <span className="sr-pool__scrap"><T t={terms.scrapPool} /> <Num n={view.pool.scrap} /></span>
        </div>
      )}

      {myTurn && view.pool.scrap > 0 && view.hand && (
        <div className="sr-scrap" role="group" aria-label={`${tx(terms.scrap)} ${tx(terms.card)}`}>
          <small><T t={terms.scrap} /> یک <T t={terms.card} /> ({fa(view.pool.scrap)}):</small>
          {view.hand.map((id, index) => <button key={`h${id}`} type="button" className="sr-mini" disabled={busy} onClick={() => onAction({ type: 'scrapCard', from: 'hand', index })}>{cardName(k(id))} (<T t={terms.hand} />)</button>)}
          {legalActions.filter((a) => a.type === 'scrapCard' && a.from === 'discard').length > 0 && <small>یا از <T t={terms.discard} /> ({fa(mine.discard)} <T t={terms.card} />):</small>}
          {legalActions.filter((a) => a.type === 'scrapCard' && a.from === 'discard').slice(0, 1).map((a) => <button key="d" type="button" className="sr-mini" disabled={busy} onClick={() => onAction({ type: 'scrapCard', from: 'discard', index: a.index as number })}><T t={terms.card} /> رویی <T t={terms.discard} />{mine.top !== null ? ` (${cardName(k(mine.top))})` : ''}</button>)}
        </div>
      )}

      <section data-flip-anchor={`seat-${me}`} className={`sr-side sr-side--me ${myTurn ? 'sr-side--now' : ''}`} aria-label={`${tx(terms.fleet)} شما`}>
        {mine.bases.length > 0 && <Bases seat={me} />}
    {view.inPlay.length > 0 && (
      <div className="sr-fleet" aria-label={tx(terms.inPlay)}>
        <small className="sr-fleet__lbl"><T t={terms.inPlay} /></small>
        {view.inPlay.map((id) => (
          <span key={id} className="sr-slot sr-slot--play" data-flip={`c${id}`} data-flip-from={`seat-${view.current}`} data-flip-exit={`discard-${view.current}`}>
            <SrCard k={k(id)} />
            {myTurn && scrapSelf.has(id) && <button type="button" className="sr-mini" disabled={busy} onClick={() => onAction({ type: 'scrapSelf', card: id })}>♻ {fxText(TYPE[k(id)]!.scrapSelf)}</button>}
          </span>
        ))}
      </div>
    )}
        <div className="sr-side__head">
          {framed && <span className="sr-authp sr-authp--me"><small><T t={terms.authority} /> شما</small><Num n={mine.authority} hit /></span>}
          {!framed && <bdi className="sr-side__name">{who(me)}</bdi>}
          {!framed && <Num n={mine.authority} hit className="sr-auth sr-auth--me" />}
          {<span className="sr-piles">
            <span className="sr-pile" data-flip-anchor={`deck-${me}`} aria-label={`${tx(terms.deck)} شما: ${fa(mine.deck)} ${tx(terms.card)}`}><i className="sr-pile__back" /><small><T t={terms.deck} /> <Num n={mine.deck} /></small></span>
            <span className="sr-pile" data-flip-anchor={`discard-${me}`} aria-label={`${tx(terms.discard)} شما: ${fa(mine.discard)} ${tx(terms.card)}`}>{mine.top !== null ? <span className="sr-pile__top"><SrCard k={k(mine.top)} size="sm" /></span> : <i className="sr-pile__back sr-pile__back--empty" />}<small><T t={terms.discard} /> <Num n={mine.discard} /></small></span>
          </span>}
          {chip(me)}
        </div>
        {view.hand && !view.outcome && (
          <div className="sr-hand">
            {view.hand.map((id, index) => (
              <button key={id} type="button" data-flip={`c${id}`} data-flip-from={`deck-${me}`} data-flip-exit={`discard-${me}`} disabled={busy || !myTurn} onClick={() => onAction(discarding ? { type: 'discard', index } : { type: 'play', index })}
                className={['sr-pick', myTurn ? 'sr-pick--can' : '', discarding ? 'sr-pick--drop' : '', hint?.type === 'play' && hint.index === index ? 'sr-hint' : ''].join(' ')}
                aria-label={`${tx(discarding ? terms.discardN : terms.play)} ${cardName(k(id))}`}><SrCard k={k(id)} /></button>
            ))}
          </div>
        )}
        {myTurn && !discarding && (
          framed ? <div className="sr-bar"><DockSlot>{turnBtns}</DockSlot></div> : null
        )}
      </section>
    </div>
  );
}

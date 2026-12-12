// بنگاه renderer: an estate agent's desk. Property cards climb from a sewer hole (۱) to a space station (۳۰); cheques are
// banknote-green slips. Players sit along the top with coins, bids and cards in hand; the market is in the middle and
// your hand (and bid stepper) at the bottom.
import './renderer.css';
import { useEffect, useId, useRef, useState } from 'react';
import { TurnIndicator, BarSlot, Button, RailSlot, T, tx, useFlip, useInBar, useInFrame, usePop, useTermsLang, type GameRendererProps } from '@bg/ui';
import type { ForSaleView } from './rules.ts';
import { terms } from './terms.ts';
import { Preview } from './preview.tsx';
import propBack from './art/for-sale-property-back.png';
import chequeBack from './art/for-sale-currency-back.png';
import props from './art/props.webp';
import p3 from './art/for-sale-property-03.png';
import p5 from './art/for-sale-property-05.png';
import p8 from './art/for-sale-property-08.png';
import p11 from './art/for-sale-property-11.png';
import p12 from './art/for-sale-property-12.png';
import p13 from './art/for-sale-property-13.png';
import p17 from './art/for-sale-property-17.png';
import p21 from './art/for-sale-property-21.png';
import p24 from './art/for-sale-property-24.png';
import p26 from './art/for-sale-property-26.png';
import p27 from './art/for-sale-property-27.png';
import p29 from './art/for-sale-property-29.png';
import q0 from './art/for-sale-cheque-00.png';
import q2 from './art/for-sale-cheque-02.png';
import q6 from './art/for-sale-cheque-06.png';
import q9 from './art/for-sale-cheque-09.png';
import q12 from './art/for-sale-cheque-12.png';
import q14 from './art/for-sale-cheque-14.png';
import coinArt from './art/for-sale-coin.png';

// Printed faces from design/games/group-c/art/for-sale. The handoff ships only a sample of values; the rest keep the
// older printed sprite (properties) or the drawn slip (cheques) until the full set arrives.
const PROP_ART: Record<number, string> = { 3: p3, 5: p5, 8: p8, 11: p11, 12: p12, 13: p13, 17: p17, 21: p21, 24: p24, 26: p26, 27: p27, 29: p29 };
const CHEQUE_ART: Record<number, string> = { 0: q0, 2: q2, 6: q6, 9: q9, 12: q12, 14: q14 };

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');
const TIER = ['کپر', 'کلبه', 'خانه', 'آپارتمان', 'برج', 'کاخ'];
// Property cards are the printed For Sale (2nd edition) cards from github.com/rayvax/for-sale-board-game (see DECISIONS.md):
// props.webp holds card v at cell v − 1 (10 × 3); the printed card carries its own value in each corner.
const PROP_W = 86, PROP_H = 120;
const tier = (v: number) => Math.min(5, Math.floor((v - 1) / 5));

export function Prop({ v, size = 'md', flip, flipFrom, flipExit, peek }: { v: number; size?: 'sm' | 'md'; flip?: string; flipFrom?: string; flipExit?: string; peek?: boolean }) {
  useTermsLang();
  const clip = useId();
  const zoom = peek ? <Preview closest=".fs-sell" className="fs-zoom"><Prop v={v} /></Preview> : null;
  if (PROP_ART[v]) return (
    <span className={['fs-card', 'fs-card--prop', 'fs-card--art', `fs-card--${size}`].join(' ')} data-flip={flip} data-flip-from={flipFrom} data-flip-exit={flipExit} aria-label={`${tx(terms.property)} ${fa(v)} (${TIER[tier(v)]})`}>
      <img src={PROP_ART[v]} alt="" aria-hidden="true" draggable={false} />
      {zoom}
    </span>
  );
  return (
    <span className={['fs-card', 'fs-card--prop', `fs-card--${size}`].join(' ')} data-flip={flip} data-flip-from={flipFrom} data-flip-exit={flipExit} aria-label={`${tx(terms.property)} ${fa(v)} (${TIER[tier(v)]})`}>
      <svg viewBox="-45 -62 90 124" aria-hidden="true" direction="ltr">
        <clipPath id={clip}><rect x="-43" y="-60" width="86" height="120" rx="8" /></clipPath>
        <rect x="-43" y="-60" width="86" height="120" rx="8" className="fs-card__bg" />
        <g clipPath={`url(#${clip})`}>
          <image href={props} x={-43 - ((v - 1) % 10) * PROP_W} y={-60 - Math.floor((v - 1) / 10) * PROP_H} width={PROP_W * 10} height={PROP_H * 3} preserveAspectRatio="none" />
        </g>
      </svg>
      {zoom}
    </span>
  );
}

export function Cheque({ v, size = 'md', flip, flipFrom, flipExit }: { v: number; size?: 'sm' | 'md'; flip?: string; flipFrom?: string; flipExit?: string }) {
  useTermsLang();
  if (CHEQUE_ART[v]) return (
    <span className={['fs-card', 'fs-card--cheque', 'fs-card--art', `fs-card--${size}`].join(' ')} data-flip={flip} data-flip-from={flipFrom} data-flip-exit={flipExit} aria-label={v ? `${tx(terms.cheque)} ${fa(v)} هزار` : `${tx(terms.cheque)} صفر`}>
      <img src={CHEQUE_ART[v]} alt="" aria-hidden="true" draggable={false} />
    </span>
  );
  return (
    <span className={['fs-card', 'fs-card--cheque', `fs-card--${size}`, v === 0 ? 'fs-card--void' : ''].join(' ')} data-flip={flip} data-flip-from={flipFrom} data-flip-exit={flipExit} aria-label={v ? `${tx(terms.cheque)} ${fa(v)} هزار` : `${tx(terms.cheque)} صفر`}>
      <svg viewBox="-62 -36 124 72" aria-hidden="true" direction="ltr">
        <rect x="-60" y="-34" width="120" height="68" rx="6" className="fs-card__bg" />
        <rect x="-53" y="-27" width="106" height="54" rx="3" fill="none" className="fs-cheque__guil" />
        <circle cx="-34" cy="0" r="15" className="fs-cheque__seal" />
        <text x="-34" y="6" textAnchor="middle" className="fs-cheque__seal-t">{v ? '﷼' : '×'}</text>
        <text x="40" y="8" textAnchor="end" className="fs-cheque__amt">{v ? fa(v) : 'باطل'}</text>
        <text x="40" y="22" textAnchor="end" className="fs-cheque__unit">{v ? 'هزار' : ''}</text>
      </svg>
    </span>
  );
}

/** A number that bumps when it changes (never on first render). */
function Pop({ v, className = '' }: { v: number; className?: string }) {
  const pop = usePop(v);
  return <b key={v} className={`${className} ${pop}`}>{fa(v)}</b>;
}
const Coins = ({ n }: { n: number }) => <span className="fs-coins" aria-label={`${fa(n)} ${tx(terms.coin)}`}><img src={coinArt} alt="" aria-hidden="true" draggable={false} /><Pop v={n} /></span>;
const chequeId = (market: number[], i: number) => `q-${market[i]}-${market.slice(0, i).filter((x) => x === market[i]).length}`;

export default function ForSaleRenderer({ view: real, legalActions, mySeat, seatName, busy, onAction, expected, queued }: GameRendererProps<ForSaleView>) {
  useTermsLang(); // re-render when the terms language changes
  // Undo-window preview from what the client knows: a bid shows as yours, a pass takes the cheapest property and the
  // refund, a sale marks the chosen property. Nothing hidden is revealed.
  const q = queued as { type: string; amount?: number; card?: number } | null | undefined;
  const me = mySeat ?? -1;
  const view: ForSaleView = !q || me < 0 ? real
    : q.type === 'bid' && q.amount ? { ...real, bids: real.bids.map((b, k) => (k === me ? q.amount! : b)), high: q.amount }
      : q.type === 'pass' && real.market.length ? {
        ...real, market: real.market.slice(1), passed: real.passed.map((x, k) => x || k === me),
        owned: real.owned.map((o, k) => (k === me ? [...o, real.market[0]!].sort((a, b) => a - b) : o)), ownedCount: real.ownedCount.map((n, k) => (k === me ? n + 1 : n)),
        coins: real.coins.map((c, k) => (k === me ? c - (real.bids[me]! - Math.floor(real.bids[me]! / 2)) : c)), bids: real.bids.map((b, k) => (k === me ? 0 : b))
      }
        : q.type === 'sell' && q.card ? { ...real, chosen: real.chosen.map((c, k) => (k === me ? q.card! : c)) }
          : real;
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${real.seq}|${q ? JSON.stringify(q) : ''}`);
  const bidHint = legalActions.find((a) => a.type === 'bid') as { min: number; max: number } | undefined;
  const canPass = legalActions.some((a) => a.type === 'pass');
  const sellable = new Set(legalActions.filter((a) => a.type === 'sell').map((a) => a.card as number));
  const [amount, setAmount] = useState<number | null>(null);
  useEffect(() => { setAmount(null); }, [view.seq]);
  const hint = expected as unknown as { type: string; amount?: number; card?: number } | null;
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));
  const bid = bidHint ? Math.min(bidHint.max, Math.max(bidHint.min, amount ?? hint?.amount ?? bidHint.min)) : 0;
  const order = mySeat === null ? view.coins.map((_, k) => k) : [...view.coins.map((_, k) => k).filter((k) => k !== mySeat), mySeat];
  const buying = view.phase === 'buy';
  const myTurn = !q && (!!bidHint || canPass || sellable.size > 0);
  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : myTurn ? { tone: 'mine' as const, text: buying ? `${tx(terms.bid)} بالاتر بدهید یا ${tx(terms.passPol)}` : `یک ${tx(terms.property)} برای ${tx(terms.sell)} انتخاب کنید` }
      : { tone: 'wait' as const, text: buying ? `نوبت ${view.current === null ? '' : who(view.current)}` : 'منتظر انتخاب بقیه' };
  const last = view.last;
  // What a seat just received with the latest change (a property taken or a cheque won), so it can fly to that seat.
  const marketBefore = useRef<{ seq: number; market: number[]; prev: number[] }>({ seq: real.seq, market: real.market, prev: real.market });
  if (marketBefore.current.seq !== real.seq) marketBefore.current = { seq: real.seq, market: real.market, prev: marketBefore.current.market };
  const got = (s: number): string[] => {
    if (!last) return [];
    if (last.kind === 'take') return last.seat === s ? [`p-${last.card}`] : [];
    const prev = marketBefore.current.prev, x = last.pairs.find((p) => p.seat === s);
    const i = x ? prev.indexOf(x.cheque) : -1;
    return i >= 0 ? [chequeId(prev, i)] : [];
  };
  const framed = useInFrame() !== null;
  const inBar = useInBar(); // stepper and pass live in the merged top bar on a BGA desktop table
  const railOn = framed || inBar;
  const refund = me >= 0 ? view.bids[me]! - Math.floor(view.bids[me]! / 2) : 0;

  return (
    <div className="fs" ref={root} data-seq={view.seq} data-phase={view.phase}>
      {status && <BarSlot><TurnIndicator tone={status.tone}>{status.text}</TurnIndicator></BarSlot>}
      {railOn && (
        <RailSlot>
          <p>{buying ? `${tx(terms.passN)} ارزان‌ترین ${tx(terms.property)} را می‌دهد و نصف ${tx(terms.bidYour)} (رو به پایین) برمی‌گردد. اگر ${tx(terms.coin)} کافی نیست فقط ${tx(terms.passV)}.` : `همه هم‌زمان و مخفیانه یک ${tx(terms.property)} می‌فروشند؛ ${tx(terms.property)} بزرگ‌تر ${tx(terms.cheque)} بزرگ‌تر می‌گیرد.`}</p>
        </RailSlot>
      )}

      {!view.outcome && <ul className="fs__players" aria-label="بازیکنان">
        {order.map((s) => (
          <li key={s} data-flip-anchor={`seat-${s}`} className={['fs-pl', view.current === s && !view.outcome ? 'fs-pl--turn' : '', view.passed[s] && buying ? 'fs-pl--passed' : '', s === mySeat ? 'fs-pl--me' : ''].join(' ')}>
            <bdi className="fs-pl__name">{who(s)}</bdi>
            {s !== mySeat && got(s).map((id) => <i key={id} className="fs-pl__got" data-flip-anchor={`got-${id}`} aria-hidden="true" />)}
            <Coins n={view.coins[s]!} />
            <span className="fs-pl__meta">{buying ? `${fa(view.ownedCount[s]!)} ${tx(terms.property)}` : `${fa(view.wonCount[s]!)} ${tx(terms.cheque)}`}</span>
            {buying && view.bids[s]! > 0 && !view.passed[s] && <span className="fs-pl__bidrow"><span>پیشنهاد <Pop v={view.bids[s]!} className="fs-pl__bid" /> هزار</span><span className="fs-bidcoin" data-badge aria-hidden="true"><img src={coinArt} alt="" draggable={false} /><b>{fa(view.bids[s]!)}</b></span></span>}
            {buying && view.passed[s] && <span className="fs-pl__flag"><T t={terms.passed} /></span>}
            {!buying && !view.outcome && <span className={`fs-pl__flag ${view.chosen[s] ? 'fs-pl__flag--ok' : ''}`}>{view.chosen[s] ? 'انتخاب کرد' : 'در فکر…'}</span>}
          </li>
        ))}
      </ul>}

      {!view.outcome && (
        <section data-fit-board="" className={`fs__market fs__market--${view.phase}`} aria-label={buying ? `${tx(terms.properties)} روی میز` : `${tx(terms.chequesEz)} روی میز`}>
          <div className="fs__deck" data-flip-anchor="deck" role="img" aria-label={buying ? `${fa(view.propsLeft)} ${tx(terms.property)} در ${tx(terms.deck)}${view.high > 0 ? `، ${tx(terms.highest)} ${tx(terms.bid)} ${fa(view.high)}` : ''}` : `${fa(view.chequesLeft)} ${tx(terms.cheque)} در ${tx(terms.deck)}`}>
            <span className="fs__deckcard"><img src={buying ? propBack : chequeBack} alt="" draggable={false} /><b className="fs__deckn">×{fa(buying ? view.propsLeft : view.chequesLeft)}</b></span>
            {buying && view.high > 0 && <small><T t={terms.highest} /> <T t={terms.bid} /> <Pop v={view.high} /></small>}
          </div>
          <div className="fs__row" data-flip-anchor="market">
            {view.market.map((v, i) => (buying ? <Prop key={v} v={v} flip={`p-${v}`} flipFrom="deck" flipExit={`got-p-${v}`} /> : <Cheque key={i} v={v} flip={chequeId(view.market, i)} flipFrom="deck" flipExit={`got-${chequeId(view.market, i)}`} />))}
          </div>
        </section>
      )}

      {!framed && view.outcome && (
        <ul className="fs__final" aria-label="حساب آخر">
          {view.outcome.placements.map(({ seat: s, place }) => (
            <li key={s} className={place === 1 ? 'fs__win' : ''}><b className="fs__place">{fa(place)}</b><bdi className="fs-pl__name">{who(s)}</bdi>
              <span className="fs__cheques">{(view.won?.[s] ?? []).slice().sort((a, b) => b - a).map((v, i) => <Cheque key={i} v={v} size="sm" />)}</span>
              <span className="fs__sum">{fa((view.won?.[s] ?? []).reduce((a, c) => a + c, 0))} + {fa(view.coins[s]!)} <T t={terms.coin} /> = <b>{fa((view.won?.[s] ?? []).reduce((a, c) => a + c, view.coins[s]!))}</b></span></li>
          ))}
        </ul>
      )}

      {mySeat !== null && !view.outcome && (
        <section className="fs__me" aria-label={`${tx(terms.hand)} شما`}>
          {bidHint && (
            <BarSlot><div className="fs-bid" role="group" aria-label={tx(terms.bid)}>
              <button type="button" className="fs-bid__step" disabled={bid <= bidHint.min} onClick={() => setAmount(bid - 1)} aria-label="کمتر">−</button>
              <output className="fs-bid__val bg-pop" key={bid}>{fa(bid)}</output>
              <button type="button" className="fs-bid__step" disabled={bid >= bidHint.max} onClick={() => setAmount(bid + 1)} aria-label="بیشتر">+</button>
              <Button size="sm" disabled={busy} className={hint?.type === 'bid' ? 'fs-hint' : ''} onClick={() => onAction({ type: 'bid', amount: bid })}><T t={terms.bid} /> {fa(bid)}</Button>
            </div></BarSlot>
          )}
          {canPass && (
            <BarSlot><Button size="sm" variant="secondary" disabled={busy} className={hint?.type === 'pass' ? 'fs-hint' : ''} onClick={() => onAction({ type: 'pass' })}>
              <T t={terms.passMe} /> (<T t={terms.property} /> {fa(view.market[0]!)}{refund ? `، ${fa(refund)} ${tx(terms.coin)}` : ''})
            </Button></BarSlot>
          )}
          <div className="fs__hand" role="group" aria-label={`${tx(terms.properties)} شما`}>
            {view.owned[me]!.length === 0 && <span className="fs__empty">هنوز <T t={terms.propertyYi} /> ندارید</span>}
            {view.owned[me]!.map((v) => sellable.has(v)
              ? <button key={v} type="button" className={['fs-sell', hint?.type === 'sell' && hint.card === v ? 'fs-hint' : ''].join(' ')} disabled={busy} onClick={() => onAction({ type: 'sell', card: v })} aria-label={`${tx(terms.sell)} ${tx(terms.property)} ${fa(v)}`}><Prop v={v} size="sm" peek flip={`p-${v}`} flipFrom="market" flipExit="market" /></button>
              : <span key={v} className={view.chosen[me] === v ? 'fs-sell fs-sell--chosen' : 'fs-sell'}><Prop v={v} size="sm" peek flip={`p-${v}`} flipFrom="market" flipExit="market" /></span>)}
          </div>
          {view.won && view.won[me]!.length > 0 && (
            <div className="fs__mywon">{got(me).map((id) => <i key={id} className="fs-pl__got" data-flip-anchor={`got-${id}`} aria-hidden="true" />)}<span><T t={terms.chequesEz} /> شما: {fa(view.won[me]!.reduce((a, c) => a + c, 0))} هزار</span>
              <span className="fs__cheques">{view.won[me]!.map((v, i) => { const occ = view.won![me]!.slice(0, i).filter((x) => x === v).length; return <Cheque key={i} v={v} size="sm" flip={`q-${v}-w${occ}`} />; })}</span></div>
          )}
        </section>
      )}
    </div>
  );
}

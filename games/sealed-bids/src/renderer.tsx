// sealed-bids renderer: private hand, sealed submit, public round/score, accessible reveal.
import './renderer.css';
// Shows only what the projection contains; opponents' bids appear only in revealed history.
import { useEffect, useMemo, useRef, useState } from 'react';
import { ActionBar, BarSlot, Hand, HoverLayer, T, TurnIndicator, tx, useFlip, useTermsLang, type GameRendererProps } from '@bg/ui';
import { terms } from './terms.ts';
import { CHIP, ENVELOPE, PLAQUE } from './art.ts';
import { ROUNDS, type SealedBidsView } from './rules.ts';

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');

/** S6: hover/focus preview. Trigger = the button the picture sits in, else its parent; the layer is the shared HoverLayer (portal, --z-pop). */
function Peek({ src, wide }: { src: string; wide?: boolean }) {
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
  return <><span ref={setAnchor} hidden /><HoverLayer trigger={trigger} open={on} className={wide ? 'sb-peek sb-peek--wide' : 'sb-peek'}><img src={src} alt="" /></HoverLayer></>;
}
const Chip = ({ n, peek = true }: { n: number; peek?: boolean }) => <><img className="sb-chip__img" src={CHIP[n]} alt="" draggable={false} />{peek && <Peek src={CHIP[n]!} />}</>;

export default function SealedBidsRenderer({ view: real, legalActions, mySeat, seatName, busy, onAction, queued }: GameRendererProps<SealedBidsView>) {
  const lang = useTermsLang();
  // Undo-window preview: the tapped token is already sealed in the envelope (only you see your own bid); undo returns it.
  const bid = queued?.type === 'bid' && mySeat !== null && real.myHand ? (queued.token as number) : null;
  const view = useMemo((): SealedBidsView => (bid === null || mySeat === null ? real
    : { ...real, myBid: bid, myHand: real.myHand!.filter((t) => t !== bid), submitted: real.submitted.map((x, s) => x || s === mySeat) }), [real, bid, mySeat]);
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${view.round}|${view.history.length}|${view.submitted.join()}|${bid ?? ''}`);
  const playable = new Set(legalActions.filter((a) => a.type === 'bid').map((a) => a.token as number));
  const seats = Array.from({ length: view.players }, (_, i) => i);
  // Derived from the latest revealed round, not from an effect: a remount or a missed update cannot lose the message.
  const announce = useMemo(() => {
    const r = view.history[view.history.length - 1];
    if (!r) return '';
    const bids = r.bids.map((b, s) => `${seatName(s)} ${fa(b)}`).join('، ');
    return `${tx(terms.round)} ${fa(r.round)} ${tx(terms.revealed)}: ${bids}. ${r.winner === null ? tx(terms.tieNoPoints) : `${seatName(r.winner)} ${fa(r.prize)} امتیاز گرفت.`}`;
  }, [view.history, seatName, lang]); // eslint-disable-line react-hooks/exhaustive-deps -- lang re-runs tx()

  const iSubmitted = mySeat !== null && view.submitted[mySeat];
  const status = view.outcome ? null
    : queued ? 'حرکت شما در حال ثبت است…'
    : playable.size > 0 ? `${tx(terms.round)} ${fa(view.round)}: ${tx(terms.placeBid)}`
      : iSubmitted ? `${tx(terms.bidSealed)} ${fa(view.submitted.filter((s, i) => !s && !view.resigned[i]).length)} بازیکن دیگر`
        : `${tx(terms.round)} ${fa(view.round)} در جریان است`;

  const turnTone = queued ? 'wait' : playable.size > 0 ? 'mine' : iSubmitted ? 'done' : 'wait';
  const nSealed = view.submitted.filter((x, i) => x && !view.resigned[i]).length;
  const nBidders = view.submitted.filter((_, i) => !view.resigned[i]).length;
  const lastRound = view.history[view.history.length - 1];
  const order = [...seats].sort((a, b) => Number(b === mySeat) - Number(a === mySeat)); // own box first

  return (
    <div className="sb-bids" ref={root}>
      {status && <BarSlot><TurnIndicator tone={turnTone}>{status}</TurnIndicator></BarSlot>}
      {/* S1 + S2: the five plaques (round 1 at the right) and the this-round box */}
      <div className="sb-band" data-fit-board="">
        <ol className="sb-prizes" aria-label={tx(terms.prizes5)}>
          {Array.from({ length: ROUNDS }, (_, i) => i + 1).map((r) => {
            const done = view.history.find((h) => h.round === r);
            const now = !view.outcome && r === view.round;
            return (
              <li key={r} className={['sb-prize', now ? 'sb-prize--now' : '', done ? 'sb-prize--done' : ''].join(' ')} aria-current={now ? 'step' : undefined} tabIndex={0}>
                <img className={now ? 'sb-plaque bg-land' : 'sb-plaque'} src={PLAQUE[r]} alt={`${tx(terms.round)} ${fa(r)}، ${tx(terms.prize)} ${fa(r)} امتیاز`} draggable={false} />
                <Peek src={PLAQUE[r]!} wide />
                <span className="sb-prize__cap">{now ? tx(terms.now) : done ? (done.winner === null ? tx(terms.tieShort) : <bdi>{done.winner === mySeat ? 'شما' : seatName(done.winner)}</bdi>) : tx(terms.next)}</span>
              </li>
            );
          })}
        </ol>
        <div className="sb__round">
          <div className="sb__prize" aria-label={`${tx(terms.round)} ${fa(view.round)} از ${fa(ROUNDS)}، ${tx(terms.prize)} ${fa(view.prize ?? 0)} امتیاز`}>
            <span className="muted"><T t={terms.round} /> {fa(view.round)} از {fa(ROUNDS)}</span>
            {view.prize !== null && <strong key={view.round} className="bg-land"><T t={terms.prize} /> {fa(view.prize)} امتیاز</strong>}
          </div>
          {!view.outcome && <>
            <span className="sb-envs">{seats.filter((s) => view.submitted[s] && !view.resigned[s]).map((s) => <img key={s} className="sb-seat__env bg-land" src={ENVELOPE} alt="" />)}</span>
            <span>{fa(nSealed)} از {fa(nBidders)} پیشنهاد مهر شد</span>
          </>}
        </div>
      </div>

      {/* S3 + S4: one bid box per player, the revealed chips of the past rounds inside it */}
      <ul className="sb-boxes" aria-label={tx(terms.bidStatus)}>
        {order.map((s) => {
          const spent = view.history.map((h) => h.bids[s]!);
          const left = [1, 2, 3, 4, 5].filter((n) => !spent.includes(n));
          return (
            <li key={s} className={`sb-box${s === mySeat ? ' sb-box--me' : ''}`}>
              <div className="sb-box__head"><bdi>{s === mySeat ? 'شما' : seatName(s)}</bdi><span className="sb-box__score bg-pop" key={view.scores[s] ?? 0}>{fa(view.scores[s] ?? 0)}</span></div>
              <div className="sb-box__rounds">
                {view.history.map((h) => (
                  <span key={h.round} data-flip={s === mySeat && lastRound?.round === h.round ? `env-${h.round}` : undefined} className={`sb-chip${h.winner === s ? ' sb-chip--win' : ''}`} aria-label={`${tx(terms.round)} ${fa(h.round)}: ${fa(h.bids[s]!)}`}><Chip n={h.bids[s]!} />{h.winner === s && <span className="sb-chip__star">★</span>}</span>
                ))}
                {!view.outcome && (view.submitted[s] && !view.resigned[s]
                  ? <img className="sb-seat__env bg-land" src={ENVELOPE} alt="" />
                  : <span className="sb-box__wait">{view.resigned[s] ? 'انصراف (ثبت خودکار)' : 'در فکر…'}</span>)}
              </div>
              {!view.outcome && s !== mySeat && <div className="sb-box__left" aria-label={tx(terms.yourChips)}>{left.map((n) => <img key={n} src={CHIP[n]} alt="" draggable={false} />)}</div>}
              <span className="visually-hidden">{view.outcome ? '' : view.resigned[s] ? 'انصراف (ثبت خودکار)' : view.submitted[s] ? tx(terms.sealedMark) : tx(terms.waitingMark)}</span>
            </li>
          );
        })}
      </ul>

      <p className="visually-hidden" role="status" aria-live="assertive">{announce}</p>
      {view.history.length > 0 && (
        <details className="sb__history" open={view.history.length <= 2 || !!view.outcome}>
          <summary><T t={terms.revealedRounds} /> ({fa(view.history.length)})</summary>
          <div className="table-wrap">
            <table className="table">
              <caption className="visually-hidden"><T t={terms.revealedBids} /></caption>
              <thead><tr><th scope="col"><T t={terms.round} /></th>{seats.map((s) => <th key={s} scope="col"><bdi>{seatName(s)}</bdi></th>)}<th scope="col">برنده</th></tr></thead>
              <tbody>
                {view.history.map((h) => (
                  <tr key={h.round}>
                    <th scope="row">{fa(h.round)} <span className="muted">({fa(h.prize)} امتیاز)</span></th>
                    {h.bids.map((b, s) => <td key={s} className="num" style={{ fontWeight: h.winner === s ? 800 : 400 }}>{fa(b)}</td>)}
                    <td>{h.winner === null ? tx(terms.tie) : <bdi>{seatName(h.winner)}</bdi>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}

      {view.myHand && !view.outcome && (
        <ActionBar label={tx(terms.yourHand)}>
          {/* The tokens stay on the bar (spent ones greyed), so a sealed token visibly flies from its place into the envelope. */}
          <Hand label={tx(terms.yourChips)}>
            {[1, 2, 3, 4, 5].map((t) => (
              <span key={t} className="sb-slot" data-flip-anchor={`tok-${t}`}><button type="button" className="sb-tok" disabled={view.myBid !== null || !playable.has(t) || busy}
                aria-label={`${tx(terms.chip)} ${fa(t)}${view.myHand!.includes(t) ? '' : ` ${tx(terms.spent)}`}`}
                onClick={() => { if (view.myBid === null && playable.has(t) && !busy) onAction({ type: 'bid', token: t }); }}><Chip n={t} /></button></span>
            ))}
          </Hand>
          {view.myBid !== null ? (
            <>
              <span className="sb-env" aria-hidden="true" data-flip={`env-${view.round}`} data-flip-from={`tok-${view.myBid}`} data-flip-exit={bid !== null ? `tok-${bid}` : 'drop'}><img src={ENVELOPE} alt="" draggable={false} /></span>
              <span><T t={terms.yourSealedBid} />: <strong className="num">{fa(view.myBid)}</strong>؛ تا پایان <T t={terms.round} /> قابل تغییر نیست.</span>
            </>
          ) : <span className="muted"><T t={terms.tapChip} /></span>}
        </ActionBar>
      )}
    </div>
  );
}

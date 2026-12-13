// اتللو renderer: a green baize board with brass lines (SVG, LTR geometry). One tap on a dotted square places a disc;
// the outflanked discs turn over one after another, rippling out from the new disc.
import './renderer.css';
import { useRef } from 'react';
import { BarSlot, RailSlot, T, TurnIndicator, ZoomBoard, tx, useInFrame, usePop, useTermsLang, type GameRendererProps } from '@bg/ui';
import { terms } from './terms.ts';
import discB from './art/othello-black-disc.png';
import discW from './art/othello-white-disc.png';
import boardArt from './art/othello-board.png';
import { flips, type Disc, type OthelloView } from './rules.ts';

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');
// Board and discs: design/games/group-a/art/othello (board art is 523 px with the grid at 26..497, scaled so a square is 100).
const S = 100, M = 44, SIZE = 888;
const DISC = { b: discB, w: discW };
const FILES = 'abcdefgh';
const name = (i: number) => `${FILES[i % 8]}${Math.floor(i / 8) + 1}`;

/** Board after placing `d` on `sq`, with the counts and the last move (undo-window preview: the rules are public). */
function place(view: OthelloView, sq: number, d: Disc): OthelloView {
  const flipped = flips(view.board, sq, d);
  if (!flipped.length) return view;
  const board = view.board.slice();
  board[sq] = d;
  for (const i of flipped) board[i] = d;
  const n = flipped.length, o = d === 'b' ? 'w' : 'b';
  return { ...view, board, last: { seat: view.current ?? 0, sq, flipped }, counts: { ...view.counts, [d]: view.counts[d] + n + 1, [o]: view.counts[o] - n } as OthelloView['counts'] };
}

export default function OthelloRenderer({ view: real, legalActions, mySeat, seatName, busy, onAction, expected, queued }: GameRendererProps<OthelloView>) {
  useTermsLang(); // re-render when the terms language changes
  const pendingSq = queued?.type === 'place' && mySeat !== null ? (queued.sq as number) : null;
  const view = pendingSq === null ? real : place(real, pendingSq, real.colors[mySeat!]!);
  // Every change of the board animates from the board shown before it: new discs land, turned discs flip (also back
  // on undo), and a disc taken back by undo lifts off. Delays ripple out from the square that changed.
  const sig = view.board.map((d) => d ?? '-').join('');
  const trail = useRef({ sig, prev: view.board, cur: view.board, n: 0 });
  if (trail.current.sig !== sig) trail.current = { sig, prev: trail.current.cur, cur: view.board, n: trail.current.n + 1 };
  const prev = trail.current.prev, step = trail.current.n;
  const myDisc: Disc = mySeat === null ? 'b' : view.colors[mySeat]!;
  const legal = new Set(legalActions.filter((a) => a.type === 'place').map((a) => a.sq as number));
  const myTurn = legal.size > 0 && pendingSq === null;
  const hint = expected?.type === 'place' ? (expected.sq as number) : null;
  const xy = (i: number) => ({ x: M + (i % 8) * S + S / 2, y: M + (7 - Math.floor(i / 8)) * S + S / 2 });
  const last = view.last;
  const origin = view.board.findIndex((d, i) => !d !== !prev[i]);
  const from = xy(origin >= 0 ? origin : last?.sq ?? 0);
  const flipped = new Map(view.board.flatMap((d, i) => {
    if (!d || !prev[i] || prev[i] === d) return [];
    const a = xy(i);
    return [[i, Math.max(Math.abs(a.x - from.x), Math.abs(a.y - from.y)) / S] as const];
  }));
  const lifted = prev.flatMap((d, i) => (d && !view.board[i] ? [[i, d] as const] : []));
  const seatOf = (d: Disc) => (view.colors[0] === d ? 0 : 1);
  const who = (d: Disc) => (seatOf(d) === mySeat ? 'شما' : seatName(seatOf(d)));
  const total = view.counts.b + view.counts.w;
  const lastPass = view.passes.at(-1);
  const passNote = lastPass && lastPass.after === view.history.length && !view.outcome
    ? (lastPass.seat === mySeat ? `حرکتی نداشتید؛ نوبت شما ${tx(terms.passed)}` : `${seatName(lastPass.seat)} حرکتی نداشت؛ نوبت دوباره با ${who(view.turn)}`)
    : null;

  const framed = useInFrame() !== null; // inside the shared table frame the shell draws players, scores and whose-turn
  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : myTurn ? { tone: 'mine' as const, text: 'نوبت شما: روی یک نقطه بگذارید' }
      : { tone: 'wait' as const, text: `نوبت ${who(view.turn)}` };

  return (
    <div className="oth" data-moves={view.history.length}>
      {/* SH1: turn sentence + pass note in the merged top bar; inline on phones */}
      {!framed && (status || passNote) && <BarSlot><div className="oth__top">
        {status && <TurnIndicator tone={status.tone}>{status.text}</TurnIndicator>}
        {passNote && <span className="oth__note" role="status">{passNote}</span>}
      </div></BarSlot>}
      {framed && (
        <RailSlot>
          {status && <p><b>{status.text}</b></p>}
          <p>هر حرکت باید دست‌کم یک ردیف <T t={terms.discEz} /> حریف را بین <T t={terms.discEz} /> تازه و <T t={terms.discEz} /> دیگری از شما بگیرد؛ همهٔ <T t={terms.discs} /> گیرافتاده <T t={terms.flip} />.</p>
          {passNote && <p role="status">{passNote}</p>}
        </RailSlot>
      )}

      <ZoomBoard label="صفحه اتللو">
        <svg className="oth-board" viewBox={`0 0 ${SIZE} ${SIZE}`} role="grid" aria-label="صفحه اتللو" style={{ direction: 'ltr' }}>
          <defs>
            <filter id="oth-shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="5" stdDeviation="3.5" floodOpacity=".55" /></filter>
          </defs>
          <image href={boardArt} x="0" y="0" width={SIZE} height={SIZE} preserveAspectRatio="none" />
          {/* The reference board has no coordinate labels; they stay only outside the frame (tutorial). */}
          {!framed && Array.from({ length: 8 }, (_, k) => (
            <g key={k} className="oth-coord">
              <text x={M + k * S + S / 2} y={SIZE - 14}>{FILES[k]}</text>
              <text x={22} y={M + k * S + S / 2 + 6}>{8 - k}</text>
            </g>
          ))}

          {Array.from({ length: 64 }, (_, i) => {
            const { x, y } = xy(i);
            const d = view.board[i];
            const isLegal = legal.has(i) && !busy && pendingSq === null;
            const gain = isLegal ? flips(view.board, i, myDisc).length : 0;
            return (
              <g key={i} role="gridcell" tabIndex={isLegal ? 0 : -1}
                aria-label={`${name(i)}: ${d ? (d === myDisc ? `${tx(terms.disc)} شما` : `${tx(terms.disc)} حریف`) : isLegal ? `خالی، می‌توانید بگذارید (${fa(gain)} ${tx(terms.disc)} ${tx(terms.flipOne)})` : 'خالی'}`}
                className={['oth-sq', isLegal ? 'oth-sq--legal' : '', hint === i ? 'oth-sq--hint' : ''].join(' ')}
                onClick={() => { if (isLegal) onAction({ type: 'place', sq: i }); }}
                onKeyDown={(e) => { if (isLegal && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onAction({ type: 'place', sq: i }); } }}>
                <rect x={x - S / 2} y={y - S / 2} width={S} height={S} fill="transparent" />
                {last?.sq === i && <rect x={x - S / 2 + 3} y={y - S / 2 + 3} width={S - 6} height={S - 6} rx="6" className="oth-last" />}
                {isLegal && !d && (
                  <>
                    <circle cx={x} cy={y} r={S * 0.13} className={`oth-dot oth-dot--${myDisc}`} />
                    <circle cx={x} cy={y} r={S * 0.4} className={`oth-ghost oth-ghost--${myDisc}`} />
                  </>
                )}
              </g>
            );
          })}

          {view.board.map((d, i) => {
            if (!d) return null;
            const { x, y } = xy(i);
            const isNew = !prev[i];
            const delay = flipped.get(i);
            const key = `${i}-${isNew || delay !== undefined ? step : 0}`;
            if (delay !== undefined) {
              return (
                <g key={key} className="oth-flip" style={{ ['--d' as string]: `${0.1 + delay * 0.09}s` }} pointerEvents="none">
                  <g className="oth-flip__old"><DiscShape x={x} y={y} d={prev[i]!} /></g>
                  <g className="oth-flip__new"><DiscShape x={x} y={y} d={d} /></g>
                </g>
              );
            }
            return <g key={key} className={isNew ? 'bg-land' : undefined} pointerEvents="none"><DiscShape x={x} y={y} d={d} /></g>;
          })}
          {lifted.map(([i, d]) => { const { x, y } = xy(i); return <g key={`lift-${i}-${step}`} className="oth-lift" pointerEvents="none"><DiscShape x={x} y={y} d={d} /></g>; })}
        </svg>
      </ZoomBoard>

      {!framed && <RailSlot><div className="oth__score" role="group" aria-label={`سیاه ${fa(view.counts.b)}، سفید ${fa(view.counts.w)}`}>
        {(['b', 'w'] as Disc[]).map((d) => (
          <div key={d} className={['oth-side', `oth-side--${d}`, view.turn === d && !view.outcome ? 'oth-side--turn' : ''].join(' ')}>
            <img className="oth-side__disc" src={DISC[d]} alt="" aria-hidden="true" />
            <bdi className="oth-side__name">{who(d)}</bdi>
            <Count n={view.counts[d]} />
          </div>
        ))}
        <div className="oth__bar" aria-hidden="true"><span style={{ inlineSize: `${(view.counts.b / Math.max(1, total)) * 100}%` }} /></div>
      </div></RailSlot>}
      {view.end?.kind === 'board' && view.end.score && (
        <p className="oth__end" role="status">نتیجه نهایی (خانه‌های خالی به برنده می‌رسد): <bdi>{seatName(0)}</bdi> {fa(view.end.score[0])} — <bdi>{seatName(1)}</bdi> {fa(view.end.score[1])}</p>
      )}
    </div>
  );
}

function Count({ n }: { n: number }) {
  return <strong key={n} className={`oth-side__count ${usePop(n)}`}>{fa(n)}</strong>;
}

function DiscShape({ x, y, d }: { x: number; y: number; d: Disc }) {
  const r = 44;
  return <image href={DISC[d]} x={x - r} y={y - r} width={2 * r} height={2 * r} filter="url(#oth-shadow)" />;
}

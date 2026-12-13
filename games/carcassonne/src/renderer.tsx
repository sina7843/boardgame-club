// قلعه‌سازان renderer: an open map of square tiles drawn in SVG (painted meadow, terracotta-roofed cities behind
// walls, roads, monasteries; the tile pictures are the BGA Carcassonne client art, see DECISIONS.md). Legal spots for the drawn tile glow; tap one, rotate, choose where your
// follower stands (or none), then place. Board coordinates are module-defined, so the map itself is LTR.
import './renderer.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BarSlot, Button, DockSlot, RailSlot, T, TurnIndicator, useFlip, useInBar, useInFrame, usePrevious, tx, useTermsLang, type GameRendererProps } from '@bg/ui';
import tilesArt from './art/tiles.webp';
import meepleB from './art/cc-m-b.png';
import meepleG from './art/cc-m-g.png';
import meepleY from './art/cc-m-y.png';
import backArt from './art/cc-back.png';
import { terms } from './terms.ts';
import { TILES, feature, groups, key, segments, type CarcView, type Placed } from './rules.ts';

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');
// Seat order follows the shell's seat colours (seat 1 blue, 2 yellow, 3 red, 4 green, 5 purple).
export const SEAT_COLORS = ['#2f7de1', '#f2c230', '#e0473c', '#3aa65a', '#9b59d0'];
const DIRS = ['بالا', 'راست', 'پایین', 'چپ'];
const MID = [[50, 0], [100, 50], [50, 100], [0, 50]] as const;

/** Tile pictures: tiles.webp is a 6 × 4 sprite of A–X in key order. `off`: the picture shows the tile turned `off` quarter turns clockwise. */
const ART_OFF: Record<string, number> = { G: 1, H: 1, I: 2 };
const artCell = (t: string) => { const k = t.charCodeAt(0) - 65; return { x: -(k % 6) * 100, y: -Math.floor(k / 6) * 100 }; };
/** Anchor point (in tile space, before rotation) where a follower on a segment stands. */
function anchor(t: string, seg: string): [number, number] {
  if (seg === 'm') return [50, 52];
  const tile = TILES[t]!;
  const g = (seg[0] === 'c' ? tile.cities : tile.roads)[Number(seg.slice(1))]!;
  if (seg[0] === 'c') {
    if (g.length >= 3) return [50, 40];
    const [x, y] = g.reduce(([ax, ay], d) => [ax + MID[d]![0], ay + MID[d]![1]], [0, 0]);
    const cx = x / g.length, cy = y / g.length;
    return g.length === 1 ? [cx + (50 - cx) * 0.3, cy + (50 - cy) * 0.3] : [cx + (50 - cx) * 0.35, cy + (50 - cy) * 0.35];
  }
  const d = g[0]!;
  return g.length === 2 && (g[0]! + 2) % 4 === g[1] ? [50 + (MID[d]![0] - 50) * 0.45, 50 + (MID[d]![1] - 50) * 0.45] : [50 + (MID[d]![0] - 50) * 0.55, 50 + (MID[d]![1] - 50) * 0.55];
}

/** Meeple art exists for blue, green and yellow only; red (seat 3) is the yellow one and purple (seat 5) the blue one, hue-shifted — a placeholder until their art arrives. */
const MEEPLE_ART = [{ src: meepleB, hue: 0 }, { src: meepleY, hue: 0 }, { src: meepleY, hue: -45 }, { src: meepleG, hue: 0 }, { src: meepleB, hue: 60 }];
export function Meeple({ color, x, y }: { color: string; x: number; y: number }) {
  const a = MEEPLE_ART[Math.max(0, SEAT_COLORS.indexOf(color))]!;
  return (
    <g className="cc-meeple">
      <image href={a.src} x={x - 11} y={y - 12} width="22" height="22" style={a.hue ? { filter: `hue-rotate(${a.hue}deg)` } : undefined} />
    </g>
  );
}

export function TileArt({ t, rot = 0, meeples = {}, title, fresh }: { t: string; rot?: number; meeples?: Record<string, number>; title?: string; fresh?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className="cc-tile" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <g transform={`rotate(${rot * 90} 50 50)`}>
        <g transform={`rotate(${-(ART_OFF[t] ?? 0) * 90} 50 50)`}><image href={tilesArt} {...artCell(t)} width="600" height="400" preserveAspectRatio="none" /></g>
        {Object.entries(meeples).map(([seg, seat]) => { const [x, y] = anchor(t, seg); return <g key={seg} transform={`rotate(${-rot * 90} ${x} ${y})`}><g className={fresh ? 'bg-land' : undefined} style={fresh ? { ['--i' as string]: 8 } : undefined}><Meeple color={SEAT_COLORS[seat]!} x={x} y={y} /></g></g>; })}
      </g>
    </svg>
  );
}

/** Shared SVG gradients (rendered once per page section that shows tiles). */
export function TileDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
      <defs>
        <linearGradient id="cc-shine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.6" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.35" /></linearGradient>
      </defs>
    </svg>
  );
}

const segLabel = (t: string, rot: number, seg: string) => {
  if (seg === 'm') return tx(terms.monastery);
  const g = groups(t, rot, seg[0] as 'c' | 'r')[Number(seg.slice(1))]!;
  return `${tx(seg[0] === 'c' ? terms.city : terms.road)} (${g.map((d) => DIRS[d]).join('، ')})`;
};

export default function CarcassonneRenderer({ view, legalActions, mySeat, seatName, busy, onAction, expected, queued }: GameRendererProps<CarcView>) {
  useTermsLang(); // re-render when the terms language changes
  // Undo-window preview: the own tile already lies on the map (with its follower); undo lifts it back to the dock.
  const pending = queued?.type === 'place' && view.tile && mySeat !== null ? queued as unknown as { x: number; y: number; rot: number; meeple?: string } : null;
  const placeRaw = legalActions.find((a) => a.type === 'place') as { options: { x: number; y: number; rot: number }[] } | undefined;
  const place = pending ? undefined : placeRaw;
  const hint = expected as unknown as { x: number; y: number; rot: number; meeple?: string } | null;
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);
  const [rot, setRot] = useState(0);
  const [meeple, setMeeple] = useState<string | null>(null);
  const framed = useInFrame() !== null; // the shell draws seats, scores, turn and events
  // Framed: tiles match the reference (~100px desktop, ~76px phone); the zoom buttons still adjust.
  // BGA table: 96px tiles on desktop (zoom 1.5), 80px on tablet; on a phone the board starts fitted to the width.
  const inBar = useInBar();
  const [zoom, setZoom] = useState(() => {
    if (framed) return typeof window !== 'undefined' && window.innerWidth < 900 ? 1.2 : 1.6;
    if (typeof window === 'undefined') return 1.5;
    const w = window.innerWidth;
    if (w >= 1200) return 1.5;
    if (w >= 900) return 1.25;
    const xs = Object.keys(view.board).map((k) => Number(k.split(',')[0]));
    const cols = xs.length ? Math.max(...xs) - Math.min(...xs) + 3 : 3;
    return Math.min(1.25, Math.max(0.6, Math.floor(((w - 32) / cols / 16) * 5) / 5 / 4)); // cell = zoom × 4rem; fit the columns into the width
  });
  const mapRef = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${view.seq}|${!!pending}`);
  const before = usePrevious(view.seq, view);
  useEffect(() => { setSpot(null); setMeeple(null); }, [view.seq]);
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));

  const tiles = Object.entries(view.board).map(([k, p]) => { const [x, y] = k.split(',').map(Number) as [number, number]; return { x, y, p }; });
  const xs = tiles.map((t) => t.x), ys = tiles.map((t) => t.y);
  const minX = Math.min(...xs) - 1, maxX = Math.max(...xs) + 1, minY = Math.min(...ys) - 1, maxY = Math.max(...ys) + 1;
  const spots = useMemo(() => { const m = new Map<string, number[]>(); for (const o of place?.options ?? []) m.set(key(o.x, o.y), [...(m.get(key(o.x, o.y)) ?? []), o.rot]); return m; }, [place]);
  const rots = spot ? spots.get(key(spot.x, spot.y)) ?? [] : [];
  const shownRot = spot && !rots.includes(rot) ? rots[0] ?? 0 : rot;

  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const c = el.querySelector<HTMLElement>('[data-origin]');
    if (c) { el.scrollLeft = c.offsetLeft - el.clientWidth / 2 + c.offsetWidth / 2; if (el.scrollHeight > el.clientHeight) el.scrollTop = c.offsetTop - el.clientHeight / 2 + c.offsetHeight / 2; }
  }, [zoom]);

  const choose = (x: number, y: number) => {
    const r = spots.get(key(x, y))!;
    setSpot({ x, y });
    setMeeple(null);
    if (!r.includes(rot)) setRot(hint && hint.x === x && hint.y === y && r.includes(hint.rot) ? hint.rot : r[0]!);
  };
  const rotate = (dir = 1) => {
    setMeeple(null);
    const pool = spot ? rots : [0, 1, 2, 3];
    const i = pool.indexOf(shownRot);
    setRot(pool[(i + dir + pool.length) % pool.length] ?? 0);
  };
  const centre = () => {
    const el = mapRef.current;
    const c = el?.querySelector<HTMLElement>('[data-origin]');
    if (el && c) el.scrollLeft = c.offsetLeft - el.clientWidth / 2 + c.offsetWidth / 2;
  };
  const free = (seg: string) => {
    if (!spot || !view.tile || !(mySeat !== null && view.meeplesLeft[mySeat])) return false;
    if (seg === 'm') return true;
    const trial: Record<string, Placed> = { ...view.board, [key(spot.x, spot.y)]: { t: view.tile, rot: shownRot, meeples: {} } };
    return feature(trial, spot.x, spot.y, seg).meeples.length === 0;
  };
  const confirm = () => spot && onAction({ type: 'place', x: spot.x, y: spot.y, rot: shownRot, ...(meeple ? { meeple } : {}) });

  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : place ? { tone: 'mine' as const, text: spot ? `بچرخانید، ${tx(terms.meeple)} را انتخاب کنید و بگذارید` : `یک جای روشن برای ${tx(terms.tile)} انتخاب کنید` }
      : { tone: 'wait' as const, text: `نوبت ${seatName(view.current)}` };
  const last = view.last;
  const cells = [];
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const k = key(x, y);
      const p = view.board[k];
      const isLast = !!last && last.x === x && last.y === y;
      const theirs = isLast && last.seat !== mySeat;
      const fresh = isLast && !!before && !before.board[k];
      if (p) {
        // A fresh tile is the one that lay in the dock a moment ago (same flip id), so it flies from the dock to its square.
        const flew = fresh && !!before.tile;
        cells.push(<div key={k} className={`cc-cell cc-cell--tile ${isLast ? 'cc-cell--last' : ''} ${fresh && !flew ? 'bg-land' : ''}`} {...(x === 0 && y === 0 ? { 'data-origin': true } : {})}
          {...(flew ? { 'data-flip': `drawn-${before.seq}` } : fresh && theirs ? { 'data-flip': `tile-${k}`, 'data-flip-from': 'drawn' } : { 'data-flip-enter': 'none' })}
          style={isLast ? { ['--who' as string]: SEAT_COLORS[last.seat], ...(fresh ? { ['--i' as string]: 8 } : {}) } : undefined}><TileArt t={p.t} rot={p.rot} meeples={p.meeples} fresh={fresh} /></div>);
      } else if (pending && pending.x === x && pending.y === y) {
        cells.push(<div key={k} className="cc-cell cc-cell--tile cc-cell--last" data-flip={`drawn-${view.seq}`} style={{ ['--who' as string]: SEAT_COLORS[mySeat!] }}>
          <TileArt t={view.tile!} rot={pending.rot} meeples={pending.meeple ? { [pending.meeple]: mySeat! } : {}} /></div>);
      } else if (spots.has(k)) {
        const on = spot?.x === x && spot.y === y;
        const fitsNow = spots.get(k)!.includes(rot);
        cells.push(
          <button key={k} type="button" disabled={busy} onClick={() => choose(x, y)} aria-pressed={on} aria-label={`جای ${tx(terms.tile)} ${fa(x)}، ${fa(y)}`}
            className={['cc-cell cc-spot', fitsNow ? 'cc-spot--fit' : '', on ? 'cc-spot--on' : '', hint && hint.x === x && hint.y === y && !on ? 'cc-hint' : ''].join(' ')}>
            {on && view.tile && <TileArt t={view.tile} rot={shownRot} meeples={meeple && mySeat !== null ? { [meeple]: mySeat } : {}} />}
          </button>
        );
      } else cells.push(<div key={k} className="cc-cell" />);
    }
  }

  return (
    <div className={framed ? 'cc cc--framed' : 'cc'} data-seq={view.seq} ref={root}>
      <TileDefs />
      {framed && (
        <RailSlot>
          {status && <p><b>{status.text}</b></p>}
          <p><b>امتیازها</b></p>
          <p><T t={terms.roadEz} /> کامل: هر <T t={terms.tile} /> ۱<span className="bgv-sep" /><T t={terms.city} /> کامل: هر <T t={terms.tile} /> و هر <T t={terms.shield} /> ۲<span className="bgv-sep" /><T t={terms.monasteryEz} /> کامل (با ۸ <T t={terms.tile} /> دورش): ۹. آخر بازی، سازهٔ ناقص: <T t={terms.road} /> و <T t={terms.monastery} /> هر <T t={terms.tile} /> ۱، <T t={terms.city} /> هر <T t={terms.tile} /> و <T t={terms.shield} /> ۱.</p>
          {view.discarded > 0 && <p>{fa(view.discarded)} <T t={terms.tile} /> بی‌جا کنار رفت.</p>}
        </RailSlot>
      )}
      {framed && place && view.tile && (
        <DockSlot>
          <Button variant="secondary" disabled={busy || (spot !== null && rots.length < 2)} onClick={() => rotate()}><T t={terms.rotate} /></Button>
          <Button variant="primary" disabled={busy || !spot} onClick={confirm}>تأیید جا</Button>
          {mySeat !== null && (
            <ul className="cc__supply" aria-label={`${fa(view.meeplesLeft[mySeat]!)} ${tx(terms.meeple)} در دست شما`}>
              {Array.from({ length: 7 }, (_, i) => <li key={i} className={i < view.meeplesLeft[mySeat]! ? '' : 'is-used'}><svg viewBox="0 0 18 21" aria-hidden><Meeple color={SEAT_COLORS[mySeat]!} x={9} y={10} /></svg></li>)}
            </ul>
          )}
        </DockSlot>
      )}
      {!framed && (
        <BarSlot>
          <div className="cc__bar">
            {status && (inBar ? <b className="cc__status" data-tone={status.tone}>{status.text}</b> : <TurnIndicator tone={status.tone}>{status.text}</TurnIndicator>)}
            {place && spot && view.tile && (
              <>
                <Button variant="secondary" disabled={busy} aria-pressed={meeple === null} onClick={() => setMeeple(null)}>بی‌پیاده</Button>
                <Button variant="primary" disabled={busy} onClick={confirm} className={hint && hint.rot === shownRot && (hint.meeple ?? null) === meeple ? 'cc-hint' : ''}>{inBar ? 'تأیید جا' : <>گذاشتن <T t={terms.tile} /></>}</Button>
              </>
            )}
          </div>
        </BarSlot>
      )}

      {!framed && !inBar && <ul className="cc__players" aria-label="بازیکنان">
        {(view.outcome ? view.outcome.placements.map((x) => x.seat) : view.scores.map((_, k) => k)).map((s) => (
          <li key={s} className={['cc-player', s === view.current && !view.outcome ? 'cc-player--now' : '', view.outcome?.placements[0]?.seat === s ? 'cc-player--win' : ''].join(' ')} style={{ ['--who' as string]: SEAT_COLORS[s] }}>
            <svg viewBox="0 0 18 21" className={`cc-player__meeple ${before && before.meeplesLeft[s] !== view.meeplesLeft[s] ? 'bg-pop' : ''}`} key={view.meeplesLeft[s]} aria-hidden><Meeple color={SEAT_COLORS[s]!} x={9} y={10} /></svg>
            <bdi className="cc-player__name">{who(s)}</bdi>
            <span className={`cc-player__score ${before && before.scores[s] !== view.scores[s] ? 'bg-pop' : ''}`} key={view.scores[s]}>{fa(view.scores[s]!)}</span>
            <span className="cc-player__left" aria-label={`${fa(view.meeplesLeft[s]!)} ${tx(terms.meeple)}`}>×{fa(view.meeplesLeft[s]!)}</span>
          </li>
        ))}
      </ul>}

      {!framed && !inBar && last && last.scored.length > 0 && (
        <p className="cc__news" key={view.seq} role="status">
          {last.scored.map((x, i) => <span key={i} style={{ ['--who' as string]: SEAT_COLORS[x.seat] }}><bdi>{who(x.seat)}</bdi> +{fa(x.pts)} {tx(x.kind === 'city' ? terms.city : x.kind === 'road' ? terms.road : terms.monastery)}</span>)}
        </p>
      )}

      <div className="cc__map" ref={mapRef} dir="ltr" data-fit-board="" data-scroll-ok style={{ ['--cell' as string]: `${zoom * 4}rem`, ['--cols' as string]: maxX - minX + 1 }}>
        <div className="cc__grid" style={{ gridTemplateColumns: `repeat(${maxX - minX + 1}, var(--cell))` }}>{cells}</div>
      </div>

      <div className="cc__dock">
        <div className="cc__zoom">
          <button type="button" onClick={() => setZoom((z) => Math.min(2.2, z + 0.2))} aria-label="بزرگ‌نمایی">+</button>
          <button type="button" onClick={() => setZoom((z) => Math.max(0.6, z - 0.2))} aria-label="کوچک‌نمایی">−</button>
          {!framed && <button type="button" onClick={centre} className="cc__zoom-txt">وسط نقشه</button>}
          {!framed && <button type="button" onClick={() => { if (document.fullscreenElement) void document.exitFullscreen(); else void root.current?.requestFullscreen?.(); }} className="cc__zoom-txt">تمام‌صفحه</button>}
        </div>
        {view.tile && (
          <div className="cc__drawn" data-flip-anchor="drawn">
            {<small className="cc__drawn-label">{place ? `${tx(terms.tile)} شما` : `${tx(terms.tile)} ${seatName(view.current)}`}</small>}
            {pending ? <span className="cc__drawn-tile" /> : <span className="cc__drawn-tile" data-flip={`drawn-${view.seq}`} data-flip-from="pile"><TileArt t={view.tile} rot={shownRot} title={`${tx(terms.tile)} کشیده‌شده`} /></span>}
            {place && !framed && (
              <div className="cc__rot">
                <Button size="sm" variant="secondary" disabled={busy || (spot !== null && rots.length < 2)} onClick={() => rotate(-1)} aria-label="چرخاندن پادساعتگرد">⟲</Button>
                <Button size="sm" variant="secondary" disabled={busy || (spot !== null && rots.length < 2)} onClick={() => rotate(1)} aria-label="چرخاندن ساعتگرد" className={hint && spot && hint.rot !== shownRot ? 'cc-hint' : ''}>⟳</Button>
              </div>
            )}
            {place && !framed && <small className="cc__spots">{fa(spots.size)} جای مجاز روی نقشه نقطه‌چین شده است</small>}
            <small className="cc__left" data-flip-anchor="pile"><img className="cc__back" src={backArt} alt="" />{fa(view.stackCount)} <T t={terms.tile} /> مانده</small>
          </div>
        )}
        {place && spot && view.tile && (
          <div className="cc__follow" role="group" aria-label={tx(terms.meeple)}>
            {framed && <button type="button" className={`cc-chip ${meeple === null ? 'cc-chip--on' : ''}`} aria-pressed={meeple === null} onClick={() => setMeeple(null)}>بدون {tx(terms.meeple)}</button>}
            {segments(view.tile).map((seg) => (
              <button key={seg} type="button" disabled={!free(seg)} aria-pressed={meeple === seg} onClick={() => setMeeple(seg)}
                className={['cc-chip', meeple === seg ? 'cc-chip--on' : '', hint?.meeple === seg && meeple !== seg ? 'cc-hint' : ''].join(' ')}>{segLabel(view.tile!, shownRot, seg)}</button>
            ))}
          </div>
        )}
      </div>
      {!framed && view.discarded > 0 && <small className="cc__discard">{fa(view.discarded)} <T t={terms.tile} /> بی‌جا کنار رفت</small>}
    </div>
  );
}

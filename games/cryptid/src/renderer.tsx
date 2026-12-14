// کریپتید renderer: a naturalist's field map. The 12×9 hex board (painted terrain, dashed animal territories, coloured
// stones and shacks, player discs and cubes) is spatial, so it is drawn dir="ltr" with numbered columns and rows. Your
// secret clue sits on a parchment card; the action panel picks «پرسیدن» (+ player) or «جست‌وجو», then a highlighted cell,
// then «ثبت». Only the projection is shown: other players' clues and the answer appear only after the game ends.
import './renderer.css';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { BarSlot, Button, DockSlot, RailSlot, TurnIndicator, ZoomBoard, useFlip, useFresh, useInBar, useInFrame, T, tx, useTermsLang, type GameRendererProps, type Term } from '@bg/ui';
import cubeB from './art/cryptid-cube-b.png';
import cubeT from './art/cryptid-cube-t.png';
import cubeY from './art/cryptid-cube-y.png';
import discB from './art/cryptid-disc-b.png';
import discT from './art/cryptid-disc-t.png';
import discY from './art/cryptid-disc-y.png';
import artForest from './art/forest.webp';
import artDesert from './art/desert.webp';
import artSwamp from './art/swamp.webp';
import artMountain from './art/mountain.webp';
import artWater from './art/water.webp';
import artBear from './art/bear.webp';
import artCougar from './art/cougar.webp';
import artCryptid from './art/cryptid.webp';
import artStone from './art/stone.webp';
import artShack from './art/shack.webp';
import artParchment from './art/parchment.webp';
import { terms } from './terms.ts';
import { COLS, ROWS, TERRAINS, type Clue, type CryptidView, type LogEntry, type SColor, type Terrain } from './rules.ts';

const fa = (n: number) => n.toLocaleString('fa-IR').replace(/٬/g, ',');
const TERRAIN_T: Record<Terrain, Term> = { forest: terms.forest, desert: terms.desert, swamp: terms.swamp, mountain: terms.mountain, water: terms.water };
const TERRAIN_ART: Record<Terrain, string> = { forest: artForest, desert: artDesert, swamp: artSwamp, mountain: artMountain, water: artWater };
const TERRAIN_FILL: Record<Terrain, string> = { forest: '#2f5d34', desert: '#d6a85a', swamp: '#5e6b3a', mountain: '#8d939a', water: '#2d5f8f' };
export const COLOR_FA: Record<SColor, string> = { white: 'سفید', green: 'سبز', blue: 'آبی', black: 'سیاه' };
const COLOR_HEX: Record<SColor, string> = { white: '#f4f1e8', green: '#2fa35a', blue: '#2f6fd6', black: '#1b1b1f' };
/** A small shape inside each structure so its colour is not told by hue alone: green ▲, blue ●, black ■, white plain. */
const colorMark = (c: SColor, x: number, y: number) => c === 'green' ? <path d={`M${x} ${y - 2.6} L${x + 2.6} ${y + 2} L${x - 2.6} ${y + 2} Z`} className="cr-mark" />
  : c === 'blue' ? <circle cx={x} cy={y} r="2.3" className="cr-mark" />
    : c === 'black' ? <rect x={x - 2} y={y - 2} width="4" height="4" className="cr-mark" /> : null;
const targetFa = (k: string): string => ({ animal: `${tx(terms.territory)} یکی از ${tx(terms.animals)}`, bear: `${tx(terms.territory)} ${tx(terms.bear)}`, cougar: `${tx(terms.territory)} ${tx(terms.cougar)}`, stone: tx(terms.standingStone), shack: tx(terms.abandonedShack) } as Record<string, string>)[k] ?? tx(TERRAIN_T[k as Terrain]);
export const SEAT_COLOR = ['#d8433b', '#3a7be0', '#e9b52c', '#9b59c9', '#21a597'];
/** Handoff pieces exist in blue, teal and yellow only. Seats 0 (red) and 3 (purple) reuse the blue piece hue-shifted: a placeholder until their art arrives. */
const PIECE = [{ i: 'b', hue: 150 }, { i: 'b', hue: 0 }, { i: 'y', hue: 0 }, { i: 'b', hue: 60 }, { i: 't', hue: 0 }] as const;
const CUBE_ART = { b: cubeB, t: cubeT, y: cubeY }, DISC_ART = { b: discB, t: discT, y: discY };
const pieceStyle = (s: number) => (PIECE[s]!.hue ? { filter: `hue-rotate(${PIECE[s]!.hue}deg)` } : undefined);
const SEAT_FA = ['قرمز', 'آبی', 'زرد', 'بنفش', 'فیروزه‌ای'];

export function clueFa(c: Clue): string {
  const n = c.not ? 'نه ' : '';
  if (c.d === 0) return `${n}روی ${tx(TERRAIN_T[c.a as Terrain])} یا ${tx(TERRAIN_T[c.b!])}`;
  const what = c.d === 3 ? `${tx(terms.structureEz)} ${COLOR_FA[c.a as SColor]}` : targetFa(c.a);
  return `${n}در فاصلهٔ ${fa(c.d)} ${tx(terms.space)} از ${what}`;
}
export const cellFa = (i: number) => `${tx(terms.column)} ${fa((i % COLS) + 1)}، ${tx(terms.row)} ${fa(Math.floor(i / COLS) + 1)}`;

// Flat-top hexes, odd columns half a hex lower (same grid as rules.ts).
const R = 20, H = Math.sqrt(3) * R, PAD = 18;
const center = (i: number) => { const q = i % COLS, r = Math.floor(i / COLS); return { x: PAD + R + q * 1.5 * R, y: PAD + H / 2 + r * H + (q & 1 ? H / 2 : 0) }; };
const hexPts = (x: number, y: number, k = R) => Array.from({ length: 6 }, (_, j) => `${(x + k * Math.cos((Math.PI / 3) * j)).toFixed(1)},${(y + k * Math.sin((Math.PI / 3) * j)).toFixed(1)}`).join(' ');
const W = PAD + R * (1.5 * (COLS - 1) + 2) + 4, HT = PAD + H * (ROWS + 0.5) + 4;

function describe(e: LogEntry, who: (s: number) => string): string {
  switch (e.t) {
    case 'cube': return `${who(e.seat)} ${tx(terms.cube)} گذاشت روی ${cellFa(e.cell)}${e.opening ? ' (شروع بازی)' : ''}${e.auto ? ' — خودکار، پایان زمان' : ''}.`;
    case 'question': return `${who(e.seat)} از ${who(e.target)} دربارهٔ ${cellFa(e.cell)} پرسید: ${e.yes ? `بله (${tx(terms.disc)})` : `نه (${tx(terms.cube)})`}.`;
    case 'search': return `${who(e.seat)} ${cellFa(e.cell)} را ${tx(terms.search)} کرد: ${e.results.map((r) => `${who(r.seat)} ${r.yes ? 'تأیید' : 'رد'}`).join('، ') || '—'}${e.results.every((r) => r.yes) ? ` — ${tx(terms.cryptid)} پیدا شد!` : '.'}`;
    case 'skip': return `زمان ${who(e.seat)} تمام شد و نوبتش رد شد.`;
    case 'out': return `${who(e.seat)} ${e.why === 'resign' ? 'انصراف داد' : 'به خاطر دو نوبت ازدست‌رفته حذف شد'}؛ سرنخش همچنان جواب می‌دهد.`;
  }
}

type Mode = 'ask' | 'search';

export default function CryptidRenderer({ view: served, legalActions: legal, mySeat, seatName, busy, onAction, expected, queued }: GameRendererProps<CryptidView>) {
  useTermsLang(); // re-render when the terms language changes
  // Undo-window preview: my queued cube, or the disc my search puts down first, is on the map at once. A question's
  // answer and the other players' search replies come from their secret clues, so those wait for the server.
  const qCell = mySeat !== null && (queued?.type === 'placeCube' || queued?.type === 'search') ? (queued.cell as number) : null;
  const view: CryptidView = qCell === null ? served
    : queued!.type === 'placeCube' ? { ...served, cubes: served.cubes.map((c, i) => (i === qCell ? mySeat : c)) }
      : { ...served, discs: served.discs.map((d, i) => (i === qCell && !d.includes(mySeat!) ? [...d, mySeat!] : d)) };
  const legalActions = queued ? [] : legal;
  const root = useRef<HTMLDivElement>(null);
  useFlip(root, `${view.seq}|${qCell ?? ''}`);
  const who = (s: number) => (s === mySeat ? 'شما' : seatName(s));
  const asks = legalActions.filter((a) => a.type === 'question') as unknown as { target: number; cells: number[] }[];
  const search = legalActions.find((a) => a.type === 'search') as unknown as { cells: number[] } | undefined;
  const cube = legalActions.find((a) => a.type === 'placeCube') as unknown as { cells: number[] } | undefined;
  const hint = expected as unknown as { type: string; target?: number; cell?: number } | null;

  const [mode, setMode] = useState<Mode | null>(null);
  const [target, setTarget] = useState<number | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  useEffect(() => { setMode(null); setTarget(null); setSel(null); }, [view.seq]);
  const tgt = target ?? (asks.length === 1 ? asks[0]!.target : null);

  const targets = new Set<number>(cube ? cube.cells : mode === 'search' ? search?.cells ?? [] : mode === 'ask' && tgt !== null ? asks.find((a) => a.target === tgt)?.cells ?? [] : []);
  const action = cube && sel !== null ? { type: 'placeCube', cell: sel }
    : mode === 'search' && sel !== null ? { type: 'search', cell: sel }
      : mode === 'ask' && tgt !== null && sel !== null ? { type: 'question', target: tgt, cell: sel } : null;
  const same = (a: { type: string; target?: number; cell?: number } | null) => !!a && !!hint && a.type === hint.type && a.cell === hint.cell && a.target === hint.target;
  const hintCell = hint && (hint.type === 'placeCube' || (hint.type === 'search' && mode === 'search') || (hint.type === 'question' && mode === 'ask' && tgt === hint.target)) ? hint.cell : undefined;

  const pick = (i: number) => { if (targets.has(i) && !busy) setSel(sel === i ? null : i); };
  const key = (e: KeyboardEvent, i: number) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } };

  // Fresh discs/cubes pop in.
  const keys = [...view.discs.flatMap((d, i) => d.map((s) => `d${i}-${s}`)), ...view.cubes.flatMap((c, i) => (c === null ? [] : [`c${i}`]))];
  const fresh = useFresh(keys);

  const myTurn = !!(cube || search || asks.length);
  const putCube = `یک ${tx(terms.cube)} روی ${tx(terms.spaceAny)} بگذارید که ${tx(terms.clueYour)} رد می‌کند`;
  const status = view.outcome ? null
    // My own move is queued or in flight: the legal actions are stale, so it is not "my turn" until the result.
    : queued ? { tone: 'wait' as const, text: 'حرکت شما در حال ثبت است…' }
    : cube ? { tone: 'mine' as const, text: view.phase === 'opening' ? putCube : `${view.log.slice().reverse().find((e) => e.t === 'search' || e.t === 'question')?.t === 'search' ? `${tx(terms.search)} رد شد` : 'جواب منفی بود'}: ${putCube}` }
      : myTurn ? { tone: 'mine' as const, text: 'نوبت شما: بپرسید یا جست‌وجو کنید' }
        : { tone: 'wait' as const, text: `نوبت ${who(view.current)}${view.phase === 'opening' ? ` (${tx(terms.startCube)})` : view.phase === 'penalty' ? ` (${tx(terms.penaltyCube)})` : ''}` };
  const framed = useInFrame() !== null; // the shell draws seats, turn and events
  const inBar = useInBar(); // BGA table: status, modes, targets and «ثبت» live in the merged top bar; the rail has players and log
  const winner = view.outcome?.placements.find((p) => p.place === 1)?.seat;

  const actions = (asks.length > 0 || search) && (
        <div className="cr-actions" role="group" aria-label="کار این نوبت">
          <div className="cr-modes">
            <button type="button" className={['cr-mode', mode === 'ask' ? 'cr-on' : '', hint?.type === 'question' && mode !== 'ask' ? 'cr-hint' : ''].join(' ')} aria-pressed={mode === 'ask'} disabled={busy} onClick={() => { setMode('ask'); setSel(null); }}><T t={terms.ask} /></button>
            <button type="button" className={['cr-mode', mode === 'search' ? 'cr-on' : '', hint?.type === 'search' && mode !== 'search' ? 'cr-hint' : ''].join(' ')} aria-pressed={mode === 'search'} disabled={busy || !search?.cells.length} onClick={() => { setMode('search'); setSel(null); }}><T t={terms.search} /></button>
          </div>
          {mode === 'ask' && (
            <div className="cr-targets" role="group" aria-label="از چه کسی می‌پرسید؟">
              {asks.map((a) => (
                <button key={a.target} type="button" className={['cr-target', tgt === a.target ? 'cr-on' : '', hint?.type === 'question' && hint.target === a.target && tgt !== a.target ? 'cr-hint' : ''].join(' ')}
                  aria-pressed={tgt === a.target} disabled={busy || !a.cells.length} onClick={() => { setTarget(a.target); setSel(null); }}>
                  <span className="cr-dot" style={{ background: SEAT_COLOR[a.target] }} /><bdi>{who(a.target)}</bdi>
                </button>
              ))}
            </div>
          )}
        </div>
      );
  const help = mode ? (<p className="cr-help">{mode === 'search' ? `${tx(terms.spaceAny)} را انتخاب کنید که ${tx(terms.clue)} شما مجاز می‌داند؛ بقیه به ترتیب تأیید یا رد می‌کنند.` : tgt === null ? 'بازیکنی را انتخاب کنید.' : `${tx(terms.spaceAny)} بدون ${tx(terms.cube)} را انتخاب کنید؛ سرور از روی ${tx(terms.clue)} او جواب می‌دهد.`}</p>) : null;

  return (
    <div className={framed ? 'cr cr--framed' : 'cr'} ref={root} data-seq={view.seq} data-phase={view.phase}>
      {framed && (
        <RailSlot>
          {status && <p><b>{status.text}</b></p>}
          {view.outcome && <p><b>{winner === mySeat ? `شما ${tx(terms.cryptid)} را پیدا کردید!` : `${who(winner!)} برنده شد`}</b></p>}
          <p><b>بازیکنان</b></p>
          <ul className="cr-railpl" aria-label="بازیکنان">
            {Array.from({ length: view.players }, (_, s) => (
              <li key={s}><bdi>{who(s)}</bdi><span className="cr-dot" style={{ background: SEAT_COLOR[s] }} title={SEAT_FA[s]} /><span>{fa(view.discs.filter((d) => d.includes(s)).length)} <T t={terms.disc} /><span className="bgv-sep" />{fa(view.cubes.filter((c) => c === s).length)} <T t={terms.cube} /></span></li>
            ))}
          </ul>
          <p>جواب «بله» <T t={terms.disc} /> و جواب «نه» <T t={terms.cube} /> است. <T t={terms.cryptid} /> جایی است که همهٔ <T t={terms.cluesPl} /> قبولش دارند؛ با <T t={terms.search} /> و <T t={terms.question} />، <T t={terms.clue} /> بقیه را بفهمید.</p>
        </RailSlot>
      )}
      {!framed && (
        <BarSlot>
          <div className="cr-bar">
            {status && (inBar ? <b className="cr__status" data-tone={status.tone}>{status.text}</b> : <TurnIndicator tone={status.tone}>{status.text}</TurnIndicator>)}
            {actions}
            {action && <Button disabled={busy} className={['cr-confirm', same(action) ? 'cr-hint' : ''].join(' ')} onClick={() => onAction(action)}>ثبت</Button>}
          </div>
        </BarSlot>
      )}
      {!framed && view.outcome && <TurnIndicator tone="done">{winner === mySeat ? `شما ${tx(terms.cryptid)} را پیدا کردید!` : `${who(winner!)} برنده شد`}</TurnIndicator>}

      {view.myClue && (
        <section className="cr-clue" aria-label={`${tx(terms.clue)} مخفی شما`} style={{ backgroundImage: `url(${artParchment})` }}>
          <span className="cr-clue__label"><T t={terms.clue} /> مخفی شما</span>
          <b className="cr-clue__text">{clueFa(view.myClue)}</b>
        </section>
      )}

      {view.reveal && (
        <section className="cr-reveal" aria-label={`${tx(terms.cluesPl)} و جواب`}>
          <img src={artCryptid} alt="" className="cr-reveal__art" draggable={false} />
          <div>
            <p className="cr-reveal__ans"><T t={terms.cryptid} /> در <b>{cellFa(view.reveal.answer)}</b> ({tx(TERRAIN_T[view.cells[view.reveal.answer]!.terrain])}) بود.</p>
            <ul>{view.reveal.clues.map((c, k) => <li key={k}><span className="cr-dot" style={{ background: SEAT_COLOR[k] }} /> <bdi>{who(k)}</bdi>: {clueFa(c)}</li>)}</ul>
          </div>
        </section>
      )}

      {framed && actions}
      {help}
      {framed && action && <DockSlot><Button disabled={busy} onClick={() => onAction(action)}>ثبت</Button></DockSlot>}
      {(action || (cube && sel === null)) && (
        <div className="cr-confirm-bar">
          <span>{action ? `${action.type === 'placeCube' ? `${tx(terms.cube)} روی` : action.type === 'search' ? tx(terms.searchEz) : `${tx(terms.question)} از ${who(tgt!)} دربارهٔ`} ${cellFa(sel!)}` : `خانهٔ ${tx(terms.cube)} را روی نقشه انتخاب کنید.`}</span>
          
        </div>
      )}

      <div dir="ltr" className="cr-zoom"><ZoomBoard label="نقشهٔ کریپتید">
        <svg className="cr-board" viewBox={`0 0 ${W.toFixed(0)} ${HT.toFixed(0)}`} style={{ direction: 'ltr' }} role="group" aria-label="نقشهٔ کریپتید">
          <defs>
            {TERRAINS.map((t) => (
              <pattern key={t} id={`cr-t-${t}`} patternUnits="userSpaceOnUse" width="64" height="64">
                <rect width="64" height="64" fill={TERRAIN_FILL[t]} />
                <image href={TERRAIN_ART[t]} width="64" height="64" preserveAspectRatio="xMidYMid slice" />
              </pattern>
            ))}
          </defs>
          {Array.from({ length: COLS }, (_, q) => <text key={`q${q}`} className="cr-coord" x={PAD + R + q * 1.5 * R} y={11} textAnchor="middle">{fa(q + 1)}</text>)}
          {Array.from({ length: ROWS }, (_, r) => <text key={`r${r}`} className="cr-coord" x={7} y={PAD + H / 2 + r * H + 4} textAnchor="middle">{fa(r + 1)}</text>)}
          {view.cells.map((c, i) => {
            const { x, y } = center(i);
            const can = targets.has(i) && !busy;
            const label = `${cellFa(i)}: ${tx(TERRAIN_T[c.terrain])}${c.animal ? `، ${tx(terms.territory)} ${tx(c.animal === 'bear' ? terms.bear : terms.cougar)}` : ''}${c.structure ? `، ${tx(c.structure.kind === 'stone' ? terms.standingStoneEz : terms.shackEz)} ${COLOR_FA[c.structure.color]}` : ''}${view.cubes[i] !== null ? `، ${tx(terms.cube)} ${who(view.cubes[i]!)}` : ''}${view.discs[i]!.length ? `، ${tx(terms.disc)} ${view.discs[i]!.map(who).join('، ')}` : ''}`;
            return (
              <g key={i} className={['cr-cell', can ? 'cr-target-cell' : '', sel === i ? 'cr-sel' : '', hintCell === i && sel !== i ? 'cr-hint' : '', view.reveal?.answer === i ? 'cr-answer' : ''].join(' ')}
                role={can ? 'button' : 'img'} tabIndex={can ? 0 : undefined} aria-label={label} aria-pressed={can ? sel === i : undefined}
                onClick={() => pick(i)} onKeyDown={(e) => key(e, i)}>
                <title>{label}</title>
                <polygon points={hexPts(x, y)} fill={`url(#cr-t-${c.terrain})`} className="cr-hex" />
                {view.reveal?.answer === i && <image href={artCryptid} x={x - 14} y={y - 14} width="28" height="28" className="cr-pop" />}
                {c.animal && <polygon points={hexPts(x, y, R - 3)} className={`cr-animal cr-animal--${c.animal}`} />}
                {c.animal && <image href={c.animal === 'bear' ? artBear : artCougar} x={x - 6} y={y - R + 3} width="12" height="12" />}
                {c.structure && (c.structure.kind === 'stone'
                  ? <path d={`M${x - 4} ${y + 7} L${x - 5} ${y - 5} Q${x} ${y - 11} ${x + 5} ${y - 5} L${x + 4} ${y + 7} Z`} fill={COLOR_HEX[c.structure.color]} className="cr-struct" />
                  : <path d={`M${x - 7} ${y + 6} L${x - 7} ${y - 1} L${x} ${y - 8} L${x + 7} ${y - 1} L${x + 7} ${y + 6} Z`} fill={COLOR_HEX[c.structure.color]} className="cr-struct" />)}
                {c.structure && colorMark(c.structure.color, x, y + 2)}
                {view.discs[i]!.map((s, k) => {
                  const dx = x + (k - (view.discs[i]!.length - 1) / 2) * 7.5;
                  return (
                    <g key={`d${s}`} className={fresh.has(`d${i}-${s}`) ? 'cr-pop' : undefined}>
                      <image href={DISC_ART[PIECE[s]!.i]} x={dx - 5} y={y + 5.5} width="10" height="8.4" style={pieceStyle(s)} />
                    </g>
                  );
                })}
                {view.cubes[i] !== null && (() => {
                  // A cube sits beside a structure (never on top of it) so the structure stays readable.
                  const [cx, cy, sz] = c.structure ? [x + 12.5, y - 1, 9] : [x, y, 12];
                  return (
                    <g className={fresh.has(`c${i}`) ? 'cr-pop' : undefined}>
                      <image href={CUBE_ART[PIECE[view.cubes[i]!]!.i]} x={cx - sz * 0.6} y={cy - sz * 0.5} width={sz * 1.2} height={sz} style={pieceStyle(view.cubes[i]!)} className="cr-cube" />
                    </g>
                  );
                })()}
              </g>
            );
          })}
        </svg>
      </ZoomBoard></div>

      {/* Framed: the legend is in the rules sheet; the rail card lists the players' markers (reference §1). */}
      {!framed && <ul className="cr-legend" aria-label="راهنمای نقشه">
        <li><img className="cr-swatch cr-swatch--icon" src={discB} alt="" /><T t={terms.disc} /> = شاید</li>
        <li><img className="cr-swatch cr-swatch--icon" src={cubeB} alt="" /><T t={terms.cube} /> = نه</li>
        <li><img src={artShack} alt="" className="cr-swatch cr-swatch--icon" /><T t={terms.abandonedShack} /></li>
        <li><img src={artStone} alt="" className="cr-swatch cr-swatch--icon" /><T t={terms.standingStone} /></li>
        <li><img src={artBear} alt="" className="cr-swatch cr-swatch--icon" /><T t={terms.territory} /> <T t={terms.animals} /></li>
      </ul>}

      {!framed && !inBar && <ul className="cr-players" aria-label="بازیکنان">
        {Array.from({ length: view.players }, (_, s) => {
          const place = view.outcome?.placements.find((p) => p.seat === s)?.place;
          return (
            <li key={s} className={['cr-pl', view.current === s && !view.outcome ? 'cr-pl--turn' : '', s === mySeat ? 'cr-pl--me' : '', !view.active[s] ? 'cr-pl--out' : ''].join(' ')} aria-current={view.current === s && !view.outcome ? 'true' : undefined}>
              <span className="cr-dot" style={{ background: SEAT_COLOR[s] }} title={SEAT_FA[s]} />
              <bdi className="cr-pl__name">{who(s)}</bdi>
              <span className="cr-pl__meta">{SEAT_FA[s]} (شمارهٔ {fa(s + 1)})<span className="bgv-sep" /> {fa(view.discs.filter((d) => d.includes(s)).length)} <T t={terms.disc} /><span className="bgv-sep" /> {fa(view.cubes.filter((c) => c === s).length)} <T t={terms.cube} />{!view.active[s] ? ' (بیرون)' : ''}{place ? `، رتبهٔ ${fa(place)}` : ''}</span>
            </li>
          );
        })}
      </ul>}
      {inBar && (
        <section className="cr-notes" aria-label="یادداشت‌ها">
          <h3>یادداشت‌ها</h3>
          <ul>
            {Array.from({ length: view.players }, (_, s) => (
              <li key={s}><img src={DISC_ART[PIECE[s]!.i]} alt="" style={pieceStyle(s)} draggable={false} /><bdi>{who(s)}</bdi>: {fa(view.discs.filter((d) => d.includes(s)).length)} شاید، {fa(view.cubes.filter((c) => c === s).length)} نه</li>
            ))}
          </ul>
        </section>
      )}

      {!framed && !inBar && <section className="cr-log" aria-label="رویدادها">
        <ol>{view.log.slice().reverse().slice(0, 12).map((e, k) => <li key={view.log.length - k}>{describe(e, who)}</li>)}</ol>
      </section>}
    </div>
  );
}

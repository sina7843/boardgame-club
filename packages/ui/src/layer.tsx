import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

/**
 * Shared table-layout helpers of the BGA-structure tables (design/fit GLOBAL-SPEC v3.2, CODE-CHANGES SH7, SH8, SH13, SH14).
 */

/** One tablet + phone breakpoint for CSS and JS (SH13): `max-width: 899px` (CSS mirror: `--bp-s` in apps/web table.css). */
export const BP_S = 899;
const PHONE_Q = `(max-width: ${BP_S}px)`;

/** True below the shared breakpoint (tablet and phone: tabs, no desktop rail). */
export function useIsPhone(): boolean {
  const [phone, setPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia(PHONE_Q).matches);
  useEffect(() => {
    const m = window.matchMedia(PHONE_Q);
    const on = () => setPhone(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return phone;
}

/**
 * A fixed phone/tablet dock writes its height to `--fit-dock-h` on <html> (SH14), so the page reserves the space with
 * `padding-block-end` and the end of the page never sits under the dock. Pass the dock element; null clears it.
 */
export function useDockHeight(el: HTMLElement | null): void {
  useEffect(() => {
    if (!el) return;
    const root = document.documentElement;
    const ro = new ResizeObserver(() => root.style.setProperty('--fit-dock-h', `${Math.ceil(el.getBoundingClientRect().height)}px`));
    ro.observe(el);
    return () => { ro.disconnect(); root.style.removeProperty('--fit-dock-h'); };
  }, [el]);
}

export type LayerSide = 'top' | 'bottom' | 'inline-start' | 'inline-end';

/**
 * Place a fixed layer next to its trigger (reference: design/fit/audit/hover-place.js `bgvPlaceLayer`). Preferred side,
 * then the others; if nothing fits on the main axis, the side with the most room, clamped 8px inside the viewport.
 * SH8: in RTL the page scrollbar is on the LEFT, so a fixed `left` can land off by the scrollbar width; the layer's real
 * rect is read back and the difference removed.
 */
export function placeLayer(layer: HTMLElement, trigger: HTMLElement, prefer: LayerSide[] = ['top', 'inline-end', 'inline-start', 'bottom']) {
  const W = window, gap = 8, m = 8;
  const rtl = getComputedStyle(document.documentElement).direction === 'rtl';
  Object.assign(layer.style, { position: 'fixed', inset: 'auto', transform: 'none', translate: 'none', margin: '0',
    maxBlockSize: `${W.innerHeight - 2 * m}px`, maxInlineSize: `${document.documentElement.clientWidth - 2 * m}px` });
  const t = trigger.getBoundingClientRect();
  const lw = layer.offsetWidth, lh = layer.offsetHeight, vw = document.documentElement.clientWidth, vh = W.innerHeight;
  const phys = (s: LayerSide) => (s === 'inline-end' ? (rtl ? 'left' : 'right') : s === 'inline-start' ? (rtl ? 'right' : 'left') : s);
  const cand = (s: LayerSide) => {
    const k = phys(s);
    if (k === 'top') return { x: t.left + t.width / 2 - lw / 2, y: t.top - gap - lh };
    if (k === 'bottom') return { x: t.left + t.width / 2 - lw / 2, y: t.bottom + gap };
    if (k === 'left') return { x: t.left - gap - lw, y: t.top + t.height / 2 - lh / 2 };
    return { x: t.right + gap, y: t.top + t.height / 2 - lh / 2 };
  };
  const room = (p: { x: number; y: number }) =>
    Math.max(0, Math.min(p.x + lw, vw - m) - Math.max(p.x, m)) * Math.max(0, Math.min(p.y + lh, vh - m) - Math.max(p.y, m));
  const fitsMain = (s: LayerSide, p: { x: number; y: number }) =>
    (phys(s) === 'top' || phys(s) === 'bottom' ? p.y >= m && p.y + lh <= vh - m : p.x >= m && p.x + lw <= vw - m);
  const all = prefer.map((s) => ({ s, p: cand(s) }));
  const pick = all.find((c) => fitsMain(c.s, c.p)) ?? [...all].sort((a, b) => room(b.p) - room(a.p))[0]!;
  const x = Math.min(Math.max(pick.p.x, m), vw - m - lw), y = Math.min(Math.max(pick.p.y, m), vh - m - lh);
  layer.style.left = `${Math.round(x)}px`;
  layer.style.top = `${Math.round(y)}px`;
  const drift = layer.getBoundingClientRect().left - Math.round(x); // SH8 (RTL scrollbar on the left)
  if (Math.abs(drift) >= 1) layer.style.left = `${Math.round(x - drift)}px`;
  layer.dataset.side = pick.s;
}

/** One ResizeObserver for every open layer, batched to one placement pass per frame (an observer per layer locked Gaia). */
const open = new Map<HTMLElement, () => void>();
let ro: ResizeObserver | null = null;
let frame = 0;
const replaceAll = () => {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    for (const [el, place] of open) if (el.isConnected && el.offsetParent !== null) place();
  });
};
const observer = () => (ro ??= new ResizeObserver(replaceAll));
if (typeof window !== 'undefined') window.addEventListener('resize', replaceAll);

const coarse = () => typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

/**
 * Hover / card-zoom layer (SH7, GLOBAL-SPEC §6): portalled to <body>, `position: fixed; z-index: var(--z-pop)`, so no
 * sticky bar or overflow ancestor can cover or clip it. Placed when shown and again on resize, layer/trigger resize and
 * image load. Marked `data-layer="hover"` + `data-trigger` (give the trigger an `id`). Not used on touch screens: there a
 * tap shows the piece in a sheet or the dock instead.
 */
export function HoverLayer({ trigger, open: isOpen, prefer, className, style, children }: {
  trigger: HTMLElement | null; open: boolean; prefer?: LayerSide[]; className?: string; style?: CSSProperties; children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const show = isOpen && !!trigger && !coarse();
  useLayoutEffect(() => {
    const el = ref.current;
    if (!show || !el || !trigger) return;
    const place = () => placeLayer(el, trigger, prefer);
    place();
    open.set(el, place);
    const o = observer();
    o.observe(el);
    o.observe(trigger);
    el.addEventListener('load', replaceAll, true); // card images arriving change the size
    return () => { open.delete(el); o.unobserve(el); o.unobserve(trigger); el.removeEventListener('load', replaceAll, true); };
  }, [show, trigger, prefer]);
  if (!show) return null;
  return createPortal(
    <div ref={ref} className={className} style={{ zIndex: 'var(--z-pop)', pointerEvents: 'none', ...style }} data-layer="hover" data-trigger={trigger!.id || undefined}>{children}</div>,
    document.body
  );
}

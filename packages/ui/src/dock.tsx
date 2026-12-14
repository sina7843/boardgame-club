import { createContext, useContext, type ReactNode } from 'react';

/**
 * Turn controls a game renderer wants in the table's action dock (design: one ActionDock under the felt).
 * The host (the table page) provides a function that renders into the dock (a React portal); without a host the
 * buttons stay where the renderer draws them, so renderers keep working anywhere.
 */
const DockCtx = createContext<((node: ReactNode) => ReactNode) | null>(null);
export const DockSlotHost = DockCtx.Provider;

export function DockSlot({ children }: { children: ReactNode }) {
  const toDock = useContext(DockCtx);
  return <>{toDock ? toDock(children) : children}</>;
}

/**
 * Shared table frame of groups A–D (apps/web Table.tsx FrameView). `useInFrame()` tells a renderer it sits inside that
 * frame ('duel' = two player bars, 'seats' = opponent seat strip) so it can leave out what the shell already draws
 * (player panels, whose-turn text, clocks). Outside the frame it returns null and the renderer keeps its own panels.
 */
export type FrameKind = 'duel' | 'seats';
const FrameCtx = createContext<FrameKind | null>(null);
export const FrameKindHost = FrameCtx.Provider;
export const useInFrame = () => useContext(FrameCtx);

/**
 * Guide card of the frame's rail («کارت راهنما»: the key rule or the hint for this moment). Same portal pattern as
 * DockSlot; a renderer that renders nothing into it gets no guide card, and outside the frame the content stays inline.
 */
const RailCtx = createContext<((node: ReactNode) => ReactNode) | null>(null);
export const RailSlotHost = RailCtx.Provider;

export function RailSlot({ children }: { children: ReactNode }) {
  const toRail = useContext(RailCtx);
  return <>{toRail ? toRail(children) : children}</>;
}

/**
 * Turn/action bar of a BGA-layout table (design/fit CODE-CHANGES SH1, GLOBAL-SPEC §0.5): one desktop top bar, the game
 * bar and the renderer's turn + action strip in one 56–64px row. Same portal pattern as RailSlot: the table page hosts a
 * node in the middle of its GameBar; without a host (phones, other pages) the content stays where the renderer draws it.
 */
const BarCtx = createContext<((node: ReactNode) => ReactNode) | null>(null);
export const BarSlotHost = BarCtx.Provider;
/** True when a <BarSlot> lands in the table's top bar (a renderer may drop its own sticky bar chrome then). */
export const useInBar = () => useContext(BarCtx) !== null;

export function BarSlot({ children }: { children: ReactNode }) {
  const toBar = useContext(BarCtx);
  return <>{toBar ? toBar(children) : children}</>;
}

/**
 * Extra items for the table's ⋮ sheet (design/fit CODE-CHANGES H2 #5: Blood Rage's فا/EN toggle). The sheet exists only
 * while open, so the host renders the content there or nowhere; without a host (other pages) it stays inline.
 */
const MenuCtx = createContext<((node: ReactNode) => ReactNode) | null>(null);
export const MenuSlotHost = MenuCtx.Provider;

export function MenuSlot({ children }: { children: ReactNode }) {
  const toMenu = useContext(MenuCtx);
  return <>{toMenu ? toMenu(children) : children}</>;
}

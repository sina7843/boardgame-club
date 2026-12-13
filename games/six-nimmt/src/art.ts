// Delivered art (art/): one printed face per card `six-nimmt-NNN.png` (1-104, number and bull heads included), the row slots and the take-row indicator.
const files = import.meta.glob('./art/six-nimmt-[0-9][0-9][0-9].png', { eager: true, import: 'default' }) as Record<string, string>;
export { default as ROW_SLOT } from './art/six-nimmt-row-slot.png';
export { default as LAST_SLOT } from './art/six-nimmt-last-slot.png';
export { default as ROW_INDICATOR } from './art/six-nimmt-row-indicator.png';
export const FACE: Record<number, string> = Object.fromEntries(Object.entries(files).map(([p, u]) => [Number(p.slice(-7, -4)), u]));

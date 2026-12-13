// Delivered art (art/): all 45 pairs in both orientations `scout-<lo>-<hi>-up<top>.png`, the back and the 5 score chips, keyed by file name.
const files = import.meta.glob('./art/scout-*.png', { eager: true, import: 'default' }) as Record<string, string>;
export const ART: Record<string, string> = Object.fromEntries(Object.entries(files).map(([p, u]) => [p.slice(6, -4), u]));

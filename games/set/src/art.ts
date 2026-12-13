// Delivered art (art/): all 81 faces `set-NN.png` keyed by card id (the site's count / shape / colour / shading order) and the deck image.
const files = import.meta.glob('./art/set-[0-9][0-9].png', { eager: true, import: 'default' }) as Record<string, string>;
export { default as DECK } from './art/set-deck.png';
export const FACE: Record<number, string> = Object.fromEntries(Object.entries(files).map(([p, u]) => [Number(p.slice(-6, -4)), u]));

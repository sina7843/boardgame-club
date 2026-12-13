// Delivered art (art/): all 55 printed faces `sea-salt-paper-NN.png` keyed by sprite slot (see PHOTO in renderer.tsx) and the card back.
const files = import.meta.glob('./art/sea-salt-paper-*.png', { eager: true, import: 'default' }) as Record<string, string>;
export const BACK = files['./art/sea-salt-paper-back.png']!;
export const FACE: Record<number, string> = Object.fromEntries(
  Object.entries(files).filter(([p]) => /-\d\d\.png$/.test(p)).map(([p, u]) => [Number(p.slice(-6, -4)), u]));

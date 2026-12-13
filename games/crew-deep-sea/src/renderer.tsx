// خدمه: اعماق دریا renderer — the shared Crew console in the sea theme. Card and task art is the deep-sea set delivered in
// design/games/group-c/art/crew-deep-sea; cards and conditions without delivered art keep the sprite / text label.
import type { GameRendererProps } from '@bg/ui';
import { CrewTable, type CrewArt } from '@bg/game-the-crew/renderer';
import type { CrewView } from '@bg/game-the-crew';
import bd from './art/bd-deep.webp'; // cut from a generated sheet (see DECISIONS.md)
import radio from './art/crew-deep-sea-radio-available.png';
import radioUsed from './art/crew-deep-sea-radio-used.png';
import { taskLabel } from './rules.ts';

// The full deep-sea deck (36 suit cards + 4 submarines r1–r4), the radio tokens and the task cards, picked up by name.
const FILES = import.meta.glob<string>('./art/crew-deep-sea-*.png', { eager: true, import: 'default' });
const file = (n: string) => FILES[`./art/crew-deep-sea-${n}.png`];
const cards = Object.fromEntries(['b', 'g', 'p', 'y'].flatMap((c) => [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => [`${c}${n}`, file(`${c}${n}`)] as const)).concat([1, 2, 3, 4].map((n) => [`r${n}`, file(`r${n}`)] as const)));
/** Task card by condition and argument: task-card-<id>, task-noColor-<suit>, task-moreThan-<ab>, task-rocket-<id>, task-tricksExact-<n>, the rest by name. */
const taskArt = (t: { cond?: string; arg?: string; n?: number }) => {
  switch (t.cond) {
    case 'card': return file(`task-card-${t.arg}`);
    case 'noColor': case 'moreThan': case 'rocket': return file(`task-${t.cond}-${t.arg}`);
    case 'tricksExact': return file(`task-tricksExact-${t.n}`);
    default: return t.cond ? file(`task-${t.cond}`) : undefined;
  }
};

const ART: CrewArt = { cards, task: taskArt, radio, radioUsed };

export default function DeepSeaRenderer(props: GameRendererProps<CrewView>) {
  return <CrewTable {...props} label={taskLabel} theme="sea" backdrop={bd} art={ART} />;
}

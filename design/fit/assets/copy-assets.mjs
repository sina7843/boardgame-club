// Copy the delivered game art into the repo, per COPY-MAP.json (same names: the new files replace the lower-resolution ones).
// From the repo root:  node design/fit/assets/copy-assets.mjs [--dry] [game …]
import { readFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const dry = process.argv.includes('--dry');
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const map = JSON.parse(readFileSync(join(here, 'COPY-MAP.json'), 'utf8')).filter((m) => m.status === 'final' && (!only.length || only.includes(m.game)));
let n = 0, replaced = 0;
for (const m of map) {
  const to = join(process.cwd(), m.to); // run from the repo root
  if (existsSync(to)) replaced++;
  if (!dry) { mkdirSync(dirname(to), { recursive: true }); copyFileSync(join(here, m.from), to); }
  n++;
}
console.log(`${dry ? 'would copy' : 'copied'} ${n} files (${replaced} replace an existing file)`);

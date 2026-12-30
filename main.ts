// Boost-X entry hand-in program (Node 22, standard library only).
// The posts themselves are the entry; this program only copies POSTS.json
// from the repository root to /output/POSTS.json and exits 0.
// Outside the grader, MAKEFUN_BOT_DIR / MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output so the copy can be tested locally.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error('could not copy POSTS.json from', botDir, '-', (err as Error).message);
  process.exit(1);
}
console.log('POSTS.json copied to', outputDir);

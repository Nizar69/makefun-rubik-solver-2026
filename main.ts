// A deterministic bounded search wrapper around the supplied two-phase tables.
// It uses only code shipped in this repository and the input/output files.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const ids = readdirSync(input).sort();
initTables();
for (const id of ids) {
  const cube = Cube.fromFacelets(readFileSync(join(input, id, 'cube.txt'), 'utf8').trim());
  if (!cube) throw new Error(`Invalid cube: ${id}`);
  // Fixed node budget makes search deterministic rather than depending on the wall clock.
  const result = solve(cube, { maxLength: 20, nodes: 800000, first: false });
  if (!result.moves) throw new Error(`No solution found within search budget for ${id}`);
  const dir = join(output, id);
  mkdirSync(dir, { recursive: true, mode: 0o755 });
  writeFileSync(join(dir, 'solution.txt'), result.moves.map(moveName).join(' ') + '\n', { mode: 0o644 });
}

// Deterministic multi-budget Kociemba two-phase search for the make.fun cube set.
// All solver source is shipped in this repository; no generated table, external package, or network is used.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
initTables();
for (const id of readdirSync(input).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(input, id, 'cube.txt'), 'utf8').trim());
  if (!cube) throw new Error(`Invalid cube: ${id}`);
  const fast = solve(cube, { maxLength: 22, first: true });
  if (!fast.moves) throw new Error(`No valid fallback solution for ${id}`);
  // Search strictly below the valid fallback with a fixed work budget. If the budget
  // finds no shorter path, preserve the known valid answer rather than timing out.
  const improved = solve(cube, { maxLength: fast.moves.length - 1, nodes: 5000000, first: false });
  const moves = improved.moves && improved.moves.length < fast.moves.length ? improved.moves : fast.moves;
  const dir = join(output, id);
  mkdirSync(dir, { recursive: true, mode: 0o755 });
  writeFileSync(join(dir, 'solution.txt'), moves.map(moveName).join(' ') + '\n', { mode: 0o644 });
}

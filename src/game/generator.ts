import { keyOf, traceBeams } from './raytracer';
import {
  Direction,
  FixedTile,
  PlacedPiece,
  PlacedPieceType,
  PuzzleLevel,
} from './types';

export type EndlessTier = 'gentle' | 'clever' | 'master';

const DIRS: Direction[] = ['N', 'E', 'S', 'W'];
const DELTA: Record<Direction, { dr: number; dc: number }> = {
  N: { dr: -1, dc: 0 },
  E: { dr: 0, dc: 1 },
  S: { dr: 1, dc: 0 },
  W: { dr: 0, dc: -1 },
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mirrorForTurn(inDir: Direction, outDir: Direction): PlacedPieceType | null {
  if (
    (inDir === 'E' && outDir === 'N') ||
    (inDir === 'N' && outDir === 'E') ||
    (inDir === 'W' && outDir === 'S') ||
    (inDir === 'S' && outDir === 'W')
  ) {
    return 'mirror_slash';
  }
  if (
    (inDir === 'E' && outDir === 'S') ||
    (inDir === 'S' && outDir === 'E') ||
    (inDir === 'W' && outDir === 'N') ||
    (inDir === 'N' && outDir === 'W')
  ) {
    return 'mirror_backslash';
  }
  return null;
}

function perpendiculars(dir: Direction): Direction[] {
  return dir === 'N' || dir === 'S' ? ['E', 'W'] : ['N', 'S'];
}

export function generateEndlessPuzzle(
  tier: EndlessTier,
  seedNumber?: number
): PuzzleLevel {
  const baseSeed = seedNumber ?? Date.now();
  const size = tier === 'gentle' ? 5 : tier === 'clever' ? 6 : 7;
  const targetTurns = tier === 'gentle' ? 3 : tier === 'clever' ? 4 : 5;
  const includeRose = tier !== 'gentle';
  const includeHalo = tier === 'master';

  for (let attempt = 0; attempt < 60; attempt++) {
    const rng = mulberry32(baseSeed + attempt * 7919);
    const randInt = (max: number) => Math.floor(rng() * max);

    // Pick a source on the border pointing inward
    const edge = randInt(4);
    let sr = 0;
    let sc = 0;
    let dir: Direction = 'E';
    if (edge === 0) {
      sr = 0;
      sc = randInt(size);
      dir = 'S';
    } else if (edge === 1) {
      sr = size - 1;
      sc = randInt(size);
      dir = 'N';
    } else if (edge === 2) {
      sr = randInt(size);
      sc = 0;
      dir = 'E';
    } else {
      sr = randInt(size);
      sc = size - 1;
      dir = 'W';
    }

    const fixedTiles: FixedTile[] = [
      { kind: 'source', row: sr, col: sc, dir, color: 'gold' },
    ];
    const solution: PlacedPiece[] = [];
    const pathCells = new Set<string>([keyOf(sr, sc)]);
    const turnCells = new Set<string>();
    const candidateTargetCells: { row: number; col: number; index: number }[] = [];

    let r = sr;
    let c = sc;
    let curDir = dir;
    let failed = false;

    for (let t = 0; t < targetTurns; t++) {
      const { dr, dc } = DELTA[curDir];
      // Walk 1..(size-1) steps forward until we find valid turn spots
      const validSteps: number[] = [];
      let tr = r;
      let tc = c;
      for (let step = 1; step < size; step++) {
        tr += dr;
        tc += dc;
        if (tr < 0 || tr >= size || tc < 0 || tc >= size) break;
        const k = keyOf(tr, tc);
        if (turnCells.has(k) || (tr === sr && tc === sc)) break;
        // Ensure perpendicular exit has at least 1 cell inside board
        const perp = perpendiculars(curDir);
        const hasValidTurn = perp.some((nd) => {
          const d2 = DELTA[nd];
          const nr = tr + d2.dr;
          const nc = tc + d2.dc;
          return nr >= 0 && nr < size && nc >= 0 && nc < size;
        });
        if (hasValidTurn) {
          validSteps.push(step);
        }
      }

      if (validSteps.length === 0) {
        failed = true;
        break;
      }

      // Prefer longer steps >= 2 when available
      const longSteps = validSteps.filter((s) => s >= 2);
      const chosenStep =
        longSteps.length > 0
          ? longSteps[randInt(longSteps.length)]
          : validSteps[randInt(validSteps.length)];

      // Mark intermediate cells on path
      for (let s = 1; s < chosenStep; s++) {
        const mr = r + dr * s;
        const mc = c + dc * s;
        const mk = keyOf(mr, mc);
        pathCells.add(mk);
        if (!turnCells.has(mk)) {
          candidateTargetCells.push({ row: mr, col: mc, index: candidateTargetCells.length });
        }
      }

      r += dr * chosenStep;
      c += dc * chosenStep;
      const turnKey = keyOf(r, c);

      // Pick valid perpendicular next dir
      const nextDirs = perpendiculars(curDir).filter((nd) => {
        const d2 = DELTA[nd];
        const nr = r + d2.dr;
        const nc = c + d2.dc;
        return (
          nr >= 0 &&
          nr < size &&
          nc >= 0 &&
          nc < size &&
          !turnCells.has(keyOf(nr, nc)) &&
          !(nr === sr && nc === sc)
        );
      });

      if (nextDirs.length === 0) {
        failed = true;
        break;
      }

      const nextDir = nextDirs[randInt(nextDirs.length)];
      const mType = mirrorForTurn(curDir, nextDir);
      if (!mType) {
        failed = true;
        break;
      }

      turnCells.add(turnKey);
      pathCells.add(turnKey);
      solution.push({ row: r, col: c, type: mType });
      curDir = nextDir;
    }

    if (failed) continue;

    // Walk final leg to end of grid or 2+ cells to place final target
    const finalDelta = DELTA[curDir];
    const finalCells: { row: number; col: number }[] = [];
    let fr = r;
    let fc = c;
    while (true) {
      fr += finalDelta.dr;
      fc += finalDelta.dc;
      if (fr < 0 || fr >= size || fc < 0 || fc >= size) break;
      const fk = keyOf(fr, fc);
      if (turnCells.has(fk) || (fr === sr && fc === sc)) break;
      pathCells.add(fk);
      finalCells.push({ row: fr, col: fc });
    }

    if (finalCells.length === 0) continue;

    // Place final target at end of final leg
    const endTarget = finalCells[finalCells.length - 1];
    const usedFixed = new Set<string>([keyOf(sr, sc), keyOf(endTarget.row, endTarget.col)]);

    let roseIndex = -1;
    if (includeRose && candidateTargetCells.length >= 2) {
      // Pick a middle straight cell for Rose Lens, and ensure endTarget is rose
      const lensCandidate = candidateTargetCells[Math.floor(candidateTargetCells.length / 2)];
      if (!usedFixed.has(keyOf(lensCandidate.row, lensCandidate.col)) && !turnCells.has(keyOf(lensCandidate.row, lensCandidate.col))) {
        solution.push({ row: lensCandidate.row, col: lensCandidate.col, type: 'rose_lens' });
        turnCells.add(keyOf(lensCandidate.row, lensCandidate.col));
        roseIndex = lensCandidate.index;
      }
    }

    fixedTiles.push({
      kind: 'target',
      row: endTarget.row,
      col: endTarget.col,
      requiredColor: roseIndex >= 0 ? 'rose' : 'gold',
    });

    // Add 1 earlier target along path
    const earlierPool = candidateTargetCells.filter(
      (ct) =>
        !usedFixed.has(keyOf(ct.row, ct.col)) &&
        !turnCells.has(keyOf(ct.row, ct.col)) &&
        (roseIndex < 0 || ct.index < roseIndex)
    );
    if (earlierPool.length > 0) {
      const pick = earlierPool[randInt(earlierPool.length)];
      usedFixed.add(keyOf(pick.row, pick.col));
      fixedTiles.push({
        kind: 'target',
        row: pick.row,
        col: pick.col,
        requiredColor: 'gold',
      });
    }

    // Optional 1x Halo Seal on Master tier
    if (includeHalo) {
      const haloPool = candidateTargetCells.filter(
        (ct) => !usedFixed.has(keyOf(ct.row, ct.col)) && !turnCells.has(keyOf(ct.row, ct.col))
      );
      if (haloPool.length > 0) {
        const pick = haloPool[randInt(haloPool.length)];
        usedFixed.add(keyOf(pick.row, pick.col));
        fixedTiles.push({
          kind: 'halo_seal',
          row: pick.row,
          col: pick.col,
          requiredAxes: 1,
        });
      }
    }

    // Add 3-5 decorative/blocking walls strictly outside pathCells
    const emptyOffPath: { row: number; col: number }[] = [];
    for (let wr = 0; wr < size; wr++) {
      for (let wc = 0; wc < size; wc++) {
        if (!pathCells.has(keyOf(wr, wc))) {
          emptyOffPath.push({ row: wr, col: wc });
        }
      }
    }
    const wallCount = Math.min(emptyOffPath.length, size - 1);
    for (let i = 0; i < wallCount; i++) {
      const idx = randInt(emptyOffPath.length);
      const [w] = emptyOffPath.splice(idx, 1);
      fixedTiles.push({ kind: 'wall', row: w.row, col: w.col });
    }

    const mirrorCount = solution.filter(
      (p) => p.type === 'mirror_slash' || p.type === 'mirror_backslash'
    ).length;
    const roseCount = solution.filter((p) => p.type === 'rose_lens').length;

    const level: PuzzleLevel = {
      id: `endless-${tier}-${baseSeed}`,
      chapter: 0,
      numberInChapter: 0,
      title:
        tier === 'gentle'
          ? 'Sunlit Study'
          : tier === 'clever'
          ? 'Rose Promenade'
          : 'Celestial Labyrinth',
      size,
      par: solution.length,
      fixedTiles,
      inventory: {
        mirrors: mirrorCount,
        splitters: 0,
        roseLenses: roseCount,
      },
      solution,
      briannaIntro:
        'A fresh sanctuary woven just for you! Take your time and trace how the pillars shape the light.',
      briannaHint: `Start by guiding the beam from Row ${sr + 1}, Col ${sc + 1} toward your first mirror turn.`,
    };

    // Verify empty is NOT solved and solution IS solved!
    const emptyTrace = traceBeams(level, []);
    const solvedTrace = traceBeams(level, solution);
    if (!emptyTrace.isSolved && solvedTrace.isSolved) {
      return level;
    }
  }

  // Deterministic fallback (guaranteed valid)
  return {
    id: `endless-fallback-${baseSeed}`,
    chapter: 0,
    numberInChapter: 0,
    title: 'Sunlit Study',
    size: 5,
    par: 2,
    fixedTiles: [
      { kind: 'source', row: 4, col: 0, dir: 'E', color: 'gold' },
      { kind: 'target', row: 2, col: 2, requiredColor: 'gold' },
      { kind: 'target', row: 0, col: 4, requiredColor: 'gold' },
      { kind: 'wall', row: 4, col: 4 },
      { kind: 'wall', row: 1, col: 1 },
    ],
    inventory: { mirrors: 2, splitters: 0, roseLenses: 0 },
    solution: [
      { row: 4, col: 2, type: 'mirror_slash' },
      { row: 0, col: 2, type: 'mirror_slash' },
    ],
    briannaIntro: 'A calm sunlit courtyard awaits.',
    briannaHint: 'Bounce upward along Column 3, then turn right at the top row.',
  };
}

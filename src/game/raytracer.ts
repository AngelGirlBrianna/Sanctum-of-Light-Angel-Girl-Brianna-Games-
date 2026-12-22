import {
  BeamColor,
  Direction,
  FixedTile,
  HaloSealTile,
  HaloStatus,
  Inventory,
  PlacedPiece,
  PuzzleLevel,
  RaySegment,
  TargetStatus,
  TargetTile,
  TraceResult,
} from './types';

const DIR_DELTA: Record<Direction, { dr: number; dc: number }> = {
  N: { dr: -1, dc: 0 },
  E: { dr: 0, dc: 1 },
  S: { dr: 1, dc: 0 },
  W: { dr: 0, dc: -1 },
};

const SLASH_REFLECT: Record<Direction, Direction> = {
  E: 'N',
  N: 'E',
  W: 'S',
  S: 'W',
};

const BACKSLASH_REFLECT: Record<Direction, Direction> = {
  E: 'S',
  S: 'E',
  W: 'N',
  N: 'W',
};

function perpendicularDirs(dir: Direction): [Direction, Direction] {
  if (dir === 'N' || dir === 'S') return ['E', 'W'];
  return ['N', 'S'];
}

function axisOf(dir: Direction): 'H' | 'V' {
  return dir === 'E' || dir === 'W' ? 'H' : 'V';
}

export function keyOf(row: number, col: number): string {
  return `${row},${col}`;
}

export function getRemainingInventory(
  inventory: Inventory,
  placed: PlacedPiece[]
): Inventory {
  let usedMirrors = 0;
  let usedSplitters = 0;
  let usedRoseLenses = 0;

  for (const p of placed) {
    if (p.type === 'mirror_slash' || p.type === 'mirror_backslash') {
      usedMirrors++;
    } else if (p.type === 'splitter') {
      usedSplitters++;
    } else if (p.type === 'rose_lens') {
      usedRoseLenses++;
    }
  }

  return {
    mirrors: Math.max(0, inventory.mirrors - usedMirrors),
    splitters: Math.max(0, inventory.splitters - usedSplitters),
    roseLenses: Math.max(0, inventory.roseLenses - usedRoseLenses),
  };
}

export function traceBeams(
  level: PuzzleLevel,
  placed: PlacedPiece[]
): TraceResult {
  const { size, fixedTiles } = level;

  const fixedMap = new Map<string, FixedTile>();
  const targets: TargetTile[] = [];
  const halos: HaloSealTile[] = [];

  for (const tile of fixedTiles) {
    fixedMap.set(keyOf(tile.row, tile.col), tile);
    if (tile.kind === 'target') targets.push(tile);
    if (tile.kind === 'halo_seal') halos.push(tile);
  }

  const placedMap = new Map<string, PlacedPiece>();
  for (const piece of placed) {
    placedMap.set(keyOf(piece.row, piece.col), piece);
  }

  const segments: RaySegment[] = [];
  const segDedupe = new Set<string>();
  const visitedRays = new Set<string>();
  const litCells = new Set<string>();
  const cellBeamColors = new Map<string, Set<BeamColor>>();
  const targetHits = new Map<string, Set<BeamColor>>();
  const haloAxes = new Map<string, Set<'H' | 'V'>>();

  const recordCellLight = (r: number, c: number, color: BeamColor) => {
    const k = keyOf(r, c);
    litCells.add(k);
    let set = cellBeamColors.get(k);
    if (!set) {
      set = new Set();
      cellBeamColors.set(k, set);
    }
    set.add(color);
  };

  const addSegment = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    color: BeamColor
  ) => {
    const key = `${x1.toFixed(2)},${y1.toFixed(2)}->${x2.toFixed(2)},${y2.toFixed(2)}:${color}`;
    if (!segDedupe.has(key)) {
      segDedupe.add(key);
      segments.push({ x1, y1, x2, y2, color });
    }
  };

  interface RayTask {
    r: number;
    c: number;
    dir: Direction;
    color: BeamColor;
  }

  const queue: RayTask[] = [];

  for (const tile of fixedTiles) {
    if (tile.kind === 'source') {
      recordCellLight(tile.row, tile.col, tile.color);
      queue.push({
        r: tile.row,
        c: tile.col,
        dir: tile.dir,
        color: tile.color,
      });
    }
  }

  while (queue.length > 0) {
    const ray = queue.shift()!;
    const rayKey = `${ray.r},${ray.c},${ray.dir},${ray.color}`;
    if (visitedRays.has(rayKey)) continue;
    visitedRays.add(rayKey);

    const { dr, dc } = DIR_DELTA[ray.dir];
    const nr = ray.r + dr;
    const nc = ray.c + dc;

    const startX = ray.c + 0.5;
    const startY = ray.r + 0.5;

    // Off grid boundary
    if (nr < 0 || nr >= size || nc < 0 || nc >= size) {
      addSegment(
        startX,
        startY,
        startX + dc * 0.5,
        startY + dr * 0.5,
        ray.color
      );
      continue;
    }

    const nextKey = keyOf(nr, nc);
    const fixed = fixedMap.get(nextKey);

    // Blocked by wall or another source housing
    if (fixed && (fixed.kind === 'wall' || fixed.kind === 'source')) {
      addSegment(
        startX,
        startY,
        startX + dc * 0.58,
        startY + dr * 0.58,
        ray.color
      );
      continue;
    }

    // Reaches center of next tile
    const endX = nc + 0.5;
    const endY = nr + 0.5;
    addSegment(startX, startY, endX, endY, ray.color);
    recordCellLight(nr, nc, ray.color);

    // Record target or halo hits
    if (fixed?.kind === 'target') {
      let colors = targetHits.get(nextKey);
      if (!colors) {
        colors = new Set();
        targetHits.set(nextKey, colors);
      }
      colors.add(ray.color);
    }

    if (fixed?.kind === 'halo_seal') {
      let axes = haloAxes.get(nextKey);
      if (!axes) {
        axes = new Set();
        haloAxes.set(nextKey, axes);
      }
      axes.add(axisOf(ray.dir));
    }

    // Check placed optical piece on (nr, nc)
    const placedPiece = placedMap.get(nextKey);

    if (!placedPiece) {
      queue.push({ r: nr, c: nc, dir: ray.dir, color: ray.color });
      continue;
    }

    if (placedPiece.type === 'mirror_slash') {
      const nextDir = SLASH_REFLECT[ray.dir];
      queue.push({ r: nr, c: nc, dir: nextDir, color: ray.color });
    } else if (placedPiece.type === 'mirror_backslash') {
      const nextDir = BACKSLASH_REFLECT[ray.dir];
      queue.push({ r: nr, c: nc, dir: nextDir, color: ray.color });
    } else if (placedPiece.type === 'splitter') {
      const [d1, d2] = perpendicularDirs(ray.dir);
      queue.push({ r: nr, c: nc, dir: d1, color: ray.color });
      queue.push({ r: nr, c: nc, dir: d2, color: ray.color });
    } else if (placedPiece.type === 'rose_lens') {
      queue.push({ r: nr, c: nc, dir: ray.dir, color: 'rose' });
    }
  }

  const targetStatuses: TargetStatus[] = targets.map((t) => {
    const colors = Array.from(targetHits.get(keyOf(t.row, t.col)) ?? []);
    const isSatisfied =
      t.requiredColor === 'any'
        ? colors.length > 0
        : colors.includes(t.requiredColor);
    return {
      row: t.row,
      col: t.col,
      requiredColor: t.requiredColor,
      litColors: colors,
      isSatisfied,
    };
  });

  const haloStatuses: HaloStatus[] = halos.map((h) => {
    const axes = Array.from(haloAxes.get(keyOf(h.row, h.col)) ?? []);
    const isSatisfied = axes.length >= h.requiredAxes;
    return {
      row: h.row,
      col: h.col,
      requiredAxes: h.requiredAxes,
      hitAxes: axes,
      isSatisfied,
    };
  });

  const litTargetCount = targetStatuses.filter((t) => t.isSatisfied).length;
  const satisfiedHaloCount = haloStatuses.filter((h) => h.isSatisfied).length;

  const isSolved =
    targetStatuses.every((t) => t.isSatisfied) &&
    haloStatuses.every((h) => h.isSatisfied);

  return {
    segments,
    targetStatuses,
    haloStatuses,
    litCells,
    cellBeamColors,
    litTargetCount,
    totalTargets: targets.length,
    satisfiedHaloCount,
    totalHalos: halos.length,
    isSolved,
  };
}

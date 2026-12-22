export type Direction = 'N' | 'E' | 'S' | 'W';

export type BeamColor = 'gold' | 'rose';

export type ToolType = 'mirror' | 'splitter' | 'rose_lens';

export type PlacedPieceType =
  | 'mirror_slash'      // '/'
  | 'mirror_backslash'  // '\'
  | 'splitter'          // T-splits perpendicular to incoming ray
  | 'rose_lens';        // Converts gold -> rose (passes straight through)

export interface SourceTile {
  kind: 'source';
  row: number;
  col: number;
  dir: Direction;
  color: BeamColor;
}

export interface TargetTile {
  kind: 'target';
  row: number;
  col: number;
  requiredColor: BeamColor | 'any';
}

export interface WallTile {
  kind: 'wall';
  row: number;
  col: number;
}

export interface HaloSealTile {
  kind: 'halo_seal';
  row: number;
  col: number;
  requiredAxes: 1 | 2;
}

export type FixedTile = SourceTile | TargetTile | WallTile | HaloSealTile;

export interface PlacedPiece {
  row: number;
  col: number;
  type: PlacedPieceType;
}

export interface Inventory {
  mirrors: number;
  splitters: number;
  roseLenses: number;
}

export interface PuzzleLevel {
  id: string;
  chapter: 1 | 2 | 3 | 0; // 0 = Endless
  numberInChapter: number;
  title: string;
  size: number;
  par: number;
  fixedTiles: FixedTile[];
  inventory: Inventory;
  solution: PlacedPiece[];
  briannaIntro: string;
  briannaHint: string;
}

export interface RaySegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: BeamColor;
}

export interface TargetStatus {
  row: number;
  col: number;
  requiredColor: BeamColor | 'any';
  litColors: BeamColor[];
  isSatisfied: boolean;
}

export interface HaloStatus {
  row: number;
  col: number;
  requiredAxes: 1 | 2;
  hitAxes: ('H' | 'V')[];
  isSatisfied: boolean;
}

export interface TraceResult {
  segments: RaySegment[];
  targetStatuses: TargetStatus[];
  haloStatuses: HaloStatus[];
  litCells: Set<string>;
  cellBeamColors: Map<string, Set<BeamColor>>;
  litTargetCount: number;
  totalTargets: number;
  satisfiedHaloCount: number;
  totalHalos: number;
  isSolved: boolean;
}

export interface LevelProgress {
  completed: boolean;
  bestMoves: number | null;
  stars: number; // 1 = solved, 2 = within par+2, 3 = within par
}

export type AppView = 'PLAY' | 'CHAPTERS' | 'ENDLESS' | 'GUIDE';

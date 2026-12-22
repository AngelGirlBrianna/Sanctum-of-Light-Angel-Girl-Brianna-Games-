import { PuzzleLevel } from './types';

export interface ChapterInfo {
  chapter: 1 | 2 | 3;
  name: string;
  subtitle: string;
  description: string;
}

export const CHAPTERS: ChapterInfo[] = [
  {
    chapter: 1,
    name: 'Dawn Courtyard',
    subtitle: 'Chapter I · Mirrors & Sunbeams',
    description:
      'Guide warm morning sunbeams with gold-leaf wing mirrors around marble pillars to awaken the courtyard star lanterns.',
  },
  {
    chapter: 2,
    name: 'Rose Glass Gallery',
    subtitle: 'Chapter II · Splitters & Rose Lenses',
    description:
      'Branch golden rays with faceted Seraph Splitters and tint beams through Rose Quartz Lenses to match every lantern.',
  },
  {
    chapter: 3,
    name: 'Sanctum of Radiance',
    subtitle: 'Chapter III · Halo Seals',
    description:
      'Weave crossing beams across etched brass Halo Seals while balancing dual light colors on grand sanctuary grids.',
  },
];

export const LEVELS: PuzzleLevel[] = [
  // =========================================================================
  // CHAPTER 1: DAWN COURTYARD (Levels 1-6)
  // =========================================================================
  {
    id: 'c1-1',
    chapter: 1,
    numberInChapter: 1,
    title: 'First Sunbeam',
    size: 5,
    par: 2,
    fixedTiles: [
      { kind: 'source', row: 4, col: 0, dir: 'E', color: 'gold' },
      { kind: 'target', row: 1, col: 0, requiredColor: 'gold' },
      { kind: 'wall', row: 4, col: 4 },
      { kind: 'wall', row: 0, col: 2 },
    ],
    inventory: { mirrors: 2, splitters: 0, roseLenses: 0 },
    solution: [
      { row: 4, col: 2, type: 'mirror_slash' },
      { row: 1, col: 2, type: 'mirror_backslash' },
    ],
    briannaIntro:
      'Welcome to the courtyard! Tap an empty tile to place a wing mirror, and tap it again to tilt its angle.',
    briannaHint:
      'Send the sunbeam upward from column 3 (Row 5, Col 3), then turn it left toward the lantern.',
  },
  {
    id: 'c1-2',
    chapter: 1,
    numberInChapter: 2,
    title: 'Twin Lanterns',
    size: 5,
    par: 3,
    fixedTiles: [
      { kind: 'source', row: 4, col: 0, dir: 'N', color: 'gold' },
      { kind: 'target', row: 1, col: 2, requiredColor: 'gold' },
      { kind: 'target', row: 3, col: 1, requiredColor: 'gold' },
      { kind: 'wall', row: 0, col: 0 },
      { kind: 'wall', row: 2, col: 2 },
      { kind: 'wall', row: 4, col: 4 },
    ],
    inventory: { mirrors: 3, splitters: 0, roseLenses: 0 },
    solution: [
      { row: 1, col: 0, type: 'mirror_slash' },
      { row: 1, col: 4, type: 'mirror_backslash' },
      { row: 3, col: 4, type: 'mirror_slash' },
    ],
    briannaIntro:
      'Star lanterns are crystal-clear: sunlight passes straight through one lantern to reach the next.',
    briannaHint:
      'Reflect the upward beam right along Row 2 so it passes through the first lantern before turning down.',
  },
  {
    id: 'c1-3',
    chapter: 1,
    numberInChapter: 3,
    title: 'Stone Courtyard',
    size: 5,
    par: 4,
    fixedTiles: [
      { kind: 'source', row: 2, col: 0, dir: 'E', color: 'gold' },
      { kind: 'target', row: 1, col: 2, requiredColor: 'gold' },
      { kind: 'target', row: 4, col: 4, requiredColor: 'gold' },
      { kind: 'wall', row: 2, col: 4 },
      { kind: 'wall', row: 1, col: 1 },
      { kind: 'wall', row: 3, col: 2 },
      { kind: 'wall', row: 0, col: 4 },
    ],
    inventory: { mirrors: 4, splitters: 0, roseLenses: 0 },
    solution: [
      { row: 2, col: 2, type: 'mirror_slash' },
      { row: 0, col: 2, type: 'mirror_slash' },
      { row: 0, col: 3, type: 'mirror_backslash' },
      { row: 4, col: 3, type: 'mirror_backslash' },
    ],
    briannaIntro:
      'The marble pillar blocks the center lane. Bounce upward first, then skirt past the top corner.',
    briannaHint:
      'Turn up at Row 3, Col 3 to light the first lantern, then loop right at the very top edge.',
  },
  {
    id: 'c1-4',
    chapter: 1,
    numberInChapter: 4,
    title: 'Amber Cloister',
    size: 5,
    par: 5,
    fixedTiles: [
      { kind: 'source', row: 0, col: 4, dir: 'S', color: 'gold' },
      { kind: 'target', row: 1, col: 2, requiredColor: 'gold' },
      { kind: 'target', row: 4, col: 2, requiredColor: 'gold' },
      { kind: 'wall', row: 3, col: 4 },
      { kind: 'wall', row: 1, col: 1 },
      { kind: 'wall', row: 3, col: 2 },
      { kind: 'wall', row: 1, col: 3 },
    ],
    inventory: { mirrors: 5, splitters: 0, roseLenses: 0 },
    solution: [
      { row: 2, col: 4, type: 'mirror_slash' },
      { row: 2, col: 2, type: 'mirror_backslash' },
      { row: 0, col: 2, type: 'mirror_backslash' },
      { row: 0, col: 0, type: 'mirror_slash' },
      { row: 4, col: 0, type: 'mirror_backslash' },
    ],
    briannaIntro:
      'Work backward from the bottom lantern when a path looks tangled—the walls reveal a single thread.',
    briannaHint:
      'From the source, turn left at Row 3, Col 5, then climb up through the middle lantern.',
  },
  {
    id: 'c1-5',
    chapter: 1,
    numberInChapter: 5,
    title: 'Golden Arcade',
    size: 6,
    par: 4,
    fixedTiles: [
      { kind: 'source', row: 5, col: 0, dir: 'E', color: 'gold' },
      { kind: 'target', row: 3, col: 3, requiredColor: 'gold' },
      { kind: 'target', row: 0, col: 5, requiredColor: 'gold' },
      { kind: 'wall', row: 2, col: 3 },
      { kind: 'wall', row: 4, col: 2 },
      { kind: 'wall', row: 1, col: 4 },
      { kind: 'wall', row: 0, col: 0 },
    ],
    inventory: { mirrors: 4, splitters: 0, roseLenses: 0 },
    solution: [
      { row: 5, col: 5, type: 'mirror_slash' },
      { row: 3, col: 5, type: 'mirror_backslash' },
      { row: 3, col: 1, type: 'mirror_backslash' },
      { row: 0, col: 1, type: 'mirror_slash' },
    ],
    briannaIntro:
      'A wider 6×6 gallery! Look at the pillar above the center lantern—it forces a graceful switchback.',
    briannaHint:
      'Send the bottom beam all the way to the far right corner first, then sweep left across Row 4.',
  },
  {
    id: 'c1-6',
    chapter: 1,
    numberInChapter: 6,
    title: 'Belltower Finale',
    size: 6,
    par: 5,
    fixedTiles: [
      { kind: 'source', row: 0, col: 0, dir: 'E', color: 'gold' },
      { kind: 'target', row: 2, col: 2, requiredColor: 'gold' },
      { kind: 'target', row: 4, col: 2, requiredColor: 'gold' },
      { kind: 'target', row: 5, col: 5, requiredColor: 'gold' },
      { kind: 'wall', row: 1, col: 2 },
      { kind: 'wall', row: 3, col: 3 },
      { kind: 'wall', row: 5, col: 1 },
      { kind: 'wall', row: 3, col: 5 },
      { kind: 'wall', row: 1, col: 0 },
    ],
    inventory: { mirrors: 5, splitters: 0, roseLenses: 0 },
    solution: [
      { row: 0, col: 5, type: 'mirror_backslash' },
      { row: 2, col: 5, type: 'mirror_slash' },
      { row: 2, col: 0, type: 'mirror_slash' },
      { row: 4, col: 0, type: 'mirror_backslash' },
      { row: 4, col: 5, type: 'mirror_backslash' },
    ],
    briannaIntro:
      'Three lanterns rest in the belltower. Trace a serpentine sweep from top to bottom with five mirrors.',
    briannaHint:
      'Bounce from the top-right corner across Row 3 to the far left edge, then weave back right along Row 5.',
  },

  // =========================================================================
  // CHAPTER 2: ROSE GLASS GALLERY (Levels 7-12)
  // =========================================================================
  {
    id: 'c2-1',
    chapter: 2,
    numberInChapter: 1,
    title: 'Prism Awakening',
    size: 6,
    par: 3,
    fixedTiles: [
      { kind: 'source', row: 5, col: 2, dir: 'N', color: 'gold' },
      { kind: 'target', row: 5, col: 0, requiredColor: 'gold' },
      { kind: 'target', row: 0, col: 5, requiredColor: 'gold' },
      { kind: 'wall', row: 2, col: 2 },
      { kind: 'wall', row: 1, col: 1 },
      { kind: 'wall', row: 4, col: 4 },
    ],
    inventory: { mirrors: 2, splitters: 1, roseLenses: 0 },
    solution: [
      { row: 3, col: 2, type: 'splitter' },
      { row: 3, col: 0, type: 'mirror_slash' },
      { row: 3, col: 5, type: 'mirror_slash' },
    ],
    briannaIntro:
      'Meet the Seraph Splitter! It divides any incoming ray into two perpendicular beams—no rotation needed.',
    briannaHint:
      'Place the Splitter right below the center pillar at Row 4, Col 3, then catch both side rays with mirrors.',
  },
  {
    id: 'c2-2',
    chapter: 2,
    numberInChapter: 2,
    title: 'Rose Window',
    size: 6,
    par: 4,
    fixedTiles: [
      { kind: 'source', row: 4, col: 0, dir: 'E', color: 'gold' },
      { kind: 'target', row: 2, col: 3, requiredColor: 'gold' },
      { kind: 'target', row: 0, col: 5, requiredColor: 'rose' },
      { kind: 'wall', row: 4, col: 4 },
      { kind: 'wall', row: 0, col: 2 },
      { kind: 'wall', row: 3, col: 5 },
    ],
    inventory: { mirrors: 3, splitters: 0, roseLenses: 1 },
    solution: [
      { row: 4, col: 2, type: 'mirror_slash' },
      { row: 2, col: 2, type: 'mirror_slash' },
      { row: 2, col: 4, type: 'rose_lens' },
      { row: 2, col: 5, type: 'mirror_slash' },
    ],
    briannaIntro:
      'A Rose Lantern only awakens to rose dawnlight. Pass a gold beam through the Rose Lens after lighting gold lanterns!',
    briannaHint:
      'Light the middle gold lantern first along Row 3, then slip the Rose Lens at Row 3, Col 5 before turning up.',
  },
  {
    id: 'c2-3',
    chapter: 2,
    numberInChapter: 3,
    title: 'Forked Sunbeams',
    size: 6,
    par: 4,
    fixedTiles: [
      { kind: 'source', row: 0, col: 3, dir: 'S', color: 'gold' },
      { kind: 'target', row: 4, col: 0, requiredColor: 'gold' },
      { kind: 'target', row: 4, col: 5, requiredColor: 'rose' },
      { kind: 'wall', row: 3, col: 3 },
      { kind: 'wall', row: 1, col: 1 },
      { kind: 'wall', row: 5, col: 2 },
      { kind: 'wall', row: 0, col: 5 },
    ],
    inventory: { mirrors: 2, splitters: 1, roseLenses: 1 },
    solution: [
      { row: 2, col: 3, type: 'splitter' },
      { row: 2, col: 0, type: 'mirror_slash' },
      { row: 2, col: 4, type: 'rose_lens' },
      { row: 2, col: 5, type: 'mirror_backslash' },
    ],
    briannaIntro:
      'Split one ray into two, then tint only the eastern branch with your Rose Lens.',
    briannaHint:
      'Place the Splitter at Row 3, Col 4 so one wing stays pure gold on the left and the right wing turns rose.',
  },
  {
    id: 'c2-4',
    chapter: 2,
    numberInChapter: 4,
    title: 'Chalice Gallery',
    size: 7,
    par: 5,
    fixedTiles: [
      { kind: 'source', row: 3, col: 0, dir: 'E', color: 'gold' },
      { kind: 'target', row: 0, col: 5, requiredColor: 'gold' },
      { kind: 'target', row: 5, col: 0, requiredColor: 'rose' },
      { kind: 'target', row: 2, col: 5, requiredColor: 'rose' },
      { kind: 'wall', row: 1, col: 4 },
      { kind: 'wall', row: 4, col: 4 },
      { kind: 'wall', row: 6, col: 2 },
      { kind: 'wall', row: 2, col: 0 },
    ],
    inventory: { mirrors: 2, splitters: 2, roseLenses: 1 },
    solution: [
      { row: 3, col: 2, type: 'splitter' },
      { row: 0, col: 2, type: 'mirror_slash' },
      { row: 4, col: 2, type: 'rose_lens' },
      { row: 5, col: 2, type: 'splitter' },
      { row: 5, col: 5, type: 'mirror_slash' },
    ],
    briannaIntro:
      'Two Splitters can turn a single golden ray into three! Tint the lower half before splitting a second time.',
    briannaHint:
      'First split at Row 4, Col 3. Send gold up, and place the Rose Lens right below the first splitter.',
  },
  {
    id: 'c2-5',
    chapter: 2,
    numberInChapter: 5,
    title: 'Velvet Alcove',
    size: 7,
    par: 5,
    fixedTiles: [
      { kind: 'source', row: 6, col: 3, dir: 'N', color: 'gold' },
      { kind: 'target', row: 1, col: 1, requiredColor: 'rose' },
      { kind: 'target', row: 1, col: 5, requiredColor: 'gold' },
      { kind: 'target', row: 4, col: 4, requiredColor: 'gold' },
      { kind: 'wall', row: 3, col: 3 },
      { kind: 'wall', row: 3, col: 1 },
      { kind: 'wall', row: 5, col: 1 },
      { kind: 'wall', row: 5, col: 5 },
      { kind: 'wall', row: 0, col: 3 },
      { kind: 'wall', row: 2, col: 2 },
    ],
    inventory: { mirrors: 3, splitters: 1, roseLenses: 1 },
    solution: [
      { row: 4, col: 3, type: 'splitter' },
      { row: 4, col: 5, type: 'mirror_slash' },
      { row: 4, col: 0, type: 'mirror_backslash' },
      { row: 2, col: 0, type: 'rose_lens' },
      { row: 1, col: 0, type: 'mirror_slash' },
    ],
    briannaIntro:
      'Notice the pillar guarding the left alcove—the rose ray will have to travel along the outer edge.',
    briannaHint:
      'Split at Row 5, Col 4. The right ray turns up at Col 6; the left ray hugs Col 1 through the Rose Lens.',
  },
  {
    id: 'c2-6',
    chapter: 2,
    numberInChapter: 6,
    title: 'Rose Conservatory',
    size: 7,
    par: 5,
    fixedTiles: [
      { kind: 'source', row: 0, col: 1, dir: 'S', color: 'gold' },
      { kind: 'source', row: 6, col: 5, dir: 'N', color: 'rose' },
      { kind: 'target', row: 1, col: 5, requiredColor: 'gold' },
      { kind: 'target', row: 2, col: 3, requiredColor: 'rose' },
      { kind: 'target', row: 5, col: 5, requiredColor: 'gold' },
      { kind: 'target', row: 6, col: 3, requiredColor: 'rose' },
      { kind: 'wall', row: 3, col: 1 },
      { kind: 'wall', row: 3, col: 5 },
      { kind: 'wall', row: 0, col: 4 },
      { kind: 'wall', row: 2, col: 1 },
      { kind: 'wall', row: 5, col: 2 },
    ],
    inventory: { mirrors: 4, splitters: 1, roseLenses: 0 },
    solution: [
      { row: 1, col: 1, type: 'mirror_backslash' },
      { row: 1, col: 6, type: 'mirror_backslash' },
      { row: 5, col: 6, type: 'mirror_slash' },
      { row: 4, col: 5, type: 'mirror_backslash' },
      { row: 4, col: 3, type: 'splitter' },
    ],
    briannaIntro:
      'Two sun orbs shine together here—one gold, one rose. Keep their paths clear of each other’s mirrors.',
    briannaHint:
      'Wrap the gold beam around the outer right border (Col 7), and split the rose beam at Row 5, Col 4.',
  },

  // =========================================================================
  // CHAPTER 3: SANCTUM OF RADIANCE (Levels 13-18)
  // =========================================================================
  {
    id: 'c3-1',
    chapter: 3,
    numberInChapter: 1,
    title: 'The First Crossing',
    size: 7,
    par: 3,
    fixedTiles: [
      { kind: 'source', row: 3, col: 0, dir: 'E', color: 'gold' },
      { kind: 'halo_seal', row: 3, col: 3, requiredAxes: 2 },
      { kind: 'target', row: 1, col: 4, requiredColor: 'gold' },
      { kind: 'target', row: 5, col: 3, requiredColor: 'gold' },
      { kind: 'wall', row: 3, col: 6 },
      { kind: 'wall', row: 0, col: 3 },
      { kind: 'wall', row: 2, col: 1 },
      { kind: 'wall', row: 5, col: 1 },
    ],
    inventory: { mirrors: 3, splitters: 0, roseLenses: 0 },
    solution: [
      { row: 3, col: 5, type: 'mirror_slash' },
      { row: 1, col: 5, type: 'mirror_backslash' },
      { row: 1, col: 3, type: 'mirror_slash' },
    ],
    briannaIntro:
      'A 2× Halo Seal awakens only when light crosses it both horizontally and vertically!',
    briannaHint:
      'Let the ray cross the seal horizontally first, then loop above Row 2 and drop straight down through it.',
  },
  {
    id: 'c3-2',
    chapter: 3,
    numberInChapter: 2,
    title: 'Luminous Knot',
    size: 7,
    par: 5,
    fixedTiles: [
      { kind: 'source', row: 0, col: 1, dir: 'S', color: 'gold' },
      { kind: 'halo_seal', row: 3, col: 1, requiredAxes: 2 },
      { kind: 'halo_seal', row: 3, col: 4, requiredAxes: 2 },
      { kind: 'target', row: 3, col: 0, requiredColor: 'gold' },
      { kind: 'target', row: 6, col: 4, requiredColor: 'gold' },
      { kind: 'wall', row: 2, col: 3 },
      { kind: 'wall', row: 4, col: 3 },
      { kind: 'wall', row: 0, col: 5 },
      { kind: 'wall', row: 6, col: 1 },
    ],
    inventory: { mirrors: 4, splitters: 1, roseLenses: 0 },
    solution: [
      { row: 5, col: 1, type: 'mirror_backslash' },
      { row: 5, col: 4, type: 'splitter' },
      { row: 1, col: 4, type: 'mirror_slash' },
      { row: 1, col: 6, type: 'mirror_backslash' },
      { row: 3, col: 6, type: 'mirror_slash' },
    ],
    briannaIntro:
      'Two Halo Seals sit along Row 4. Can one sweeping horizontal beam complete both crossings at once?',
    briannaHint:
      'Split at Row 6, Col 5! Send the upward ray through the second seal, then loop over the top-right to sweep left across Row 4.',
  },
  {
    id: 'c3-3',
    chapter: 3,
    numberInChapter: 3,
    title: 'Rose Astrolabe',
    size: 7,
    par: 5,
    fixedTiles: [
      { kind: 'source', row: 3, col: 0, dir: 'E', color: 'gold' },
      { kind: 'halo_seal', row: 3, col: 3, requiredAxes: 2 },
      { kind: 'target', row: 3, col: 5, requiredColor: 'gold' },
      { kind: 'target', row: 6, col: 0, requiredColor: 'rose' },
      { kind: 'wall', row: 2, col: 1 },
      { kind: 'wall', row: 4, col: 1 },
      { kind: 'wall', row: 0, col: 5 },
      { kind: 'wall', row: 5, col: 5 },
    ],
    inventory: { mirrors: 4, splitters: 0, roseLenses: 1 },
    solution: [
      { row: 3, col: 6, type: 'mirror_slash' },
      { row: 1, col: 6, type: 'mirror_backslash' },
      { row: 1, col: 4, type: 'rose_lens' },
      { row: 1, col: 3, type: 'mirror_slash' },
      { row: 6, col: 3, type: 'mirror_slash' },
    ],
    briannaIntro:
      'The eastern lantern needs pure gold, while the lower-left lantern craves rose light—all from a single beam.',
    briannaHint:
      'Reach the far-right wall on Row 4 first, loop up, tint the ray rose on Row 2, then drop through the Halo Seal.',
  },
  {
    id: 'c3-4',
    chapter: 3,
    numberInChapter: 4,
    title: 'Seraphim Lattice',
    size: 8,
    par: 6,
    fixedTiles: [
      { kind: 'source', row: 0, col: 4, dir: 'S', color: 'gold' },
      { kind: 'halo_seal', row: 2, col: 4, requiredAxes: 2 },
      { kind: 'halo_seal', row: 5, col: 4, requiredAxes: 2 },
      { kind: 'halo_seal', row: 5, col: 2, requiredAxes: 1 },
      { kind: 'target', row: 2, col: 6, requiredColor: 'gold' },
      { kind: 'target', row: 5, col: 0, requiredColor: 'rose' },
      { kind: 'wall', row: 1, col: 2 },
      { kind: 'wall', row: 3, col: 3 },
      { kind: 'wall', row: 3, col: 6 },
      { kind: 'wall', row: 7, col: 4 },
      { kind: 'wall', row: 4, col: 1 },
      { kind: 'wall', row: 0, col: 7 },
    ],
    inventory: { mirrors: 4, splitters: 1, roseLenses: 1 },
    solution: [
      { row: 6, col: 4, type: 'splitter' },
      { row: 6, col: 2, type: 'mirror_backslash' },
      { row: 2, col: 2, type: 'mirror_slash' },
      { row: 6, col: 6, type: 'mirror_slash' },
      { row: 5, col: 6, type: 'mirror_backslash' },
      { row: 5, col: 5, type: 'rose_lens' },
    ],
    briannaIntro:
      'An 8×8 sanctum! Notice the vertical spine down Column 5 already crosses both 2× seals.',
    briannaHint:
      'Place the Splitter at Row 7, Col 5. Loop the left branch up to Row 3, and fold the right branch through the Rose Lens along Row 6.',
  },
  {
    id: 'c3-5',
    chapter: 3,
    numberInChapter: 5,
    title: 'Twin Choirs',
    size: 8,
    par: 6,
    fixedTiles: [
      { kind: 'source', row: 7, col: 0, dir: 'N', color: 'gold' },
      { kind: 'source', row: 0, col: 5, dir: 'S', color: 'rose' },
      { kind: 'halo_seal', row: 2, col: 3, requiredAxes: 2 },
      { kind: 'halo_seal', row: 5, col: 5, requiredAxes: 2 },
      { kind: 'target', row: 2, col: 6, requiredColor: 'gold' },
      { kind: 'target', row: 5, col: 1, requiredColor: 'rose' },
      { kind: 'target', row: 0, col: 3, requiredColor: 'gold' },
      { kind: 'wall', row: 1, col: 1 },
      { kind: 'wall', row: 4, col: 2 },
      { kind: 'wall', row: 4, col: 6 },
      { kind: 'wall', row: 7, col: 4 },
      { kind: 'wall', row: 0, col: 7 },
      { kind: 'wall', row: 1, col: 4 },
    ],
    inventory: { mirrors: 6, splitters: 0, roseLenses: 0 },
    solution: [
      { row: 2, col: 0, type: 'mirror_slash' },
      { row: 2, col: 7, type: 'mirror_backslash' },
      { row: 5, col: 7, type: 'mirror_slash' },
      { row: 5, col: 3, type: 'mirror_backslash' },
      { row: 6, col: 5, type: 'mirror_slash' },
      { row: 6, col: 1, type: 'mirror_backslash' },
    ],
    briannaIntro:
      'Six mirrors, zero splitters—every crossing on the Halo Seals comes from weaving the two beams across one another.',
    briannaHint:
      'Send the gold beam all the way across Row 3 to Col 8, drop to Row 6, and return up Col 4. Meanwhile, tuck the rose beam under Row 6.',
  },
  {
    id: 'c3-6',
    chapter: 3,
    numberInChapter: 6,
    title: 'Grand Sanctum of Light',
    size: 8,
    par: 7,
    fixedTiles: [
      { kind: 'source', row: 4, col: 0, dir: 'E', color: 'gold' },
      { kind: 'halo_seal', row: 4, col: 3, requiredAxes: 2 },
      { kind: 'halo_seal', row: 1, col: 5, requiredAxes: 2 },
      { kind: 'halo_seal', row: 6, col: 5, requiredAxes: 2 },
      { kind: 'target', row: 0, col: 4, requiredColor: 'gold' },
      { kind: 'target', row: 7, col: 5, requiredColor: 'gold' },
      { kind: 'target', row: 3, col: 7, requiredColor: 'rose' },
      { kind: 'target', row: 1, col: 2, requiredColor: 'rose' },
      { kind: 'wall', row: 2, col: 1 },
      { kind: 'wall', row: 5, col: 1 },
      { kind: 'wall', row: 2, col: 6 },
      { kind: 'wall', row: 7, col: 2 },
      { kind: 'wall', row: 3, col: 4 },
      { kind: 'wall', row: 0, col: 1 },
    ],
    inventory: { mirrors: 5, splitters: 1, roseLenses: 1 },
    solution: [
      { row: 4, col: 5, type: 'splitter' },
      { row: 0, col: 5, type: 'mirror_backslash' },
      { row: 0, col: 3, type: 'mirror_slash' },
      { row: 5, col: 3, type: 'rose_lens' },
      { row: 6, col: 3, type: 'mirror_backslash' },
      { row: 6, col: 7, type: 'mirror_slash' },
      { row: 1, col: 7, type: 'mirror_backslash' },
    ],
    briannaIntro:
      'The final sanctum! Three 2× Halo Seals and four lanterns await a single continuous ribbon of golden and rose light.',
    briannaHint:
      'Split at Row 5, Col 6 so the downward ray lights the bottom gold lantern directly. Loop the upward ray over Row 1, down Col 4 through the Rose Lens, and up Col 8.',
  },
];

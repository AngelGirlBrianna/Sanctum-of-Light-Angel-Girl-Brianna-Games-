export type BriannaPoseId =
  | 'standing'
  | 'waveHello'
  | 'waveCalm'
  | 'sitting'
  | 'hintPoint'
  | 'thumbsUp'
  | 'jumpJoy';

export interface BriannaPoseMeta {
  id: BriannaPoseId;
  src: string;
  label: string;
  caption: string;
  alt: string;
}

export const BRIANNA_POSES: Record<BriannaPoseId, BriannaPoseMeta> = {
  waveHello: {
    id: 'waveHello',
    src: './assets/aistudio/file_00000000959c81f593da9cafa2fff375_71e19a62.png',
    label: 'Greeting',
    caption: 'Level start & warm welcome',
    alt: 'Angel Girl Brianna waving cheerfully with golden sparkles',
  },
  sitting: {
    id: 'sitting',
    src: './assets/aistudio/file_00000000df9c81f5bb1cb54d5a048aac_914da9d2.png',
    label: 'Watching',
    caption: 'Calmly pondering each beam',
    alt: 'Angel Girl Brianna sitting with her chin in her hands watching the puzzle',
  },
  hintPoint: {
    id: 'hintPoint',
    src: './assets/aistudio/file_00000000112881f5b31078362d260335_fa5223ee.png',
    label: 'Clue',
    caption: 'Pointing out a helpful tile',
    alt: 'Angel Girl Brianna kneeling and pointing at a glowing puzzle piece',
  },
  thumbsUp: {
    id: 'thumbsUp',
    src: './assets/aistudio/file_00000000fd7081f5aa52220da34a5188_1b26ad0a.png',
    label: 'Encouraging',
    caption: 'Lanterns lighting up cleanly',
    alt: 'Angel Girl Brianna giving a double thumbs up with golden sparkles',
  },
  jumpJoy: {
    id: 'jumpJoy',
    src: './assets/aistudio/file_00000000b4c481f59248ffa4fba26659_c64d923f.png',
    label: 'Triumph',
    caption: 'Celebrating a solved sanctum',
    alt: 'Angel Girl Brianna jumping joyfully with arms raised in celebration',
  },
  waveCalm: {
    id: 'waveCalm',
    src: './assets/aistudio/file_0000000070cc81f5ad18ca4b1524ed32_6477ed6f.png',
    label: 'Handbook',
    caption: 'Endless mode & optical guide',
    alt: 'Angel Girl Brianna waving gently in welcome',
  },
  standing: {
    id: 'standing',
    src: './assets/aistudio/file_0000000010c481f5ab7e529da675e56b_d74bc9d9.png',
    label: 'Classic',
    caption: 'Sanctum guardian stance',
    alt: 'Angel Girl Brianna standing with blue wings and golden winged halo',
  },
};

export function selectBriannaPose(params: {
  moves: number;
  litTargetCount: number;
  satisfiedHaloCount: number;
  hintTier: 0 | 1 | 2;
  isSolved: boolean;
  isEndless: boolean;
}): BriannaPoseMeta {
  if (params.isSolved) return BRIANNA_POSES.jumpJoy;
  if (params.hintTier >= 1) return BRIANNA_POSES.hintPoint;
  if (params.litTargetCount > 0 || params.satisfiedHaloCount > 0) {
    return BRIANNA_POSES.thumbsUp;
  }
  if (params.moves === 0) {
    return params.isEndless ? BRIANNA_POSES.waveCalm : BRIANNA_POSES.waveHello;
  }
  return BRIANNA_POSES.sitting;
}

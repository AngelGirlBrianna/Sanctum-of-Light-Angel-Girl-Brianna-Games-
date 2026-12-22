import { EndlessTier } from './generator';
import { LevelProgress, PlacedPiece, PuzzleLevel } from './types';

export const TOTAL_SAVE_SLOTS = 10;
const SAVES_STORAGE_KEY = 'sanctum_of_light_saves_v1';

export interface SaveSlotData {
  slotNumber: number; // 1..10
  savedAt: string; // ISO date string
  currentLevelId: string;
  currentLevelTitle: string;
  isEndlessActive: boolean;
  endlessTier: EndlessTier;
  endlessLevel: PuzzleLevel | null;
  placed: PlacedPiece[];
  moves: number;
  progress: Record<string, LevelProgress>;
  solvedCount: number;
  totalStars: number;
}

export type SaveSlotsArray = (SaveSlotData | null)[];

function createEmptySlots(): SaveSlotsArray {
  return Array.from({ length: TOTAL_SAVE_SLOTS }, () => null);
}

export function loadSaveSlots(): SaveSlotsArray {
  try {
    const raw = localStorage.getItem(SAVES_STORAGE_KEY);
    if (!raw) return createEmptySlots();
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return createEmptySlots();
    return Array.from({ length: TOTAL_SAVE_SLOTS }, (_, idx) => {
      const item = parsed[idx] as SaveSlotData | null | undefined;
      if (item && typeof item === 'object' && typeof item.savedAt === 'string') {
        return {
          ...item,
          slotNumber: idx + 1,
        };
      }
      return null;
    });
  } catch {
    return createEmptySlots();
  }
}

export function persistSaveSlots(slots: SaveSlotsArray): void {
  try {
    localStorage.setItem(SAVES_STORAGE_KEY, JSON.stringify(slots));
  } catch {
    // Ignore storage quota errors
  }
}

export function buildSaveSlotData(params: {
  slotNumber: number;
  currentLevelId: string;
  currentLevelTitle: string;
  isEndlessActive: boolean;
  endlessTier: EndlessTier;
  endlessLevel: PuzzleLevel | null;
  placed: PlacedPiece[];
  moves: number;
  progress: Record<string, LevelProgress>;
}): SaveSlotData {
  const solvedCount = Object.values(params.progress).filter(
    (p) => p.completed
  ).length;
  const totalStars = Object.values(params.progress).reduce(
    (sum, p) => sum + (p.stars ?? 0),
    0
  );

  return {
    slotNumber: params.slotNumber,
    savedAt: new Date().toISOString(),
    currentLevelId: params.currentLevelId,
    currentLevelTitle: params.currentLevelTitle,
    isEndlessActive: params.isEndlessActive,
    endlessTier: params.endlessTier,
    endlessLevel: params.isEndlessActive ? params.endlessLevel : null,
    placed: params.placed.map((p) => ({ ...p })),
    moves: params.moves,
    progress: { ...params.progress },
    solvedCount,
    totalStars,
  };
}

export function formatSaveTimestamp(iso: string): string {
  try {
    const date = new Date(iso);
    return date.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

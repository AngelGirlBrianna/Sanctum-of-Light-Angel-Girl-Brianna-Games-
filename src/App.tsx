import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Menu,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Undo2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BriannaPanel } from './components/BriannaPanel';
import { ChapterSelect } from './components/ChapterSelect';
import { GameMenuModal, MenuSection } from './components/GameMenuModal';
import { GuideView } from './components/GuideView';
import { MusicCard } from './components/MusicCard';
import { PuzzleBoard } from './components/PuzzleBoard';
import { TitleScreen } from './components/TitleScreen';
import { VictoryOverlay } from './components/VictoryOverlay';
import { EndlessTier, generateEndlessPuzzle } from './game/generator';
import { LEVELS } from './game/levels';
import {
  musicEngine,
  MusicTrackId,
  MusicTrackPreference,
} from './game/music';
import { getRemainingInventory, keyOf, traceBeams } from './game/raytracer';
import {
  buildSaveSlotData,
  loadSaveSlots,
  persistSaveSlots,
  SaveSlotsArray,
} from './game/saves';
import { soundEngine } from './game/sound';
import {
  AppView,
  LevelProgress,
  PlacedPiece,
  PuzzleLevel,
  ToolType,
} from './game/types';

const STORAGE_KEY = 'sanctum_of_light_v1';

interface SavedState {
  currentLevelId: string;
  progress: Record<string, LevelProgress>;
  soundEnabled: boolean;
  musicEnabled: boolean;
  musicVolume: number;
  musicTrack: MusicTrackPreference;
}

function loadSavedState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedState>;
      return {
        currentLevelId: parsed.currentLevelId ?? LEVELS[0].id,
        progress: parsed.progress ?? {},
        soundEnabled: parsed.soundEnabled ?? true,
        musicEnabled: parsed.musicEnabled ?? true,
        musicVolume:
          typeof parsed.musicVolume === 'number'
            ? Math.min(1, Math.max(0, parsed.musicVolume))
            : 0.55,
        musicTrack: parsed.musicTrack ?? 'auto',
      };
    }
  } catch {
    // ignore storage read error
  }
  return {
    currentLevelId: LEVELS[0].id,
    progress: {},
    soundEnabled: true,
    musicEnabled: true,
    musicVolume: 0.55,
    musicTrack: 'auto',
  };
}

function computeStars(moves: number, par: number): number {
  if (moves <= par + 3) return 3;
  if (moves <= par + 8) return 2;
  return 1;
}

export default function App() {
  const initial = useMemo(() => loadSavedState(), []);

  const [view, setView] = useState<AppView>('PLAY');
  const [currentLevelId, setCurrentLevelId] = useState<string>(
    initial.currentLevelId
  );
  const [endlessTier, setEndlessTier] = useState<EndlessTier>('clever');
  const [endlessLevel, setEndlessLevel] = useState<PuzzleLevel>(() =>
    generateEndlessPuzzle('clever')
  );
  const [isEndlessActive, setIsEndlessActive] = useState<boolean>(false);

  const [progress, setProgress] = useState<Record<string, LevelProgress>>(
    initial.progress
  );
  const [soundEnabled, setSoundEnabled] = useState<boolean>(
    initial.soundEnabled
  );
  const [musicEnabled, setMusicEnabled] = useState<boolean>(
    initial.musicEnabled
  );
  const [musicVolume, setMusicVolume] = useState<number>(initial.musicVolume);
  const [musicTrack, setMusicTrack] = useState<MusicTrackPreference>(
    initial.musicTrack
  );

  // Active Puzzle Session State
  const [placed, setPlaced] = useState<PlacedPiece[]>([]);
  const [history, setHistory] = useState<PlacedPiece[][]>([]);
  const [moves, setMoves] = useState<number>(0);
  const [selectedTool, setSelectedTool] = useState<ToolType>('mirror');
  const [hintTier, setHintTier] = useState<0 | 1 | 2>(0);
  const [hintPiece, setHintPiece] = useState<PlacedPiece | null>(null);
  const [cursor, setCursor] = useState<{ row: number; col: number } | null>(
    null
  );
  const [showVictory, setShowVictory] = useState<boolean>(false);

  // Game Menu, 10 Save Slots & Exit-to-Title State
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [menuSection, setMenuSection] = useState<MenuSection>('MAIN');
  const [isExited, setIsExited] = useState<boolean>(false);
  const [saveSlots, setSaveSlots] = useState<SaveSlotsArray>(() =>
    loadSaveSlots()
  );
  const [menuStatusMsg, setMenuStatusMsg] = useState<string | null>(null);
  const statusTimerRef = useRef<number | null>(null);

  const flashMenuStatus = useCallback((msg: string) => {
    setMenuStatusMsg(msg);
    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current);
    }
    statusTimerRef.current = window.setTimeout(() => {
      setMenuStatusMsg(null);
    }, 3200);
  }, []);

  const openMenu = useCallback((section: MenuSection = 'MAIN') => {
    setMenuStatusMsg(null);
    setMenuSection(section);
    setMenuOpen(true);
  }, []);

  const activeLevel: PuzzleLevel = useMemo(() => {
    if (isEndlessActive) return endlessLevel;
    return LEVELS.find((l) => l.id === currentLevelId) ?? LEVELS[0];
  }, [isEndlessActive, endlessLevel, currentLevelId]);

  const activeIndex = useMemo(
    () => LEVELS.findIndex((l) => l.id === activeLevel.id),
    [activeLevel.id]
  );

  const trace = useMemo(
    () => traceBeams(activeLevel, placed),
    [activeLevel, placed]
  );

  const remaining = useMemo(
    () => getRemainingInventory(activeLevel.inventory, placed),
    [activeLevel.inventory, placed]
  );

  const activeTrackId: MusicTrackId = useMemo(() => {
    if (musicTrack !== 'auto') return musicTrack;
    if (isEndlessActive) return 'rose';
    if (activeLevel.chapter === 2) return 'rose';
    if (activeLevel.chapter === 3) return 'sanctum';
    return 'dawn';
  }, [musicTrack, isEndlessActive, activeLevel.chapter]);

  // Sync sound & background music engine
  useEffect(() => {
    soundEngine.enabled = soundEnabled;
    musicEngine.setState({
      trackId: activeTrackId,
      enabled: musicEnabled,
      soundEnabled,
      volume: musicVolume,
    });
  }, [soundEnabled, musicEnabled, musicVolume, activeTrackId]);

  // Unlock Web Audio, preload AWESOME! clip, & start music on first user interaction
  useEffect(() => {
    const handleFirstGesture = () => {
      soundEngine.preloadAwesome();
      musicEngine.unlockAndStart();
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        musicEngine.pauseForBackground();
      } else {
        musicEngine.resumeIfVisible();
      }
    };
    const handlePageHide = () => {
      musicEngine.pauseForBackground();
    };
    const handlePageShow = () => {
      if (document.visibilityState === 'visible') {
        musicEngine.resumeIfVisible();
      }
    };
    window.addEventListener('pointerdown', handleFirstGesture, {
      passive: true,
    });
    window.addEventListener('keydown', handleFirstGesture);
    document.addEventListener('visibilitychange', handleVisibility);
    document.addEventListener('freeze', handlePageHide);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('pageshow', handlePageShow);
    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      document.removeEventListener('visibilitychange', handleVisibility);
      document.removeEventListener('freeze', handlePageHide);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []);

  // Stop music cleanly on unmount
  useEffect(() => {
    return () => {
      musicEngine.stop();
    };
  }, []);

  // Persist state
  useEffect(() => {
    try {
      const payload: SavedState = {
        currentLevelId,
        progress,
        soundEnabled,
        musicEnabled,
        musicVolume,
        musicTrack,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage write error
    }
  }, [
    currentLevelId,
    progress,
    soundEnabled,
    musicEnabled,
    musicVolume,
    musicTrack,
  ]);

  // Reset puzzle board when switching level
  const resetBoardState = useCallback((lvl: PuzzleLevel) => {
    setPlaced([]);
    setHistory([]);
    setMoves(0);
    setHintTier(0);
    setHintPiece(null);
    setCursor(null);
    setShowVictory(false);
    if (lvl.inventory.mirrors > 0) setSelectedTool('mirror');
    else if (lvl.inventory.splitters > 0) setSelectedTool('splitter');
    else if (lvl.inventory.roseLenses > 0) setSelectedTool('rose_lens');
  }, []);

  const selectCampaignLevel = useCallback(
    (lvl: PuzzleLevel) => {
      setIsEndlessActive(false);
      setCurrentLevelId(lvl.id);
      resetBoardState(lvl);
      setView('PLAY');
    },
    [resetBoardState]
  );

  const startNewEndless = useCallback(
    (tier: EndlessTier) => {
      const fresh = generateEndlessPuzzle(tier);
      setEndlessTier(tier);
      setEndlessLevel(fresh);
      setIsEndlessActive(true);
      resetBoardState(fresh);
      setView('ENDLESS');
    },
    [resetBoardState]
  );

  // Track newly lit lanterns & victory transition
  const prevLitTargetsRef = useRef<number>(0);
  const prevSolvedRef = useRef<boolean>(false);

  useEffect(() => {
    prevLitTargetsRef.current = 0;
    prevSolvedRef.current = false;
  }, [activeLevel.id]);

  useEffect(() => {
    if (
      trace.litTargetCount > prevLitTargetsRef.current &&
      !trace.isSolved &&
      moves > 0
    ) {
      soundEngine.playLanternLit();
    }
    prevLitTargetsRef.current = trace.litTargetCount;

    if (trace.isSolved && !prevSolvedRef.current) {
      prevSolvedRef.current = true;
      soundEngine.playVictory();

      const earnedStars = computeStars(moves, activeLevel.par);
      if (!isEndlessActive) {
        setProgress((prev) => {
          const existing = prev[activeLevel.id];
          const bestMoves =
            existing?.bestMoves != null
              ? Math.min(existing.bestMoves, moves)
              : moves;
          const stars = Math.max(existing?.stars ?? 0, earnedStars);
          return {
            ...prev,
            [activeLevel.id]: {
              completed: true,
              bestMoves,
              stars,
            },
          };
        });
      }

      const timer = window.setTimeout(() => {
        setShowVictory(true);
      }, 380);
      return () => window.clearTimeout(timer);
    }

    if (!trace.isSolved) {
      prevSolvedRef.current = false;
    }
  }, [
    trace.litTargetCount,
    trace.isSolved,
    moves,
    activeLevel.id,
    activeLevel.par,
    isEndlessActive,
  ]);

  // Helper to resolve which tool to place on an empty cell
  const getAvailableTool = useCallback((): ToolType | null => {
    if (selectedTool === 'mirror' && remaining.mirrors > 0) return 'mirror';
    if (selectedTool === 'splitter' && remaining.splitters > 0)
      return 'splitter';
    if (selectedTool === 'rose_lens' && remaining.roseLenses > 0)
      return 'rose_lens';

    if (remaining.mirrors > 0) return 'mirror';
    if (remaining.splitters > 0) return 'splitter';
    if (remaining.roseLenses > 0) return 'rose_lens';
    return null;
  }, [selectedTool, remaining]);

  const handleCellClick = useCallback(
    (row: number, col: number) => {
      if (trace.isSolved) return;
      const isFixed = activeLevel.fixedTiles.some(
        (t) => t.row === row && t.col === col
      );
      if (isFixed) return;

      const existingIdx = placed.findIndex(
        (p) => p.row === row && p.col === col
      );

      if (existingIdx >= 0) {
        const existing = placed[existingIdx];
        setHistory((h) => [...h, placed]);
        setMoves((m) => m + 1);

        if (existing.type === 'mirror_slash') {
          const next = [...placed];
          next[existingIdx] = { row, col, type: 'mirror_backslash' };
          setPlaced(next);
          soundEngine.playRotate();
        } else {
          // mirror_backslash, splitter, or rose_lens -> pick back up
          const next = placed.filter((_, i) => i !== existingIdx);
          setPlaced(next);
          soundEngine.playRemove();
        }
        return;
      }

      const tool = getAvailableTool();
      if (!tool) return;

      if (tool !== selectedTool) {
        setSelectedTool(tool);
      }

      const pieceType: PlacedPiece['type'] =
        tool === 'mirror'
          ? 'mirror_slash'
          : tool === 'splitter'
          ? 'splitter'
          : 'rose_lens';

      setHistory((h) => [...h, placed]);
      setPlaced([...placed, { row, col, type: pieceType }]);
      setMoves((m) => m + 1);
      soundEngine.playPlace();
    },
    [activeLevel.fixedTiles, getAvailableTool, placed, selectedTool, trace.isSolved]
  );

  const handleCellRightClick = useCallback(
    (row: number, col: number) => {
      if (trace.isSolved) return;
      const existingIdx = placed.findIndex(
        (p) => p.row === row && p.col === col
      );
      if (existingIdx < 0) return;
      setHistory((h) => [...h, placed]);
      setPlaced(placed.filter((_, i) => i !== existingIdx));
      setMoves((m) => m + 1);
      soundEngine.playRemove();
    },
    [placed, trace.isSolved]
  );

  const handleUndo = useCallback(() => {
    if (history.length === 0 || trace.isSolved) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setPlaced(prev);
    soundEngine.playRemove();
  }, [history, trace.isSolved]);

  const handleReset = useCallback(() => {
    if (placed.length === 0 && moves === 0) return;
    resetBoardState(activeLevel);
    prevLitTargetsRef.current = 0;
    prevSolvedRef.current = false;
    soundEngine.playRemove();
  }, [activeLevel, moves, placed.length, resetBoardState]);

  const handleRequestHint = useCallback(() => {
    if (trace.isSolved) return;
    soundEngine.playHint();

    if (hintTier === 0) {
      setHintTier(1);
      return;
    }

    if (hintTier === 1) {
      // Find first solution piece not yet matching on board
      const placedMap = new Map(
        placed.map((p) => [keyOf(p.row, p.col), p.type])
      );
      const missing =
        activeLevel.solution.find(
          (s) => placedMap.get(keyOf(s.row, s.col)) !== s.type
        ) ?? activeLevel.solution[0];

      setHintPiece(missing ?? null);
      setHintTier(2);
    }
  }, [activeLevel.solution, hintTier, placed, trace.isSolved]);

  // 10-Slot Save / Load / Delete Handlers
  const handleSaveSlot = useCallback(
    (slotIndex: number) => {
      const data = buildSaveSlotData({
        slotNumber: slotIndex + 1,
        currentLevelId: isEndlessActive ? activeLevel.id : currentLevelId,
        currentLevelTitle: isEndlessActive
          ? `${activeLevel.title} (Endless)`
          : activeLevel.title,
        isEndlessActive,
        endlessTier,
        endlessLevel: isEndlessActive ? endlessLevel : null,
        placed,
        moves,
        progress,
      });
      setSaveSlots((prev) => {
        const next = [...prev];
        next[slotIndex] = data;
        persistSaveSlots(next);
        return next;
      });
      soundEngine.playPlace();
      flashMenuStatus(`Saved to Slot ${slotIndex + 1}.`);
    },
    [
      activeLevel.id,
      activeLevel.title,
      currentLevelId,
      endlessLevel,
      endlessTier,
      flashMenuStatus,
      isEndlessActive,
      moves,
      placed,
      progress,
    ]
  );

  const handleLoadSlot = useCallback(
    (slotIndex: number) => {
      const slot = saveSlots[slotIndex];
      if (!slot) return;

      setProgress({ ...slot.progress });
      if (slot.isEndlessActive && slot.endlessLevel) {
        setIsEndlessActive(true);
        setEndlessTier(slot.endlessTier);
        setEndlessLevel(slot.endlessLevel);
        setView('ENDLESS');
      } else {
        setIsEndlessActive(false);
        const target =
          LEVELS.find((l) => l.id === slot.currentLevelId) ?? LEVELS[0];
        setCurrentLevelId(target.id);
        setView('PLAY');
      }

      setPlaced(slot.placed.map((p) => ({ ...p })));
      setHistory([]);
      setMoves(slot.moves);
      setHintTier(0);
      setHintPiece(null);
      setCursor(null);
      setShowVictory(false);
      setIsExited(false);
      setMenuOpen(false);
      soundEngine.playLanternLit();
      flashMenuStatus(`Loaded Slot ${slotIndex + 1}.`);
    },
    [flashMenuStatus, saveSlots]
  );

  const handleDeleteSlot = useCallback(
    (slotIndex: number) => {
      setSaveSlots((prev) => {
        const next = [...prev];
        next[slotIndex] = null;
        persistSaveSlots(next);
        return next;
      });
      soundEngine.playRemove();
      flashMenuStatus(`Deleted Slot ${slotIndex + 1}.`);
    },
    [flashMenuStatus]
  );

  const handleExitGame = useCallback(
    (saveFirst: boolean) => {
      if (saveFirst) {
        handleSaveSlot(0);
      }
      setMenuOpen(false);
      setShowVictory(false);
      setIsExited(true);
    },
    [handleSaveSlot]
  );

  // Escape key toggles the Game Menu
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (menuOpen) {
          setMenuOpen(false);
        } else if (!isExited) {
          openMenu('MAIN');
        }
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isExited, menuOpen, openMenu]);

  // Keyboard navigation for laptop puzzle solvers
  useEffect(() => {
    if (menuOpen || isExited || (view !== 'PLAY' && view !== 'ENDLESS')) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const size = activeLevel.size;

      if (e.key === 'z' || e.key === 'Z') {
        e.preventDefault();
        handleUndo();
        return;
      }

      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setMusicEnabled((prev) => {
          const next = !prev;
          if (next) {
            if (!soundEnabled) setSoundEnabled(true);
            musicEngine.unlockAndStart(true);
          }
          return next;
        });
        return;
      }

      if (e.key === '1' && activeLevel.inventory.mirrors > 0) {
        setSelectedTool('mirror');
        return;
      }
      if (e.key === '2' && activeLevel.inventory.splitters > 0) {
        setSelectedTool('splitter');
        return;
      }
      if (e.key === '3' && activeLevel.inventory.roseLenses > 0) {
        setSelectedTool('rose_lens');
        return;
      }

      if (
        ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(
          e.key
        )
      ) {
        e.preventDefault();
        setCursor((prev) => {
          const cur = prev ?? { row: 0, col: 0 };
          let { row, col } = cur;
          if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W')
            row = (row - 1 + size) % size;
          if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S')
            row = (row + 1) % size;
          if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A')
            col = (col - 1 + size) % size;
          if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D')
            col = (col + 1) % size;
          return { row, col };
        });
        return;
      }

      if (cursor && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        handleCellClick(cursor.row, cursor.col);
        return;
      }

      if (cursor && (e.key === 'r' || e.key === 'R')) {
        e.preventDefault();
        const existing = placed.find(
          (p) => p.row === cursor.row && p.col === cursor.col
        );
        if (
          existing &&
          (existing.type === 'mirror_slash' ||
            existing.type === 'mirror_backslash')
        ) {
          setHistory((h) => [...h, placed]);
          setPlaced(
            placed.map((p) =>
              p.row === cursor.row && p.col === cursor.col
                ? {
                    ...p,
                    type:
                      p.type === 'mirror_slash'
                        ? 'mirror_backslash'
                        : 'mirror_slash',
                  }
                : p
            )
          );
          setMoves((m) => m + 1);
          soundEngine.playRotate();
        } else {
          handleCellClick(cursor.row, cursor.col);
        }
        return;
      }

      if (cursor && (e.key === 'Backspace' || e.key === 'Delete')) {
        e.preventDefault();
        handleCellRightClick(cursor.row, cursor.col);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeLevel.inventory.mirrors,
    activeLevel.inventory.roseLenses,
    activeLevel.inventory.splitters,
    activeLevel.size,
    cursor,
    handleCellClick,
    handleCellRightClick,
    handleUndo,
    isExited,
    menuOpen,
    placed,
    soundEnabled,
    view,
  ]);

  const isPlayView = view === 'PLAY' || view === 'ENDLESS';
  const hasPrevLevel = !isEndlessActive && activeIndex > 0;
  const hasNextLevel = !isEndlessActive && activeIndex < LEVELS.length - 1;

  const navItems: { id: AppView; label: string }[] = [
    { id: 'PLAY', label: 'Play' },
    { id: 'CHAPTERS', label: 'Chapters' },
    { id: 'ENDLESS', label: 'Endless' },
    { id: 'GUIDE', label: 'Guide' },
  ];

  const handleNavClick = (id: AppView) => {
    if (id === 'PLAY') {
      setIsEndlessActive(false);
      resetBoardState(LEVELS.find((l) => l.id === currentLevelId) ?? LEVELS[0]);
      setView('PLAY');
    } else if (id === 'ENDLESS') {
      setIsEndlessActive(true);
      resetBoardState(endlessLevel);
      setView('ENDLESS');
    } else {
      setView(id);
    }
  };

  if (isExited) {
    return (
      <>
        <TitleScreen
          onPlay={() => {
            setIsExited(false);
            musicEngine.unlockAndStart();
          }}
          onOpenSaves={() => openMenu('SAVES')}
          onOpenCredits={() => openMenu('CREDITS')}
        />
        {menuOpen && (
          <GameMenuModal
            key={menuSection}
            initialSection={menuSection}
            soundEnabled={soundEnabled}
            musicEnabled={musicEnabled}
            saveSlots={saveSlots}
            statusMessage={menuStatusMsg}
            onClose={() => setMenuOpen(false)}
            onToggleSound={() => setSoundEnabled((s) => !s)}
            onToggleMusic={() => {
              const willPlay = !(musicEnabled && soundEnabled);
              if (willPlay) {
                setSoundEnabled(true);
                setMusicEnabled(true);
                musicEngine.unlockAndStart(true);
              } else {
                setMusicEnabled(false);
              }
            }}
            onSaveSlot={handleSaveSlot}
            onLoadSlot={handleLoadSlot}
            onDeleteSlot={handleDeleteSlot}
            onConfirmExit={handleExitGame}
            onExitCredits={() => setMenuOpen(false)}
          />
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#241C15]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#FBF8F3]/95 backdrop-blur-sm border-b border-[#E5DAC8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-13 sm:h-15 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('PLAY')}
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#241C15] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded"
          >
            Sanctum of Light
          </button>

          {/* Zone 2: Desktop Single-Line Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                    active
                      ? 'border-[#B45309] text-[#241C15] font-semibold'
                      : 'border-transparent text-[#6B5A49] hover:text-[#241C15]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Sound Toggle + Game Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className="min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-lg border border-[#DFD3C1] bg-[#FDFBF7] hover:bg-[#F3ECE1] text-xs font-medium text-[#3D2E22] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#7D6B58]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {soundEnabled ? 'Sound On' : 'Muted'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => openMenu('MAIN')}
              aria-label="Open Game Menu"
              className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#C98A2C] bg-[#FEF6E6] hover:bg-[#FDECC8] text-xs font-semibold text-[#78350F] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Secondary Nav (non-sticky so fixed sticky height stays < 8% of phone screen) */}
      <nav
        aria-label="Mobile sections"
        className="md:hidden border-b border-[#E5DAC8] bg-[#F6F0E6]"
      >
        <div className="max-w-6xl mx-auto px-3 py-1.5 grid grid-cols-4 gap-1">
          {navItems.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`min-h-[40px] rounded-lg text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                  active
                    ? 'bg-[#FDFBF7] text-[#241C15] font-semibold shadow-xs border border-[#DFD3C1]'
                    : 'text-[#6B5A49] hover:text-[#241C15]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-8">
        {isPlayView && (
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_370px] gap-6 lg:gap-9 items-start">
            {/* Left / Center Column: Puzzle Board + Tool Dock */}
            <div className="space-y-4">
              {/* Puzzle Header */}
              <div className="max-w-[540px] mx-auto flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-[#7D6B58] font-mono tabular-nums truncate">
                    {isEndlessActive
                      ? `Endless Sanctum · ${
                          endlessTier === 'gentle'
                            ? 'Gentle'
                            : endlessTier === 'clever'
                            ? 'Clever'
                            : 'Master'
                        } · ${activeLevel.size}×${activeLevel.size}`
                      : `Chapter ${activeLevel.chapter} · Puzzle ${activeLevel.numberInChapter} of 6 · ${activeLevel.size}×${activeLevel.size}`}
                  </p>
                  <h1 className="mt-0.5 font-display text-2xl sm:text-3xl font-semibold text-[#241C15] truncate">
                    {activeLevel.title}
                  </h1>
                </div>

                {!isEndlessActive && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={!hasPrevLevel}
                      onClick={() =>
                        hasPrevLevel && selectCampaignLevel(LEVELS[activeIndex - 1])
                      }
                      aria-label="Previous puzzle"
                      className="min-w-[40px] min-h-[40px] rounded-lg border border-[#E4D9C8] bg-[#FDFBF7] hover:bg-[#F3ECE1] disabled:opacity-35 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={!hasNextLevel}
                      onClick={() =>
                        hasNextLevel && selectCampaignLevel(LEVELS[activeIndex + 1])
                      }
                      aria-label="Next puzzle"
                      className="min-w-[40px] min-h-[40px] rounded-lg border border-[#E4D9C8] bg-[#FDFBF7] hover:bg-[#F3ECE1] disabled:opacity-35 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              {/* Clean Unboxed Status Line (Mobile + Desktop quick glance) */}
              <div className="max-w-[540px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#4A3B2D] pb-1 border-b border-[#EAE0D0]">
                <div className="flex items-center gap-3 font-mono tabular-nums">
                  <span>
                    Lanterns{' '}
                    <strong className="text-[#241C15]">
                      {trace.litTargetCount}/{trace.totalTargets}
                    </strong>
                  </span>
                  {trace.totalHalos > 0 && (
                    <>
                      <span className="text-[#C2B29C]" aria-hidden="true">
                        ·
                      </span>
                      <span>
                        Seals{' '}
                        <strong className="text-[#241C15]">
                          {trace.satisfiedHaloCount}/{trace.totalHalos}
                        </strong>
                      </span>
                    </>
                  )}
                </div>

                <div className="font-mono tabular-nums text-[#6B5A49]">
                  <span>Moves {moves}</span>
                  <span className="mx-1.5 text-[#C2B29C]" aria-hidden="true">
                    ·
                  </span>
                  <span>Par {activeLevel.par}</span>
                </div>
              </div>

              {/* Dominant Focal Anchor: Puzzle Board */}
              <PuzzleBoard
                level={activeLevel}
                placed={placed}
                trace={trace}
                cursor={cursor}
                hintPiece={hintTier === 2 ? hintPiece : null}
                onCellClick={handleCellClick}
                onCellRightClick={handleCellRightClick}
              />

              {/* Thumb-Zone Optical Tool Tray & Actions */}
              <div className="max-w-[540px] mx-auto space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {/* Optical Pieces */}
                  <div className="flex flex-wrap items-center gap-2">
                    {activeLevel.inventory.mirrors > 0 && (
                      <ToolButton
                        active={selectedTool === 'mirror'}
                        count={remaining.mirrors}
                        label="Mirror"
                        onClick={() => setSelectedTool('mirror')}
                        icon={
                          <span
                            aria-hidden="true"
                            className="font-mono font-bold text-amber-800"
                          >
                            /
                          </span>
                        }
                      />
                    )}
                    {activeLevel.inventory.splitters > 0 && (
                      <ToolButton
                        active={selectedTool === 'splitter'}
                        count={remaining.splitters}
                        label="Splitter"
                        onClick={() => setSelectedTool('splitter')}
                        icon={
                          <span
                            aria-hidden="true"
                            className="font-mono font-bold text-amber-700"
                          >
                            ◇
                          </span>
                        }
                      />
                    )}
                    {activeLevel.inventory.roseLenses > 0 && (
                      <ToolButton
                        active={selectedTool === 'rose_lens'}
                        count={remaining.roseLenses}
                        label="Rose Lens"
                        onClick={() => setSelectedTool('rose_lens')}
                        icon={
                          <span
                            aria-hidden="true"
                            className="font-mono font-bold text-rose-700"
                          >
                            ◎
                          </span>
                        }
                      />
                    )}
                  </div>

                  {/* Board Action Controls */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleUndo}
                      disabled={history.length === 0 || trace.isSolved}
                      className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DFD3C1] bg-[#FDFBF7] hover:bg-[#F3ECE1] disabled:opacity-40 text-xs sm:text-sm font-medium text-[#3D2E22] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                    >
                      <Undo2 className="w-4 h-4" aria-hidden="true" />
                      <span>Undo</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      disabled={(placed.length === 0 && moves === 0) || trace.isSolved}
                      className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DFD3C1] bg-[#FDFBF7] hover:bg-[#F3ECE1] disabled:opacity-40 text-xs sm:text-sm font-medium text-[#3D2E22] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleRequestHint}
                      disabled={hintTier >= 2 || trace.isSolved}
                      className="lg:hidden min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DEC9A8] bg-[#FEF6E6] hover:bg-[#FDECC8] disabled:opacity-40 text-xs font-semibold text-[#78350F] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                    >
                      <Lightbulb className="w-4 h-4" aria-hidden="true" />
                      <span>Hint</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Angel Girl Brianna + Endless Controls / Tips */}
            <aside className="space-y-4">
              {isEndlessActive && (
                <div className="rounded-2xl bg-[#FDFBF7] border border-[#E4D9C8] p-4 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-base font-semibold text-[#241C15]">
                      Endless Generator
                    </h2>
                    <button
                      type="button"
                      onClick={() => startNewEndless(endlessTier)}
                      className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                    >
                      <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>New Puzzle</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#F3ECE1]">
                    {(
                      [
                        { id: 'gentle', label: 'Gentle 5×5' },
                        { id: 'clever', label: 'Clever 6×6' },
                        { id: 'master', label: 'Master 7×7' },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => startNewEndless(t.id)}
                        className={`min-h-[38px] px-2 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                          endlessTier === t.id
                            ? 'bg-[#FDFBF7] text-[#241C15] font-semibold shadow-xs'
                            : 'text-[#6B5A49] hover:text-[#241C15]'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <BriannaPanel
                level={activeLevel}
                trace={trace}
                moves={moves}
                isEndless={isEndlessActive}
                hintTier={hintTier}
                hintPiece={hintPiece}
                onRequestHint={handleRequestHint}
              />

              <MusicCard
                musicEnabled={musicEnabled}
                soundEnabled={soundEnabled}
                volume={musicVolume}
                trackPreference={musicTrack}
                activeTrackId={activeTrackId}
                onToggleMusic={() => {
                  const willPlay = !(musicEnabled && soundEnabled);
                  if (willPlay) {
                    setSoundEnabled(true);
                    setMusicEnabled(true);
                    musicEngine.unlockAndStart(true);
                  } else {
                    setMusicEnabled(false);
                  }
                }}
                onVolumeChange={(v) => setMusicVolume(v)}
                onTrackChange={(pref) => {
                  setMusicTrack(pref);
                  if (!soundEnabled) setSoundEnabled(true);
                  if (!musicEnabled) setMusicEnabled(true);
                  musicEngine.unlockAndStart(true);
                }}
              />

              {/* Clean Legend & Shortcuts */}
              <div className="rounded-2xl bg-[#FDFBF7] border border-[#E4D9C8] p-4 sm:p-5 space-y-3">
                <h2 className="font-display text-base font-semibold text-[#241C15]">
                  Quick Notes
                </h2>
                <ul className="text-xs sm:text-sm text-[#5A4939] space-y-2 leading-relaxed">
                  <li>
                    Tap an empty tile to place a mirror, tap again to tilt{' '}
                    <span className="font-mono text-[#241C15]">/ ↔ \</span>, and
                    tap a third time to pick it up.
                  </li>
                  <li>
                    Star lanterns are translucent—sunbeams pass right through
                    them to light distant targets.
                  </li>
                  <li className="hidden lg:list-item text-xs text-[#7D6B58]">
                    Keyboard: Arrows/WASD move · Space places · R rotates · Z
                    undoes · M toggles music · Right-click removes.
                  </li>
                </ul>
              </div>

              {isEndlessActive && (
                <button
                  type="button"
                  onClick={() => startNewEndless(endlessTier)}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#DFD3C1] bg-[#FDFBF7] hover:bg-[#F3ECE1] text-sm font-medium text-[#3D2E22] inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>Deal Fresh Sanctum</span>
                </button>
              )}
            </aside>
          </div>
        )}

        {view === 'CHAPTERS' && (
          <ChapterSelect
            currentLevelId={currentLevelId}
            progress={progress}
            onSelectLevel={selectCampaignLevel}
          />
        )}

        {view === 'GUIDE' && (
          <GuideView onBackToPlay={() => setView(isEndlessActive ? 'ENDLESS' : 'PLAY')} />
        )}
      </main>

      {/* Victory Dialog */}
      {showVictory && (
        <VictoryOverlay
          level={activeLevel}
          moves={moves}
          stars={computeStars(moves, activeLevel.par)}
          hasNextLevel={hasNextLevel}
          isEndless={isEndlessActive}
          onNext={() => {
            if (isEndlessActive) {
              startNewEndless(endlessTier);
            } else if (hasNextLevel) {
              selectCampaignLevel(LEVELS[activeIndex + 1]);
            }
          }}
          onReplay={handleReset}
          onChapters={() => {
            setShowVictory(false);
            setView('CHAPTERS');
          }}
        />
      )}

      {/* Save / Load Toast */}
      {menuStatusMsg && !menuOpen && (
        <div
          role="status"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 rounded-xl bg-[#241C15] text-[#FDFBF7] px-4 py-2.5 text-xs sm:text-sm font-medium shadow-lg whitespace-nowrap"
        >
          {menuStatusMsg}
        </div>
      )}

      {/* Game Menu Modal (Save/Load 10 Slots, Audio, Credits, Exit) */}
      {menuOpen && (
        <GameMenuModal
          key={menuSection}
          initialSection={menuSection}
          soundEnabled={soundEnabled}
          musicEnabled={musicEnabled}
          saveSlots={saveSlots}
          statusMessage={menuStatusMsg}
          onClose={() => setMenuOpen(false)}
          onToggleSound={() => setSoundEnabled((s) => !s)}
          onToggleMusic={() => {
            const willPlay = !(musicEnabled && soundEnabled);
            if (willPlay) {
              setSoundEnabled(true);
              setMusicEnabled(true);
              musicEngine.unlockAndStart(true);
            } else {
              setMusicEnabled(false);
            }
          }}
          onSaveSlot={handleSaveSlot}
          onLoadSlot={handleLoadSlot}
          onDeleteSlot={handleDeleteSlot}
          onConfirmExit={handleExitGame}
        />
      )}
    </div>
  );
}

const ToolButton: React.FC<{
  active: boolean;
  count: number;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}> = ({ active, count, label, icon, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
      active
        ? 'bg-[#FEF3C7] border-[#D97706] text-[#78350F] font-semibold'
        : 'bg-[#FDFBF7] border-[#DFD3C1] text-[#3D2E22] hover:bg-[#F3ECE1]'
    } ${count === 0 ? 'opacity-55' : ''}`}
  >
    <span className="w-5 h-5 rounded-md bg-[#F6EFE2] border border-[#E2D4BE] flex items-center justify-center text-xs">
      {icon}
    </span>
    <span>{label}</span>
    <span className="font-mono tabular-nums text-xs text-[#6B5A49]">
      ×{count}
    </span>
  </button>
);

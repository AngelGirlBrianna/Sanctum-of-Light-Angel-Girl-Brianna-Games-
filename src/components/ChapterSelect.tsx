import React, { useState } from 'react';
import { Check, Star } from 'lucide-react';
import { BRIANNA_POSES } from '../game/briannaSprites';
import { CHAPTERS, LEVELS } from '../game/levels';
import { LevelProgress, PuzzleLevel } from '../game/types';

interface ChapterSelectProps {
  currentLevelId: string;
  progress: Record<string, LevelProgress>;
  onSelectLevel: (level: PuzzleLevel) => void;
}

const SANCTUM_BANNER =
  './src/assets/images/sanctum_dawn_banner_1795971469798.jpg';

export const ChapterSelect: React.FC<ChapterSelectProps> = ({
  currentLevelId,
  progress,
  onSelectLevel,
}) => {
  const [bannerErr, setBannerErr] = useState(false);

  const totalSolved = Object.values(progress).filter((p) => p.completed).length;
  const totalStars = Object.values(progress).reduce(
    (sum, p) => sum + (p.stars ?? 0),
    0
  );

  return (
    <div className="space-y-8">
      {/* Atmospheric Chapter Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden border border-[#DFD3C1] bg-[#3D2E22] min-h-[180px] sm:min-h-[220px] flex items-end">
        {!bannerErr && (
          <img
            src={SANCTUM_BANNER}
            alt="Sunlit celestial marble courtyard with inlaid brass compass lines"
            referrerPolicy="no-referrer"
            onError={() => setBannerErr(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#241C15]/90 via-[#241C15]/50 to-[#241C15]/15"
        />
        <div className="relative z-10 p-6 sm:p-8 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-amber-200 tracking-wide">
              Sanctum Archives · {totalSolved} of {LEVELS.length} Solved ·{' '}
              <span className="font-mono tabular-nums">{totalStars}</span> Stars
            </p>
            <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-white text-balance">
              Choose Any Sanctuary Puzzle
            </h1>
          </div>
          <p className="text-sm text-amber-50/90 max-w-md leading-relaxed">
            Every puzzle is unlocked from the start—progress calmly through the
            Dawn Courtyard or jump straight to the Sanctum of Radiance.
          </p>
        </div>
      </div>

      {/* Brianna Companion Strip */}
      <div className="rounded-2xl bg-[#FDFBF7] border border-[#E4D9C8] p-4 sm:p-5 flex items-center gap-4">
        <div className="shrink-0 w-20 h-20 rounded-xl border border-[#DEC9A8] bg-gradient-to-b from-[#FFFDF9] to-[#F5E7CE] p-1 flex items-center justify-center">
          <img
            src={BRIANNA_POSES.sitting.src}
            alt={BRIANNA_POSES.sitting.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain mix-blend-multiply"
          />
        </div>
        <div className="min-w-0">
          <h2 className="font-display text-base font-semibold text-[#241C15]">
            Angel Girl Brianna’s Notes
          </h2>
          <p className="mt-0.5 text-sm text-[#5A4939] leading-relaxed">
            Each chapter introduces a new optical wonder—start gently in the
            courtyard or test your deduction on crossing Halo Seals below.
          </p>
        </div>
      </div>

      {/* 3 Chapters */}
      <div className="space-y-10">
        {CHAPTERS.map((chap) => {
          const chapLevels = LEVELS.filter((l) => l.chapter === chap.chapter);
          const chapSolved = chapLevels.filter(
            (l) => progress[l.id]?.completed
          ).length;

          return (
            <section key={chap.chapter} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[#E5DAC8] pb-3">
                <div>
                  <p className="text-xs text-[#7D6B58]">{chap.subtitle}</p>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#241C15]">
                    {chap.name}
                  </h2>
                </div>
                <p className="text-xs font-mono tabular-nums text-[#6B5A49]">
                  {chapSolved}/{chapLevels.length} completed
                </p>
              </div>

              <p className="text-sm text-[#5A4939] max-w-2xl leading-relaxed">
                {chap.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {chapLevels.map((lvl) => {
                  const prog = progress[lvl.id];
                  const isCurrent = lvl.id === currentLevelId;
                  const stars = prog?.stars ?? 0;

                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => onSelectLevel(lvl)}
                      className={`text-left rounded-xl p-4 border transition-colors min-h-[88px] flex flex-col justify-between gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                        isCurrent
                          ? 'bg-[#FEF7E8] border-[#C98A2C]'
                          : 'bg-[#FDFBF7] border-[#E4D9C8] hover:border-[#C9B393] hover:bg-[#FAF5EC]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs text-[#7D6B58] font-mono tabular-nums">
                            Puzzle {chap.chapter}.{lvl.numberInChapter} ·{' '}
                            {lvl.size}×{lvl.size}
                          </p>
                          <h3 className="mt-0.5 font-display text-base font-semibold text-[#241C15] truncate">
                            {lvl.title}
                          </h3>
                        </div>

                        {prog?.completed && (
                          <span
                            className="shrink-0 inline-flex items-center gap-1 text-xs font-medium text-[#15803D]"
                            aria-label="Solved"
                          >
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Solved</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-xs text-[#6B5A49]">
                        <span className="font-mono tabular-nums">
                          Par {lvl.par}
                          {prog?.bestMoves != null
                            ? ` · Best ${prog.bestMoves}`
                            : ''}
                        </span>

                        <span
                          className="inline-flex items-center gap-0.5"
                          aria-label={`${stars} of 3 stars`}
                        >
                          {[1, 2, 3].map((n) => (
                            <Star
                              key={n}
                              className={`w-3.5 h-3.5 ${
                                n <= stars
                                  ? 'fill-amber-500 text-amber-600'
                                  : 'text-[#D6C8B4]'
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

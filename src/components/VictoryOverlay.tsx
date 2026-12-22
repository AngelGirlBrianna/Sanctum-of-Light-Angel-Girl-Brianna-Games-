import React, { useState } from 'react';
import { ArrowRight, Grid, RotateCcw, Sparkles, Star } from 'lucide-react';
import { BRIANNA_POSES } from '../game/briannaSprites';
import { PuzzleLevel } from '../game/types';

interface VictoryOverlayProps {
  level: PuzzleLevel;
  moves: number;
  stars: number;
  hasNextLevel: boolean;
  isEndless: boolean;
  onNext: () => void;
  onReplay: () => void;
  onChapters: () => void;
}

export const VictoryOverlay: React.FC<VictoryOverlayProps> = ({
  level,
  moves,
  stars,
  hasNextLevel,
  isEndless,
  onNext,
  onReplay,
  onChapters,
}) => {
  const [imgErr, setImgErr] = useState(false);
  const pose = stars >= 3 ? BRIANNA_POSES.jumpJoy : BRIANNA_POSES.thumbsUp;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="victory-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241C15]/45 backdrop-blur-xs"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#FDFBF7] border border-[#DFD3C1] p-6 sm:p-7 shadow-xl space-y-5">
        <div className="flex items-center gap-4">
          <div className="w-24 h-24 rounded-xl overflow-hidden border border-[#DEC9A8] bg-gradient-to-b from-[#FFFDF9] to-[#F5E7CE] p-1 shrink-0 flex items-center justify-center">
            {!imgErr ? (
              <img
                src={pose.src}
                alt={pose.alt}
                referrerPolicy="no-referrer"
                onError={() => setImgErr(true)}
                className="w-full h-full object-contain mix-blend-multiply"
              />
            ) : (
              <Sparkles className="w-7 h-7 text-amber-700" aria-hidden="true" />
            )}
          </div>
          <div>
            <p className="font-display text-xl font-bold tracking-wide text-[#B45309]">
              AWESOME!
            </p>
            <p className="text-xs text-[#7D6B58]">
              {isEndless
                ? 'Endless Sanctum · Solved'
                : `Chapter ${level.chapter} · Puzzle ${level.numberInChapter} Solved`}
            </p>
            <h2
              id="victory-title"
              className="font-display text-xl font-semibold text-[#241C15] text-balance"
            >
              {level.title}
            </h2>
          </div>
        </div>

        {/* Stars + Clean Unboxed Metrics */}
        <div className="py-4 border-y border-[#ECE1D1] flex items-center justify-between">
          <div className="flex items-center gap-1.5" aria-label={`${stars} out of 3 stars`}>
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`w-6 h-6 ${
                  n <= stars
                    ? 'fill-amber-500 text-amber-600'
                    : 'text-[#DCD0BE]'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
          <div className="text-right font-mono tabular-nums text-xs sm:text-sm text-[#4A3B2D]">
            <span>{moves} moves</span>
            <span className="mx-2 text-[#B8A792]" aria-hidden="true">
              ·
            </span>
            <span>Par {level.par}</span>
          </div>
        </div>

        <p className="text-sm text-[#4A3B2D] leading-relaxed">
          {stars === 3
            ? 'Angel Girl Brianna applauds—your rays found the sanctuary’s quietest harmony!'
            : 'The star lanterns burn warm and steady. Ready for the next courtyard?'}
        </p>

        <div className="flex flex-col sm:flex-row gap-2.5">
          {(hasNextLevel || isEndless) && (
            <button
              type="button"
              onClick={onNext}
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              <span>{isEndless ? 'New Endless Puzzle' : 'Next Puzzle'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onReplay}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F3ECE1] hover:bg-[#E7DDD0] text-[#3D2E22] text-sm font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Replay</span>
          </button>
          {!isEndless && (
            <button
              type="button"
              onClick={onChapters}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F3ECE1] hover:bg-[#E7DDD0] text-[#3D2E22] text-sm font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              <Grid className="w-4 h-4" aria-hidden="true" />
              <span>Chapters</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

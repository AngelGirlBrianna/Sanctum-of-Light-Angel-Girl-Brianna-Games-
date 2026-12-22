import React, { useEffect, useState } from 'react';
import { Lightbulb, Sparkles } from 'lucide-react';
import { selectBriannaPose } from '../game/briannaSprites';
import { PlacedPiece, PuzzleLevel, TraceResult } from '../game/types';

interface BriannaPanelProps {
  level: PuzzleLevel;
  trace: TraceResult;
  moves: number;
  isEndless: boolean;
  hintTier: 0 | 1 | 2;
  hintPiece: PlacedPiece | null;
  onRequestHint: () => void;
}

function formatPieceName(type: PlacedPiece['type']): string {
  switch (type) {
    case 'mirror_slash':
      return 'Wing Mirror (/)';
    case 'mirror_backslash':
      return 'Wing Mirror (\\)';
    case 'splitter':
      return 'Seraph Splitter';
    case 'rose_lens':
      return 'Rose Lens';
  }
}

export const BriannaPanel: React.FC<BriannaPanelProps> = ({
  level,
  trace,
  moves,
  isEndless,
  hintTier,
  hintPiece,
  onRequestHint,
}) => {
  const pose = selectBriannaPose({
    moves,
    litTargetCount: trace.litTargetCount,
    satisfiedHaloCount: trace.satisfiedHaloCount,
    hintTier,
    isSolved: trace.isSolved,
    isEndless,
  });

  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [pose.src]);

  const message = trace.isSolved
    ? 'Every lantern sings with warm light! Truly brilliant deduction.'
    : hintTier === 2 && hintPiece
    ? `Try placing a ${formatPieceName(hintPiece.type)} at Row ${
        hintPiece.row + 1
      }, Column ${hintPiece.col + 1}.`
    : hintTier === 1
    ? level.briannaHint
    : level.briannaIntro;

  return (
    <div className="rounded-2xl bg-[#FDFBF7] border border-[#E4D9C8] p-4 sm:p-5 shadow-sm">
      <div className="flex flex-row lg:flex-col items-start gap-3.5 sm:gap-4">
        {/* Angel Girl Brianna Dynamic Character Frame */}
        <div className="shrink-0 w-24 h-28 lg:w-full lg:h-52 rounded-xl overflow-hidden border border-[#DEC9A8] bg-gradient-to-b from-[#FFFDF9] via-[#FDF6E8] to-[#F5E7CE] p-1.5 lg:p-2.5 flex items-center justify-center">
          {!imgError ? (
            <img
              key={pose.id}
              src={pose.src}
              alt={pose.alt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain mix-blend-multiply transition-opacity duration-200"
            />
          ) : (
            <Sparkles className="w-7 h-7 text-amber-700" aria-hidden="true" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-display text-lg font-semibold text-[#241C15] leading-snug">
              Angel Girl Brianna
            </h2>
            <span className="text-xs text-[#7D6B58] whitespace-nowrap">
              {hintTier === 0
                ? 'Guide'
                : hintTier === 1
                ? 'Clue 1 of 2'
                : 'Clue 2 of 2'}
            </span>
          </div>

          <p className="mt-1.5 text-sm leading-relaxed text-[#4A3B2D]">
            {message}
          </p>
        </div>
      </div>

      {!trace.isSolved && (
        <div className="mt-3.5 pt-3 border-t border-[#EFE6D8] flex items-center justify-between gap-3">
          <span className="text-xs text-[#7D6B58]">
            {hintTier === 0
              ? 'Need a gentle nudge?'
              : hintTier === 1
              ? 'Still stuck? Reveal one piece.'
              : 'Highlighted on the board.'}
          </span>
          <button
            type="button"
            onClick={onRequestHint}
            disabled={hintTier >= 2}
            className="min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 disabled:opacity-45 disabled:cursor-default bg-[#F4ECE0] hover:bg-[#EAE0CE] text-[#5B3B16]"
          >
            <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {hintTier === 0
                ? 'Ask for Clue'
                : hintTier === 1
                ? 'Show One Tile'
                : 'Tile Shown'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
};

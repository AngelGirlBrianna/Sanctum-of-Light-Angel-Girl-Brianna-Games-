import React, { useState } from 'react';
import { FolderOpen, Heart, Play, Star } from 'lucide-react';
import { AGB_LOGO_SRC } from './GameMenuModal';

interface TitleScreenProps {
  onPlay: () => void;
  onOpenSaves: () => void;
  onOpenCredits: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  onPlay,
  onOpenSaves,
  onOpenCredits,
}) => {
  const [logoError, setLogoError] = useState(false);

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#241C15] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md rounded-2xl bg-[#FDFBF7] border border-[#DFD3C1] shadow-lg p-6 sm:p-8 flex flex-col items-center text-center space-y-6">
        <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden border-2 border-[#DEC9A8] bg-[#120F0E] shadow-md flex items-center justify-center">
          {!logoError ? (
            <img
              src={AGB_LOGO_SRC}
              alt="Angel Girl Brianna Games logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="w-full h-full object-contain"
            />
          ) : (
            <Star className="w-10 h-10 text-amber-400" aria-hidden="true" />
          )}
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-medium tracking-wide text-[#7D6B58]">
            ANGEL GIRL BRIANNA GAMES ©
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#241C15] text-balance">
            Sanctum of Light
          </h1>
          <p className="text-sm text-[#5A4939] leading-relaxed">
            Thanks for playing! Return whenever you’re ready to weave more warm
            sunlight.
          </p>
        </div>

        <div className="w-full space-y-2.5">
          <button
            type="button"
            onClick={onPlay}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>Play Game</span>
          </button>

          <button
            type="button"
            onClick={onOpenSaves}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#F5EFE5] hover:bg-[#EBE2D3] border border-[#E2D4BF] text-[#241C15] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
          >
            <FolderOpen className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
            <span>Load Game (10 Slots)</span>
          </button>

          <button
            type="button"
            onClick={onOpenCredits}
            className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#FDFBF7] hover:bg-[#F3ECE1] border border-[#E2D4BF] text-[#3D2E22] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
          >
            <Heart className="w-4 h-4 text-[#BE123C]" aria-hidden="true" />
            <span>Credits</span>
          </button>
        </div>
      </div>
    </div>
  );
};

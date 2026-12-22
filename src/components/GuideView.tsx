import React from 'react';
import { Keyboard, Smartphone } from 'lucide-react';
import { BRIANNA_POSES } from '../game/briannaSprites';

interface GuideViewProps {
  onBackToPlay: () => void;
}

export const GuideView: React.FC<GuideViewProps> = ({ onBackToPlay }) => {
  const allPoses = Object.values(BRIANNA_POSES);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DAC8] pb-4">
        <div className="flex items-center gap-4">
          <div className="shrink-0 w-16 h-20 rounded-xl border border-[#DEC9A8] bg-gradient-to-b from-[#FFFDF9] to-[#F5E7CE] p-1 flex items-center justify-center">
            <img
              src={BRIANNA_POSES.waveCalm.src}
              alt={BRIANNA_POSES.waveCalm.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>
          <div>
            <p className="text-xs text-[#7D6B58]">Optical Handbook</p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#241C15]">
              How Light Moves Through the Sanctum
            </h1>
          </div>
        </div>
        <button
          type="button"
          onClick={onBackToPlay}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
        >
          Return to Puzzle
        </button>
      </div>

      {/* Pieces & Mechanics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <GuideItem
          title="Wing Mirror (/ or \)"
          summary="Reflects any sunbeam at a crisp 90° angle. Tap once to place (/), tap again to flip (\), and tap a third time to pick it back up."
          icon={
            <svg viewBox="0 0 40 40" className="w-10 h-10" aria-hidden="true">
              <circle cx="20" cy="20" r="14" fill="#FFFDF8" stroke="#C7A97C" strokeWidth="1.5" />
              <line x1="11" y1="29" x2="29" y2="11" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
              <line x1="11" y1="29" x2="29" y2="11" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          }
        />
        <GuideItem
          title="Seraph Splitter"
          summary="Divides an incoming ray into two perpendicular beams (T-junction). Works in any direction without needing rotation."
          icon={
            <svg viewBox="0 0 40 40" className="w-10 h-10" aria-hidden="true">
              <polygon points="20,6 34,20 20,34 6,20" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
              <polygon points="20,12 28,20 20,28 12,20" fill="#F59E0B" fillOpacity="0.45" stroke="#D97706" strokeWidth="1.2" />
            </svg>
          }
        />
        <GuideItem
          title="Rose Quartz Lens"
          summary="Tints a golden sunbeam into warm rose dawnlight as it passes straight through. Place it after any golden lanterns that still need gold light."
          icon={
            <svg viewBox="0 0 40 40" className="w-10 h-10" aria-hidden="true">
              <circle cx="20" cy="20" r="12" fill="#FFE4E6" stroke="#BE123C" strokeWidth="2" />
              <circle cx="20" cy="20" r="6.5" fill="#FB7185" fillOpacity="0.45" stroke="#E11D48" strokeWidth="1.2" />
            </svg>
          }
        />
        <GuideItem
          title="Star Lanterns (Gold & Rose)"
          summary="Crystal lanterns are translucent—beams pass straight through them to light multiple aligned targets! 8-point stars need Gold; 6-petal stars need Rose."
          icon={
            <svg viewBox="0 0 40 40" className="w-10 h-10" aria-hidden="true">
              <circle cx="20" cy="20" r="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
              <polygon
                points="20,7 23,15 31,13 25.5,19.5 32,24 23,24.5 20,33 17,24.5 8,24 14.5,19.5 9,13 17,15"
                fill="#F59E0B"
                stroke="#92400E"
                strokeWidth="1.4"
              />
            </svg>
          }
        />
        <GuideItem
          title="Halo Floor Seals (1× & 2×)"
          summary="Etched brass floor rings that light must pass over. A 2× seal requires beams crossing both horizontally AND vertically."
          icon={
            <svg viewBox="0 0 40 40" className="w-10 h-10" aria-hidden="true">
              <circle cx="20" cy="20" r="14" fill="none" stroke="#C3A87D" strokeWidth="1.8" strokeDasharray="4 2" />
              <circle cx="20" cy="20" r="8" fill="#FDF8EE" stroke="#C3A87D" strokeWidth="1.2" />
              <text x="20" y="23.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#785B3A">
                2×
              </text>
            </svg>
          }
        />
        <GuideItem
          title="Marble Pillars"
          summary="Solid architectural blocks that stop light beams cleanly. Use them as natural boundaries to deduce the only viable light path."
          icon={
            <svg viewBox="0 0 40 40" className="w-10 h-10" aria-hidden="true">
              <rect x="6" y="6" width="28" height="28" rx="5" fill="#5B4635" stroke="#34261B" strokeWidth="1.5" />
              <rect x="11" y="11" width="18" height="18" fill="none" stroke="#785E49" strokeWidth="1.2" />
            </svg>
          }
        />
      </div>

      {/* Controls for Phones & Laptops */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-[#FDFBF7] border border-[#E4D9C8] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-[#241C15]">
            <Smartphone className="w-5 h-5 text-[#B45309]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold">
              Phone & Touch Controls
            </h2>
          </div>
          <ul className="text-sm text-[#4A3B2D] space-y-1.5 leading-relaxed">
            <li>Tap any empty square to place your active tool.</li>
            <li>Tap a placed Wing Mirror to flip its tilt (/ ↔ \), or tap again to pick it back up.</li>
            <li>Tap a placed Splitter or Rose Lens to return it to your tray.</li>
          </ul>
        </div>

        <div className="rounded-2xl bg-[#FDFBF7] border border-[#E4D9C8] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-[#241C15]">
            <Keyboard className="w-5 h-5 text-[#B45309]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold">
              Laptop Mouse & Keyboard
            </h2>
          </div>
          <ul className="text-sm text-[#4A3B2D] space-y-1.5 leading-relaxed">
            <li>Left-click places or cycles; Right-click immediately removes a piece.</li>
            <li>Arrow keys or WASD move the board cursor; Space or Enter places/cycles.</li>
            <li>Press R to rotate a mirror, Z to undo, and 1 / 2 / 3 to switch tools.</li>
          </ul>
        </div>
      </div>

      {/* Angel Girl Brianna Expressions Showcase */}
      <section className="space-y-4 pt-2 border-t border-[#E5DAC8]">
        <div>
          <p className="text-xs text-[#7D6B58]">Companion Reactions</p>
          <h2 className="font-display text-xl font-semibold text-[#241C15]">
            Angel Girl Brianna in the Sanctum
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {allPoses.map((pose) => (
            <div
              key={pose.id}
              className="rounded-xl bg-[#FDFBF7] border border-[#E4D9C8] p-2.5 flex flex-col items-center text-center gap-2"
            >
              <div className="w-full h-24 rounded-lg bg-gradient-to-b from-[#FFFDF9] to-[#F5E7CE] p-1 flex items-center justify-center">
                <img
                  src={pose.src}
                  alt={pose.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#241C15]">
                  {pose.label}
                </p>
                <p className="text-[11px] text-[#6B5A49] leading-snug">
                  {pose.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const GuideItem: React.FC<{
  title: string;
  summary: string;
  icon: React.ReactNode;
}> = ({ title, summary, icon }) => (
  <div className="rounded-2xl bg-[#FDFBF7] border border-[#E4D9C8] p-4 sm:p-5 flex items-start gap-4">
    <div className="shrink-0 w-12 h-12 rounded-xl bg-[#F5EFE5] border border-[#E3D6C3] flex items-center justify-center">
      {icon}
    </div>
    <div>
      <h3 className="font-display text-base font-semibold text-[#241C15]">
        {title}
      </h3>
      <p className="mt-1 text-sm text-[#5A4939] leading-relaxed">{summary}</p>
    </div>
  </div>
);

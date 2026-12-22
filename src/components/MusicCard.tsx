import React from 'react';
import { Music, Pause, Play } from 'lucide-react';
import {
  MUSIC_TRACKS,
  MusicTrackId,
  MusicTrackPreference,
} from '../game/music';

interface MusicCardProps {
  musicEnabled: boolean;
  soundEnabled: boolean;
  volume: number;
  trackPreference: MusicTrackPreference;
  activeTrackId: MusicTrackId;
  onToggleMusic: () => void;
  onVolumeChange: (nextVolume: number) => void;
  onTrackChange: (pref: MusicTrackPreference) => void;
}

const TRACK_OPTIONS: { id: MusicTrackPreference; label: string }[] = [
  { id: 'auto', label: 'Auto' },
  { id: 'dawn', label: 'Dawn' },
  { id: 'rose', label: 'Rose' },
  { id: 'sanctum', label: 'Sanctum' },
];

export const MusicCard: React.FC<MusicCardProps> = ({
  musicEnabled,
  soundEnabled,
  volume,
  trackPreference,
  activeTrackId,
  onToggleMusic,
  onVolumeChange,
  onTrackChange,
}) => {
  const activeTrack = MUSIC_TRACKS[activeTrackId];
  const isAudible = musicEnabled && soundEnabled;

  return (
    <div className="rounded-2xl bg-[#FDFBF7] border border-[#E4D9C8] p-4 sm:p-5 space-y-3 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <Music className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-[#241C15] truncate">
              Sanctum Music
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-[#6B5A49] truncate">
            {isAudible ? `${activeTrack.title} · ${activeTrack.subtitle}` : soundEnabled ? 'Music paused' : 'Audio muted in top bar'}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleMusic}
          aria-pressed={isAudible}
          aria-label={isAudible ? 'Pause music' : 'Play music'}
          className={`min-h-[40px] px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
            isAudible
              ? 'bg-[#FEF3C7] border-[#D97706] text-[#78350F] hover:bg-[#FDE68A]'
              : 'bg-[#F4ECE0] border-[#DFD3C1] text-[#3D2E22] hover:bg-[#EAE0CE]'
          }`}
        >
          {isAudible ? (
            <>
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              <span>On</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Play</span>
            </>
          )}
        </button>
      </div>

      {/* Track Selector */}
      <div
        role="group"
        aria-label="Choose music theme"
        className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#F3ECE1]"
      >
        {TRACK_OPTIONS.map((opt) => {
          const active = trackPreference === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onTrackChange(opt.id)}
              className={`min-h-[36px] px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                active
                  ? 'bg-[#FDFBF7] text-[#241C15] font-semibold shadow-xs'
                  : 'text-[#6B5A49] hover:text-[#241C15]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Volume Control */}
      <div className="flex items-center gap-3 pt-0.5">
        <label
          htmlFor="sanctum-music-volume"
          className="text-xs text-[#6B5A49] whitespace-nowrap shrink-0"
        >
          Volume
        </label>
        <input
          id="sanctum-music-volume"
          type="range"
          min={0}
          max={100}
          step={5}
          value={Math.round(volume * 100)}
          onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
          className="flex-1 h-2 rounded-lg appearance-none bg-[#E6D9C6] accent-[#B45309] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
        />
        <span className="w-8 text-right font-mono tabular-nums text-xs text-[#6B5A49] shrink-0">
          {Math.round(volume * 100)}%
        </span>
      </div>
    </div>
  );
};

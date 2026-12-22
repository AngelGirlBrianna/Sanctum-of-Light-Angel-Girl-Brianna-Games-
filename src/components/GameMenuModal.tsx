import React, { useState } from 'react';
import {
  ArrowLeft,
  Download,
  Heart,
  LogOut,
  Mail,
  Music,
  Play,
  Save,
  Star,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { LEVELS } from '../game/levels';
import {
  formatSaveTimestamp,
  SaveSlotsArray,
} from '../game/saves';

export type MenuSection = 'MAIN' | 'SAVES' | 'CREDITS' | 'EXIT_CONFIRM';

export const AGB_LOGO_SRC =
  './assets/aistudio/Angel_Girl_Brianna_logo__new_logo__4___AIE_2__e62d8643.png';

interface GameMenuModalProps {
  initialSection: MenuSection;
  soundEnabled: boolean;
  musicEnabled: boolean;
  saveSlots: SaveSlotsArray;
  statusMessage: string | null;
  onClose: () => void;
  onToggleSound: () => void;
  onToggleMusic: () => void;
  onSaveSlot: (slotIndex: number) => void;
  onLoadSlot: (slotIndex: number) => void;
  onDeleteSlot: (slotIndex: number) => void;
  onConfirmExit: (saveFirst: boolean) => void;
  onExitCredits?: () => void;
}

export const GameMenuModal: React.FC<GameMenuModalProps> = ({
  initialSection,
  soundEnabled,
  musicEnabled,
  saveSlots,
  statusMessage,
  onClose,
  onToggleSound,
  onToggleMusic,
  onSaveSlot,
  onLoadSlot,
  onDeleteSlot,
  onConfirmExit,
  onExitCredits,
}) => {
  const [section, setSection] = useState<MenuSection>(initialSection);
  const [pendingOverwriteIdx, setPendingOverwriteIdx] = useState<number | null>(
    null
  );
  const [pendingDeleteIdx, setPendingDeleteIdx] = useState<number | null>(null);
  const [logoError, setLogoError] = useState(false);

  const handleSaveClick = (idx: number) => {
    setPendingDeleteIdx(null);
    if (saveSlots[idx]) {
      setPendingOverwriteIdx(idx);
    } else {
      onSaveSlot(idx);
    }
  };

  const handleDeleteClick = (idx: number) => {
    setPendingOverwriteIdx(null);
    setPendingDeleteIdx(idx);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Game Menu"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#241C15]/50 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-2xl bg-[#FDFBF7] border border-[#DFD3C1] shadow-2xl overflow-hidden">
        {/* Header Bar (hidden on Credits to keep Credits super clean) */}
        {section !== 'CREDITS' && (
          <div className="px-5 py-4 border-b border-[#ECE1D1] flex items-center justify-between gap-3 shrink-0 bg-[#F9F3E9]">
            <div className="flex items-center gap-2.5 min-w-0">
              {section !== 'MAIN' && (
                <button
                  type="button"
                  onClick={() => {
                    setPendingOverwriteIdx(null);
                    setPendingDeleteIdx(null);
                    setSection('MAIN');
                  }}
                  aria-label="Back to menu"
                  className="min-w-[40px] min-h-[40px] -ml-1.5 rounded-lg hover:bg-[#EFE5D6] text-[#4A3B2D] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                >
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                </button>
              )}
              <h2 className="font-display text-xl font-semibold text-[#241C15] truncate">
                {section === 'MAIN'
                  ? 'Game Menu'
                  : section === 'SAVES'
                  ? 'Save / Load Game'
                  : 'Exit Game'}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="min-w-[40px] min-h-[40px] rounded-lg hover:bg-[#EFE5D6] text-[#4A3B2D] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1">
          {/* MAIN MENU */}
          {section === 'MAIN' && (
            <div className="space-y-4">
              {/* Brand Emblem */}
              <div className="flex items-center gap-3.5 pb-4 border-b border-[#EFE6D8]">
                <div className="w-14 h-14 rounded-full overflow-hidden border border-[#DEC9A8] bg-[#161210] shrink-0 flex items-center justify-center">
                  {!logoError ? (
                    <img
                      src={AGB_LOGO_SRC}
                      alt="Angel Girl Brianna Games logo"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <Star className="w-6 h-6 text-amber-400" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-lg font-semibold text-[#241C15] truncate">
                    Sanctum of Light
                  </p>
                  <p className="text-xs text-[#7D6B58] truncate">
                    with Angel Girl Brianna
                  </p>
                </div>
              </div>

              {/* Primary Classic Mobile Game Menu Buttons */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>Resume Game</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSection('SAVES')}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F5EFE5] hover:bg-[#EBE2D3] border border-[#E2D4BF] text-[#241C15] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                >
                  <Save className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                  <span>Save / Load Game (10 Slots)</span>
                </button>

                {/* Quick Audio Toggles */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={onToggleSound}
                    className={`min-h-[46px] px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                      soundEnabled
                        ? 'bg-[#FEF6E6] border-[#E0C188] text-[#6B3F11]'
                        : 'bg-[#F6F1E8] border-[#DFD3C1] text-[#6B5A49]'
                    }`}
                  >
                    {soundEnabled ? (
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <VolumeX className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{soundEnabled ? 'Sound: On' : 'Sound: Off'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleMusic}
                    className={`min-h-[46px] px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                      musicEnabled && soundEnabled
                        ? 'bg-[#FEF6E6] border-[#E0C188] text-[#6B3F11]'
                        : 'bg-[#F6F1E8] border-[#DFD3C1] text-[#6B5A49]'
                    }`}
                  >
                    <Music className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {musicEnabled && soundEnabled
                        ? 'Music: On'
                        : 'Music: Off'}
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSection('CREDITS')}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#FDFBF7] hover:bg-[#F3ECE1] border border-[#E2D4BF] text-[#3D2E22] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                >
                  <Heart className="w-4 h-4 text-[#BE123C]" aria-hidden="true" />
                  <span>Credits</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSection('EXIT_CONFIRM')}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#FDFBF7] hover:bg-[#FEECEB] border border-[#E8D6D4] text-[#8B2E29] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Exit Game</span>
                </button>
              </div>
            </div>
          )}

          {/* 10 GAME SAVE SLOTS */}
          {section === 'SAVES' && (
            <div className="space-y-3">
              {statusMessage && (
                <div
                  role="status"
                  className="rounded-xl bg-[#ECFDF3] border border-[#15803D]/30 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#166534]"
                >
                  {statusMessage}
                </div>
              )}

              <p className="text-xs text-[#6B5A49] leading-relaxed">
                Save your current board, solved chapters, and stars in any of
                the 10 slots stored on this device.
              </p>

              <div className="space-y-2.5">
                {saveSlots.map((slot, idx) => {
                  const slotNum = idx + 1;
                  const confirmingOverwrite = pendingOverwriteIdx === idx;
                  const confirmingDelete = pendingDeleteIdx === idx;

                  return (
                    <div
                      key={slotNum}
                      className={`rounded-xl border p-3.5 transition-colors ${
                        slot
                          ? 'bg-[#FCF8F0] border-[#DFD1BA]'
                          : 'bg-[#F8F3EA]/70 border-dashed border-[#D8CBB6]'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-[#78350F] tabular-nums">
                              Slot {slotNum}
                            </span>
                            {slot ? (
                              <span className="text-xs font-semibold text-[#241C15] truncate">
                                {slot.currentLevelTitle}
                              </span>
                            ) : (
                              <span className="text-xs text-[#8D7D6B]">
                                Empty Slot
                              </span>
                            )}
                          </div>

                          {slot && (
                            <p className="mt-0.5 text-[11px] font-mono tabular-nums text-[#6B5A49]">
                              {slot.solvedCount}/{LEVELS.length} solved ·{' '}
                              {slot.totalStars} ★ · {slot.moves} moves ·{' '}
                              {formatSaveTimestamp(slot.savedAt)}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleSaveClick(idx)}
                            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                          >
                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Save</span>
                          </button>

                          <button
                            type="button"
                            disabled={!slot}
                            onClick={() => onLoadSlot(idx)}
                            className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[#D8C7AC] bg-[#FDFBF7] hover:bg-[#F3ECE1] disabled:opacity-35 disabled:cursor-not-allowed text-[#241C15] text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                          >
                            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Load</span>
                          </button>

                          {slot && (
                            <button
                              type="button"
                              onClick={() => handleDeleteClick(idx)}
                              aria-label={`Delete Save Slot ${slotNum}`}
                              className="min-w-[38px] min-h-[38px] rounded-lg border border-[#E5D5D2] bg-[#FDFBF7] hover:bg-[#FEECEB] text-[#8B2E29] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Inline Overwrite Confirmation */}
                      {confirmingOverwrite && (
                        <div className="mt-2.5 pt-2.5 border-t border-[#E6D9C6] flex items-center justify-between gap-2 text-xs">
                          <span className="text-[#6B3F11] font-medium">
                            Overwrite Slot {slotNum}?
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                onSaveSlot(idx);
                                setPendingOverwriteIdx(null);
                              }}
                              className="min-h-[34px] px-3 rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white font-semibold"
                            >
                              Overwrite
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingOverwriteIdx(null)}
                              className="min-h-[34px] px-3 rounded-lg bg-[#EFE6D8] hover:bg-[#E4D7C4] text-[#3D2E22]"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Inline Delete Confirmation */}
                      {confirmingDelete && (
                        <div className="mt-2.5 pt-2.5 border-t border-[#E6D9C6] flex items-center justify-between gap-2 text-xs">
                          <span className="text-[#8B2E29] font-medium">
                            Delete Slot {slotNum}?
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteSlot(idx);
                                setPendingDeleteIdx(null);
                              }}
                              className="min-h-[34px] px-3 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white font-semibold"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingDeleteIdx(null)}
                              className="min-h-[34px] px-3 rounded-lg bg-[#EFE6D8] hover:bg-[#E4D7C4] text-[#3D2E22]"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* CREDITS */}
          {section === 'CREDITS' && (
            <div className="py-3 px-2 flex flex-col items-center text-center space-y-5">
              <div className="space-y-1.5">
                <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-wide text-[#241C15]">
                  ANGEL GIRL BRIANNA GAMES ©
                </h2>
                <a
                  href="https://AngelGirlBrianna.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-base font-semibold text-[#B45309] hover:text-[#92400E] underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded"
                >
                  AngelGirlBrianna.com
                </a>
              </div>

              {/* Uploaded Angel Girl Brianna Logo */}
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-2 border-[#DEC9A8] bg-[#120F0E] shadow-lg flex items-center justify-center">
                {!logoError ? (
                  <img
                    src={AGB_LOGO_SRC}
                    alt="Angel Girl Brianna official logo"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <Star className="w-12 h-12 text-amber-400" aria-hidden="true" />
                )}
              </div>

              <a
                href="mailto:AGB@AngelGirlBrianna.com"
                className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#3D2E22] hover:text-[#B45309] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded px-2 py-1"
              >
                <Mail className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
                <span>Email Dev: AGB@AngelGirlBrianna.com</span>
              </a>

              <button
                type="button"
                onClick={() => (onExitCredits ? onExitCredits() : setSection('MAIN'))}
                className="w-full max-w-xs min-h-[48px] px-5 py-3 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-white text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
              >
                Exit Credits
              </button>
            </div>
          )}

          {/* EXIT GAME CONFIRMATION */}
          {section === 'EXIT_CONFIRM' && (
            <div className="space-y-4 py-2 text-center">
              <p className="font-display text-lg font-semibold text-[#241C15]">
                Return to the Title Screen?
              </p>
              <p className="text-sm text-[#5A4939] leading-relaxed">
                Since this is a web game, exiting pauses your session and
                returns you to the main Angel Girl Brianna title screen.
              </p>

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onConfirmExit(true)}
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                >
                  Save to Slot 1 & Exit
                </button>
                <button
                  type="button"
                  onClick={() => onConfirmExit(false)}
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#F4ECE0] hover:bg-[#EAE0CE] text-[#3D2E22] text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                >
                  Exit to Title Screen
                </button>
                <button
                  type="button"
                  onClick={() => setSection('MAIN')}
                  className="w-full min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium text-[#6B5A49] hover:text-[#241C15] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                >
                  Keep Playing
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { keyOf } from '../game/raytracer';
import {
  Direction,
  FixedTile,
  PlacedPiece,
  PuzzleLevel,
  TraceResult,
} from '../game/types';

interface PuzzleBoardProps {
  level: PuzzleLevel;
  placed: PlacedPiece[];
  trace: TraceResult;
  cursor: { row: number; col: number } | null;
  hintPiece: PlacedPiece | null;
  onCellClick: (row: number, col: number) => void;
  onCellRightClick: (row: number, col: number) => void;
}

const DIR_ROTATION: Record<Direction, number> = {
  E: 0,
  S: 90,
  W: 180,
  N: 270,
};

function describePiece(piece?: PlacedPiece): string {
  if (!piece) return 'Empty tile';
  switch (piece.type) {
    case 'mirror_slash':
      return 'Wing Mirror tilted forward slash';
    case 'mirror_backslash':
      return 'Wing Mirror tilted backslash';
    case 'splitter':
      return 'Seraph Splitter';
    case 'rose_lens':
      return 'Rose Lens';
  }
}

function describeFixed(tile?: FixedTile): string {
  if (!tile) return '';
  switch (tile.kind) {
    case 'source':
      return `${tile.color === 'gold' ? 'Golden' : 'Rose'} Sun Orb facing ${tile.dir}`;
    case 'target':
      return `${tile.requiredColor === 'rose' ? 'Rose' : 'Golden'} Star Lantern`;
    case 'wall':
      return 'Marble Pillar';
    case 'halo_seal':
      return `${tile.requiredAxes}x Halo Seal`;
  }
}

export const PuzzleBoard: React.FC<PuzzleBoardProps> = ({
  level,
  placed,
  trace,
  cursor,
  hintPiece,
  onCellClick,
  onCellRightClick,
}) => {
  const { size, fixedTiles } = level;

  const fixedMap = new Map<string, FixedTile>();
  for (const t of fixedTiles) {
    fixedMap.set(keyOf(t.row, t.col), t);
  }

  const placedMap = new Map<string, PlacedPiece>();
  for (const p of placed) {
    placedMap.set(keyOf(p.row, p.col), p);
  }

  const targetStatusMap = new Map(
    trace.targetStatuses.map((s) => [keyOf(s.row, s.col), s])
  );
  const haloStatusMap = new Map(
    trace.haloStatuses.map((s) => [keyOf(s.row, s.col), s])
  );

  const cells: { row: number; col: number }[] = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      cells.push({ row: r, col: c });
    }
  }

  return (
    <div className="w-full max-w-[540px] mx-auto select-none">
      <div className="relative rounded-2xl bg-[#F5EFE5] border border-[#DDD0BC] p-2 sm:p-3.5 shadow-sm">
        {/* Coordinate Labels (Top Columns on larger screens) */}
        <div
          className="grid gap-1 sm:gap-1.5 relative"
          style={{
            gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
          }}
        >
          {cells.map(({ row, col }) => {
            const k = keyOf(row, col);
            const fixed = fixedMap.get(k);
            const piece = placedMap.get(k);
            const isLit = trace.litCells.has(k);
            const beamColors = trace.cellBeamColors.get(k);
            const hasRose = beamColors?.has('rose');
            const hasGold = beamColors?.has('gold');
            const isCursor = cursor?.row === row && cursor?.col === col;
            const isHint =
              hintPiece &&
              hintPiece.row === row &&
              hintPiece.col === col &&
              piece?.type !== hintPiece.type;

            const targetStatus = targetStatusMap.get(k);
            const haloStatus = haloStatusMap.get(k);

            const isWall = fixed?.kind === 'wall';
            const isSource = fixed?.kind === 'source';
            const isTarget = fixed?.kind === 'target';
            const isHalo = fixed?.kind === 'halo_seal';
            const isInteractive = !fixed;

            let bgClass = 'bg-[#FCF9F4] hover:bg-[#FAF3E6] border-[#E4D8C5]';
            if (isWall) {
              bgClass = 'bg-[#463629] border-[#33261B] cursor-default';
            } else if (isSource) {
              bgClass =
                fixed.color === 'rose'
                  ? 'bg-[#FFF1F3] border-[#F4B4C0] cursor-default'
                  : 'bg-[#FEF7E6] border-[#E6C78B] cursor-default';
            } else if (isTarget) {
              if (targetStatus?.isSatisfied) {
                bgClass =
                  fixed.requiredColor === 'rose'
                    ? 'bg-[#FFE4E8] border-[#E11D48]/50 cursor-default'
                    : 'bg-[#FEF3C7] border-[#D97706]/50 cursor-default';
              } else {
                bgClass = 'bg-[#FAF6EE] border-[#DED0BB] cursor-default';
              }
            } else if (isHalo) {
              bgClass = haloStatus?.isSatisfied
                ? 'bg-[#ECFDF3] border-[#15803D]/40 cursor-default'
                : 'bg-[#FAF5EB] border-[#D7C4A3] cursor-default';
            } else if (isLit) {
              bgClass = hasRose
                ? 'bg-[#FFF5F7] border-[#F3C6CF]'
                : 'bg-[#FFFBEF] border-[#EAD7AE]';
            }

            const label = `Row ${row + 1}, Column ${col + 1}, ${
              fixed ? describeFixed(fixed) : describePiece(piece)
            }`;

            return (
              <button
                key={k}
                type="button"
                aria-label={label}
                disabled={!isInteractive}
                onClick={() => isInteractive && onCellClick(row, col)}
                onContextMenu={(e) => {
                  if (isInteractive && piece) {
                    e.preventDefault();
                    onCellRightClick(row, col);
                  }
                }}
                className={`relative aspect-square w-full rounded-lg sm:rounded-xl border transition-colors duration-150 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-1 ${bgClass} ${
                  isInteractive
                    ? 'cursor-pointer active:scale-[0.97]'
                    : ''
                } ${
                  isCursor
                    ? 'ring-2 ring-[#B45309] ring-offset-1 ring-offset-[#F5EFE5]'
                    : ''
                }`}
              >
                {/* Subtle cell glow when lit */}
                {isLit && !isWall && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-1 rounded-md pointer-events-none ${
                      hasRose && hasGold
                        ? 'bg-gradient-to-br from-amber-200/35 to-rose-200/35'
                        : hasRose
                        ? 'bg-rose-200/30'
                        : 'bg-amber-200/30'
                    }`}
                  />
                )}

                {/* Hint Target Pulse */}
                {isHint && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-1 rounded-lg border-2 border-dashed border-[#B45309] animate-halo-pulse pointer-events-none z-30"
                  />
                )}

                {/* Hint Ghost Icon */}
                {isHint && !piece && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center opacity-45 z-20 pointer-events-none"
                  >
                    <OpticalPieceSvg type={hintPiece.type} ghost />
                  </span>
                )}

                {/* Fixed Tile Content */}
                {fixed?.kind === 'wall' && (
                  <svg
                    viewBox="0 0 40 40"
                    className="w-4/5 h-4/5 relative z-20"
                    aria-hidden="true"
                  >
                    <rect
                      x="5"
                      y="5"
                      width="30"
                      height="30"
                      rx="5"
                      fill="#5B4635"
                      stroke="#34261B"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M11 11 L29 11 L29 29 L11 29 Z"
                      fill="none"
                      stroke="#785E49"
                      strokeWidth="1.2"
                    />
                    <circle cx="20" cy="20" r="3" fill="#3A2B1F" />
                  </svg>
                )}

                {fixed?.kind === 'source' && (
                  <svg
                    viewBox="0 0 40 40"
                    className="w-[84%] h-[84%] relative z-20"
                    style={{
                      transform: `rotate(${DIR_ROTATION[fixed.dir]}deg)`,
                    }}
                    aria-hidden="true"
                  >
                    <circle
                      cx="18"
                      cy="20"
                      r="11"
                      fill={fixed.color === 'rose' ? '#E11D48' : '#D97706'}
                      stroke={fixed.color === 'rose' ? '#9F1239' : '#92400E'}
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="18"
                      cy="20"
                      r="5.5"
                      fill={fixed.color === 'rose' ? '#FFE4E6' : '#FEF3C7'}
                    />
                    {/* Directional Sun Aperture */}
                    <path
                      d="M27 14 L37 20 L27 26 Z"
                      fill={fixed.color === 'rose' ? '#FB7185' : '#F59E0B'}
                      stroke={fixed.color === 'rose' ? '#9F1239' : '#92400E'}
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}

                {fixed?.kind === 'target' && (
                  <StarLanternSvg
                    requiredColor={fixed.requiredColor}
                    satisfied={Boolean(targetStatus?.isSatisfied)}
                  />
                )}

                {fixed?.kind === 'halo_seal' && (
                  <HaloSealSvg
                    requiredAxes={fixed.requiredAxes}
                    hitAxes={haloStatus?.hitAxes ?? []}
                    satisfied={Boolean(haloStatus?.isSatisfied)}
                  />
                )}

                {/* Player Placed Optical Piece */}
                {piece && (
                  <span className="relative z-20 w-full h-full flex items-center justify-center">
                    <OpticalPieceSvg type={piece.type} />
                  </span>
                )}
              </button>
            );
          })}

          {/* Real-time SVG Raytracing Beam Layer */}
          <svg
            viewBox={`0 0 ${size} ${size}`}
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            aria-hidden="true"
          >
            {trace.segments.map((seg, i) => {
              const isRose = seg.color === 'rose';
              return (
                <g key={i}>
                  {/* Soft ambient glow */}
                  <line
                    x1={seg.x1}
                    y1={seg.y1}
                    x2={seg.x2}
                    y2={seg.y2}
                    stroke={isRose ? '#FB7185' : '#F59E0B'}
                    strokeOpacity="0.28"
                    strokeWidth="0.24"
                    strokeLinecap="round"
                  />
                  {/* Crisp beam core */}
                  <line
                    x1={seg.x1}
                    y1={seg.y1}
                    x2={seg.x2}
                    y2={seg.y2}
                    stroke={isRose ? '#E11D48' : '#D97706'}
                    strokeOpacity="0.92"
                    strokeWidth="0.085"
                    strokeLinecap="round"
                  />
                  {/* Animated inner light shimmer */}
                  <line
                    x1={seg.x1}
                    y1={seg.y1}
                    x2={seg.x2}
                    y2={seg.y2}
                    stroke={isRose ? '#FFE4E6' : '#FEF3C7'}
                    strokeWidth="0.035"
                    strokeLinecap="round"
                    className="animate-beam-flow"
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};

const OpticalPieceSvg: React.FC<{
  type: PlacedPiece['type'];
  ghost?: boolean;
}> = ({ type, ghost }) => {
  if (type === 'mirror_slash' || type === 'mirror_backslash') {
    const isSlash = type === 'mirror_slash';
    return (
      <svg
        viewBox="0 0 40 40"
        className={`w-[82%] h-[82%] transition-transform duration-150 ${
          ghost ? 'opacity-70' : ''
        }`}
        aria-hidden="true"
      >
        {/* Brass mount base */}
        <circle
          cx="20"
          cy="20"
          r="13"
          fill="#FFFDF8"
          fillOpacity="0.72"
          stroke="#C7A97C"
          strokeWidth="1.2"
          strokeDasharray={ghost ? '3 2' : undefined}
        />
        {/* Reflective Mirror Blade */}
        <line
          x1={isSlash ? 10 : 10}
          y1={isSlash ? 30 : 10}
          x2={isSlash ? 30 : 30}
          y2={isSlash ? 10 : 30}
          stroke="#78350F"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <line
          x1={isSlash ? 10 : 10}
          y1={isSlash ? 30 : 10}
          x2={isSlash ? 30 : 30}
          y2={isSlash ? 10 : 30}
          stroke="#FBBF24"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Corner studs */}
        <circle
          cx={isSlash ? 10 : 10}
          cy={isSlash ? 30 : 10}
          r="2.2"
          fill="#92400E"
        />
        <circle
          cx={isSlash ? 30 : 30}
          cy={isSlash ? 10 : 30}
          r="2.2"
          fill="#92400E"
        />
      </svg>
    );
  }

  if (type === 'splitter') {
    return (
      <svg viewBox="0 0 40 40" className="w-[82%] h-[82%]" aria-hidden="true">
        <polygon
          points="20,5 35,20 20,35 5,20"
          fill="#FEF3C7"
          fillOpacity="0.92"
          stroke="#B45309"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon
          points="20,11 29,20 20,29 11,20"
          fill="#F59E0B"
          fillOpacity="0.45"
          stroke="#D97706"
          strokeWidth="1.2"
        />
        <circle cx="20" cy="20" r="2.6" fill="#92400E" />
      </svg>
    );
  }

  // Rose Lens
  return (
    <svg viewBox="0 0 40 40" className="w-[82%] h-[82%]" aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="12"
        fill="#FFE4E6"
        fillOpacity="0.88"
        stroke="#BE123C"
        strokeWidth="2"
      />
      <circle
        cx="20"
        cy="20"
        r="7"
        fill="#FB7185"
        fillOpacity="0.45"
        stroke="#E11D48"
        strokeWidth="1.2"
      />
      <path
        d="M20 12 L23 20 L20 28 L17 20 Z"
        fill="#FFF1F2"
        stroke="#BE123C"
        strokeWidth="1"
      />
    </svg>
  );
};

const StarLanternSvg: React.FC<{
  requiredColor: 'gold' | 'rose' | 'any';
  satisfied: boolean;
}> = ({ requiredColor, satisfied }) => {
  const isRose = requiredColor === 'rose';

  if (isRose) {
    // 6-petal rose crystal geometry (distinct shape + hue for color-blind accessibility)
    return (
      <svg viewBox="0 0 40 40" className="w-[84%] h-[84%] relative z-20" aria-hidden="true">
        <circle
          cx="20"
          cy="20"
          r="14"
          fill={satisfied ? '#FFE4E6' : '#FAF3EC'}
          stroke={satisfied ? '#E11D48' : '#C98996'}
          strokeWidth="1.6"
        />
        <polygon
          points="20,7 24,15 32,14 26,20 32,26 24,25 20,33 16,25 8,26 14,20 8,14 16,15"
          fill={satisfied ? '#E11D48' : 'none'}
          stroke={satisfied ? '#9F1239' : '#BE123C'}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {satisfied && <circle cx="20" cy="20" r="3.2" fill="#FFF1F2" />}
      </svg>
    );
  }

  // 8-point golden star geometry
  return (
    <svg viewBox="0 0 40 40" className="w-[84%] h-[84%] relative z-20" aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="14"
        fill={satisfied ? '#FEF3C7' : '#FAF5EB'}
        stroke={satisfied ? '#D97706' : '#C5AE87'}
        strokeWidth="1.6"
      />
      <polygon
        points="20,6 23.2,14.8 32,12 26,19.5 33,24 23.5,24.5 20,34 16.5,24.5 7,24 14,19.5 8,12 16.8,14.8"
        fill={satisfied ? '#F59E0B' : 'none'}
        stroke={satisfied ? '#92400E' : '#B45309'}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {satisfied && <circle cx="20" cy="20" r="3" fill="#FFFBEB" />}
    </svg>
  );
};

const HaloSealSvg: React.FC<{
  requiredAxes: 1 | 2;
  hitAxes: ('H' | 'V')[];
  satisfied: boolean;
}> = ({ requiredAxes, hitAxes, satisfied }) => {
  const hasH = hitAxes.includes('H');
  const hasV = hitAxes.includes('V');

  return (
    <svg viewBox="0 0 40 40" className="w-[86%] h-[86%] relative z-20" aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="15"
        fill="none"
        stroke={satisfied ? '#15803D' : '#C3A87D'}
        strokeWidth="1.8"
        strokeDasharray={satisfied ? undefined : '4 2.5'}
      />
      {/* Axis indicator ticks */}
      <line
        x1="4"
        y1="20"
        x2="10"
        y2="20"
        stroke={hasH ? '#D97706' : '#D6C6AE'}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <line
        x1="30"
        y1="20"
        x2="36"
        y2="20"
        stroke={hasH ? '#D97706' : '#D6C6AE'}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {requiredAxes === 2 && (
        <>
          <line
            x1="20"
            y1="4"
            x2="20"
            y2="10"
            stroke={hasV ? '#D97706' : '#D6C6AE'}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <line
            x1="20"
            y1="30"
            x2="20"
            y2="36"
            stroke={hasV ? '#D97706' : '#D6C6AE'}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </>
      )}
      <circle
        cx="20"
        cy="20"
        r="8.5"
        fill={satisfied ? '#DCFCE7' : '#FDF8EE'}
        stroke={satisfied ? '#15803D' : '#C3A87D'}
        strokeWidth="1.2"
      />
      <text
        x="20"
        y="23.5"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
        fill={satisfied ? '#166534' : '#785B3A'}
      >
        {requiredAxes}×
      </text>
    </svg>
  );
};

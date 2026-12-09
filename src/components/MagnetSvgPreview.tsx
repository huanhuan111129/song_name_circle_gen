import React, { useEffect, useState } from 'react';
import {
  ArcSegment,
  estimateTextWidth,
  MagnetLayoutResult,
  MagnetPalette,
} from '../utils/magnetLayout';

interface MagnetSvgPreviewProps {
  layout: MagnetLayoutResult;
  palette: MagnetPalette;
  artist: string;
  subtitle: string;
  bottomLabel: string;
  autoFillRings?: boolean;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}

let measureCtx: CanvasRenderingContext2D | null = null;
function getMeasureContext(): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null;
  if (!measureCtx) {
    const c = document.createElement('canvas');
    measureCtx = c.getContext('2d');
  }
  return measureCtx;
}

function calibrateRingLetterSpacing(
  ring: ArcSegment,
  autoFillRings: boolean,
): number {
  const ctx = getMeasureContext();
  if (!ctx) return ring.letterSpacing;

  const arcDeg = Math.abs(ring.endAngleDeg - ring.startAngleDeg);
  const arcLen = (arcDeg * Math.PI * ring.radius) / 180;
  ctx.font = `${ring.fontWeight} ${ring.fontSize}px "Noto Sans SC", "Outfit", "Plus Jakarta Sans", sans-serif`;
  const naturalWidth = ctx.measureText(ring.text).width;
  const charCount = Math.max(1, [...ring.text].length - 1);

  if (ring.isHeader) {
    return ring.letterSpacing;
  }

  // Target 95.5% of the arc path so every character fits cleanly with balanced seam spacing
  const targetWidth = arcLen * 0.955;
  const delta = targetWidth - naturalWidth;
  if (delta < 0) {
    return Math.max(-0.5, delta / charCount);
  }
  if (!autoFillRings) {
    return ring.letterSpacing;
  }
  return Math.min(ring.fontSize * 0.42, Math.max(0.4, delta / charCount));
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

/**
 * Builds a clean two-segment circular SVG arc path so arcs up to 359° never suffer
 * SVG large-arc-flag ambiguity.
 */
export function describeCircularArc(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number,
  clockwise: boolean,
): string {
  const midDeg = (startDeg + endDeg) / 2;
  const p0 = polarToCartesian(cx, cy, r, startDeg);
  const p1 = polarToCartesian(cx, cy, r, midDeg);
  const p2 = polarToCartesian(cx, cy, r, endDeg);
  const sweep = clockwise ? 1 : 0;

  return `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
}

export function computeCenterArtistFontSize(artist: string): number {
  const w = estimateTextWidth(artist.trim() || '歌手名称', 60);
  const maxAllowed = 232;
  if (w <= maxAllowed) return 60;
  return Math.max(24, Math.floor(60 * (maxAllowed / w)));
}

export function computeCenterSubtitleFontSize(subtitle: string): number {
  const w = estimateTextWidth(subtitle.trim(), 24, 2.2);
  const maxAllowed = 228;
  if (w <= maxAllowed) return 24;
  return Math.max(14, Math.floor(24 * (maxAllowed / w)));
}

export const MagnetSvgPreview: React.FC<MagnetSvgPreviewProps> = ({
  layout,
  palette,
  artist,
  subtitle,
  bottomLabel,
  autoFillRings = true,
  svgRef,
}) => {
  const [, setFontsLoadedTick] = useState(0);

  useEffect(() => {
    let active = true;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontsLoadedTick((t) => t + 1);
      });
    }
    return () => {
      active = false;
    };
  }, []);

  const { viewBoxSize, center, discRadius, outerRingRadius, medallionOuterRadius } = layout;
  const cleanArtist = artist.trim() || '歌手名称';
  const cleanSubtitle = subtitle.trim();
  const cleanBottom = bottomLabel.trim() || 'MUSIC WORKS';

  const artistFontSize = computeCenterArtistFontSize(cleanArtist);
  const artistDisplayWidth = estimateTextWidth(cleanArtist, artistFontSize);
  const subtitleFontSize = computeCenterSubtitleFontSize(cleanSubtitle);

  const noteOffsetX = Math.min(132, artistDisplayWidth / 2 + 24);
  const artistY = cleanSubtitle ? center - 16 : center + 4;
  const subtitleY = center + 36;

  // Inner medallion ring opens at top (-109° to -71°) for the music note & 3 groove lines
  const innerMedallionR = 160;
  const innerMedallionArc = describeCircularArc(
    center,
    center,
    innerMedallionR,
    -70,
    250,
    true,
  );

  // Bottom tagline arc inside medallion
  const bottomArcR = 140;
  const bottomArcPath = describeCircularArc(center, center, bottomArcR, 165, 15, false);

  return (
    <svg
      ref={svgRef}
      data-testid="magnet-svg-preview"
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
      className="w-full h-full select-none"
      role="img"
      aria-label={`${cleanArtist} 圆形词云冰箱贴预览`}
    >
      <defs>
        {layout.rings.map((ring) => (
          <path
            key={`path-${ring.id}`}
            id={`arc-${ring.id}`}
            d={describeCircularArc(
              center,
              center,
              ring.radius,
              ring.startAngleDeg,
              ring.endAngleDeg,
              ring.clockwise,
            )}
            fill="none"
          />
        ))}
        <path id="arc-medallion-bottom" d={bottomArcPath} fill="none" />
        <radialGradient id="vinyl-sheen" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.045" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
        </radialGradient>
      </defs>

      {/* Outer physical magnet disc */}
      <circle
        cx={center}
        cy={center}
        r={discRadius}
        fill={palette.discBg}
        stroke={palette.discEdge}
        strokeWidth={2}
      />
      {/* Subtle satin sheen for physical vinyl realism */}
      <circle cx={center} cy={center} r={discRadius} fill="url(#vinyl-sheen)" />

      {/* Outer gold hairline rim */}
      <circle
        cx={center}
        cy={center}
        r={outerRingRadius}
        fill="none"
        stroke={palette.ringStroke}
        strokeWidth={2.2}
      />

      {/* Concentric Song Rings & Top Header */}
      {layout.rings.map((ring) => (
        <text
          key={ring.id}
          fill={ring.isHeader ? palette.inkPrimary : palette.inkMuted}
          fontSize={ring.fontSize}
          fontWeight={ring.fontWeight}
          letterSpacing={calibrateRingLetterSpacing(ring, autoFillRings)}
          fontFamily="'Noto Sans SC', 'Outfit', 'Plus Jakarta Sans', sans-serif"
          dominantBaseline="central"
        >
          <textPath
            href={`#arc-${ring.id}`}
            startOffset="50%"
            textAnchor="middle"
          >
            {ring.text}
          </textPath>
        </text>
      ))}

      {/* Center Medallion Outer Double Rings */}
      <circle
        cx={center}
        cy={center}
        r={medallionOuterRadius}
        fill="none"
        stroke={palette.ringStroke}
        strokeWidth={2.5}
      />
      <circle
        cx={center}
        cy={center}
        r={medallionOuterRadius - 9}
        fill="none"
        stroke={palette.ringStroke}
        strokeWidth={1.35}
      />

      {/* Inner medallion ring with 12-o'clock gap */}
      <path
        d={innerMedallionArc}
        fill="none"
        stroke={palette.ringStroke}
        strokeWidth={1.6}
      />

      {/* 3 parallel horizontal groove lines flanking the top double music note */}
      <g stroke={palette.ringStroke} strokeWidth={1.8} strokeLinecap="round">
        <line x1={center - 54} y1={center - 165} x2={center - 22} y2={center - 165} />
        <line x1={center - 58} y1={center - 159} x2={center - 22} y2={center - 159} />
        <line x1={center - 54} y1={center - 153} x2={center - 22} y2={center - 153} />

        <line x1={center + 22} y1={center - 165} x2={center + 54} y2={center - 165} />
        <line x1={center + 22} y1={center - 159} x2={center + 58} y2={center - 159} />
        <line x1={center + 22} y1={center - 153} x2={center + 54} y2={center - 153} />
      </g>

      {/* Top double eighth note icon */}
      <g transform={`translate(${center - 12}, ${center - 171})`} fill={palette.inkPrimary}>
        <path d="M9 3v12.55A3.5 3.5 0 1 1 7 12.2V6.3l11-2.6v9.85a3.5 3.5 0 1 1-2-3.15V6.6L9 8.25V3z" />
      </g>

      {/* Center Artist Name */}
      <text
        x={center}
        y={artistY}
        fill={palette.inkPrimary}
        fontSize={artistFontSize}
        fontWeight={800}
        fontFamily="'Noto Sans SC', 'Outfit', sans-serif"
        textAnchor="middle"
        dominantBaseline="central"
      >
        {cleanArtist}
      </text>

      {/* Flanking single eighth notes beside artist name */}
      <text
        x={center - noteOffsetX}
        y={artistY + 4}
        fill={palette.inkPrimary}
        fontSize={22}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        transform={`rotate(-12 ${center - noteOffsetX} ${artistY + 4})`}
      >
        ♪
      </text>
      <text
        x={center + noteOffsetX}
        y={artistY + 4}
        fill={palette.inkPrimary}
        fontSize={22}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        transform={`rotate(12 ${center + noteOffsetX} ${artistY + 4})`}
      >
        ♪
      </text>

      {/* Center English / Subtitle */}
      {cleanSubtitle && (
        <text
          x={center}
          y={subtitleY}
          fill={palette.inkPrimary}
          fontSize={subtitleFontSize}
          fontWeight={700}
          letterSpacing={2.2}
          fontFamily="'Outfit', 'Noto Sans SC', sans-serif"
          textAnchor="middle"
          dominantBaseline="central"
        >
          {cleanSubtitle.toUpperCase()}
        </text>
      )}

      {/* Bottom curved tagline inside medallion */}
      <text
        fill={palette.inkMuted}
        fontSize={18.5}
        fontWeight={600}
        letterSpacing={2.8}
        fontFamily="'Outfit', 'Noto Sans SC', sans-serif"
        dominantBaseline="central"
      >
        <textPath
          href="#arc-medallion-bottom"
          startOffset="50%"
          textAnchor="middle"
        >
          {`★   ${cleanBottom.toUpperCase()}   ★`}
        </textPath>
      </text>
    </svg>
  );
};

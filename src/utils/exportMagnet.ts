import {
  ArcSegment,
  MagnetLayoutResult,
  MagnetPalette,
} from './magnetLayout';
import {
  computeCenterArtistFontSize,
  computeCenterSubtitleFontSize,
} from '../components/MagnetSvgPreview';

export interface ExportPngOptions {
  layout: MagnetLayoutResult;
  palette: MagnetPalette;
  artist: string;
  subtitle: string;
  bottomLabel: string;
  includeKraftBackdrop: boolean;
  resolution?: number;
}

/**
 * Draws curved text character-by-character directly onto a 2D canvas using
 * actual measured glyph widths from the browser's loaded Google Fonts.
 * This guarantees 100% font fidelity in downloaded PNGs without SVG-image font stripping.
 */
function drawArcTextOnCanvas(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  segment: ArcSegment,
  color: string,
  scale: number,
) {
  const chars = [...segment.text];
  if (chars.length === 0) return;

  const r = segment.radius * scale;
  const fontSize = segment.fontSize * scale;
  const spacing = segment.letterSpacing * scale;
  const fontFamily = `"Noto Sans SC", "Outfit", "Plus Jakarta Sans", sans-serif`;

  ctx.save();
  ctx.fillStyle = color;
  ctx.font = `${segment.fontWeight} ${fontSize}px ${fontFamily}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalWidth =
    widths.reduce((acc, w) => acc + w, 0) + spacing * Math.max(0, chars.length - 1);

  const midAngleRad = (((segment.startAngleDeg + segment.endAngleDeg) / 2) * Math.PI) / 180;
  const totalAngularSpan = totalWidth / r;

  if (segment.clockwise) {
    let currentAngle = midAngleRad - totalAngularSpan / 2;
    for (let i = 0; i < chars.length; i += 1) {
      const charHalfAngle = widths[i] / 2 / r;
      const angle = currentAngle + charHalfAngle;
      ctx.save();
      ctx.translate(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
      ctx.rotate(angle + Math.PI / 2);
      ctx.fillText(chars[i], 0, 0);
      ctx.restore();
      currentAngle += (widths[i] + spacing) / r;
    }
  } else {
    // Counter-clockwise upright bottom arc (reading left-to-right)
    let currentAngle = midAngleRad + totalAngularSpan / 2;
    for (let i = 0; i < chars.length; i += 1) {
      const charHalfAngle = widths[i] / 2 / r;
      const angle = currentAngle - charHalfAngle;
      ctx.save();
      ctx.translate(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
      ctx.rotate(angle - Math.PI / 2);
      ctx.fillText(chars[i], 0, 0);
      ctx.restore();
      currentAngle -= (widths[i] + spacing) / r;
    }
  }

  ctx.restore();
}

export async function exportMagnetAsPng(options: ExportPngOptions): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const size = options.resolution ?? 2400;
  const scale = size / options.layout.viewBoxSize;
  const cx = options.layout.center * scale;
  const cy = options.layout.center * scale;

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Unable to acquire 2D canvas context');

  const { palette, layout } = options;

  // Optional warm kraft background
  if (options.includeKraftBackdrop) {
    ctx.fillStyle = '#B4926C';
    ctx.fillRect(0, 0, size, size);

    const grad = ctx.createRadialGradient(
      size * 0.3,
      size * 0.25,
      size * 0.05,
      size * 0.5,
      size * 0.5,
      size * 0.75,
    );
    grad.addColorStop(0, 'rgba(235, 214, 184, 0.28)');
    grad.addColorStop(1, 'rgba(92, 65, 38, 0.24)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle soft drop shadow under the magnet
    ctx.save();
    ctx.shadowColor = 'rgba(24, 18, 12, 0.42)';
    ctx.shadowBlur = 42 * scale;
    ctx.shadowOffsetY = 16 * scale;
    ctx.beginPath();
    ctx.arc(cx, cy, layout.discRadius * scale, 0, Math.PI * 2);
    ctx.fillStyle = palette.discBg;
    ctx.fill();
    ctx.restore();
  }

  // Main disc body
  ctx.beginPath();
  ctx.arc(cx, cy, layout.discRadius * scale, 0, Math.PI * 2);
  ctx.fillStyle = palette.discBg;
  ctx.fill();
  ctx.lineWidth = 2 * scale;
  ctx.strokeStyle = palette.discEdge;
  ctx.stroke();

  // Subtle satin radial sheen
  const sheen = ctx.createRadialGradient(
    size * 0.35,
    size * 0.28,
    0,
    size * 0.35,
    size * 0.28,
    size * 0.7,
  );
  sheen.addColorStop(0, 'rgba(255,255,255,0.045)');
  sheen.addColorStop(0.55, 'rgba(255,255,255,0)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.16)');
  ctx.beginPath();
  ctx.arc(cx, cy, layout.discRadius * scale, 0, Math.PI * 2);
  ctx.fillStyle = sheen;
  ctx.fill();

  // Outer gold rim
  ctx.beginPath();
  ctx.arc(cx, cy, layout.outerRingRadius * scale, 0, Math.PI * 2);
  ctx.lineWidth = 2.2 * scale;
  ctx.strokeStyle = palette.ringStroke;
  ctx.stroke();

  // Concentric text rings
  for (const ring of layout.rings) {
    drawArcTextOnCanvas(
      ctx,
      cx,
      cy,
      ring,
      ring.isHeader ? palette.inkPrimary : palette.inkMuted,
      scale,
    );
  }

  // Center medallion double rings
  ctx.beginPath();
  ctx.arc(cx, cy, layout.medallionOuterRadius * scale, 0, Math.PI * 2);
  ctx.lineWidth = 2.5 * scale;
  ctx.strokeStyle = palette.ringStroke;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, (layout.medallionOuterRadius - 9) * scale, 0, Math.PI * 2);
  ctx.lineWidth = 1.35 * scale;
  ctx.strokeStyle = palette.ringStroke;
  ctx.stroke();

  // Inner medallion ring with gap at top
  ctx.beginPath();
  ctx.arc(
    cx,
    cy,
    160 * scale,
    (-70 * Math.PI) / 180,
    (250 * Math.PI) / 180,
    false,
  );
  ctx.lineWidth = 1.6 * scale;
  ctx.strokeStyle = palette.ringStroke;
  ctx.stroke();

  // 3 parallel groove lines flanking the top music note
  ctx.save();
  ctx.strokeStyle = palette.ringStroke;
  ctx.lineWidth = 1.8 * scale;
  ctx.lineCap = 'round';
  const yOffsets = [-165, -159, -153];
  yOffsets.forEach((yo, idx) => {
    const outerX = idx === 1 ? 58 : 54;
    ctx.beginPath();
    ctx.moveTo(cx - outerX * scale, cy + yo * scale);
    ctx.lineTo(cx - 22 * scale, cy + yo * scale);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + 22 * scale, cy + yo * scale);
    ctx.lineTo(cx + outerX * scale, cy + yo * scale);
    ctx.stroke();
  });
  ctx.restore();

  // Top double note icon
  ctx.save();
  ctx.translate(cx - 12 * scale, cy - 171 * scale);
  ctx.scale(scale, scale);
  ctx.fillStyle = palette.inkPrimary;
  const notePath = new Path2D(
    'M9 3v12.55A3.5 3.5 0 1 1 7 12.2V6.3l11-2.6v9.85a3.5 3.5 0 1 1-2-3.15V6.6L9 8.25V3z',
  );
  ctx.fill(notePath);
  ctx.restore();

  // Center artist text & subtitle
  const cleanArtist = options.artist.trim() || '歌手名称';
  const cleanSubtitle = options.subtitle.trim();
  const cleanBottom = options.bottomLabel.trim() || 'MUSIC WORKS';

  const artistFontSize = computeCenterArtistFontSize(cleanArtist);
  const subtitleFontSize = computeCenterSubtitleFontSize(cleanSubtitle);
  const artistY = (cleanSubtitle ? layout.center - 16 : layout.center + 4) * scale;
  const subtitleY = (layout.center + 36) * scale;

  ctx.save();
  ctx.fillStyle = palette.inkPrimary;
  ctx.font = `800 ${artistFontSize * scale}px "Noto Sans SC", "Outfit", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(cleanArtist, cx, artistY);

  const measuredArtistW = ctx.measureText(cleanArtist).width;
  const noteOffset = Math.min(132 * scale, measuredArtistW / 2 + 24 * scale);

  ctx.font = `700 ${22 * scale}px "Noto Sans SC", sans-serif`;
  ctx.save();
  ctx.translate(cx - noteOffset, artistY + 4 * scale);
  ctx.rotate((-12 * Math.PI) / 180);
  ctx.fillText('♪', 0, 0);
  ctx.restore();

  ctx.save();
  ctx.translate(cx + noteOffset, artistY + 4 * scale);
  ctx.rotate((12 * Math.PI) / 180);
  ctx.fillText('♪', 0, 0);
  ctx.restore();

  if (cleanSubtitle) {
    ctx.font = `700 ${subtitleFontSize * scale}px "Outfit", "Noto Sans SC", sans-serif`;
    // Canvas doesn't have letterSpacing on all browsers, use manual char spacing if needed
    const subChars = [...cleanSubtitle.toUpperCase()];
    const subTracking = 2.2 * scale;
    const subWidths = subChars.map((c) => ctx.measureText(c).width);
    const totalSubW =
      subWidths.reduce((a, b) => a + b, 0) +
      subTracking * Math.max(0, subChars.length - 1);
    let sx = cx - totalSubW / 2;
    for (let i = 0; i < subChars.length; i += 1) {
      ctx.fillText(subChars[i], sx + subWidths[i] / 2, subtitleY);
      sx += subWidths[i] + subTracking;
    }
  }
  ctx.restore();

  // Bottom curved label
  drawArcTextOnCanvas(
    ctx,
    cx,
    cy,
    {
      id: 'medallion-bottom',
      text: `★   ${cleanBottom.toUpperCase()}   ★`,
      radius: 140,
      fontSize: 18.5,
      fontWeight: 600,
      letterSpacing: 2.8,
      startAngleDeg: 165,
      endAngleDeg: 15,
      clockwise: false,
    },
    palette.inkMuted,
    scale,
  );

  // Trigger download
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/png'),
  );
  if (!blob) throw new Error('Failed to encode PNG');

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${cleanArtist}-词云冰箱贴.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportMagnetAsSvg(
  svgElement: SVGSVGElement | null,
  artist: string,
): void {
  if (!svgElement) return;
  const serializer = new XMLSerializer();
  const rawSvg = serializer.serializeToString(svgElement);
  const svgBlob = new Blob(
    [`<?xml version="1.0" encoding="UTF-8"?>\n${rawSvg}`],
    { type: 'image/svg+xml;charset=utf-8' },
  );
  const url = URL.createObjectURL(svgBlob);
  const cleanArtist = artist.trim() || '歌手';
  const link = document.createElement('a');
  link.href = url;
  link.download = `${cleanArtist}-词云冰箱贴.svg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

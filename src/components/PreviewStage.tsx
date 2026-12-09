import React from 'react';
import { Download, FileCode2 } from 'lucide-react';
import {
  MagnetLayoutResult,
  MagnetPalette,
  PreviewBackdrop,
} from '../utils/magnetLayout';
import { MagnetSvgPreview } from './MagnetSvgPreview';

interface PreviewStageProps {
  layout: MagnetLayoutResult;
  palette: MagnetPalette;
  artist: string;
  subtitle: string;
  bottomLabel: string;
  backdrop: PreviewBackdrop;
  onBackdropChange: (backdrop: PreviewBackdrop) => void;
  includeKraftInPng: boolean;
  onIncludeKraftInPngChange: (include: boolean) => void;
  onExportPng: () => void;
  onExportSvg: () => void;
  isExporting: boolean;
  autoFillRings: boolean;
  svgRef: React.RefObject<SVGSVGElement | null>;
}

export const PreviewStage: React.FC<PreviewStageProps> = ({
  layout,
  palette,
  artist,
  subtitle,
  bottomLabel,
  backdrop,
  onBackdropChange,
  includeKraftInPng,
  onIncludeKraftInPngChange,
  onExportPng,
  onExportSvg,
  isExporting,
  autoFillRings,
  svgRef,
}) => {
  const backdropClass =
    backdrop === 'kraft'
      ? 'kraft-backdrop'
      : backdrop === 'white'
        ? 'bg-white'
        : 'checker-backdrop';

  return (
    <section
      aria-label="圆形词云冰箱贴实时预览舞台"
      className="flex-1 flex flex-col min-w-0 bg-[#F5F4F0]"
    >
      {/* Stage Toolbar */}
      <div className="px-6 py-3.5 border-b border-stone-200 bg-white/80 backdrop-blur-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-stone-500 whitespace-nowrap shrink-0">
            预览底板
          </span>
          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg">
            {([
              { id: 'kraft' as PreviewBackdrop, label: '牛皮纸实拍' },
              { id: 'white' as PreviewBackdrop, label: '纯白底图' },
              { id: 'transparent' as PreviewBackdrop, label: '透明镂空' },
            ]).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onBackdropChange(item.id)}
                aria-pressed={backdrop === item.id}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  backdrop === item.id
                    ? 'bg-white text-zinc-900 shadow-xs'
                    : 'text-stone-600 hover:text-zinc-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 text-xs text-stone-700 cursor-pointer select-none whitespace-nowrap">
            <input
              type="checkbox"
              checked={includeKraftInPng}
              onChange={(e) => onIncludeKraftInPngChange(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-stone-300 accent-zinc-900 cursor-pointer"
            />
            PNG 含牛皮纸底图
          </label>

          <button
            type="button"
            onClick={onExportSvg}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-800 bg-white border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileCode2 className="w-3.5 h-3.5" />
            导出矢量 SVG
          </button>

          <button
            type="button"
            onClick={onExportPng}
            disabled={isExporting}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            {isExporting ? '正在导出...' : '下载高清 PNG'}
          </button>
        </div>
      </div>

      {/* Main Circular Magnet Stage */}
      <div
        className={`flex-1 flex flex-col items-center justify-center p-6 sm:p-10 transition-colors ${backdropClass}`}
      >
        <div
          className={`w-full max-w-[540px] lg:max-w-[580px] aspect-square transition-transform duration-200 ${
            backdrop === 'transparent'
              ? ''
              : 'drop-shadow-[0_22px_36px_rgba(24,18,12,0.34)]'
          }`}
        >
          <MagnetSvgPreview
            layout={layout}
            palette={palette}
            artist={artist}
            subtitle={subtitle}
            bottomLabel={bottomLabel}
            autoFillRings={autoFillRings}
            svgRef={svgRef}
          />
        </div>

        <p
          className={`mt-6 text-xs font-mono-tabular text-center ${
            backdrop === 'kraft' ? 'text-stone-900/75' : 'text-stone-500'
          }`}
        >
          {artist.trim() || '歌手名称'} · 推荐打印尺寸 75mm / 100mm 圆形冰箱贴 · 导出分辨率 2400 × 2400 px
        </p>
      </div>
    </section>
  );
};

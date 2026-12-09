import React from 'react';
import { RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import {
  MAGNET_PALETTES,
  MagnetLayoutResult,
  MagnetPalette,
  OrientationMode,
  RingDensity,
} from '../utils/magnetLayout';

export type InputMode = 'unified' | 'structured';

interface EditorPanelProps {
  inputMode: InputMode;
  onInputModeChange: (mode: InputMode) => void;
  unifiedText: string;
  onUnifiedTextChange: (value: string) => void;
  artist: string;
  onArtistChange: (value: string) => void;
  subtitle: string;
  onSubtitleChange: (value: string) => void;
  bottomLabel: string;
  onBottomLabelChange: (value: string) => void;
  songsText: string;
  onSongsTextChange: (value: string) => void;
  onDeduplicateSongs: () => void;
  onClearSongs: () => void;
  onRestoreExample: () => void;
  palette: MagnetPalette;
  onPaletteChange: (palette: MagnetPalette) => void;
  ringDensity: RingDensity;
  onRingDensityChange: (density: RingDensity) => void;
  orientation: OrientationMode;
  onOrientationChange: (orientation: OrientationMode) => void;
  autoFillRings: boolean;
  onAutoFillRingsChange: (enabled: boolean) => void;
  fontScale: number;
  onFontScaleChange: (scale: number) => void;
  layout: MagnetLayoutResult;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({
  inputMode,
  onInputModeChange,
  unifiedText,
  onUnifiedTextChange,
  artist,
  onArtistChange,
  subtitle,
  onSubtitleChange,
  bottomLabel,
  onBottomLabelChange,
  songsText,
  onSongsTextChange,
  onDeduplicateSongs,
  onClearSongs,
  onRestoreExample,
  palette,
  onPaletteChange,
  ringDensity,
  onRingDensityChange,
  orientation,
  onOrientationChange,
  autoFillRings,
  onAutoFillRingsChange,
  fontScale,
  onFontScaleChange,
  layout,
}) => {
  const missingSongs = layout.uniqueSongsTotal === 0;
  const overflowCount = Math.max(
    0,
    layout.uniqueSongsTotal - layout.uniqueSongsShown,
  );

  return (
    <aside
      aria-label="词云内容与版式设置"
      className="w-full lg:w-[440px] xl:w-[468px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-stone-200 flex flex-col"
    >
      {/* Section 1: Input Mode & Song Input */}
      <div className="p-5 space-y-4 border-b border-stone-200">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-zinc-900">
            歌手与歌名输入
          </h2>
          <div
            role="tablist"
            aria-label="输入方式切换"
            className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={inputMode === 'unified'}
              onClick={() => onInputModeChange('unified')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                inputMode === 'unified'
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-stone-600 hover:text-zinc-900'
              }`}
            >
              极简格式输入
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={inputMode === 'structured'}
              onClick={() => onInputModeChange('structured')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                inputMode === 'structured'
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-stone-600 hover:text-zinc-900'
              }`}
            >
              分栏精细编辑
            </button>
          </div>
        </div>

        {inputMode === 'unified' ? (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="unified-magnet-input"
                className="text-xs font-medium text-stone-600"
              >
                第 1 行填歌手名称（可用 · 分隔英文名），第 2 行起每行一个歌名
              </label>
            </div>
            <textarea
              id="unified-magnet-input"
              value={unifiedText}
              onChange={(e) => onUnifiedTextChange(e.target.value)}
              rows={8}
              spellCheck={false}
              placeholder={'薛之谦 · JOKER XUE\n演员\n丑八怪\n天外来物\n认真的雪'}
              className="w-full rounded-lg border border-stone-300 bg-stone-50/50 px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 placeholder:text-stone-400 focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10 resize-y"
            />
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label
                  htmlFor="artist-name-input"
                  className="block text-xs font-medium text-stone-600"
                >
                  歌手名称
                </label>
                <input
                  id="artist-name-input"
                  type="text"
                  value={artist}
                  onChange={(e) => onArtistChange(e.target.value)}
                  placeholder="例如：薛之谦"
                  className="w-full rounded-lg border border-stone-300 bg-stone-50/50 px-3 py-1.5 text-sm text-zinc-900 placeholder:text-stone-400 focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="artist-subtitle-input"
                  className="block text-xs font-medium text-stone-600"
                >
                  英文 / 副标题（选填）
                </label>
                <input
                  id="artist-subtitle-input"
                  type="text"
                  value={subtitle}
                  onChange={(e) => onSubtitleChange(e.target.value)}
                  placeholder="例如：JOKER XUE"
                  className="w-full rounded-lg border border-stone-300 bg-stone-50/50 px-3 py-1.5 text-sm text-zinc-900 placeholder:text-stone-400 focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="bottom-label-input"
                className="block text-xs font-medium text-stone-600"
              >
                内圈底部铭文
              </label>
              <input
                id="bottom-label-input"
                type="text"
                value={bottomLabel}
                onChange={(e) => onBottomLabelChange(e.target.value)}
                placeholder="MUSIC WORKS"
                className="w-full rounded-lg border border-stone-300 bg-stone-50/50 px-3 py-1.5 text-sm text-zinc-900 placeholder:text-stone-400 focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="songs-lines-input"
                className="block text-xs font-medium text-stone-600"
              >
                歌名列表（一行一个歌名）
              </label>
              <textarea
                id="songs-lines-input"
                value={songsText}
                onChange={(e) => onSongsTextChange(e.target.value)}
                rows={5}
                spellCheck={false}
                placeholder={'演员\n丑八怪\n天外来物\n认真的雪'}
                className="w-full rounded-lg border border-stone-300 bg-stone-50/50 px-3.5 py-2 text-sm leading-relaxed text-zinc-900 placeholder:text-stone-400 focus:border-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10 resize-y"
              />
            </div>
          </div>
        )}

        {/* Action row & live unboxed metadata */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-stone-500 font-mono-tabular">
            <span>{layout.uniqueSongsTotal} 首输入</span>
            <span aria-hidden="true">·</span>
            <span>已排入 {layout.uniqueSongsShown} 首</span>
            <span aria-hidden="true">·</span>
            <span>{layout.ringCount} 圈环绕</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onDeduplicateSongs}
              disabled={missingSongs}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-stone-700 hover:text-zinc-900 hover:bg-stone-100 rounded-md transition-colors disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              去重整理
            </button>
            <button
              type="button"
              onClick={onClearSongs}
              disabled={missingSongs && !artist.trim()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-stone-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              清空
            </button>
          </div>
        </div>

        {missingSongs && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-900"
          >
            <span>请输入至少一首歌曲名称，每行一首。</span>
            <button
              type="button"
              onClick={onRestoreExample}
              className="inline-flex items-center gap-1 font-semibold text-amber-950 underline underline-offset-2 hover:text-amber-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              恢复示例
            </button>
          </div>
        )}

        {overflowCount > 0 && (
          <div
            role="status"
            className="rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs text-stone-700"
          >
            当前共有 {overflowCount} 首歌曲超出圆环容量，建议切换为「6 圈 · 密集」或调小文字比例。
          </div>
        )}
      </div>

      {/* Section 2: Material Palette & Layout Settings */}
      <div className="p-5 space-y-4">
        {/* Color Palette */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-900">
              材质配色
            </span>
            <span className="text-xs text-stone-500">{palette.name}</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {MAGNET_PALETTES.map((item) => {
              const active = item.id === palette.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onPaletteChange(item)}
                  aria-label={`配色方案：${item.name}`}
                  aria-pressed={active}
                  className={`group flex flex-col items-center gap-1 rounded-lg border py-2 px-1 transition-colors cursor-pointer ${
                    active
                      ? 'border-zinc-900 bg-stone-50'
                      : 'border-stone-200 hover:border-stone-300 bg-white'
                  }`}
                >
                  <span
                    className="w-6 h-6 rounded-full border border-black/15 flex items-center justify-center shadow-xs"
                    style={{ backgroundColor: item.discBg }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: item.inkPrimary }}
                    />
                  </span>
                  <span className="text-[11px] font-medium text-stone-700 whitespace-nowrap">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Ring Density */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-zinc-900">
            圆环圈数密度
          </span>
          <div className="grid grid-cols-3 gap-1 p-1 bg-stone-100 rounded-lg">
            {([
              { value: 3 as RingDensity, label: '4 圈 · 舒朗' },
              { value: 4 as RingDensity, label: '5 圈 · 经典' },
              { value: 5 as RingDensity, label: '6 圈 · 密集' },
            ]).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onRingDensityChange(opt.value)}
                aria-pressed={ringDensity === opt.value}
                className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  ringDensity === opt.value
                    ? 'bg-white text-zinc-900 shadow-xs'
                    : 'text-stone-600 hover:text-zinc-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Orientation Mode */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-zinc-900">
            文字环绕方向
          </span>
          <div className="grid grid-cols-2 gap-1 p-1 bg-stone-100 rounded-lg">
            <button
              type="button"
              onClick={() => onOrientationChange('vinyl')}
              aria-pressed={orientation === 'vinyl'}
              className={`py-1.5 px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                orientation === 'vinyl'
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-stone-600 hover:text-zinc-900'
              }`}
            >
              经典唱片全圆环绕
            </button>
            <button
              type="button"
              onClick={() => onOrientationChange('upright-bottom')}
              aria-pressed={orientation === 'upright-bottom'}
              className={`py-1.5 px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                orientation === 'upright-bottom'
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-stone-600 hover:text-zinc-900'
              }`}
            >
              底部文字正向易读
            </button>
          </div>
        </div>

        {/* Font Scale & Auto-Fill */}
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="font-scale-range"
                className="text-xs font-semibold text-zinc-900"
              >
                歌名字号比例
              </label>
              <span className="text-xs text-stone-600 font-mono-tabular">
                {Math.round(fontScale * 100)}%
              </span>
            </div>
            <input
              id="font-scale-range"
              type="range"
              min={0.85}
              max={1.15}
              step={0.05}
              value={fontScale}
              onChange={(e) => onFontScaleChange(Number(e.target.value))}
              className="w-full accent-zinc-900 cursor-pointer"
            />
          </div>

          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={autoFillRings}
              onChange={(e) => onAutoFillRingsChange(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-stone-300 accent-zinc-900 cursor-pointer"
            />
            <span className="text-xs leading-relaxed text-stone-700">
              <span className="font-medium text-zinc-900 block">
                歌名不足时自动循环填满圆环
              </span>
              保持黑胶唱片同心圆的饱满排布，关闭则每首歌仅展示一次。
            </span>
          </label>
        </div>
      </div>
    </aside>
  );
};

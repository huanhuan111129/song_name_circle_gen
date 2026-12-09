/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { EditorPanel, InputMode } from './components/EditorPanel';
import { PreviewStage } from './components/PreviewStage';
import {
  ARTIST_PRESETS,
  ArtistPreset,
  buildMagnetLayout,
  formatArtistAndSongsText,
  MAGNET_PALETTES,
  MagnetPalette,
  normalizeSongLines,
  OrientationMode,
  parseArtistAndSongsInput,
  PreviewBackdrop,
  RingDensity,
} from './utils/magnetLayout';
import { exportMagnetAsPng, exportMagnetAsSvg } from './utils/exportMagnet';

const STORAGE_KEY = 'vinyl-magnet-studio-draft-v1';

interface SavedDraft {
  artist: string;
  subtitle: string;
  bottomLabel: string;
  songsText: string;
  paletteId: string;
  ringDensity: RingDensity;
  orientation: OrientationMode;
  autoFillRings: boolean;
  fontScale: number;
  backdrop: PreviewBackdrop;
  includeKraftInPng: boolean;
  inputMode: InputMode;
}

function loadInitialDraft(): SavedDraft {
  const defaultPreset = ARTIST_PRESETS[0];
  const fallback: SavedDraft = {
    artist: defaultPreset.artist,
    subtitle: defaultPreset.subtitle,
    bottomLabel: defaultPreset.bottomLabel,
    songsText: defaultPreset.songs.join('\n'),
    paletteId: MAGNET_PALETTES[0].id,
    ringDensity: 4,
    orientation: 'vinyl',
    autoFillRings: true,
    fontScale: 1,
    backdrop: 'kraft',
    includeKraftInPng: false,
    inputMode: 'unified',
  };

  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SavedDraft>;
    return {
      ...fallback,
      ...parsed,
    };
  } catch {
    return fallback;
  }
}

export default function App() {
  const initial = useMemo(() => loadInitialDraft(), []);

  const [inputMode, setInputMode] = useState<InputMode>(initial.inputMode);
  const [artist, setArtist] = useState<string>(initial.artist);
  const [subtitle, setSubtitle] = useState<string>(initial.subtitle);
  const [bottomLabel, setBottomLabel] = useState<string>(initial.bottomLabel);
  const [songsText, setSongsText] = useState<string>(initial.songsText);
  const [unifiedText, setUnifiedText] = useState<string>(() =>
    formatArtistAndSongsText(
      initial.artist,
      initial.subtitle,
      normalizeSongLines(initial.songsText),
    ),
  );

  const [palette, setPalette] = useState<MagnetPalette>(
    () =>
      MAGNET_PALETTES.find((p) => p.id === initial.paletteId) ??
      MAGNET_PALETTES[0],
  );
  const [ringDensity, setRingDensity] = useState<RingDensity>(initial.ringDensity);
  const [orientation, setOrientation] = useState<OrientationMode>(
    initial.orientation,
  );
  const [autoFillRings, setAutoFillRings] = useState<boolean>(
    initial.autoFillRings,
  );
  const [fontScale, setFontScale] = useState<number>(initial.fontScale);
  const [backdrop, setBackdrop] = useState<PreviewBackdrop>(initial.backdrop);
  const [includeKraftInPng, setIncludeKraftInPng] = useState<boolean>(
    initial.includeKraftInPng,
  );
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const songs = useMemo(() => normalizeSongLines(songsText), [songsText]);

  const layout = useMemo(
    () =>
      buildMagnetLayout({
        artist,
        subtitle,
        bottomLabel,
        songs,
        ringDensity,
        orientation,
        autoFillRings,
        fontScale,
      }),
    [
      artist,
      subtitle,
      bottomLabel,
      songs,
      ringDensity,
      orientation,
      autoFillRings,
      fontScale,
    ],
  );

  // Persist user draft locally
  useEffect(() => {
    try {
      const draft: SavedDraft = {
        artist,
        subtitle,
        bottomLabel,
        songsText,
        paletteId: palette.id,
        ringDensity,
        orientation,
        autoFillRings,
        fontScale,
        backdrop,
        includeKraftInPng,
        inputMode,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    artist,
    subtitle,
    bottomLabel,
    songsText,
    palette.id,
    ringDensity,
    orientation,
    autoFillRings,
    fontScale,
    backdrop,
    includeKraftInPng,
    inputMode,
  ]);

  const handleUnifiedTextChange = (nextText: string) => {
    setUnifiedText(nextText);
    const parsed = parseArtistAndSongsInput(nextText);
    setArtist(parsed.artist);
    setSubtitle(parsed.subtitle);
    setSongsText(parsed.songs.join('\n'));
  };

  const handleInputModeChange = (mode: InputMode) => {
    if (mode === 'unified') {
      setUnifiedText(formatArtistAndSongsText(artist, subtitle, songs));
    }
    setInputMode(mode);
  };

  const syncUnifiedFromStructured = (
    nextArtist: string,
    nextSubtitle: string,
    nextSongsText: string,
  ) => {
    setUnifiedText(
      formatArtistAndSongsText(
        nextArtist,
        nextSubtitle,
        normalizeSongLines(nextSongsText),
      ),
    );
  };

  const handleArtistChange = (val: string) => {
    setArtist(val);
    syncUnifiedFromStructured(val, subtitle, songsText);
  };

  const handleSubtitleChange = (val: string) => {
    setSubtitle(val);
    syncUnifiedFromStructured(artist, val, songsText);
  };

  const handleSongsTextChange = (val: string) => {
    setSongsText(val);
    syncUnifiedFromStructured(artist, subtitle, val);
  };

  const handleDeduplicateSongs = () => {
    const unique: string[] = [];
    const seen = new Set<string>();
    for (const s of songs) {
      const key = s.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(s);
      }
    }
    const nextSongsText = unique.join('\n');
    setSongsText(nextSongsText);
    syncUnifiedFromStructured(artist, subtitle, nextSongsText);
  };

  const handleClearSongs = () => {
    setSongsText('');
    setUnifiedText(formatArtistAndSongsText(artist, subtitle, []));
  };

  const applyPreset = (preset: ArtistPreset) => {
    const nextSongs = preset.songs.join('\n');
    setArtist(preset.artist);
    setSubtitle(preset.subtitle);
    setBottomLabel(preset.bottomLabel);
    setSongsText(nextSongs);
    setUnifiedText(
      formatArtistAndSongsText(preset.artist, preset.subtitle, preset.songs),
    );
  };

  const handleExportPng = async () => {
    setIsExporting(true);
    try {
      await exportMagnetAsPng({
        layout,
        palette,
        artist,
        subtitle,
        bottomLabel,
        includeKraftBackdrop: includeKraftInPng,
        resolution: 2400,
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportSvg = () => {
    exportMagnetAsSvg(svgRef.current, artist);
  };

  const activePresetId = ARTIST_PRESETS.find(
    (p) => p.artist === artist.trim(),
  )?.id;

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F4F0] text-zinc-900">
      {/* 3-Zone Top Bar Contract */}
      <header className="h-14 px-6 bg-white border-b border-stone-200 flex items-center justify-between gap-8 shrink-0">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="text-base font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0"
        >
          唱片词云冰箱贴工坊
        </a>

        {/* Zone 2: Preset artist quick-load links */}
        <nav
          aria-label="歌手示例模板"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {ARTIST_PRESETS.map((preset) => {
            const isActive = preset.id === activePresetId;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  isActive
                    ? 'border-zinc-900 text-zinc-900 font-semibold'
                    : 'border-transparent text-stone-500 hover:text-zinc-900'
                }`}
              >
                {preset.artist}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handleExportPng}
            disabled={isExporting}
            className="px-4 py-2 text-xs font-semibold text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isExporting ? '正在导出...' : '导出高清图片'}
          </button>
        </div>
      </header>

      {/* Mobile quick preset strip */}
      <div className="flex md:hidden items-center gap-4 px-6 py-2.5 bg-white border-b border-stone-200 overflow-x-auto">
        <span className="text-xs text-stone-500 whitespace-nowrap shrink-0">
          快速示例
        </span>
        {ARTIST_PRESETS.map((preset) => {
          const isActive = preset.id === activePresetId;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`text-xs font-medium whitespace-nowrap shrink-0 py-0.5 border-b-2 cursor-pointer ${
                isActive
                  ? 'border-zinc-900 text-zinc-900 font-semibold'
                  : 'border-transparent text-stone-500'
              }`}
            >
              {preset.artist}
            </button>
          );
        })}
      </div>

      {/* Main Two-Column Studio */}
      <main className="flex-1 flex flex-col-reverse lg:flex-row min-h-0">
        <EditorPanel
          inputMode={inputMode}
          onInputModeChange={handleInputModeChange}
          unifiedText={unifiedText}
          onUnifiedTextChange={handleUnifiedTextChange}
          artist={artist}
          onArtistChange={handleArtistChange}
          subtitle={subtitle}
          onSubtitleChange={handleSubtitleChange}
          bottomLabel={bottomLabel}
          onBottomLabelChange={setBottomLabel}
          songsText={songsText}
          onSongsTextChange={handleSongsTextChange}
          onDeduplicateSongs={handleDeduplicateSongs}
          onClearSongs={handleClearSongs}
          onRestoreExample={() => applyPreset(ARTIST_PRESETS[0])}
          palette={palette}
          onPaletteChange={setPalette}
          ringDensity={ringDensity}
          onRingDensityChange={setRingDensity}
          orientation={orientation}
          onOrientationChange={setOrientation}
          autoFillRings={autoFillRings}
          onAutoFillRingsChange={setAutoFillRings}
          fontScale={fontScale}
          onFontScaleChange={setFontScale}
          layout={layout}
        />

        <PreviewStage
          layout={layout}
          palette={palette}
          artist={artist}
          subtitle={subtitle}
          bottomLabel={bottomLabel}
          backdrop={backdrop}
          onBackdropChange={setBackdrop}
          includeKraftInPng={includeKraftInPng}
          onIncludeKraftInPngChange={setIncludeKraftInPng}
          onExportPng={handleExportPng}
          onExportSvg={handleExportSvg}
          isExporting={isExporting}
          autoFillRings={autoFillRings}
          svgRef={svgRef}
        />
      </main>
    </div>
  );
}

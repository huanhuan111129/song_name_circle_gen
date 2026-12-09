export type OrientationMode = 'vinyl' | 'upright-bottom';
export type RingDensity = 3 | 4 | 5;
export type PreviewBackdrop = 'kraft' | 'white' | 'transparent';

export interface MagnetPalette {
  id: string;
  name: string;
  discBg: string;
  discEdge: string;
  inkPrimary: string;
  inkMuted: string;
  ringStroke: string;
}

export const MAGNET_PALETTES: MagnetPalette[] = [
  {
    id: 'classic-vinyl',
    name: '经典黑金',
    discBg: '#151618',
    discEdge: '#232528',
    inkPrimary: '#DEC8A0',
    inkMuted: '#C9B186',
    ringStroke: '#C8B185',
  },
  {
    id: 'obsidian-silver',
    name: '曜石银刻',
    discBg: '#121316',
    discEdge: '#26282D',
    inkPrimary: '#E5E7EB',
    inkMuted: '#CBD5E1',
    ringStroke: '#9CA3AF',
  },
  {
    id: 'espresso-cream',
    name: '焦糖奶咖',
    discBg: '#2B1F19',
    discEdge: '#3D2D24',
    inkPrimary: '#F2DFC4',
    inkMuted: '#DEC4A1',
    ringStroke: '#D2B38A',
  },
  {
    id: 'forest-brass',
    name: '松林复古',
    discBg: '#16241E',
    discEdge: '#22362D',
    inkPrimary: '#E4D3AE',
    inkMuted: '#CEBA91',
    ringStroke: '#C7B286',
  },
  {
    id: 'ivory-charcoal',
    name: '象牙白黑',
    discBg: '#F4F0E6',
    discEdge: '#DDD6C7',
    inkPrimary: '#1D1D1F',
    inkMuted: '#3F3F46',
    ringStroke: '#3A3A3D',
  },
];

export interface ArtistPreset {
  id: string;
  artist: string;
  subtitle: string;
  bottomLabel: string;
  songs: string[];
}

export const ARTIST_PRESETS: ArtistPreset[] = [
  {
    id: 'xue',
    artist: '薛之谦',
    subtitle: 'JOKER XUE',
    bottomLabel: 'MUSIC WORKS',
    songs: [
      '演员',
      '丑八怪',
      '天外来物',
      '认真的雪',
      '绅士',
      '你还要我怎样',
      '我好像在哪见过你',
      '刚刚好',
      '动物世界',
      '暧昧',
      '像风一样',
      '意外',
      '方圆几里',
      '违背的青春',
      '高尚',
      '摩天大楼',
      '渡',
      '几个你',
      '其实',
      '肆无忌惮',
      '哑巴',
      '狐狸',
      '最好',
      '天份',
      '怪咖',
      '陪你去流浪',
      '纸船',
      '迟迟',
      '尘',
      '慢半拍',
      '黄色枫叶',
      '钗头凤',
      '传说',
      '等我回家',
      '小孩',
      '配合',
      '聊表心意',
      '下雨了',
      '一半',
      '骆驼',
      '未完成的歌',
      '给我的挚爱',
      '爱的期限',
    ],
  },
  {
    id: 'jay',
    artist: '周杰伦',
    subtitle: 'JAY CHOU',
    bottomLabel: 'MUSIC WORKS',
    songs: [
      '晴天',
      '七里香',
      '夜曲',
      '青花瓷',
      '稻香',
      '告白气球',
      '以父之名',
      '搁浅',
      '珊瑚海',
      '一路向北',
      '枫',
      '发如雪',
      '东风破',
      '安静',
      '简单爱',
      '爱在西元前',
      '龙卷风',
      '半岛铁盒',
      '兰亭序',
      '说好的幸福呢',
      '花海',
      '蒲公英的约定',
      '轨迹',
      '断了的弦',
      '退后',
      '听妈妈的话',
      '不能说的秘密',
      '菊花台',
      '红尘客栈',
      '明明就',
      '算什么男人',
      '反方向的钟',
      '可爱女人',
      '双截棍',
    ],
  },
  {
    id: 'jj',
    artist: '林俊杰',
    subtitle: 'JJ LIN',
    bottomLabel: 'MUSIC WORKS',
    songs: [
      '江南',
      '曹操',
      '可惜没如果',
      '修炼爱情',
      '不为谁而作的歌',
      '她说',
      '醉赤壁',
      '背对背拥抱',
      '小酒窝',
      '一千年以后',
      '豆浆油条',
      '编号89757',
      '爱笑的眼睛',
      '当你',
      '记得',
      '关键词',
      '交换余生',
      '伟大的渺小',
      '黑夜问白天',
      '那些你很冒险的梦',
      '学不会',
      '美人鱼',
      '浪漫血液',
      '生生',
      '裂缝中的阳光',
      '手心的蔷薇',
      '因你而在',
      '黑暗骑士',
      '愿与愁',
      '孤独娱乐',
    ],
  },
  {
    id: 'taylor',
    artist: 'Taylor Swift',
    subtitle: 'THE ERAS',
    bottomLabel: 'MUSIC WORKS',
    songs: [
      'Love Story',
      'Cruel Summer',
      'Blank Space',
      'Anti-Hero',
      'Shake It Off',
      'Cardigan',
      'Enchanted',
      'All Too Well',
      'Style',
      'Lover',
      'You Belong With Me',
      'August',
      'Wildest Dreams',
      'Delicate',
      'Willow',
      'Lavender Haze',
      'Karma',
      'Look What You Made Me Do',
      'Fearless',
      '22',
      'Red',
      'Mine',
      'Mean',
      'Maroon',
      'Fortnight',
      'Midnight Rain',
      'Exile',
      'Champagne Problems',
    ],
  },
];

export interface ParsedArtistSongs {
  artist: string;
  subtitle: string;
  songs: string[];
}

const LINE_PREFIX_RE = /^\s*(?:\d{1,3}[.、)\]]\s*|[-*•·]\s+)/;

/**
 * Parses raw text in the format:
 *   Line 1: Singer Name (optionally "Singer · Subtitle" or "Singer / Subtitle")
 *   Line 2+: One song name per line
 */
export function parseArtistAndSongsInput(rawText: string): ParsedArtistSongs {
  const lines = rawText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length === 0) {
    return { artist: '', subtitle: '', songs: [] };
  }

  const headerLine = lines[0];
  let artist = headerLine;
  let subtitle = '';

  const splitMatch = headerLine.match(/^(.+?)\s*[·/|｜]\s*(.+)$/);
  if (splitMatch) {
    artist = splitMatch[1].trim();
    subtitle = splitMatch[2].trim();
  }

  const songs = normalizeSongLines(lines.slice(1).join('\n'));
  return { artist, subtitle, songs };
}

/**
 * Formats artist + subtitle + songs back into the single-box format:
 *   Line 1: Singer Name (or Singer · Subtitle)
 *   Line 2+: One song per line
 */
export function formatArtistAndSongsText(
  artist: string,
  subtitle: string,
  songs: string[],
): string {
  const cleanArtist = artist.trim();
  const cleanSubtitle = subtitle.trim();
  const header = cleanSubtitle
    ? `${cleanArtist || '歌手名称'} · ${cleanSubtitle}`
    : cleanArtist;

  if (!header && songs.length === 0) {
    return '';
  }
  return [header, ...songs].filter((line, i) => i === 0 || line.length > 0).join('\n');
}

/**
 * Cleans a one-song-per-line block by trimming, stripping numbering prefixes,
 * and dropping blank lines while preserving user order.
 */
export function normalizeSongLines(rawSongsText: string): string[] {
  return rawSongsText
    .split(/\r?\n/)
    .map((line) => line.replace(LINE_PREFIX_RE, '').trim())
    .filter((line) => line.length > 0);
}

/**
 * Estimates horizontal advance width of a string in SVG/Canvas user units
 * for mixed CJK + Latin + punctuation strings.
 */
export function estimateTextWidth(
  text: string,
  fontSize: number,
  letterSpacing = 0,
): number {
  if (!text) return 0;
  let width = 0;
  for (const ch of text) {
    if (ch === ' ') {
      width += fontSize * 0.32;
    } else if (ch === '·' || ch === '.' || ch === ',' || ch === ':' || ch === '\'') {
      width += fontSize * 0.35;
    } else if (ch === '★' || ch === '♪' || ch === '♫') {
      width += fontSize * 1.05;
    } else if (/[\u3000-\u9fff\uf900-\ufaff\uff00-\uffef]/.test(ch)) {
      width += fontSize * 1.04;
    } else if (/[A-Z0-9]/.test(ch)) {
      width += fontSize * 0.68;
    } else if (/[ilI1|!.,]/.test(ch)) {
      width += fontSize * 0.34;
    } else if (/[mwMW]/.test(ch)) {
      width += fontSize * 0.86;
    } else {
      width += fontSize * 0.57;
    }
    width += letterSpacing;
  }
  return Math.max(0, width - letterSpacing);
}

export interface ArcSegment {
  id: string;
  text: string;
  radius: number;
  fontSize: number;
  fontWeight: number;
  letterSpacing: number;
  /** Start angle in degrees where 0° = 3 o'clock, -90° = 12 o'clock */
  startAngleDeg: number;
  /** End angle in degrees */
  endAngleDeg: number;
  /** True = clockwise (tops point outward), False = counter-clockwise (bottom upright) */
  clockwise: boolean;
  isHeader?: boolean;
}

export interface MagnetLayoutResult {
  viewBoxSize: number;
  center: number;
  discRadius: number;
  outerRingRadius: number;
  medallionOuterRadius: number;
  medallionInnerRadius: number;
  headerText: string;
  rings: ArcSegment[];
  uniqueSongsTotal: number;
  uniqueSongsShown: number;
  totalSongPlacements: number;
  ringCount: number;
}

export interface MagnetLayoutOptions {
  artist: string;
  subtitle: string;
  bottomLabel: string;
  songs: string[];
  ringDensity: RingDensity;
  orientation: OrientationMode;
  autoFillRings: boolean;
  fontScale?: number;
}

interface RingTrackSpec {
  radius: number;
  fontSize: number;
  startAngleDeg: number;
  isOuterRing?: boolean;
}

function getRingSpecs(density: RingDensity, fontScale: number): RingTrackSpec[] {
  const s = fontScale;
  if (density === 3) {
    return [
      { radius: 432, fontSize: 23 * s, startAngleDeg: -90, isOuterRing: true },
      { radius: 374, fontSize: 22 * s, startAngleDeg: -102 },
      { radius: 312, fontSize: 20.5 * s, startAngleDeg: -48 },
      { radius: 250, fontSize: 19 * s, startAngleDeg: -135 },
    ];
  }
  if (density === 5) {
    return [
      { radius: 435, fontSize: 21 * s, startAngleDeg: -90, isOuterRing: true },
      { radius: 389, fontSize: 20 * s, startAngleDeg: -108 },
      { radius: 345, fontSize: 19 * s, startAngleDeg: -44 },
      { radius: 302, fontSize: 18 * s, startAngleDeg: -142 },
      { radius: 260, fontSize: 17 * s, startAngleDeg: -72 },
      { radius: 219, fontSize: 15.8 * s, startAngleDeg: -165 },
    ];
  }
  // Default: 4 inner rings + 1 outer ring = 5 total rings (matches reference image)
  return [
    { radius: 433, fontSize: 22 * s, startAngleDeg: -90, isOuterRing: true },
    { radius: 383, fontSize: 21 * s, startAngleDeg: -112 },
    { radius: 334, fontSize: 19.8 * s, startAngleDeg: -45 },
    { radius: 285, fontSize: 18.6 * s, startAngleDeg: -148 },
    { radius: 237, fontSize: 17.2 * s, startAngleDeg: -75 },
  ];
}

interface PackArcResult {
  text: string;
  placedIndices: number[];
  nextCursor: number;
  fittedLetterSpacing: number;
}

function packSongsIntoArc(
  songs: string[],
  startCursor: number,
  arcLength: number,
  fontSize: number,
  baseLetterSpacing: number,
  autoFillRings: boolean,
  maxPassLimit: number,
  includeTrailingSeparator: boolean,
  ringIndex: number,
  targetFillRatio = 0.945,
): PackArcResult {
  if (songs.length === 0 || arcLength <= fontSize * 2) {
    return {
      text: '',
      placedIndices: [],
      nextCursor: startCursor,
      fittedLetterSpacing: baseLetterSpacing,
    };
  }

  const chosenSongs: string[] = [];
  const placedIndices: number[] = [];
  let cursor = startCursor;
  let currentWidth = 0;

  const safetyMaxItems = 120;
  let iterations = 0;

  while (iterations < safetyMaxItems) {
    if (!autoFillRings && cursor >= maxPassLimit) {
      break;
    }

    const songIdx = cursor % songs.length;
    const song = songs[songIdx];

    // Add occasional ♫ divider like the reference image
    const sep =
      chosenSongs.length > 0 && (chosenSongs.length + ringIndex) % 9 === 0
        ? ' ♫ '
        : ' · ';

    const candidatePiece = chosenSongs.length === 0 ? song : `${sep}${song}`;
    const pieceWidth = estimateTextWidth(candidatePiece, fontSize, baseLetterSpacing);
    const trailingSepWidth = includeTrailingSeparator
      ? estimateTextWidth(' · ', fontSize, baseLetterSpacing)
      : 0;

    if (currentWidth + pieceWidth + trailingSepWidth > arcLength * targetFillRatio) {
      if (chosenSongs.length === 0 && pieceWidth <= arcLength * 0.98) {
        chosenSongs.push(song);
        placedIndices.push(songIdx);
        currentWidth += pieceWidth;
        cursor += 1;
      }
      break;
    }

    chosenSongs.push(candidatePiece);
    placedIndices.push(songIdx);
    currentWidth += pieceWidth;
    cursor += 1;
    iterations += 1;
  }

  if (chosenSongs.length === 0) {
    return {
      text: '',
      placedIndices: [],
      nextCursor: cursor,
      fittedLetterSpacing: baseLetterSpacing,
    };
  }

  const trailingSep = includeTrailingSeparator ? ' ·' : '';
  const combinedText = `${chosenSongs.join('')}${trailingSep}`;
  const rawWidth = estimateTextWidth(combinedText, fontSize, baseLetterSpacing);
  const charCount = Math.max(1, [...combinedText].length - 1);

  // Gently distribute remaining slack up to targetFillRatio so rings look evenly spaced without clipping
  let fittedLetterSpacing = baseLetterSpacing;
  const maxDesiredWidth = arcLength * targetFillRatio;
  if (autoFillRings && rawWidth < maxDesiredWidth) {
    const extraPerChar = (maxDesiredWidth - rawWidth) / charCount;
    fittedLetterSpacing = baseLetterSpacing + Math.min(extraPerChar, fontSize * 0.34);
  }

  return {
    text: combinedText,
    placedIndices,
    nextCursor: cursor,
    fittedLetterSpacing,
  };
}

/**
 * Builds complete concentric circular layout geometry for the singer magnet.
 */
export function buildMagnetLayout(options: MagnetLayoutOptions): MagnetLayoutResult {
  const viewBoxSize = 1000;
  const center = 500;
  const discRadius = 480;
  const outerRingRadius = 466;
  const medallionOuterRadius = 186;
  const medallionInnerRadius = 166;

  const fontScale = options.fontScale ?? 1;
  const artist = options.artist.trim() || '歌手名称';
  const subtitle = options.subtitle.trim();
  const songs = options.songs.map((s) => s.trim()).filter(Boolean);

  const headerCore = subtitle ? `${artist} · ${subtitle}` : artist;
  const headerText = `♪ ★ ${headerCore} ★ ♪`;

  const specs = getRingSpecs(options.ringDensity, fontScale);
  const rings: ArcSegment[] = [];
  const seenUniqueIndices = new Set<number>();
  let totalPlacements = 0;
  let cursor = 0;

  // Ring 0: Top artist header + song wrap on the remaining outer arc
  const outerSpec = specs[0];
  let headerFontSize = Math.min(28 * fontScale, outerSpec.fontSize * 1.28);
  const maxHeaderArcDeg = 152;
  let headerWidth = estimateTextWidth(headerText, headerFontSize, 1.4);
  let headerAngleDeg = (headerWidth / outerSpec.radius) * (180 / Math.PI);

  if (headerAngleDeg > maxHeaderArcDeg) {
    headerFontSize = headerFontSize * (maxHeaderArcDeg / headerAngleDeg);
    headerWidth = estimateTextWidth(headerText, headerFontSize, 1.1);
    headerAngleDeg = (headerWidth / outerSpec.radius) * (180 / Math.PI);
  }

  const headerStartDeg = -90 - headerAngleDeg / 2;
  const headerEndDeg = -90 + headerAngleDeg / 2;

  rings.push({
    id: 'ring-0-header',
    text: headerText,
    radius: outerSpec.radius,
    fontSize: headerFontSize,
    fontWeight: 700,
    letterSpacing: 1.4,
    startAngleDeg: headerStartDeg - 4,
    endAngleDeg: headerEndDeg + 4,
    clockwise: true,
    isHeader: true,
  });

  if (songs.length > 0) {
    if (options.orientation === 'upright-bottom') {
      // Keep bottom arc cleanly upright (168° -> 12° counter-clockwise) plus left/right shoulder arcs
      const botStart = 166;
      const botEnd = 14;
      const botArcLen = ((botStart - botEnd) * Math.PI * outerSpec.radius) / 180;
      const botPack = packSongsIntoArc(
        songs,
        cursor,
        botArcLen,
        outerSpec.fontSize,
        0.8,
        options.autoFillRings,
        songs.length,
        false,
        0,
        0.88,
      );
      cursor = botPack.nextCursor;
      botPack.placedIndices.forEach((idx) => seenUniqueIndices.add(idx));
      totalPlacements += botPack.placedIndices.length;

      if (botPack.text) {
        rings.push({
          id: 'ring-0-songs-bottom',
          text: botPack.text,
          radius: outerSpec.radius,
          fontSize: outerSpec.fontSize,
          fontWeight: 600,
          letterSpacing: botPack.fittedLetterSpacing,
          startAngleDeg: botStart,
          endAngleDeg: botEnd,
          clockwise: false,
        });
      }

      // Optional right shoulder arc between headerEnd + 8° and 6°
      const rightStart = headerEndDeg + 9;
      const rightEnd = 6;
      if (rightEnd - rightStart > 28 && (options.autoFillRings || cursor < songs.length)) {
        const rightLen = ((rightEnd - rightStart) * Math.PI * outerSpec.radius) / 180;
        const rightPack = packSongsIntoArc(
          songs,
          cursor,
          rightLen,
          outerSpec.fontSize,
          0.7,
          options.autoFillRings,
          songs.length,
          false,
          1,
          0.84,
        );
        cursor = rightPack.nextCursor;
        rightPack.placedIndices.forEach((idx) => seenUniqueIndices.add(idx));
        totalPlacements += rightPack.placedIndices.length;
        if (rightPack.text) {
          rings.push({
            id: 'ring-0-songs-right',
            text: `★ ${rightPack.text} ★`,
            radius: outerSpec.radius,
            fontSize: outerSpec.fontSize,
            fontWeight: 600,
            letterSpacing: rightPack.fittedLetterSpacing,
            startAngleDeg: rightStart,
            endAngleDeg: rightEnd,
            clockwise: true,
          });
        }
      }

      // Optional left shoulder arc between 174° and headerStart + 360 - 9°
      const leftStart = 174;
      const leftEnd = headerStartDeg + 360 - 9;
      if (leftEnd - leftStart > 28 && (options.autoFillRings || cursor < songs.length)) {
        const leftLen = ((leftEnd - leftStart) * Math.PI * outerSpec.radius) / 180;
        const leftPack = packSongsIntoArc(
          songs,
          cursor,
          leftLen,
          outerSpec.fontSize,
          0.7,
          options.autoFillRings,
          songs.length,
          false,
          2,
          0.84,
        );
        cursor = leftPack.nextCursor;
        leftPack.placedIndices.forEach((idx) => seenUniqueIndices.add(idx));
        totalPlacements += leftPack.placedIndices.length;
        if (leftPack.text) {
          rings.push({
            id: 'ring-0-songs-left',
            text: `★ ${leftPack.text} ★`,
            radius: outerSpec.radius,
            fontSize: outerSpec.fontSize,
            fontWeight: 600,
            letterSpacing: leftPack.fittedLetterSpacing,
            startAngleDeg: leftStart,
            endAngleDeg: leftEnd,
            clockwise: true,
          });
        }
      }
    } else {
      // Classic vinyl mode: continuous clockwise arc around bottom from headerEnd to headerStart
      const gapDeg = 10;
      const outerSongsStart = headerEndDeg + gapDeg;
      const outerSongsEnd = headerStartDeg + 360 - gapDeg;
      const outerSongsSpanDeg = Math.max(40, outerSongsEnd - outerSongsStart);
      const outerSongsArcLen = (outerSongsSpanDeg * Math.PI * outerSpec.radius) / 180;

      const outerPacked = packSongsIntoArc(
        songs,
        cursor,
        outerSongsArcLen,
        outerSpec.fontSize,
        0.6,
        options.autoFillRings,
        songs.length,
        false,
        0,
        0.89,
      );
      cursor = outerPacked.nextCursor;
      outerPacked.placedIndices.forEach((idx) => seenUniqueIndices.add(idx));
      totalPlacements += outerPacked.placedIndices.length;

      if (outerPacked.text) {
        rings.push({
          id: 'ring-0-songs',
          text: outerPacked.text,
          radius: outerSpec.radius,
          fontSize: outerSpec.fontSize,
          fontWeight: 600,
          letterSpacing: outerPacked.fittedLetterSpacing,
          startAngleDeg: outerSongsStart,
          endAngleDeg: outerSongsEnd,
          clockwise: true,
        });
      }
    }
  }

  // Inner concentric song rings
  for (let i = 1; i < specs.length; i += 1) {
    if (songs.length === 0) break;
    if (!options.autoFillRings && cursor >= songs.length) break;

    const spec = specs[i];
    if (options.orientation === 'upright-bottom') {
      const topArcSpan = 160;
      const topArcLen = (topArcSpan * Math.PI * spec.radius) / 180;
      const topPack = packSongsIntoArc(
        songs,
        cursor,
        topArcLen,
        spec.fontSize,
        0.5,
        options.autoFillRings,
        songs.length,
        false,
        i,
        0.86,
      );
      cursor = topPack.nextCursor;
      topPack.placedIndices.forEach((idx) => seenUniqueIndices.add(idx));
      totalPlacements += topPack.placedIndices.length;

      if (topPack.text) {
        rings.push({
          id: `ring-${i}-top`,
          text: `${topPack.text} ★`,
          radius: spec.radius,
          fontSize: spec.fontSize,
          fontWeight: 600,
          letterSpacing: topPack.fittedLetterSpacing,
          startAngleDeg: -170,
          endAngleDeg: -10,
          clockwise: true,
        });
      }

      if (options.autoFillRings || cursor < songs.length) {
        const botArcSpan = 160;
        const botArcLen = (botArcSpan * Math.PI * spec.radius) / 180;
        const botPack = packSongsIntoArc(
          songs,
          cursor,
          botArcLen,
          spec.fontSize,
          0.5,
          options.autoFillRings,
          songs.length,
          false,
          i + 3,
          0.86,
        );
        cursor = botPack.nextCursor;
        botPack.placedIndices.forEach((idx) => seenUniqueIndices.add(idx));
        totalPlacements += botPack.placedIndices.length;

        if (botPack.text) {
          rings.push({
            id: `ring-${i}-bottom`,
            text: `${botPack.text} ★`,
            radius: spec.radius,
            fontSize: spec.fontSize,
            fontWeight: 600,
            letterSpacing: botPack.fittedLetterSpacing,
            startAngleDeg: 170,
            endAngleDeg: 10,
            clockwise: false,
          });
        }
      }
    } else {
      // Classic full 360° clockwise vinyl ring
      const fullArcLen = 2 * Math.PI * spec.radius * 0.985;
      const packed = packSongsIntoArc(
        songs,
        cursor,
        fullArcLen,
        spec.fontSize,
        0.5,
        options.autoFillRings,
        songs.length,
        options.autoFillRings,
        i,
        0.94,
      );
      cursor = packed.nextCursor;
      packed.placedIndices.forEach((idx) => seenUniqueIndices.add(idx));
      totalPlacements += packed.placedIndices.length;

      if (packed.text) {
        rings.push({
          id: `ring-${i}`,
          text: packed.text,
          radius: spec.radius,
          fontSize: spec.fontSize,
          fontWeight: 600,
          letterSpacing: packed.fittedLetterSpacing,
          startAngleDeg: spec.startAngleDeg,
          endAngleDeg: spec.startAngleDeg + 357,
          clockwise: true,
        });
      }
    }
  }

  return {
    viewBoxSize,
    center,
    discRadius,
    outerRingRadius,
    medallionOuterRadius,
    medallionInnerRadius,
    headerText,
    rings,
    uniqueSongsTotal: songs.length,
    uniqueSongsShown: seenUniqueIndices.size,
    totalSongPlacements: totalPlacements,
    ringCount: specs.length,
  };
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARTIST_PRESETS,
  buildMagnetLayout,
  formatArtistAndSongsText,
  normalizeSongLines,
  parseArtistAndSongsInput,
} from './magnetLayout';

test('parseArtistAndSongsInput extracts singer name, optional subtitle, and songs one per line', () => {
  const input = `
    薛之谦 · JOKER XUE
    1. 演员
    2、丑八怪
    - 天外来物

    认真的雪
  `;
  const parsed = parseArtistAndSongsInput(input);
  assert.equal(parsed.artist, '薛之谦');
  assert.equal(parsed.subtitle, 'JOKER XUE');
  assert.deepEqual(parsed.songs, ['演员', '丑八怪', '天外来物', '认真的雪']);
});

test('parseArtistAndSongsInput handles singer name without subtitle', () => {
  const input = `周杰伦\n晴天\n七里香\n夜曲`;
  const parsed = parseArtistAndSongsInput(input);
  assert.equal(parsed.artist, '周杰伦');
  assert.equal(parsed.subtitle, '');
  assert.deepEqual(parsed.songs, ['晴天', '七里香', '夜曲']);
});

test('formatArtistAndSongsText round-trips cleanly with parseArtistAndSongsInput', () => {
  const formatted = formatArtistAndSongsText('林俊杰', 'JJ LIN', ['江南', '曹操', '修炼爱情']);
  const reparsed = parseArtistAndSongsInput(formatted);
  assert.equal(reparsed.artist, '林俊杰');
  assert.equal(reparsed.subtitle, 'JJ LIN');
  assert.deepEqual(reparsed.songs, ['江南', '曹操', '修炼爱情']);
});

test('normalizeSongLines strips leading numbering and empty lines', () => {
  const lines = normalizeSongLines('01. 晴天\n\n2) 七里香\n• 稻香\n   ');
  assert.deepEqual(lines, ['晴天', '七里香', '稻香']);
});

test('buildMagnetLayout distributes songs across all rings without dropping songs on default preset', () => {
  const preset = ARTIST_PRESETS[0];
  const layout = buildMagnetLayout({
    artist: preset.artist,
    subtitle: preset.subtitle,
    bottomLabel: preset.bottomLabel,
    songs: preset.songs,
    ringDensity: 4,
    orientation: 'vinyl',
    autoFillRings: true,
  });

  assert.equal(layout.ringCount, 5);
  assert.equal(layout.uniqueSongsTotal, preset.songs.length);
  assert.equal(layout.uniqueSongsShown, preset.songs.length);
  assert.ok(layout.rings.length >= 6); // 1 header + outer song arc + 4 inner rings
  assert.equal(layout.rings[0].isHeader, true);
  assert.ok(layout.rings[0].text.includes('薛之谦'));
  assert.ok(layout.rings[0].text.includes('JOKER XUE'));
});

test('buildMagnetLayout handles empty song list gracefully without throwing', () => {
  const layout = buildMagnetLayout({
    artist: '测试歌手',
    subtitle: '',
    bottomLabel: 'MUSIC WORKS',
    songs: [],
    ringDensity: 4,
    orientation: 'vinyl',
    autoFillRings: true,
  });

  assert.equal(layout.uniqueSongsTotal, 0);
  assert.equal(layout.uniqueSongsShown, 0);
  assert.equal(layout.rings.length, 1); // Only header arc
});

test('buildMagnetLayout upright-bottom mode generates counter-clockwise bottom arcs', () => {
  const layout = buildMagnetLayout({
    artist: '周杰伦',
    subtitle: 'JAY CHOU',
    bottomLabel: 'MUSIC WORKS',
    songs: ['晴天', '七里香', '夜曲', '稻香', '青花瓷', '搁浅', '安静', '龙卷风'],
    ringDensity: 3,
    orientation: 'upright-bottom',
    autoFillRings: true,
  });

  const counterClockwiseSegments = layout.rings.filter((r) => !r.clockwise);
  assert.ok(counterClockwiseSegments.length >= 2);
});

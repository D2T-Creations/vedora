import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('translation selectors expose labelled selected states and usable touch targets', () => {
  const screens = [
    '../app/(tabs)/index.tsx',
    '../app/search.tsx',
    '../app/daily.tsx',
    '../app/verse/[ref].tsx',
  ].map(read);

  for (const screen of screens) {
    assert.match(screen, /accessibilityRole="radio"/);
    assert.match(screen, /accessibilityLabel="English (translation|results)"/);
    assert.match(screen, /accessibilityState=\{\{ selected: language === 'english' \}\}/);
    assert.match(screen, /accessibilityLabel="Hindi (translation|results)"/);
    assert.match(screen, /accessibilityState=\{\{ selected: language === 'hindi' \}\}/);
  }

  assert.match(screens[0], /languageOption: \{[^}]*minHeight: 44/);
  assert.match(screens[1], /languageOption: \{[^}]*minHeight: 44/);
  assert.match(screens[2], /languageOption: \{[^}]*minHeight: 44/);
  assert.match(screens[3], /languageOption: \{[^}]*minHeight: 44/);
});

test('verse content can scroll independently when large text exceeds the card space', () => {
  const feed = read('../app/(tabs)/index.tsx');
  assert.match(feed, /<ScrollView[\s\S]*?style=\{styles\.verseContent\}/);
  assert.match(feed, /contentContainerStyle=\{styles\.verseContentInner\}/);
  assert.match(feed, /nestedScrollEnabled/);
  assert.match(feed, /verseContentInner: \{ flexGrow: 1, justifyContent: 'center'/);
  assert.doesNotMatch(feed, /allowFontScaling=\{false\}/);
});

test('reading feed uses constant-time chapter lookup and stable item layout calculations', () => {
  const feed = read('../app/(tabs)/index.tsx');
  assert.match(feed, /new Map\(chapters\.map\(\(chapter\) => \[chapter\.n, chapter\]\)\)/);
  assert.match(feed, /chaptersByNumber\.get\(item\.chapter\)/);
  assert.match(feed, /const getFeedItemLayout = useCallback\(/);
  assert.match(feed, /getItemLayout=\{getFeedItemLayout\}/);
  assert.doesNotMatch(feed, /chapters\.find\(\(entry\) => entry\.n === item\.chapter\)/);
  assert.doesNotMatch(feed, /allowFontScaling=\{false\}/);
});

test('search defers expensive corpus matching and batches virtualized result rendering', () => {
  const search = read('../app/search.tsx');
  assert.match(search, /useDeferredValue\(query\)/);
  assert.match(search, /searchVerses\(deferredQuery, RESULT_LIMIT \+ 1\)/);
  assert.match(search, /const renderResult = useCallback\(/);
  assert.match(search, /initialNumToRender=\{8\}/);
  assert.match(search, /maxToRenderPerBatch=\{8\}/);
  assert.match(search, /updateCellsBatchingPeriod=\{50\}/);
  assert.match(search, /windowSize=\{5\}/);
  assert.match(search, /query !== deferredQuery/);
});

test('dynamic reading progress and reminder controls provide screen-reader feedback', () => {
  const home = read('../app/(tabs)/index.tsx');
  const settings = read('../app/settings.tsx');
  const saved = read('../app/(tabs)/saved.tsx');

  assert.match(home, /accessibilityLiveRegion="polite"/);
  assert.match(home, /accessibilityLabel=\{`\$\{readingStats\.todayCount\} of \$\{dailyGoal\} verses read today`\}/);
  assert.match(home, /goalAdjust: \{ width: 44, height: 44/);
  assert.match(settings, /accessibilityRole="switch"/);
  assert.match(settings, /accessibilityHint="Schedules or cancels your daily local notification"/);
  assert.match(settings, /accessibilityLiveRegion="polite"/);
  assert.match(settings, /timeAdjust: \{ width: 48, height: 48/);
  assert.match(saved, /accessibilityLabel=\{`Read saved verse \$\{item\.ref\}`\}/);
});
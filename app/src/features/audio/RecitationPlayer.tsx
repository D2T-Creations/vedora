import { useEffect, useState } from 'react';
import { AppState, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';

import { getGitaChapters } from '@/src/repositories/gita.repository';
import { colors } from '@/src/theme/colors';
import { formatAudioTime, getChapterRecitationUrl } from './recitation';

type Props = { chapter: number };

export function RecitationPlayer({ chapter }: Props) {
  const [activeChapter, setActiveChapter] = useState(chapter);
  const source = getChapterRecitationUrl(activeChapter);
  const chapters = getGitaChapters();
  const activeChapterInfo = chapters.find((item) => item.n === activeChapter);
  const player = useAudioPlayer(getChapterRecitationUrl(chapter), { updateInterval: 500 });
  const status = useAudioPlayerStatus(player);

  useEffect(() => {
    if (chapter === activeChapter) return;
    setActiveChapter(chapter);
    const nextSource = getChapterRecitationUrl(chapter);
    player.pause();
    if (nextSource) player.replace(nextSource);
  }, [chapter, activeChapter, player]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') player.pause();
    });
    return () => {
      subscription.remove();
      player.pause();
    };
  }, [player]);

  const seek = (offset: number) => {
    const duration = status.duration || 0;
    const target = Math.max(0, Math.min(duration, status.currentTime + offset));
    void player.seekTo(target).catch((error: unknown) => console.warn('Audio seek failed:', error));
  };

  const selectChapter = (nextChapter: number) => {
    if (nextChapter < 1 || nextChapter > 18 || nextChapter === activeChapter) return;
    player.pause();
    setActiveChapter(nextChapter);
    const nextSource = getChapterRecitationUrl(nextChapter);
    if (nextSource) player.replace(nextSource);
  };

  return (
    <View style={styles.card}>
      <View style={styles.headingRow}>
        <View>
          <Text style={styles.eyebrow}>LISTEN & REFLECT</Text>
          <Text style={styles.title}>Chapter {activeChapter} recitation</Text>
        </View>
        <Text style={styles.audioMark}>♫</Text>
      </View>
      <View style={styles.chapterHeading}>
        <Text style={styles.chapterName}>{activeChapterInfo?.english ?? `Chapter ${activeChapter}`}</Text>
        <Text style={styles.chapterCount}>18 CHAPTERS</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.playlist}>
        {chapters.map((item) => (
          <Pressable
            key={item.n}
            accessibilityRole="button"
            accessibilityLabel={`Select chapter ${item.n}, ${item.english}`}
            accessibilityState={{ selected: item.n === activeChapter }}
            onPress={() => selectChapter(item.n)}
            style={[styles.chapterChip, item.n === activeChapter && styles.chapterChipActive]}
          >
            <Text style={[styles.chapterNumber, item.n === activeChapter && styles.chapterNumberActive]}>{String(item.n).padStart(2, '0')}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.chapterNavigation}>
        <Pressable accessibilityRole="button" accessibilityLabel="Previous chapter" disabled={activeChapter === 1} onPress={() => selectChapter(activeChapter - 1)} style={[styles.chapterNavigationButton, activeChapter === 1 && styles.disabled]}>
          <Text style={styles.chapterNavigationText}>‹ PREVIOUS</Text>
        </Pressable>
        <Text style={styles.chapterPosition}>{activeChapter} / 18</Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Next chapter" disabled={activeChapter === 18} onPress={() => selectChapter(activeChapter + 1)} style={[styles.chapterNavigationButton, activeChapter === 18 && styles.disabled]}>
          <Text style={styles.chapterNavigationText}>NEXT ›</Text>
        </Pressable>
      </View>
      {!source ? (
        <Text style={styles.note}>Recording coming soon. Playback will be enabled when a licensed recitation for this chapter is configured.</Text>
      ) : (
        <>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${status.duration > 0 ? Math.min(100, (status.currentTime / status.duration) * 100) : 0}%` }]} />
          </View>
          <View style={styles.timeRow}>
            <Text style={styles.time}>{formatAudioTime(status.currentTime)}</Text>
            <Text style={styles.time}>{formatAudioTime(status.duration)}</Text>
          </View>
          {status.error ? <Text style={styles.error}>Could not load this recording. Check your connection and try again.</Text> : null}
          <View style={styles.controls}>
            <Pressable accessibilityRole="button" accessibilityLabel="Back 15 seconds" onPress={() => seek(-15)} style={styles.skipButton}>
              <Text style={styles.skipText}>−15</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={status.playing ? 'Pause recitation' : 'Play recitation'}
              onPress={() => status.playing ? player.pause() : player.play()}
              disabled={!status.isLoaded || status.isBuffering}
              style={[styles.playButton, (!status.isLoaded || status.isBuffering) && styles.disabled]}
            >
              <Text style={styles.playText}>{status.isBuffering ? '…' : status.playing ? 'Ⅱ' : '▶'}</Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Forward 15 seconds" onPress={() => seek(15)} style={styles.skipButton}>
              <Text style={styles.skipText}>+15</Text>
            </Pressable>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginTop: 30, padding: 18, borderRadius: 18, borderWidth: 1, borderColor: '#665338', backgroundColor: colors.surface },
  headingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  eyebrow: { color: colors.saffron, fontSize: 9, letterSpacing: 1.7, marginBottom: 6 },
  title: { color: colors.textPrimary, fontSize: 15, fontWeight: '600' },
  audioMark: { color: colors.antiqueGold, fontSize: 27 },
  chapterHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11 },
  chapterName: { color: colors.textSecondary, fontSize: 11, flex: 1, marginRight: 8 },
  chapterCount: { color: '#7F899B', fontSize: 8, letterSpacing: 1 },
  playlist: { gap: 7, paddingBottom: 18 },
  chapterChip: { width: 34, height: 34, borderRadius: 17, borderWidth: 1, borderColor: '#3B465A', alignItems: 'center', justifyContent: 'center' },
  chapterChipActive: { backgroundColor: colors.antiqueGold, borderColor: colors.antiqueGold },
  chapterNumber: { color: colors.textSecondary, fontSize: 10, fontWeight: '600' },
  chapterNumberActive: { color: colors.background },
  chapterNavigation: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 16 },
  chapterNavigationButton: { paddingVertical: 8, paddingHorizontal: 4 },
  chapterNavigationText: { color: colors.antiqueGold, fontSize: 8, letterSpacing: 1, fontWeight: '700' },
  chapterPosition: { color: colors.textSecondary, fontSize: 9, fontVariant: ['tabular-nums'] },
  note: { color: colors.textSecondary, fontSize: 12, lineHeight: 19 },
  progressTrack: { height: 4, borderRadius: 4, backgroundColor: '#30394A', overflow: 'hidden' },
  progressFill: { height: 4, borderRadius: 4, backgroundColor: colors.antiqueGold },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 7 },
  time: { color: colors.textSecondary, fontSize: 10, fontVariant: ['tabular-nums'] },
  controls: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 11, marginTop: 14 },
  skipButton: { padding: 10 },
  skipText: { color: colors.antiqueGold, fontSize: 12, fontWeight: '600' },
  playButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.antiqueGold, alignItems: 'center', justifyContent: 'center' },
  playText: { color: colors.background, fontSize: 18, fontWeight: '700' },
  disabled: { opacity: 0.45 },
  error: { color: '#E8A09A', fontSize: 11, marginTop: 10 },
});
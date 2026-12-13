import { useEffect } from 'react';
import { AppState, Pressable, StyleSheet, Text, View } from 'react-native';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';

import { colors } from '@/src/theme/colors';
import { formatAudioTime, getChapterRecitationUrl } from './recitation';

type Props = { chapter: number };

export function RecitationPlayer({ chapter }: Props) {
  const source = getChapterRecitationUrl(chapter);
  const player = useAudioPlayer(source, { updateInterval: 500 });
  const status = useAudioPlayerStatus(player);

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

  return (
    <View style={styles.card}>
      <View style={styles.headingRow}>
        <View>
          <Text style={styles.eyebrow}>LISTEN & REFLECT</Text>
          <Text style={styles.title}>Chapter {chapter} recitation</Text>
        </View>
        <Text style={styles.audioMark}>♫</Text>
      </View>
      {!source ? (
        <Text style={styles.note}>Recording coming soon. Vedora will add playback after a licensed recitation is available.</Text>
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
  note: { color: colors.textSecondary, fontSize: 12, lineHeight: 19 },
  progressTrack: { height: 4, borderRadius: 4, backgroundColor: '#30394A', overflow: 'hidden' },
  progressFill: { height: 4, borderRadius: 4, backgroundColor: colors.antiqueGold },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 7 },
  time: { color: colors.textSecondary, fontSize: 10, fontVariant: ['tabular-nums'] },
  controls: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 26, marginTop: 14 },
  skipButton: { padding: 10 },
  skipText: { color: colors.antiqueGold, fontSize: 12, fontWeight: '600' },
  playButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.antiqueGold, alignItems: 'center', justifyContent: 'center' },
  playText: { color: colors.background, fontSize: 18, fontWeight: '700' },
  disabled: { opacity: 0.45 },
  error: { color: '#E8A09A', fontSize: 11, marginTop: 10 },
});
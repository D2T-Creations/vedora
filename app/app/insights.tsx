import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';

import { getGitaChapters } from '@/src/repositories/gita.repository';
import { getChapterReadingProgress, getReadingActivityDates } from '@/src/repositories/bookmark.repository';
import type { ChapterReadingProgress } from '@/src/repositories/bookmark.repository';
import { buildReadingCalendar, summarizeReadingStreaks, type ReadingCalendarDay, type ReadingStreakSummary } from '@/src/features/reading/insights';
import { colors } from '@/src/theme/colors';

function localDateKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export default function ReadingInsightsScreen() {
  const [progress, setProgress] = useState<ChapterReadingProgress[]>([]);
  const [streaks, setStreaks] = useState<ReadingStreakSummary>({ currentStreak: 0, bestStreak: 0, totalReadingDays: 0 });
  const [calendar, setCalendar] = useState<ReadingCalendarDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const chapters = useMemo(() => getGitaChapters(), []);

  const loadInsights = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const [chapterProgress, activityDates] = await Promise.all([getChapterReadingProgress(), getReadingActivityDates()]);
      setProgress(chapterProgress);
      setStreaks(summarizeReadingStreaks(activityDates, localDateKey()));
      setCalendar(buildReadingCalendar(activityDates, localDateKey()));
    } catch (cause) {
      console.error('Could not load reading insights:', cause);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => { void loadInsights(); }, [loadInsights]));

  const versesRead = progress.reduce((total, item) => total + item.versesRead, 0);
  const chaptersCompleted = chapters.filter((chapter) => (progress.find((item) => item.chapter === chapter.n)?.versesRead ?? 0) >= chapter.verses).length;

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" hitSlop={8} onPress={() => router.back()}><Text style={styles.back}>‹ BACK</Text></Pressable>
        <Text style={styles.kicker}>YOUR JOURNEY WITH THE GITA</Text>
        <Text style={styles.title}>A little progress.</Text>
        <Text style={styles.subtitle}>Every verse you return to is part of the journey.</Text>
      </View>

      {loading ? (
        <View style={styles.state}><ActivityIndicator color={colors.saffron} /><Text style={styles.stateText}>Gathering your reading insights…</Text></View>
      ) : error ? (
        <View style={styles.state}><Text style={styles.cardTitle}>Insights unavailable</Text><Text style={styles.stateText}>Your local reading data could not be loaded.</Text><Pressable accessibilityRole="button" onPress={() => void loadInsights()} style={styles.retry}><Text style={styles.retryText}>TRY AGAIN</Text></Pressable></View>
      ) : (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.heroCard}>
            <Text style={styles.metricLabel}>VERSES EXPLORED</Text>
            <Text style={styles.heroValue}>{versesRead}<Text style={styles.heroTotal}> / 700</Text></Text>
            <View style={styles.track}><View style={[styles.fill, { width: `${Math.min(100, (versesRead / 700) * 100)}%` }]} /></View>
            <Text style={styles.heroCaption}>{Math.round((versesRead / 700) * 100)}% of the Bhagavad Gita explored</Text>
          </View>

          <View style={styles.metricsRow}>
            <View style={styles.metricCard}><Text style={styles.metricValue}>{streaks.currentStreak}</Text><Text style={styles.metricLabel}>CURRENT STREAK</Text><Text style={styles.metricHint}>consecutive days</Text></View>
            <View style={styles.metricCard}><Text style={styles.metricValue}>{streaks.bestStreak}</Text><Text style={styles.metricLabel}>BEST STREAK</Text><Text style={styles.metricHint}>consecutive days</Text></View>
          </View>
          <View style={styles.metricsRow}>
            <View style={styles.metricCard}><Text style={styles.metricValue}>{streaks.totalReadingDays}</Text><Text style={styles.metricLabel}>READING DAYS</Text><Text style={styles.metricHint}>days with a verse</Text></View>
            <View style={styles.metricCard}><Text style={styles.metricValue}>{chaptersCompleted}<Text style={styles.smallTotal}> / 18</Text></Text><Text style={styles.metricLabel}>CHAPTERS COMPLETE</Text><Text style={styles.metricHint}>all verses explored</Text></View>
          </View>

          <View style={styles.calendarCard}>
            <View style={styles.calendarHeader}><Text style={styles.calendarTitle}>YOUR READING RHYTHM</Text><Text style={styles.calendarRange}>LAST 28 DAYS</Text></View>
            <View style={styles.calendarGrid}>
              {calendar.map((day) => (
                <Pressable key={day.date} accessibilityRole="button" accessibilityLabel={`View reading history for ${day.date}${day.active ? ', reading activity' : ', no reading activity'}${day.isToday ? ', today' : ''}`} onPress={() => router.push(`/history?date=${day.date}`)} style={[styles.calendarDay, day.active && styles.calendarActive, day.isToday && styles.calendarToday]}>
                  <Text style={[styles.calendarDayText, day.active && styles.calendarActiveText]}>{day.dayNumber}</Text>
                </Pressable>
              ))}
            </View>
            <View style={styles.calendarLegend}><View style={styles.legendDot} /><Text style={styles.legendText}>Tap any day to view its reading history</Text></View>
          </View>

          <View style={styles.note}><Text style={styles.noteTitle}>A NOTE ON YOUR NUMBERS</Text><Text style={styles.noteText}>Progress counts unique verses opened and recorded on this device. Re-reading a verse on another day builds your reading streak, not your verse total.</Text></View>
          <Pressable accessibilityRole="link" onPress={() => router.push('/history')} style={styles.historyLink}><Text style={styles.historyText}>VIEW YOUR READING HISTORY →</Text></Pressable>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 24, paddingTop: 14, paddingBottom: 18 },
  back: { color: colors.antiqueGold, fontSize: 10, letterSpacing: 1.5, marginBottom: 28 },
  kicker: { color: colors.saffron, fontSize: 9, letterSpacing: 1.8 },
  title: { color: colors.textPrimary, fontSize: 31, fontWeight: '700', letterSpacing: -1, marginTop: 8 },
  subtitle: { color: colors.textSecondary, fontSize: 12, lineHeight: 19, marginTop: 7 },
  content: { paddingHorizontal: 20, paddingBottom: 34, gap: 12 },
  heroCard: { padding: 22, borderRadius: 20, borderWidth: 1, borderColor: '#665338', backgroundColor: '#211F29' },
  metricLabel: { color: colors.antiqueGold, fontSize: 8, letterSpacing: 1.4 },
  heroValue: { color: colors.textPrimary, fontSize: 42, fontWeight: '700', marginTop: 8 },
  heroTotal: { color: '#78869D', fontSize: 19, fontWeight: '500' },
  track: { height: 5, borderRadius: 3, backgroundColor: '#343348', overflow: 'hidden', marginTop: 15 },
  fill: { height: 5, borderRadius: 3, backgroundColor: colors.saffron },
  heroCaption: { color: colors.textSecondary, fontSize: 10, marginTop: 9 },
  metricsRow: { flexDirection: 'row', gap: 12 },
  metricCard: { flex: 1, minHeight: 108, padding: 16, borderRadius: 17, borderWidth: 1, borderColor: '#263149', backgroundColor: colors.surface, justifyContent: 'center' },
  metricValue: { color: colors.textPrimary, fontSize: 29, fontWeight: '700', marginBottom: 7 },
  smallTotal: { color: '#78869D', fontSize: 14 },
  calendarCard: { padding: 18, borderRadius: 18, borderWidth: 1, borderColor: '#263149', backgroundColor: colors.surface, marginTop: 2 },
  calendarHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  calendarTitle: { color: colors.antiqueGold, fontSize: 8, letterSpacing: 1.3 },
  calendarRange: { color: '#78869D', fontSize: 8, letterSpacing: 1 },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  calendarDay: { width: '12%', aspectRatio: 1, borderRadius: 9, backgroundColor: '#202A3C', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'transparent' },
  calendarActive: { backgroundColor: '#59442C', borderColor: '#8D642D' },
  calendarToday: { borderColor: colors.saffron, borderWidth: 1.5 },
  calendarDayText: { color: '#78869D', fontSize: 10 },
  calendarActiveText: { color: '#F4D8A4', fontWeight: '700' },
  calendarLegend: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 14 },
  legendDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#8D642D' },
  legendText: { color: colors.textSecondary, fontSize: 9 },
  metricHint: { color: '#78869D', fontSize: 9, marginTop: 5 },
  note: { padding: 17, borderRadius: 17, backgroundColor: '#151C2B', borderWidth: 1, borderColor: '#29344A', marginTop: 4 },
  noteTitle: { color: colors.antiqueGold, fontSize: 8, letterSpacing: 1.4 },
  noteText: { color: colors.textSecondary, fontSize: 11, lineHeight: 18, marginTop: 8 },
  historyLink: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  historyText: { color: colors.antiqueGold, fontSize: 9, letterSpacing: 1, fontWeight: '600' },
  state: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  stateText: { color: colors.textSecondary, fontSize: 12, lineHeight: 20, textAlign: 'center', marginTop: 10 },
  cardTitle: { color: colors.textPrimary, fontSize: 18, fontWeight: '600' },
  retry: { marginTop: 20, minHeight: 46, justifyContent: 'center', paddingHorizontal: 20, borderRadius: 24, borderWidth: 1, borderColor: '#665338' },
  retryText: { color: colors.antiqueGold, fontSize: 9, letterSpacing: 1.2, fontWeight: '600' },
});
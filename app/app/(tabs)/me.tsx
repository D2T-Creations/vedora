import { useCallback, useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';

import { getDailyReadingGoal, getLastReadVerseRef, getReadingActivityDates, getTodayReadVerseCount, saveDailyReadingGoal } from '@/src/repositories/bookmark.repository';
import { getVerseByReference } from '@/src/repositories/gita.repository';
import { calculateReadingStats, toLocalDateKey } from '@/src/utils/reading-stats';
import { colors } from '@/src/theme/colors';

type ReadingStats = { currentStreak: number; bestStreak: number; todayCount: number; totalReadingDays: number };

const EMPTY_STATS: ReadingStats = { currentStreak: 0, bestStreak: 0, todayCount: 0, totalReadingDays: 0 };

const LINKS = [
  { title: 'Saved verses', detail: 'Your personal collection', route: '/saved', icon: '◇' },
  { title: 'Daily verse', detail: 'A little wisdom for today', route: '/daily', icon: '✦' },
  { title: 'Reading insights', detail: 'Streaks, progress and activity', route: '/insights', icon: '◷' },
  { title: 'Reading history', detail: 'Revisit verses from earlier days', route: '/history', icon: '↺' },
  { title: 'Settings', detail: 'Reminders and local data', route: '/settings', icon: '⚙' },
  { title: 'About Vedora', detail: 'Sources and content corrections', route: '/about', icon: 'ⓘ' },
] as const;

export default function MeScreen() {
  const [lastReadRef, setLastReadRef] = useState<string | null>(null);
  const [stats, setStats] = useState(EMPTY_STATS);
  const [dailyGoal, setDailyGoal] = useState(1);

  const refresh = useCallback(async () => {
    try {
      const today = toLocalDateKey();
      const [lastRead, activityDates, todayCount, goal] = await Promise.all([
        getLastReadVerseRef(),
        getReadingActivityDates(),
        getTodayReadVerseCount(today),
        getDailyReadingGoal(),
      ]);
      setLastReadRef(lastRead);
      setStats(calculateReadingStats(activityDates, today, todayCount));
      setDailyGoal(goal);
    } catch (error) {
      console.error('Could not load your profile:', error);
    }
  }, []);

  useFocusEffect(useCallback(() => { void refresh(); }, [refresh]));

  const lastReadVerse = lastReadRef ? getVerseByReference(lastReadRef) : undefined;

  const changeDailyGoal = async (nextGoal: number) => {
    const next = Math.min(10, Math.max(1, nextGoal));
    setDailyGoal(next);
    try {
      await saveDailyReadingGoal(next);
    } catch (error) {
      console.error('Could not save daily reading goal:', error);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.kicker}>YOUR PERSONAL SPACE</Text>
          <Text style={styles.title}>Your journey.</Text>
          <Text style={styles.subtitle}>A little progress, one verse at a time.</Text>
        </View>

        <View style={styles.goalCard}>
          <View style={styles.goalCopy}>
            <Text style={styles.goalTitle}>Daily verse goal</Text>
            <Text style={styles.goalDetail}>{stats.todayCount} of {dailyGoal} verses read today</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Decrease daily verse goal" disabled={dailyGoal <= 1} onPress={() => void changeDailyGoal(dailyGoal - 1)} style={styles.goalButton}><Text style={styles.goalButtonText}>−</Text></Pressable>
          <Text style={styles.goalValue}>{dailyGoal}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Increase daily verse goal" disabled={dailyGoal >= 10} onPress={() => void changeDailyGoal(dailyGoal + 1)} style={styles.goalButton}><Text style={styles.goalButtonText}>+</Text></Pressable>
        </View>

        <View style={styles.statsCard}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>🔥 {stats.currentStreak}</Text>
            <Text style={styles.statLabel}>DAY STREAK</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{stats.todayCount}</Text>
            <Text style={styles.statLabel}>VERSES TODAY</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{stats.totalReadingDays}</Text>
            <Text style={styles.statLabel}>READING DAYS</Text>
          </View>
        </View>

        {lastReadVerse && (
          <Pressable accessibilityRole="link" onPress={() => router.navigate('/(tabs)')} style={styles.resumeCard}>
            <View style={styles.resumeCopy}>
              <Text style={styles.resumeKicker}>PICK UP WHERE YOU LEFT OFF</Text>
              <Text style={styles.resumeTitle}>Bhagavad Gita {lastReadVerse.ref}</Text>
            </View>
            <Text style={styles.resumeArrow}>CONTINUE →</Text>
          </Pressable>
        )}

        <Text style={styles.sectionTitle}>YOUR VEDORA</Text>
        <View style={styles.linkList}>
          {LINKS.map((link) => (
            <Pressable key={link.route} accessibilityRole="link" onPress={() => router.push(link.route)} style={({ pressed }) => [styles.linkRow, pressed && styles.pressed]}>
              <View style={styles.linkIcon}><Text style={styles.linkIconText}>{link.icon}</Text></View>
              <View style={styles.linkCopy}>
                <Text style={styles.linkTitle}>{link.title}</Text>
                <Text style={styles.linkDetail}>{link.detail}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.footer}>VEDORA · ANCIENT WISDOM. EVERYDAY CLARITY.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 36 },
  header: { paddingHorizontal: 4, paddingBottom: 20 },
  kicker: { color: colors.saffron, fontSize: 9, letterSpacing: 1.8 },
  title: { color: colors.textPrimary, fontSize: 32, fontWeight: '700', letterSpacing: -1, marginTop: 8 },
  subtitle: { color: colors.textSecondary, fontSize: 12, lineHeight: 19, marginTop: 6 },
  statsCard: { flexDirection: 'row', alignItems: 'center', paddingVertical: 18, paddingHorizontal: 12, borderRadius: 18, borderWidth: 1, borderColor: '#263149', backgroundColor: colors.surface },
  stat: { flex: 1, alignItems: 'center', gap: 5 },
  statValue: { color: colors.textPrimary, fontSize: 20, fontWeight: '700' },
  statLabel: { color: colors.antiqueGold, fontSize: 7, letterSpacing: 1 },
  divider: { width: 1, height: 34, backgroundColor: '#29344A' },
  goalCard: { marginTop: 12, padding: 14, borderRadius: 16, borderWidth: 1, borderColor: '#263149', backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', gap: 12 },
  goalCopy: { flex: 1, gap: 4 },
  goalTitle: { color: colors.textPrimary, fontSize: 12, fontWeight: '600' },
  goalDetail: { color: colors.textSecondary, fontSize: 9 },
  goalButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#29344A', alignItems: 'center', justifyContent: 'center' },
  goalButtonText: { color: colors.antiqueGold, fontSize: 18 },
  goalValue: { color: colors.textPrimary, fontSize: 14, fontWeight: '700' },
  resumeCard: { marginTop: 14, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#665338', backgroundColor: '#211F29', flexDirection: 'row', alignItems: 'center', gap: 10 },
  resumeCopy: { flex: 1 },
  resumeKicker: { color: colors.antiqueGold, fontSize: 8, letterSpacing: 1 },
  resumeTitle: { color: colors.textPrimary, fontSize: 13, fontWeight: '600', marginTop: 5 },
  resumeArrow: { color: colors.saffron, fontSize: 8, fontWeight: '700', letterSpacing: 0.6 },
  sectionTitle: { color: colors.antiqueGold, fontSize: 9, letterSpacing: 1.6, marginTop: 28, marginBottom: 10, paddingHorizontal: 4 },
  linkList: { borderRadius: 18, borderWidth: 1, borderColor: '#263149', backgroundColor: colors.surface, overflow: 'hidden' },
  linkRow: { minHeight: 72, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 13, borderBottomWidth: 1, borderBottomColor: '#29344A' },
  linkIcon: { width: 40, height: 40, borderRadius: 13, backgroundColor: '#2B2630', alignItems: 'center', justifyContent: 'center' },
  linkIconText: { color: colors.antiqueGold, fontSize: 19 },
  linkCopy: { flex: 1, gap: 4 },
  linkTitle: { color: colors.textPrimary, fontSize: 13, fontWeight: '600' },
  linkDetail: { color: colors.textSecondary, fontSize: 10 },
  chevron: { color: '#8290A6', fontSize: 25 },
  pressed: { opacity: 0.65 },
  footer: { color: '#56647A', fontSize: 8, letterSpacing: 1.3, textAlign: 'center', marginTop: 28 },
});

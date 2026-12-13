import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';

import { getReadingHistory, type ReadingHistoryEntry } from '@/src/repositories/bookmark.repository';
import { getVerseByReference } from '@/src/repositories/gita.repository';
import { colors } from '@/src/theme/colors';

function formatDate(dateKey: string) {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function isValidDateKey(value?: string): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(year, month - 1, day);
  return parsed.getFullYear() === year && parsed.getMonth() === month - 1 && parsed.getDate() === day;
}

export default function ReadingHistoryScreen() {
  const { date } = useLocalSearchParams<{ date?: string }>();
  const [entries, setEntries] = useState<ReadingHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadHistory = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setEntries(await getReadingHistory(500));
    } catch (cause) {
      console.error('Could not load reading history:', cause);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => { void loadHistory(); }, [loadHistory]));

  const days = useMemo(() => {
    const grouped = new Map<string, string[]>();
    for (const entry of entries) {
      const references = grouped.get(entry.activityDate) ?? [];
      references.push(entry.verseRef);
      grouped.set(entry.activityDate, references);
    }
    return [...grouped.entries()]
      .filter(([entryDate]) => !isValidDateKey(date) || entryDate === date)
      .map(([entryDate, references]) => ({ date: entryDate, references }));
  }, [date, entries]);

  const hasDateFilter = isValidDateKey(date);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" hitSlop={8} onPress={() => router.back()}>
          <Text style={styles.back}>‹ BACK</Text>
        </Pressable>
        <Text style={styles.kicker}>YOUR JOURNEY WITH THE GITA</Text>
        <Text style={styles.title}>{hasDateFilter ? 'That day.' : 'Reading history.'}</Text>
        <Text style={styles.subtitle}>{hasDateFilter ? formatDate(date) : 'A quiet record of the verses you have spent time with.'}</Text>
      </View>

      {loading ? (
        <View style={styles.state}><ActivityIndicator color={colors.saffron} /><Text style={styles.stateText}>Loading your reading history…</Text></View>
      ) : error ? (
        <View style={styles.state}>
          <Text style={styles.emptyTitle}>History unavailable</Text>
          <Text style={styles.stateText}>Your reading history could not be loaded.</Text>
          <Pressable accessibilityRole="button" onPress={() => void loadHistory()} style={styles.retry}><Text style={styles.retryText}>TRY AGAIN</Text></Pressable>
        </View>
      ) : days.length === 0 ? (
        <View style={styles.state}>
          <Text style={styles.emptyMark}>✦</Text>
          <Text style={styles.emptyTitle}>{hasDateFilter ? 'A quiet day.' : 'Your story starts here.'}</Text>
          <Text style={styles.stateText}>{hasDateFilter ? 'No verses were recorded on this day.' : 'Read a verse from the Today feed. It will appear here, saved only on this device.'}</Text>
          <Pressable accessibilityRole="link" onPress={() => hasDateFilter ? router.replace('/history') : router.replace('/(tabs)')} style={styles.retry}><Text style={styles.retryText}>{hasDateFilter ? 'VIEW ALL HISTORY →' : 'START READING →'}</Text></Pressable>
        </View>
      ) : (
        <FlatList
          data={days}
          keyExtractor={(item) => item.date}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.dayCard}>
              <View style={styles.dayHeader}>
                <Text style={styles.dayTitle}>{formatDate(item.date)}</Text>
                <Text style={styles.dayCount}>{item.references.length} {item.references.length === 1 ? 'VERSE' : 'VERSES'}</Text>
              </View>
              {item.references.map((reference) => {
                const verse = getVerseByReference(reference);
                return (
                  <Pressable
                    key={reference}
                    accessibilityRole="link"
                    accessibilityLabel={`Open Bhagavad Gita verse ${reference}`}
                    onPress={() => router.push(`/verse/${reference}`)}
                    style={({ pressed }) => [styles.verseRow, pressed && styles.pressed]}
                  >
                    <View style={styles.verseCopy}>
                      <Text style={styles.reference}>BHAGAVAD GITA · {reference}</Text>
                      <Text numberOfLines={2} style={styles.meaning}>{verse?.english ?? 'Open this verse'}</Text>
                    </View>
                    <Text style={styles.arrow}>›</Text>
                  </Pressable>
                );
              })}
            </View>
          )}
          ListFooterComponent={<Text style={styles.footer}>YOUR HISTORY IS STORED LOCALLY ON THIS DEVICE.</Text>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 24, paddingTop: 14, paddingBottom: 22 },
  back: { color: colors.antiqueGold, fontSize: 10, letterSpacing: 1.5, marginBottom: 28 },
  kicker: { color: colors.saffron, fontSize: 9, letterSpacing: 1.8 },
  title: { color: colors.textPrimary, fontSize: 31, fontWeight: '700', letterSpacing: -1, marginTop: 8 },
  subtitle: { color: colors.textSecondary, fontSize: 12, lineHeight: 19, marginTop: 7 },
  list: { paddingHorizontal: 20, paddingBottom: 32, gap: 14 },
  dayCard: { padding: 16, borderRadius: 18, borderWidth: 1, borderColor: '#263149', backgroundColor: colors.surface },
  dayHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, paddingBottom: 12 },
  dayTitle: { color: colors.textPrimary, fontSize: 13, fontWeight: '600', flex: 1 },
  dayCount: { color: colors.antiqueGold, fontSize: 8, letterSpacing: 1 },
  verseRow: { minHeight: 66, flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#29344A', paddingVertical: 10, gap: 12 },
  verseCopy: { flex: 1 },
  reference: { color: colors.saffron, fontSize: 8, letterSpacing: 1.1 },
  meaning: { color: '#D5DCE8', fontSize: 11, lineHeight: 17, marginTop: 5 },
  arrow: { color: colors.antiqueGold, fontSize: 22 },
  pressed: { opacity: 0.65 },
  state: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 42 },
  stateText: { color: colors.textSecondary, fontSize: 12, lineHeight: 20, textAlign: 'center', marginTop: 10 },
  emptyMark: { color: colors.antiqueGold, fontSize: 28 },
  emptyTitle: { color: colors.textPrimary, fontSize: 18, fontWeight: '600', marginTop: 12 },
  retry: { marginTop: 22, minHeight: 46, justifyContent: 'center', paddingHorizontal: 20, borderRadius: 24, borderWidth: 1, borderColor: '#665338' },
  retryText: { color: colors.antiqueGold, fontSize: 9, letterSpacing: 1.2, fontWeight: '600' },
  footer: { color: '#64718A', fontSize: 8, letterSpacing: 1.1, textAlign: 'center', paddingVertical: 18 },
});
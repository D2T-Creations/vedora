import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import {
  FlatList,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ListRenderItem,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { getAllVerses, getGitaChapters, getVerseByReference } from '@/src/repositories/gita.repository';
import { getDailyReadingGoal, getLastReadVerseRef, getReadingActivityDates, getSavedVerseRefs, getTodayReadVerseCount, recordReadVerse, saveDailyReadingGoal, saveLastReadVerseRef, toggleSavedVerse } from '@/src/repositories/bookmark.repository';
import { colors } from '@/src/theme/colors';
import type { Verse } from '@/src/types/verse';
import { calculateReadingStats, toLocalDateKey } from '@/src/utils/reading-stats';

export default function FeedScreen() {
  const verses = useMemo(() => getAllVerses(), []);
  const chapters = useMemo(() => getGitaChapters(), []);
  const chaptersByNumber = useMemo(() => new Map(chapters.map((chapter) => [chapter.n, chapter])), [chapters]);
  const [saved, setSaved] = useState<Set<string>>(() => new Set());
  const [activeIndex, setActiveIndex] = useState(0);
  const [resumeReference, setResumeReference] = useState<string | null>(null);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [readingStats, setReadingStats] = useState({ todayCount: 0, currentStreak: 0, bestStreak: 0, totalReadingDays: 0 });
  const [dailyGoal, setDailyGoal] = useState(1);
  const listRef = useRef<FlatList<Verse>>(null);
  const [feedHeight, setFeedHeight] = useState(0);
  const [language, setLanguage] = useState<'english' | 'hindi'>('english');
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();

  useEffect(() => {
    let active = true;
    getSavedVerseRefs()
      .then((references) => {
        if (active) setSaved(new Set(references));
      })
      .catch((error: unknown) => console.error('Could not load saved verses:', error));
    return () => { active = false; };
  }, []);

  const refreshReadingStats = useCallback(async () => {
    const today = toLocalDateKey();
    const [activityDates, todayCount, goal] = await Promise.all([
      getReadingActivityDates(),
      getTodayReadVerseCount(today),
      getDailyReadingGoal(),
    ]);
    setReadingStats(calculateReadingStats(activityDates, today, todayCount));
    setDailyGoal(goal);
  }, []);

  useEffect(() => {
    void refreshReadingStats().catch((error: unknown) => console.error('Could not load reading stats:', error));
  }, [refreshReadingStats]);

  useFocusEffect(useCallback(() => {
    let active = true;
    setProgressLoaded(false);
    getLastReadVerseRef()
      .then((reference) => {
        if (!active) return;
        const index = reference ? verses.findIndex((verse) => verse.ref === reference) : -1;
        if (index >= 0) {
          setActiveIndex(index);
          setResumeReference(reference ?? null);
        } else {
          setActiveIndex(0);
          setResumeReference(null);
        }
        setProgressLoaded(true);
      })
      .catch((error: unknown) => {
        console.error('Could not load reading progress:', error);
        if (active) setProgressLoaded(true);
      });
    return () => { active = false; };
  }, [verses]));

  useEffect(() => {
    if (!progressLoaded || !feedHeight || activeIndex === 0) return;
    listRef.current?.scrollToIndex({ index: activeIndex, animated: false });
  }, [activeIndex, feedHeight, progressLoaded]);

  useEffect(() => {
    if (!progressLoaded || !feedHeight || !verses[activeIndex]) return;
    void recordReadVerse(verses[activeIndex].ref, toLocalDateKey())
      .then(refreshReadingStats)
      .catch((error: unknown) => console.error('Could not record current reading activity:', error));
  }, [activeIndex, feedHeight, progressLoaded, refreshReadingStats, verses]);

  const handleToggleSaved = useCallback(async (ref: string) => {
    try {
      const isSaved = await toggleSavedVerse(ref);
      setSaved((current) => {
        const next = new Set(current);
        if (isSaved) next.add(ref);
        else next.delete(ref);
        return next;
      });
    } catch (error) {
      console.error('Could not update saved verse:', error);
    }
  }, []);

  const handleScrollEnd = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!feedHeight) return;
    const index = Math.min(verses.length - 1, Math.round(event.nativeEvent.contentOffset.y / feedHeight));
    setActiveIndex(index);
    setResumeReference(verses[index].ref);
    void saveLastReadVerseRef(verses[index].ref).catch((error: unknown) => {
      console.error('Could not save reading progress:', error);
    });
  }, [feedHeight, verses]);

  const resumeVerse = resumeReference ? getVerseByReference(resumeReference) : undefined;
  const resumeIndex = resumeReference ? verses.findIndex((verse) => verse.ref === resumeReference) : -1;
  const resumeReading = useCallback(() => {
    if (resumeIndex < 0) return;
    listRef.current?.scrollToIndex({ index: resumeIndex, animated: true });
  }, [resumeIndex]);

  const changeDailyGoal = useCallback(async (nextGoal: number) => {
    const next = Math.min(10, Math.max(1, nextGoal));
    setDailyGoal(next);
    try {
      await saveDailyReadingGoal(next);
    } catch (error) {
      console.error('Could not save daily reading goal:', error);
    }
  }, []);

  const getFeedItemLayout = useCallback((_: ArrayLike<Verse> | null | undefined, index: number) => ({
    length: feedHeight,
    offset: feedHeight * index,
    index,
  }), [feedHeight]);

  const renderVerse: ListRenderItem<Verse> = useCallback(({ item, index }) => {
    const chapter = chaptersByNumber.get(item.chapter);
    const isSaved = saved.has(item.ref);

    return (
      <View style={[styles.page, { height: feedHeight || height }]}>
        <View style={styles.verseCard}>
          <View style={styles.cardTopRow}>
            <View style={styles.eyebrowWrap}>
              <View style={styles.liveDot} />
              <Text style={styles.eyebrow}>BHAGAVAD GITA</Text>
            </View>
            <Text style={styles.counter}>{String(index + 1).padStart(3, '0')} / 700</Text>
          </View>

          <ScrollView
            style={styles.verseContent}
            contentContainerStyle={styles.verseContentInner}
            nestedScrollEnabled
            bounces={false}
            showsVerticalScrollIndicator
          >
            <Text style={styles.chapterLabel}>CHAPTER {item.chapter} · {chapter?.english ?? 'The Gita'}</Text>
            <Pressable onPress={() => router.push(`/verse/${item.ref}`)} accessibilityRole="link">
              <Text style={styles.reference}>VERSE {item.ref} · VIEW DETAILS</Text>
            </Pressable>
            <View style={styles.ornament}><View style={styles.ornamentLine} /><Text style={styles.ornamentMark}>✦</Text><View style={styles.ornamentLine} /></View>
            <Text style={styles.sanskrit}>{item.sanskrit}</Text>
            <Text style={styles.transliteration}>{item.iast}</Text>
            <View style={styles.meaningBlock}>
              <Text style={styles.meaningLabel}>MEANING</Text>
              <Text style={styles.meaning}>{language === 'english' ? item.english : item.hindi}</Text>
            </View>
          </ScrollView>

          <View style={styles.cardBottom}>
            <View style={styles.languageSwitch}>
              <Pressable accessibilityRole="radio" accessibilityLabel="English translation" accessibilityState={{ selected: language === 'english' }} onPress={() => setLanguage('english')} style={[styles.languageOption, language === 'english' && styles.languageActive]}>
                <Text style={[styles.languageText, language === 'english' && styles.languageTextActive]}>EN</Text>
              </Pressable>
              <Pressable accessibilityRole="radio" accessibilityLabel="Hindi translation" accessibilityState={{ selected: language === 'hindi' }} onPress={() => setLanguage('hindi')} style={[styles.languageOption, language === 'hindi' && styles.languageActive]}>
                <Text style={[styles.languageText, language === 'hindi' && styles.languageTextActive]}>हि</Text>
              </Pressable>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={isSaved ? `Remove verse ${item.ref} from saved verses` : `Save verse ${item.ref}`}
              onPress={() => void handleToggleSaved(item.ref)}
              style={({ pressed }) => [styles.saveButton, pressed && styles.pressed]}
            >
              <Text style={[styles.saveIcon, isSaved && styles.savedIcon]}>{isSaved ? '◆' : '◇'}</Text>
              <Text style={styles.saveText}>{isSaved ? 'SAVED' : 'SAVE VERSE'}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  }, [chaptersByNumber, feedHeight, handleToggleSaved, height, language, saved]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>vedora<Text style={styles.brandDot}>.</Text></Text>
          <Text style={styles.tagline}>ANCIENT WISDOM. EVERYDAY CLARITY.</Text>
        </View>
        <Pressable accessibilityRole="link" accessibilityLabel="Reading settings" onPress={() => router.push('/settings')} style={styles.profileButton}>
          <Text style={styles.profileInitial}>ॐ</Text>
        </Pressable>
      </View>

      <Pressable accessibilityRole="link" onPress={() => router.push('/daily')} style={styles.dailyLink}>
        <Text style={styles.dailyLinkText}>✦  OPEN TODAY'S VERSE  <Text style={styles.dailyArrow}>→</Text></Text>
      </Pressable>

      {resumeVerse && (
        <Pressable accessibilityRole="button" accessibilityLabel={`Continue reading at Bhagavad Gita ${resumeVerse.ref}`} onPress={resumeReading} style={styles.resumeLink}>
          <View style={styles.resumeCopy}>
            <Text style={styles.resumeKicker}>PICK UP WHERE YOU LEFT OFF</Text>
            <Text style={styles.resumeTitle}>Chapter {resumeVerse.chapter} · Verse {resumeVerse.ref.split('.')[1]}</Text>
          </View>
          <Text style={styles.resumeArrow}>CONTINUE →</Text>
        </Pressable>
      )}

      <View style={styles.progressCard}>
        <View style={styles.streakBlock}>
          <Text accessibilityLabel={`${readingStats.currentStreak} day current reading streak`} style={styles.streakNumber}>🔥 {readingStats.currentStreak}</Text>
          <Text style={styles.progressLabel}>DAY STREAK</Text>
          <Text style={styles.progressMeta}>Best: {readingStats.bestStreak}</Text>
        </View>
        <View style={styles.progressDivider} />
        <View style={styles.goalBlock}>
          <View style={styles.goalTop}>
            <Text accessibilityLiveRegion="polite" accessibilityLabel={`${readingStats.todayCount} of ${dailyGoal} verses read today`} style={styles.goalCount}>{readingStats.todayCount}/{dailyGoal}</Text>
            <Text style={styles.progressLabel}>TODAY</Text>
          </View>
          <View style={styles.goalControls}>
            <Pressable accessibilityRole="button" accessibilityLabel="Decrease daily verse goal" disabled={dailyGoal <= 1} onPress={() => void changeDailyGoal(dailyGoal - 1)} style={styles.goalAdjust}><Text style={styles.goalAdjustText}>−</Text></Pressable>
            <Text style={styles.goalHint}>VERSE GOAL</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Increase daily verse goal" disabled={dailyGoal >= 10} onPress={() => void changeDailyGoal(dailyGoal + 1)} style={styles.goalAdjust}><Text style={styles.goalAdjustText}>+</Text></Pressable>
          </View>
          <View style={styles.goalTrack}><View style={[styles.goalFill, { width: `${Math.min(100, (readingStats.todayCount / dailyGoal) * 100)}%` }]} /></View>
        </View>
      </View>

      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionKicker}>A MOMENT OF STILLNESS</Text>
          <Text style={styles.sectionTitle}>Wisdom, one verse at a time.</Text>
        </View>
        <Text style={styles.savedCount}>{saved.size} SAVED</Text>
      </View>

      <View style={styles.feed} onLayout={(event) => setFeedHeight(event.nativeEvent.layout.height)}>
        {feedHeight > 0 && (
          <FlatList
            ref={listRef}
            data={verses}
            renderItem={renderVerse}
            keyExtractor={(item) => item.ref}
            pagingEnabled
            decelerationRate="fast"
            showsVerticalScrollIndicator={false}
            onMomentumScrollEnd={handleScrollEnd}
            initialNumToRender={2}
            maxToRenderPerBatch={3}
            windowSize={4}
            removeClippedSubviews
            getItemLayout={getFeedItemLayout}
            onScrollToIndexFailed={({ index }) => {
              requestAnimationFrame(() => listRef.current?.scrollToOffset({ offset: feedHeight * index, animated: false }));
            }}
          />
        )}
      </View>
      <View style={[styles.footerHint, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        <Text style={styles.footerArrow}>↑</Text>
        <Text style={styles.footerText}>SWIPE UP TO CONTINUE YOUR READING</Text>
        <Text style={styles.footerPosition}>{String(activeIndex + 1).padStart(3, '0')}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { color: colors.textPrimary, fontSize: 29, fontWeight: '700', letterSpacing: -1.3 },
  brandDot: { color: colors.saffron },
  tagline: { color: colors.textSecondary, fontSize: 8, letterSpacing: 2, marginTop: 2 },
  profileButton: { width: 42, height: 42, borderRadius: 21, borderWidth: 1, borderColor: '#665338', alignItems: 'center', justifyContent: 'center', backgroundColor: '#171B25' },
  profileInitial: { color: colors.antiqueGold, fontSize: 20 },
  dailyLink: { marginHorizontal: 24, marginBottom: 17, paddingVertical: 11, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1, borderColor: '#665338', backgroundColor: '#171B25' },
  dailyLinkText: { color: colors.antiqueGold, fontSize: 9, fontWeight: '600', letterSpacing: 1.3, textAlign: 'center' },
  dailyArrow: { color: colors.saffron, fontSize: 13 },
  resumeLink: { marginHorizontal: 24, marginTop: -8, marginBottom: 14, paddingHorizontal: 14, paddingVertical: 11, borderRadius: 14, borderWidth: 1, borderColor: '#665338', backgroundColor: '#211F29', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  resumeCopy: { flex: 1 },
  resumeKicker: { color: colors.antiqueGold, fontSize: 8, letterSpacing: 1.1 },
  resumeTitle: { color: colors.textPrimary, fontSize: 12, fontWeight: '600', marginTop: 4 },
  resumeArrow: { color: colors.saffron, fontSize: 8, letterSpacing: 1, fontWeight: '700' },
  progressCard: { marginHorizontal: 24, marginBottom: 17, padding: 13, borderRadius: 16, borderWidth: 1, borderColor: '#263149', backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center' },
  streakBlock: { width: 92 },
  streakNumber: { color: colors.textPrimary, fontSize: 20, fontWeight: '700' },
  progressLabel: { color: colors.antiqueGold, fontSize: 8, letterSpacing: 1.1, marginTop: 3 },
  progressMeta: { color: '#718099', fontSize: 9, marginTop: 4 },
  progressDivider: { width: 1, height: 48, backgroundColor: '#29344A', marginHorizontal: 12 },
  goalBlock: { flex: 1 },
  goalTop: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  goalCount: { color: colors.textPrimary, fontSize: 16, fontWeight: '700' },
  goalControls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 3 },
  goalHint: { color: '#718099', fontSize: 8, letterSpacing: 1 },
  goalAdjust: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#29344A', alignItems: 'center', justifyContent: 'center' },
  goalAdjustText: { color: colors.antiqueGold, fontSize: 15, lineHeight: 18 },
  goalTrack: { height: 3, borderRadius: 2, backgroundColor: '#29344A', marginTop: 7, overflow: 'hidden' },
  goalFill: { height: 3, borderRadius: 2, backgroundColor: colors.saffron },
  sectionHeading: { paddingHorizontal: 24, paddingBottom: 16, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  sectionKicker: { color: colors.saffron, fontSize: 9, letterSpacing: 2, marginBottom: 6 },
  sectionTitle: { color: colors.textPrimary, fontSize: 18, fontWeight: '600', letterSpacing: -0.4 },
  savedCount: { color: colors.textSecondary, fontSize: 9, letterSpacing: 1.2, paddingBottom: 3 },
  feed: { flex: 1 },
  page: { paddingHorizontal: 16, paddingBottom: 8 },
  verseCard: { flex: 1, borderRadius: 24, backgroundColor: colors.surface, borderWidth: 1, borderColor: '#263149', paddingHorizontal: 22, paddingTop: 22, paddingBottom: 18, justifyContent: 'space-between', overflow: 'hidden' },
  cardTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrowWrap: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.saffron },
  eyebrow: { color: colors.antiqueGold, fontSize: 9, letterSpacing: 2 },
  counter: { color: '#718099', fontSize: 10, letterSpacing: 1.2 },
  verseContent: { flex: 1 },
  verseContentInner: { flexGrow: 1, justifyContent: 'center', paddingVertical: 20 },
  chapterLabel: { color: colors.textSecondary, fontSize: 10, letterSpacing: 1.5, textAlign: 'center', textTransform: 'uppercase' },
  reference: { color: colors.saffron, fontSize: 12, fontWeight: '600', letterSpacing: 1.4, textAlign: 'center', marginTop: 7 },
  ornament: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, marginVertical: 24 },
  ornamentLine: { width: 34, height: 1, backgroundColor: '#665338' },
  ornamentMark: { color: colors.antiqueGold, fontSize: 12 },
  sanskrit: { color: '#F5E8D0', fontSize: 25, lineHeight: 43, textAlign: 'center', fontWeight: '500' },
  transliteration: { color: '#8994A8', fontSize: 12, lineHeight: 20, textAlign: 'center', marginTop: 18, fontStyle: 'italic' },
  meaningBlock: { marginTop: 28, paddingTop: 20, borderTopWidth: 1, borderTopColor: '#29344A' },
  meaningLabel: { color: colors.saffron, fontSize: 9, letterSpacing: 2, textAlign: 'center', marginBottom: 10 },
  meaning: { color: '#E1E6EF', fontSize: 15, lineHeight: 24, textAlign: 'center' },
  cardBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  languageSwitch: { flexDirection: 'row', backgroundColor: '#0B1220', borderRadius: 18, padding: 3 },
  languageOption: { minWidth: 44, minHeight: 44, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  languageActive: { backgroundColor: '#29344A' },
  languageText: { color: '#8390A5', fontSize: 11, fontWeight: '600' },
  languageTextActive: { color: colors.textPrimary },
  saveButton: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 9, paddingHorizontal: 12, borderRadius: 18, borderWidth: 1, borderColor: '#665338' },
  saveIcon: { color: colors.antiqueGold, fontSize: 16 },
  savedIcon: { color: colors.saffron },
  saveText: { color: '#E7D4B5', fontSize: 9, letterSpacing: 1.2, fontWeight: '600' },
  pressed: { opacity: 0.65 },
  footerHint: { paddingTop: 12, paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  footerArrow: { color: colors.saffron, fontSize: 15 },
  footerText: { color: '#718099', fontSize: 8, letterSpacing: 1.3 },
  footerPosition: { color: '#718099', fontSize: 9, position: 'absolute', right: 24 },
});
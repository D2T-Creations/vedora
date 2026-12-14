import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ListRenderItem,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bookmark, Heart, MessageCircle, Send } from 'lucide-react-native';

import { getAllVerses } from '@/src/repositories/gita.repository';
import { getLastReadVerseRef, getSavedVerseRefs, recordReadVerse, saveLastReadVerseRef, toggleSavedVerse } from '@/src/repositories/bookmark.repository';
import { colors } from '@/src/theme/colors';
import type { Verse } from '@/src/types/verse';
import { toLocalDateKey } from '@/src/utils/reading-stats';

export default function FeedScreen() {
  const verses = useMemo(() => getAllVerses(), []);
  const [saved, setSaved] = useState<Set<string>>(() => new Set());
  const [resumeIndex, setResumeIndex] = useState(0);
  const [resumeLoaded, setResumeLoaded] = useState(false);
  const listRef = useRef<FlatList<Verse>>(null);
  const [feedHeight, setFeedHeight] = useState(0);
  const [language, setLanguage] = useState<'english' | 'hindi'>('english');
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

  useFocusEffect(useCallback(() => {
    let active = true;
    setResumeLoaded(false);
    getLastReadVerseRef()
      .then((reference) => {
        if (!active) return;
        const index = reference ? verses.findIndex((verse) => verse.ref === reference) : 0;
        setResumeIndex(index >= 0 ? index : 0);
        setResumeLoaded(true);
      })
      .catch((error: unknown) => {
        console.error('Could not restore reading position:', error);
        if (active) setResumeLoaded(true);
      });
    return () => { active = false; };
  }, [verses]));

  useEffect(() => {
    if (!resumeLoaded || !feedHeight || resumeIndex === 0) return;
    listRef.current?.scrollToIndex({ index: resumeIndex, animated: false });
  }, [feedHeight, resumeIndex, resumeLoaded]);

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
    const reference = verses[index].ref;
    void Promise.all([saveLastReadVerseRef(reference), recordReadVerse(reference, toLocalDateKey())])
      .catch((error: unknown) => console.error('Could not save reading progress:', error));
  }, [feedHeight, verses]);

  const getFeedItemLayout = useCallback((_: ArrayLike<Verse> | null | undefined, index: number) => ({
    length: feedHeight,
    offset: feedHeight * index,
    index,
  }), [feedHeight]);

  const renderVerse: ListRenderItem<Verse> = useCallback(({ item, index }) => {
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
            <Text style={styles.chapterLabel}>CHAPTER {item.chapter}</Text>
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

          <View style={styles.actionRail}>
            <View style={styles.actionItem}>
              <Heart color="#FFFFFF" size={29} strokeWidth={1.8} />
              <Text style={styles.actionLabel}>Like</Text>
            </View>
            <View style={styles.actionItem}>
              <MessageCircle color="#FFFFFF" size={28} strokeWidth={1.8} />
              <Text style={styles.actionLabel}>Comment</Text>
            </View>
            <View style={styles.actionItem}>
              <Send color="#FFFFFF" size={27} strokeWidth={1.8} />
              <Text style={styles.actionLabel}>Share</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={isSaved ? `Remove verse ${item.ref} from saved verses` : `Save verse ${item.ref}`}
              accessibilityState={{ selected: isSaved }}
              onPress={() => void handleToggleSaved(item.ref)}
              style={({ pressed }) => [styles.actionItem, pressed && styles.pressed]}
            >
              <Bookmark color={isSaved ? colors.saffron : '#FFFFFF'} fill={isSaved ? colors.saffron : 'transparent'} size={27} strokeWidth={1.8} />
              <Text style={styles.actionLabel}>{isSaved ? 'Saved' : 'Save'}</Text>
            </Pressable>
          </View>

          <View style={styles.cardBottom}>
            <View style={styles.languageSwitch}>
              <Pressable accessibilityRole="radio" accessibilityLabel="English translation" accessibilityState={{ selected: language === 'english' }} onPress={() => setLanguage('english')} style={[styles.languageOption, language === 'english' && styles.languageActive]}>
                <Text style={[styles.languageText, language === 'english' && styles.languageTextActive]}>EN</Text>
              </Pressable>
              <Pressable accessibilityRole="radio" accessibilityLabel="Hindi translation" accessibilityState={{ selected: language === 'hindi' }} onPress={() => setLanguage('hindi')} style={[styles.languageOption, language === 'hindi' && styles.languageActive]}>
                <Text style={[styles.languageText, language === 'hindi' && styles.languageTextActive]}>हि</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    );
  }, [feedHeight, handleToggleSaved, height, language, saved]);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <View style={styles.feed} onLayout={(event) => setFeedHeight(event.nativeEvent.layout.height)}>
        {feedHeight > 0 && resumeLoaded && (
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
  page: { paddingHorizontal: 20, paddingBottom: 8 },
  verseCard: { flex: 1, backgroundColor: 'transparent', borderWidth: 0, borderRadius: 0, paddingHorizontal: 8, paddingTop: 18, paddingBottom: 16, justifyContent: 'space-between', overflow: 'hidden' },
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
  meaningBlock: { marginTop: 28, paddingTop: 20 },
  meaningLabel: { color: colors.saffron, fontSize: 9, letterSpacing: 2, textAlign: 'center', marginBottom: 10 },
  meaning: { color: '#E1E6EF', fontSize: 15, lineHeight: 24, textAlign: 'center' },
  cardBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start' },
  languageSwitch: { flexDirection: 'row', backgroundColor: '#0B1220', borderRadius: 18, padding: 3 },
  languageOption: { minWidth: 44, minHeight: 44, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  languageActive: { backgroundColor: '#29344A' },
  languageText: { color: '#8390A5', fontSize: 11, fontWeight: '600' },
  languageTextActive: { color: colors.textPrimary },
  actionRail: { position: 'absolute', right: 0, bottom: 78, alignItems: 'center', gap: 22 },
  actionItem: { minWidth: 42, minHeight: 42, alignItems: 'center', justifyContent: 'center', gap: 4 },
  actionLabel: { color: '#FFFFFF', fontSize: 9, fontWeight: '600', textShadowColor: '#000000', textShadowRadius: 4 },
  pressed: { opacity: 0.65 },
  footerHint: { paddingTop: 12, paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  footerArrow: { color: colors.saffron, fontSize: 15 },
  footerText: { color: '#718099', fontSize: 8, letterSpacing: 1.3 },
  footerPosition: { color: '#718099', fontSize: 9, position: 'absolute', right: 24 },
});
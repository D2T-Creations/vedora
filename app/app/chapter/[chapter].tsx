import { useCallback, useState } from 'react';
import { useLocalSearchParams, router, useFocusEffect } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getChapterVerses, getGitaChapters } from '@/src/repositories/gita.repository';
import { getReadVerseRefsForChapter } from '@/src/repositories/bookmark.repository';
import { colors } from '@/src/theme/colors';

export default function ChapterScreen() {
  const { chapter: chapterParam } = useLocalSearchParams<{ chapter: string }>();
  const chapterNumber = Number(chapterParam);
  const chapter = getGitaChapters().find((item) => item.n === chapterNumber);
  const verses = getChapterVerses(chapterNumber);
  const [readRefs, setReadRefs] = useState<string[]>([]);

  const refreshProgress = useCallback(async () => {
    try {
      setReadRefs(await getReadVerseRefsForChapter(chapterNumber));
    } catch (error) {
      console.error('Could not load chapter progress:', error);
    }
  }, [chapterNumber]);

  useFocusEffect(useCallback(() => { void refreshProgress(); }, [refreshProgress]));

  if (!chapter) {
    return (
      <SafeAreaView style={styles.screen}>
        <Pressable onPress={() => router.back()}><Text style={styles.back}>‹ BACK</Text></Pressable>
        <Text style={styles.notFound}>Chapter not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}><Text style={styles.back}>‹ CHAPTERS</Text></Pressable>
        <Text style={styles.kicker}>CHAPTER {String(chapter.n).padStart(2, '0')}</Text>
        <Text style={styles.title}>{chapter.english}</Text>
        <Text style={styles.sanskrit}>{chapter.sanskrit}</Text>
        <Text style={styles.subtitle}>{readRefs.length} of {chapter.verses} verses explored · Select a verse to read its meaning.</Text>
        <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${Math.min(100, (readRefs.length / chapter.verses) * 100)}%` }]} /></View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${readRefs.length === chapter.verses ? 'Revisit' : 'Continue'} chapter ${chapter.n} at verse ${verses.find((verse) => !readRefs.includes(verse.ref))?.ref ?? verses[0]?.ref}`}
          onPress={() => {
            const nextVerse = verses.find((verse) => !readRefs.includes(verse.ref)) ?? verses[0];
            if (nextVerse) router.push(`/verse/${nextVerse.ref}`);
          }}
          style={styles.continueButton}
        >
          <Text style={styles.continueText}>{readRefs.length === chapter.verses ? 'REVISIT CHAPTER' : 'CONTINUE READING'} →</Text>
        </Pressable>
      </View>
      <FlatList
        data={verses}
        keyExtractor={(verse) => verse.ref}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable accessibilityRole="link" accessibilityLabel={`Open verse ${item.ref}${readRefs.includes(item.ref) ? ', already explored' : ', not yet explored'}`} onPress={() => router.push(`/verse/${item.ref}`)} style={({ pressed }) => [styles.verseRow, pressed && styles.pressed]}>
            <View style={styles.verseNumber}><Text style={styles.numberText}>{String(item.verse).padStart(2, '0')}</Text></View>
            <View style={styles.verseCopy}>
              <Text style={styles.verseReference}>VERSE {item.ref}</Text>
              <Text style={styles.verseMeaning} numberOfLines={2}>{item.english}</Text>
              {readRefs.includes(item.ref) && <Text style={styles.readLabel}>✓ EXPLORED</Text>}
            </View>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 22 },
  back: { color: colors.antiqueGold, fontSize: 10, letterSpacing: 1.5, marginBottom: 24 },
  kicker: { color: colors.saffron, fontSize: 9, letterSpacing: 2, marginBottom: 9 },
  title: { color: colors.textPrimary, fontSize: 29, fontWeight: '700', letterSpacing: -0.8 },
  sanskrit: { color: colors.antiqueGold, fontSize: 17, marginTop: 7 },
  subtitle: { color: colors.textSecondary, fontSize: 12, lineHeight: 19, marginTop: 10 },
  progressTrack: { height: 4, borderRadius: 2, backgroundColor: '#29344A', overflow: 'hidden', marginTop: 14 },
  progressFill: { height: 4, borderRadius: 2, backgroundColor: colors.saffron },
  continueButton: { minHeight: 44, alignSelf: 'flex-start', justifyContent: 'center', paddingHorizontal: 16, borderRadius: 22, borderWidth: 1, borderColor: '#665338', marginTop: 14 },
  continueText: { color: colors.antiqueGold, fontSize: 9, letterSpacing: 1.1, fontWeight: '600' },
  list: { paddingHorizontal: 16, paddingBottom: 28, gap: 9 },
  verseRow: { minHeight: 78, borderRadius: 16, borderWidth: 1, borderColor: '#263149', backgroundColor: colors.surface, paddingHorizontal: 14, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 13 },
  verseNumber: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#2B2630', alignItems: 'center', justifyContent: 'center' },
  numberText: { color: colors.antiqueGold, fontSize: 12, fontWeight: '700' },
  verseCopy: { flex: 1, gap: 5 },
  verseReference: { color: colors.saffron, fontSize: 9, letterSpacing: 1.2 },
  verseMeaning: { color: colors.textPrimary, fontSize: 12, lineHeight: 18 },
  readLabel: { color: colors.antiqueGold, fontSize: 8, letterSpacing: 1, marginTop: 5 },
  chevron: { color: '#8290A6', fontSize: 24 },
  pressed: { opacity: 0.7 },
  notFound: { color: colors.textPrimary, fontSize: 18, padding: 24 },
});
import { useEffect, useState } from 'react';
import { Linking, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getGitaChapters, getGitaCorpusMetadata, getVerseByReference } from '@/src/repositories/gita.repository';
import { getSavedVerseRefs, toggleSavedVerse } from '@/src/repositories/bookmark.repository';
import { colors } from '@/src/theme/colors';
import { RecitationPlayer } from '@/src/features/audio/RecitationPlayer';

export default function VerseDetailScreen() {
  const { ref } = useLocalSearchParams<{ ref: string }>();
  const verse = getVerseByReference(ref ?? '');
  const [language, setLanguage] = useState<'english' | 'hindi'>('english');
  const [saved, setSaved] = useState(false);
  const chapter = verse ? getGitaChapters().find((item) => item.n === verse.chapter) : undefined;
  const source = getGitaCorpusMetadata();

  useEffect(() => {
    if (verse) {
      getSavedVerseRefs().then((references) => setSaved(references.includes(verse.ref))).catch((error: unknown) => console.error('Could not load bookmark state:', error));
    }
  }, [verse]);

  if (!verse) {
    return (
      <SafeAreaView style={styles.screen}>
        <Pressable onPress={() => router.back()}><Text style={styles.back}>‹ BACK</Text></Pressable>
        <Text style={styles.notFound}>Verse not found.</Text>
      </SafeAreaView>
    );
  }

  const handleBookmark = async () => {
    const nextSaved = await toggleSavedVerse(verse.ref);
    setSaved(nextSaved);
  };

  const handleShare = async () => {
    const meaning = language === 'english' ? verse.english : verse.hindi;
    const message = [
      `Bhagavad Gita ${verse.ref}`,
      '',
      verse.sanskrit,
      verse.iast,
      '',
      meaning,
      '',
      `— ${source.publisher}`,
      source.sourceUrl,
      '',
      'Shared from Vedora',
    ].join('\n');

    try {
      await Share.share({ message, title: `Bhagavad Gita ${verse.ref}` });
    } catch (error) {
      console.error('Could not share verse:', error);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <Pressable accessibilityRole="button" accessibilityLabel="Go back" hitSlop={8} onPress={() => router.back()}><Text style={styles.back}>‹ BACK</Text></Pressable>
          <View style={styles.actions}>
            <Pressable accessibilityRole="button" accessibilityLabel="Create a verse card" onPress={() => router.push(`/verse-card/${verse.ref}`)} style={styles.actionButton}>
              <Text style={styles.bookmarkText}>▧ CARD</Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Share this verse" onPress={() => void handleShare()} style={styles.actionButton}>
              <Text style={styles.bookmarkText}>↗ SHARE</Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel={saved ? 'Remove saved verse' : 'Save verse'} onPress={() => void handleBookmark()} style={styles.actionButton}>
              <Text style={styles.bookmarkText}>{saved ? '◆ SAVED' : '◇ SAVE'}</Text>
            </Pressable>
          </View>
        </View>
        <Text style={styles.kicker}>BHAGAVAD GITA · CHAPTER {verse.chapter}</Text>
        <Text style={styles.title}>Verse {verse.ref}</Text>
        <Text style={styles.chapter}>{chapter?.english}</Text>
        <View style={styles.divider}><View style={styles.dividerLine} /><Text style={styles.dividerMark}>✦</Text><View style={styles.dividerLine} /></View>
        <Text style={styles.sanskrit}>{verse.sanskrit}</Text>
        <Text style={styles.transliteration}>{verse.iast}</Text>
        <View style={styles.languageSwitch}>
          <Pressable accessibilityRole="radio" accessibilityLabel="English translation" accessibilityState={{ selected: language === 'english' }} onPress={() => setLanguage('english')} style={[styles.languageOption, language === 'english' && styles.languageActive]}><Text style={[styles.languageText, language === 'english' && styles.languageTextActive]}>ENGLISH</Text></Pressable>
          <Pressable accessibilityRole="radio" accessibilityLabel="Hindi translation" accessibilityState={{ selected: language === 'hindi' }} onPress={() => setLanguage('hindi')} style={[styles.languageOption, language === 'hindi' && styles.languageActive]}><Text style={[styles.languageText, language === 'hindi' && styles.languageTextActive]}>हिन्दी</Text></Pressable>
        </View>
        <Text style={styles.meaningLabel}>MEANING</Text>
        <Text style={styles.meaning}>{language === 'english' ? verse.english : verse.hindi}</Text>
        <RecitationPlayer chapter={verse.chapter} />
        {verse.terms.length > 0 && (
          <View style={styles.termsBlock}>
            <Text style={styles.meaningLabel}>RELATED THEMES</Text>
            <View style={styles.terms}>{verse.terms.map((term) => <View key={term} style={styles.term}><Text style={styles.termText}>{term}</Text></View>)}</View>
          </View>
        )}
        <View style={styles.sourceBlock}>
          <Text style={styles.meaningLabel}>TEXT & TRANSLATION SOURCE</Text>
          <Text style={styles.sourceTitle}>{source.publisher}</Text>
          <Text style={styles.sourceCopy}>The Bhagavad Gita — 700 verses, Sanskrit with English and Hindi translation.</Text>
          <Text
            accessibilityRole="link"
            onPress={() => void Linking.openURL(source.sourceUrl)}
            style={styles.sourceUrl}
          >
            {source.sourceUrl}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 44 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 34 },
  back: { color: colors.antiqueGold, fontSize: 10, letterSpacing: 1.5 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  actionButton: { borderWidth: 1, borderColor: '#665338', borderRadius: 18, paddingVertical: 9, paddingHorizontal: 12 },
  bookmarkText: { color: colors.antiqueGold, fontSize: 9, letterSpacing: 1.1 },
  kicker: { color: colors.saffron, fontSize: 9, letterSpacing: 1.8, textAlign: 'center' },
  title: { color: colors.textPrimary, fontSize: 30, fontWeight: '700', textAlign: 'center', marginTop: 8 },
  chapter: { color: colors.textSecondary, fontSize: 12, textAlign: 'center', marginTop: 5 },
  divider: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, marginVertical: 30 },
  dividerLine: { width: 42, height: 1, backgroundColor: '#665338' },
  dividerMark: { color: colors.antiqueGold, fontSize: 12 },
  sanskrit: { color: '#F5E8D0', fontSize: 27, lineHeight: 48, textAlign: 'center' },
  transliteration: { color: '#8994A8', fontSize: 13, lineHeight: 23, textAlign: 'center', fontStyle: 'italic', marginTop: 20 },
  languageSwitch: { flexDirection: 'row', alignSelf: 'center', backgroundColor: colors.surface, borderRadius: 20, padding: 4, marginTop: 34, marginBottom: 25 },
  languageOption: { minHeight: 44, borderRadius: 17, paddingVertical: 10, paddingHorizontal: 20, justifyContent: 'center' },
  languageActive: { backgroundColor: '#29344A' },
  languageText: { color: '#8390A5', fontSize: 9, letterSpacing: 1.1 },
  languageTextActive: { color: colors.textPrimary },
  meaningLabel: { color: colors.saffron, fontSize: 9, letterSpacing: 1.8, marginBottom: 11 },
  meaning: { color: '#E1E6EF', fontSize: 16, lineHeight: 27 },
  termsBlock: { marginTop: 32 },
  terms: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  term: { borderRadius: 14, backgroundColor: colors.surfaceElevated, paddingVertical: 7, paddingHorizontal: 11 },
  termText: { color: colors.antiqueGold, fontSize: 10 },
  sourceBlock: { marginTop: 38, padding: 17, borderRadius: 16, borderWidth: 1, borderColor: '#263149', backgroundColor: colors.surface },
  sourceTitle: { color: colors.textPrimary, fontSize: 13, fontWeight: '600' },
  sourceCopy: { color: colors.textSecondary, fontSize: 11, lineHeight: 18, marginTop: 6 },
  sourceUrl: { color: colors.antiqueGold, fontSize: 10, lineHeight: 16, marginTop: 8 },
  notFound: { color: colors.textPrimary, fontSize: 18, padding: 24 },
});
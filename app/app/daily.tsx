import { useEffect, useMemo, useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { getAllVerses, getGitaChapters, getGitaCorpusMetadata } from '@/src/repositories/gita.repository';
import { getSavedVerseRefs, toggleSavedVerse } from '@/src/repositories/bookmark.repository';
import { getDailyVerse } from '@/src/utils/daily-verse';
import { colors } from '@/src/theme/colors';

export default function DailyVerseScreen() {
  const verse = useMemo(() => getDailyVerse(getAllVerses()), []);
  const [language, setLanguage] = useState<'english' | 'hindi'>('english');
  const [saved, setSaved] = useState(false);
  const chapter = verse ? getGitaChapters().find((item) => item.n === verse.chapter) : undefined;
  const source = getGitaCorpusMetadata();
  const today = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

  useEffect(() => {
    if (!verse) return;
    getSavedVerseRefs()
      .then((references) => setSaved(references.includes(verse.ref)))
      .catch((error: unknown) => console.error('Could not load daily verse bookmark:', error));
  }, [verse]);

  if (!verse) {
    return <SafeAreaView style={styles.screen}><Text style={styles.meaning}>Daily verse unavailable.</Text></SafeAreaView>;
  }

  const handleSave = async () => {
    try {
      setSaved(await toggleSavedVerse(verse.ref));
    } catch (error) {
      console.error('Could not save daily verse:', error);
    }
  };

  const handleShare = async () => {
    const meaning = language === 'english' ? verse.english : verse.hindi;
    const message = [`Bhagavad Gita ${verse.ref}`, '', verse.sanskrit, verse.iast, '', meaning, '', `— ${source.publisher}`, source.sourceUrl, '', 'Shared from Vedora'].join('\n');
    try {
      await Share.share({ message, title: `Daily verse · Bhagavad Gita ${verse.ref}` });
    } catch (error) {
      console.error('Could not share daily verse:', error);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" hitSlop={8} onPress={() => router.back()}><Text style={styles.back}>‹ BACK</Text></Pressable>
        <View style={styles.hero}>
          <Text style={styles.kicker}>A LITTLE WISDOM FOR TODAY</Text>
          <Text style={styles.title}>Your daily verse.</Text>
          <Text style={styles.date}>{today}</Text>
          <View style={styles.ornament}><View style={styles.line} /><Text style={styles.mark}>✦</Text><View style={styles.line} /></View>
          <Text style={styles.reference}>BHAGAVAD GITA · {verse.ref}</Text>
          <Text style={styles.chapter}>{chapter?.english}</Text>
          <Text style={styles.sanskrit}>{verse.sanskrit}</Text>
          <Text style={styles.transliteration}>{verse.iast}</Text>
        </View>

        <View style={styles.translationHeader}>
          <Text style={styles.kicker}>REFLECT ON THIS</Text>
          <View style={styles.languageSwitch}>
            <Pressable accessibilityRole="radio" accessibilityLabel="English translation" accessibilityState={{ selected: language === 'english' }} onPress={() => setLanguage('english')} style={[styles.languageOption, language === 'english' && styles.languageActive]}><Text style={[styles.languageText, language === 'english' && styles.languageTextActive]}>EN</Text></Pressable>
            <Pressable accessibilityRole="radio" accessibilityLabel="Hindi translation" accessibilityState={{ selected: language === 'hindi' }} onPress={() => setLanguage('hindi')} style={[styles.languageOption, language === 'hindi' && styles.languageActive]}><Text style={[styles.languageText, language === 'hindi' && styles.languageTextActive]}>हि</Text></Pressable>
          </View>
        </View>
        <Text style={styles.meaning}>{language === 'english' ? verse.english : verse.hindi}</Text>

        <View style={styles.actions}>
          <Pressable accessibilityRole="button" onPress={() => void handleSave()} style={styles.actionButton}><Text style={styles.actionText}>{saved ? '◆ SAVED' : '◇ SAVE VERSE'}</Text></Pressable>
          <Pressable accessibilityRole="button" onPress={() => void handleShare()} style={styles.actionButton}><Text style={styles.actionText}>↗ SHARE</Text></Pressable>
        </View>
        <Pressable accessibilityRole="link" onPress={() => router.push(`/verse/${verse.ref}`)} style={styles.readButton}>
          <Text style={styles.readButtonText}>READ FULL VERSE <Text style={styles.arrow}>→</Text></Text>
        </Pressable>
        <Text style={styles.source}>Source: {source.publisher}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 24, paddingTop: 14, paddingBottom: 48 },
  back: { color: colors.antiqueGold, fontSize: 10, letterSpacing: 1.5, marginBottom: 28 },
  hero: { alignItems: 'center', paddingVertical: 18, paddingHorizontal: 12, borderRadius: 24, borderWidth: 1, borderColor: '#263149', backgroundColor: colors.surface },
  kicker: { color: colors.saffron, fontSize: 9, letterSpacing: 1.8 },
  title: { color: colors.textPrimary, fontSize: 30, fontWeight: '700', letterSpacing: -0.8, marginTop: 9 },
  date: { color: colors.textSecondary, fontSize: 12, marginTop: 5 },
  ornament: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 24 },
  line: { width: 38, height: 1, backgroundColor: '#665338' },
  mark: { color: colors.antiqueGold, fontSize: 12 },
  reference: { color: colors.saffron, fontSize: 10, letterSpacing: 1.5 },
  chapter: { color: colors.textSecondary, fontSize: 12, marginTop: 6 },
  sanskrit: { color: '#F5E8D0', fontSize: 26, lineHeight: 45, textAlign: 'center', marginTop: 25 },
  transliteration: { color: '#8994A8', fontSize: 12, lineHeight: 21, textAlign: 'center', fontStyle: 'italic', marginTop: 16 },
  translationHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 30, marginBottom: 15 },
  languageSwitch: { flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 16, padding: 3 },
  languageOption: { minWidth: 44, minHeight: 44, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  languageActive: { backgroundColor: '#29344A' },
  languageText: { color: '#8390A5', fontSize: 10, fontWeight: '600' },
  languageTextActive: { color: colors.textPrimary },
  meaning: { color: '#E1E6EF', fontSize: 16, lineHeight: 27 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 28 },
  actionButton: { flex: 1, alignItems: 'center', borderWidth: 1, borderColor: '#665338', borderRadius: 18, paddingVertical: 13 },
  actionText: { color: colors.antiqueGold, fontSize: 10, letterSpacing: 1.1 },
  readButton: { alignItems: 'center', backgroundColor: '#29344A', borderRadius: 18, paddingVertical: 16, marginTop: 12 },
  readButtonText: { color: colors.textPrimary, fontSize: 10, fontWeight: '700', letterSpacing: 1.3 },
  arrow: { color: colors.saffron, fontSize: 14 },
  source: { color: '#718099', fontSize: 9, textAlign: 'center', marginTop: 22 },
});
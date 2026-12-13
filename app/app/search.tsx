import { useCallback, useDeferredValue, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { searchVerses } from '@/src/repositories/gita.repository';
import { colors } from '@/src/theme/colors';
import type { Verse } from '@/src/types/verse';

const RESULT_LIMIT = 80;

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [language, setLanguage] = useState<'english' | 'hindi'>('english');
  const results = useMemo(() => searchVerses(deferredQuery, RESULT_LIMIT + 1), [deferredQuery]);
  const isSearching = query !== deferredQuery;
  const hasMore = results.length > RESULT_LIMIT;
  const visibleResults = hasMore ? results.slice(0, RESULT_LIMIT) : results;

  const renderResult = useCallback(({ item }: { item: Verse }) => (
    <Pressable
      accessibilityRole="link"
      onPress={() => router.push(`/verse/${item.ref}`)}
      style={({ pressed }) => [styles.resultCard, pressed && styles.pressed]}
    >
      <View style={styles.resultTop}>
        <Text style={styles.reference}>BHAGAVAD GITA · {item.ref}</Text>
        <Text style={styles.speaker}>{item.speaker.toUpperCase()}</Text>
      </View>
      <Text style={styles.sanskrit} numberOfLines={2}>{item.sanskrit}</Text>
      <Text style={styles.meaning} numberOfLines={3}>{language === 'english' ? item.english : item.hindi}</Text>
      <Text style={styles.openLabel}>READ VERSE  →</Text>
    </Pressable>
  ), [language]);

  return (
    <SafeAreaView style={styles.screen}>
      <FlatList
        data={visibleResults}
        keyExtractor={(item) => item.ref}
        renderItem={renderResult}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        updateCellsBatchingPeriod={50}
        windowSize={5}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListHeaderComponent={(
          <View style={styles.header}>
            <Pressable accessibilityRole="button" accessibilityLabel="Go back to Explore" onPress={() => router.back()} style={styles.backButton}>
              <Text style={styles.back}>‹ EXPLORE</Text>
            </Pressable>
            <Text style={styles.kicker}>FIND A MOMENT OF WISDOM</Text>
            <Text style={styles.title}>Search the Gita.</Text>
            <Text style={styles.subtitle}>Search all 700 verses by word, meaning, Sanskrit or reference.</Text>
            <View style={styles.inputWrap}>
              <Text style={styles.inputIcon}>⌕</Text>
              <TextInput
                accessibilityLabel="Search Bhagavad Gita verses"
                value={query}
                onChangeText={setQuery}
                placeholder="Try karma, dharma, 2.47..."
                placeholderTextColor="#78869D"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
                style={styles.input}
              />
              {query.length > 0 && <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => setQuery('')}><Text style={styles.clear}>×</Text></Pressable>}
            </View>
            <View style={styles.resultBar}>
              <Text accessibilityLiveRegion="polite" style={styles.resultCount}>{isSearching ? 'SEARCHING…' : query.trim() ? `${results.length}${hasMore ? '+' : ''} MATCHES` : 'POPULAR LANGUAGES'}</Text>
              <View style={styles.languageSwitch}>
                <Pressable accessibilityRole="radio" accessibilityLabel="English results" accessibilityState={{ selected: language === 'english' }} onPress={() => setLanguage('english')} style={[styles.languageOption, language === 'english' && styles.languageActive]}><Text style={[styles.languageText, language === 'english' && styles.languageTextActive]}>EN</Text></Pressable>
                <Pressable accessibilityRole="radio" accessibilityLabel="Hindi results" accessibilityState={{ selected: language === 'hindi' }} onPress={() => setLanguage('hindi')} style={[styles.languageOption, language === 'hindi' && styles.languageActive]}><Text style={[styles.languageText, language === 'hindi' && styles.languageTextActive]}>हि</Text></Pressable>
              </View>
            </View>
            {!query.trim() && (
              <View style={styles.suggestions}>
                {['dharma', 'karma', 'yoga', 'peace', '2.47'].map((term) => (
                <Pressable key={term} accessibilityRole="button" accessibilityLabel={`Search for ${term}`} onPress={() => setQuery(term)} style={styles.suggestion}><Text style={styles.suggestionText}>{term}</Text></Pressable>
                ))}
              </View>
            )}
            {!isSearching && deferredQuery.trim() && results.length === 0 && (
              <View style={styles.emptyState}>
                <Text style={styles.emptyMark}>⌕</Text>
                <Text style={styles.emptyTitle}>No verses found</Text>
                <Text style={styles.emptyCopy}>Try another word, a Sanskrit term, or a reference like 2.47.</Text>
              </View>
            )}
          </View>
        )}
        ListFooterComponent={hasMore ? <Text style={styles.footerNote}>Showing first {RESULT_LIMIT} matches. Refine your search to see more specific results.</Text> : undefined}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { paddingHorizontal: 16, paddingBottom: 30, gap: 10 },
  header: { paddingHorizontal: 8, paddingTop: 12, paddingBottom: 18 },
  backButton: { alignSelf: 'flex-start', marginBottom: 25 },
  back: { color: colors.antiqueGold, fontSize: 10, letterSpacing: 1.5 },
  kicker: { color: colors.saffron, fontSize: 9, letterSpacing: 2, marginBottom: 9 },
  title: { color: colors.textPrimary, fontSize: 32, fontWeight: '700', letterSpacing: -1 },
  subtitle: { color: colors.textSecondary, fontSize: 13, lineHeight: 20, marginTop: 8, maxWidth: 300 },
  inputWrap: { minHeight: 56, borderRadius: 17, borderWidth: 1, borderColor: '#354158', backgroundColor: '#151F30', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, marginTop: 22 },
  inputIcon: { color: colors.antiqueGold, fontSize: 27, marginRight: 10 },
  input: { flex: 1, color: colors.textPrimary, fontSize: 14, paddingVertical: 14 },
  clear: { color: colors.textSecondary, fontSize: 24, paddingHorizontal: 4 },
  resultBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20 },
  resultCount: { color: '#8C9AB0', fontSize: 9, letterSpacing: 1.5, fontWeight: '700' },
  languageSwitch: { flexDirection: 'row', borderRadius: 9, padding: 3, backgroundColor: '#1B2638' },
  languageOption: { minWidth: 44, minHeight: 44, paddingVertical: 6, alignItems: 'center', justifyContent: 'center', borderRadius: 7 },
  languageActive: { backgroundColor: '#3B3027' },
  languageText: { color: '#8995A8', fontSize: 10, fontWeight: '700' },
  languageTextActive: { color: colors.antiqueGold },
  suggestions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  suggestion: { borderWidth: 1, borderColor: '#344056', backgroundColor: '#151F30', paddingHorizontal: 13, paddingVertical: 9, borderRadius: 20 },
  suggestionText: { color: '#D4DCE8', fontSize: 11 },
  resultCard: { borderRadius: 17, borderWidth: 1, borderColor: '#263149', backgroundColor: colors.surface, padding: 17, gap: 9 },
  resultTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  reference: { color: colors.saffron, fontSize: 9, letterSpacing: 1.2 },
  speaker: { color: '#78869D', fontSize: 8, letterSpacing: 1 },
  sanskrit: { color: '#F5E8D0', fontSize: 19, lineHeight: 31, textAlign: 'center', marginVertical: 3 },
  meaning: { color: '#D7DFEA', fontSize: 12, lineHeight: 20 },
  openLabel: { color: colors.antiqueGold, fontSize: 9, letterSpacing: 1.3, marginTop: 2 },
  emptyState: { alignItems: 'center', paddingVertical: 32, paddingHorizontal: 20 },
  emptyMark: { color: colors.antiqueGold, fontSize: 38, marginBottom: 10 },
  emptyTitle: { color: colors.textPrimary, fontSize: 17, fontWeight: '600' },
  emptyCopy: { color: colors.textSecondary, fontSize: 12, lineHeight: 19, textAlign: 'center', marginTop: 7 },
  footerNote: { color: colors.textSecondary, fontSize: 11, lineHeight: 18, textAlign: 'center', padding: 12 },
  pressed: { opacity: 0.72 },
});
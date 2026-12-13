import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getGitaChapters } from '@/src/repositories/gita.repository';
import { colors } from '@/src/theme/colors';

export default function ChaptersScreen() {
  const chapters = getGitaChapters();

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerCopy}>
            <Text style={styles.kicker}>EXPLORE THE WISDOM</Text>
            <Text style={styles.title}>18 chapters.</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Search all Bhagavad Gita verses" onPress={() => router.push('/search')} style={styles.searchButton}>
            <Text style={styles.searchIcon}>⌕</Text>
          </Pressable>
        </View>
        <Text style={styles.subtitle}>One timeless conversation between Krishna and Arjuna.</Text>
      </View>
      <FlatList
        data={chapters}
        keyExtractor={(chapter) => String(chapter.n)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable accessibilityRole="button" onPress={() => router.push(`/chapter/${item.n}`)} style={({ pressed }) => [styles.chapterCard, pressed && styles.pressed]}>
            <View style={styles.chapterNumber}><Text style={styles.numberText}>{String(item.n).padStart(2, '0')}</Text></View>
            <View style={styles.chapterCopy}>
              <Text style={styles.chapterName}>{item.english}</Text>
              <Text style={styles.chapterSanskrit}>{item.sanskrit}</Text>
              <Text style={styles.chapterMeta}>{item.verses} VERSES · CHAPTER {item.n}</Text>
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
  header: { paddingHorizontal: 24, paddingTop: 22, paddingBottom: 20 },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerCopy: { flex: 1 },
  searchButton: { width: 46, height: 46, borderRadius: 15, borderWidth: 1, borderColor: '#3A3540', backgroundColor: '#211F29', alignItems: 'center', justifyContent: 'center' },
  searchIcon: { color: colors.antiqueGold, fontSize: 29, lineHeight: 32 },
  kicker: { color: colors.saffron, fontSize: 9, letterSpacing: 2, marginBottom: 10 },
  title: { color: colors.textPrimary, fontSize: 32, fontWeight: '700', letterSpacing: -1 },
  subtitle: { color: colors.textSecondary, fontSize: 13, lineHeight: 20, marginTop: 8, maxWidth: 280 },
  list: { paddingHorizontal: 16, paddingBottom: 28, gap: 10 },
  chapterCard: { minHeight: 94, borderRadius: 18, borderWidth: 1, borderColor: '#263149', backgroundColor: colors.surface, padding: 15, flexDirection: 'row', alignItems: 'center', gap: 14 },
  chapterNumber: { width: 44, height: 44, borderRadius: 14, backgroundColor: '#2B2630', alignItems: 'center', justifyContent: 'center' },
  numberText: { color: colors.antiqueGold, fontSize: 15, fontWeight: '700' },
  chapterCopy: { flex: 1 },
  chapterName: { color: colors.textPrimary, fontSize: 15, fontWeight: '600' },
  chapterSanskrit: { color: colors.antiqueGold, fontSize: 12, marginTop: 3 },
  chapterMeta: { color: '#78869D', fontSize: 8, letterSpacing: 1.2, marginTop: 7 },
  chevron: { color: '#8290A6', fontSize: 26, paddingHorizontal: 3 },
  pressed: { opacity: 0.7 },
});
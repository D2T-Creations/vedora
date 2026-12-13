import { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getVerseByReference } from '@/src/repositories/gita.repository';
import { getSavedVerseRefs, toggleSavedVerse } from '@/src/repositories/bookmark.repository';
import { colors } from '@/src/theme/colors';
import type { Verse } from '@/src/types/verse';

export default function SavedScreen() {
  const [verses, setVerses] = useState<Verse[]>([]);

  const loadSavedVerses = useCallback(async () => {
    try {
      const references = await getSavedVerseRefs();
      setVerses(references.map(getVerseByReference).filter((verse): verse is Verse => Boolean(verse)));
    } catch (error) {
      console.error('Could not load saved verses:', error);
    }
  }, []);

  useFocusEffect(useCallback(() => {
    void loadSavedVerses();
  }, [loadSavedVerses]));

  const removeBookmark = async (reference: string) => {
    await toggleSavedVerse(reference);
    await loadSavedVerses();
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.kicker}>YOUR PERSONAL COLLECTION</Text>
        <Text style={styles.title}>Saved verses.</Text>
        <Text style={styles.subtitle}>{verses.length} verses kept close.</Text>
      </View>
      <FlatList
        data={verses}
        keyExtractor={(verse) => verse.ref}
        contentContainerStyle={[styles.list, verses.length === 0 && styles.emptyList]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={(
          <View style={styles.emptyState}>
            <Text style={styles.emptyMark}>◇</Text>
            <Text style={styles.emptyTitle}>No saved verses yet</Text>
            <Text style={styles.emptyCopy}>Save a verse while reading. It will be waiting here whenever you return.</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Pressable accessibilityRole="link" accessibilityLabel={`Read saved verse ${item.ref}`} style={styles.cardContent} onPress={() => router.push(`/verse/${item.ref}`)}>
              <Text style={styles.reference}>BHAGAVAD GITA · {item.ref}</Text>
              <Text style={styles.sanskrit} numberOfLines={2}>{item.sanskrit}</Text>
              <Text style={styles.meaning} numberOfLines={3}>{item.english}</Text>
              <Text style={styles.openLabel}>READ VERSE  →</Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel={`Remove verse ${item.ref} from saved verses`} onPress={() => void removeBookmark(item.ref)} style={styles.removeButton}>
              <Text style={styles.removeText}>REMOVE</Text>
            </Pressable>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 24, paddingTop: 22, paddingBottom: 20 },
  kicker: { color: colors.saffron, fontSize: 9, letterSpacing: 2, marginBottom: 10 },
  title: { color: colors.textPrimary, fontSize: 32, fontWeight: '700', letterSpacing: -1 },
  subtitle: { color: colors.textSecondary, fontSize: 13, marginTop: 8 },
  list: { paddingHorizontal: 16, paddingBottom: 28, gap: 12 },
  emptyList: { flexGrow: 1, justifyContent: 'center' },
  emptyState: { alignItems: 'center', paddingHorizontal: 36, paddingBottom: 70 },
  emptyMark: { color: colors.antiqueGold, fontSize: 42, marginBottom: 16 },
  emptyTitle: { color: colors.textPrimary, fontSize: 18, fontWeight: '600' },
  emptyCopy: { color: colors.textSecondary, fontSize: 13, lineHeight: 21, textAlign: 'center', marginTop: 8 },
  card: { borderRadius: 18, borderWidth: 1, borderColor: '#263149', backgroundColor: colors.surface, padding: 18 },
  cardContent: { gap: 9 },
  reference: { color: colors.saffron, fontSize: 9, letterSpacing: 1.5 },
  sanskrit: { color: '#F5E8D0', fontSize: 20, lineHeight: 34, textAlign: 'center', marginVertical: 4 },
  meaning: { color: '#D7DFEA', fontSize: 13, lineHeight: 21 },
  openLabel: { color: colors.antiqueGold, fontSize: 9, letterSpacing: 1.4, marginTop: 5 },
  removeButton: { alignSelf: 'flex-end', paddingTop: 14, paddingLeft: 16, minHeight: 44, justifyContent: 'center' },
  removeText: { color: '#A9B2C3', fontSize: 9, letterSpacing: 1.2 },
});
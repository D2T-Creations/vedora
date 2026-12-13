import { useState } from 'react';
import { Alert, Linking, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { getGitaCorpusMetadata } from '@/src/repositories/gita.repository';
import { colors } from '@/src/theme/colors';

const CORRECTION_URL = 'https://github.com/D2T-Creations/vedora/issues/new?template=content-correction.yml';

async function openExternalUrl(url: string) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert('Unable to open link', 'Please try again later.');
  }
}

export default function AboutScreen() {
  const metadata = getGitaCorpusMetadata();
  const [expanded, setExpanded] = useState(false);

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" hitSlop={8} onPress={() => router.back()}>
          <Text style={styles.back}>‹ BACK</Text>
        </Pressable>
        <Text style={styles.kicker}>ABOUT THIS EXPERIENCE</Text>
        <Text style={styles.title}>About Vedora.</Text>
        <Text style={styles.subtitle}>A quieter way to read, reflect on, and return to the Bhagavad Gita.</Text>

        <View style={styles.card}>
          <Text style={styles.cardKicker}>SCRIPTURE LIBRARY</Text>
          <Text style={styles.cardTitle}>The Bhagavad Gita</Text>
          <Text style={styles.description}>{metadata.counts.verses} verses across {metadata.counts.chapters} chapters, with Sanskrit, IAST transliteration, and English and Hindi meanings.</Text>
          <View style={styles.stats}>
            <View><Text style={styles.statValue}>{metadata.counts.chapters}</Text><Text style={styles.statLabel}>CHAPTERS</Text></View>
            <View><Text style={styles.statValue}>{metadata.counts.verses}</Text><Text style={styles.statLabel}>VERSES</Text></View>
          </View>
          <Text style={styles.publisher}>Corpus publisher: {metadata.publisher}</Text>
          <Pressable accessibilityRole="link" onPress={() => void openExternalUrl(metadata.sourceUrl)} style={styles.linkButton}>
            <Text style={styles.linkText}>READ SOURCE & CONTENT NOTES ↗</Text>
          </Pressable>
        </View>

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>TEXTS & ATTRIBUTION</Text>
          <Text style={styles.noteText}>Vedora presents sourced scripture text and translations for reading and study. Translation rights and reuse terms can differ from the public-domain status of the original Sanskrit. Please consult the linked source for its stated terms.</Text>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded }} onPress={() => setExpanded((value) => !value)} style={styles.disclosure}>
            <Text style={styles.disclosureText}>{expanded ? 'HIDE EDITORIAL NOTE −' : 'HOW WE HANDLE CORRECTIONS +'}</Text>
          </Pressable>
          {expanded && <Text style={styles.noteText}>Reported issues should include the exact chapter and verse, affected field, proposed correction, and a verifiable source. Changes are reviewed for accuracy and reuse rights before release.</Text>}
        </View>

        <Pressable accessibilityRole="link" onPress={() => void openExternalUrl(CORRECTION_URL)} style={styles.reportButton}>
          <Text style={styles.reportTitle}>FOUND A CONTENT ISSUE?</Text>
          <Text style={styles.reportText}>Report a verse, translation, transliteration, or attribution issue.</Text>
          <Text style={styles.linkText}>REPORT A CORRECTION ↗</Text>
        </Pressable>

        <Text style={styles.footer}>VEDORA · ANCIENT WISDOM. EVERYDAY CLARITY.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 24, paddingTop: 14, paddingBottom: 36 },
  back: { color: colors.antiqueGold, fontSize: 10, letterSpacing: 1.5, marginBottom: 30 },
  kicker: { color: colors.saffron, fontSize: 9, letterSpacing: 1.8 },
  title: { color: colors.textPrimary, fontSize: 34, fontWeight: '700', letterSpacing: -1, marginTop: 8 },
  subtitle: { color: colors.textSecondary, fontSize: 13, lineHeight: 21, marginTop: 7, marginBottom: 24 },
  card: { padding: 20, borderRadius: 20, borderWidth: 1, borderColor: '#665338', backgroundColor: colors.surface },
  cardKicker: { color: colors.saffron, fontSize: 9, letterSpacing: 1.6 },
  cardTitle: { color: colors.textPrimary, fontSize: 21, fontWeight: '700', marginTop: 10 },
  description: { color: colors.textSecondary, fontSize: 12, lineHeight: 20, marginTop: 8 },
  stats: { flexDirection: 'row', gap: 42, marginTop: 20, marginBottom: 16 },
  statValue: { color: colors.antiqueGold, fontSize: 24, fontWeight: '700' },
  statLabel: { color: '#8290A6', fontSize: 8, letterSpacing: 1.3, marginTop: 3 },
  publisher: { color: colors.textSecondary, fontSize: 11, lineHeight: 18, borderTopWidth: 1, borderTopColor: '#29344A', paddingTop: 14 },
  linkButton: { minHeight: 44, justifyContent: 'center', marginTop: 8 },
  linkText: { color: colors.saffron, fontSize: 10, fontWeight: '700', letterSpacing: 1.1 },
  noteCard: { marginTop: 16, padding: 18, borderRadius: 18, backgroundColor: '#151C2B', borderWidth: 1, borderColor: '#29344A' },
  noteTitle: { color: colors.antiqueGold, fontSize: 9, letterSpacing: 1.4 },
  noteText: { color: colors.textSecondary, fontSize: 12, lineHeight: 20, marginTop: 9 },
  disclosure: { minHeight: 44, justifyContent: 'center', marginTop: 5 },
  disclosureText: { color: colors.saffron, fontSize: 9, fontWeight: '700', letterSpacing: 1 },
  reportButton: { marginTop: 16, padding: 18, borderRadius: 18, borderWidth: 1, borderColor: '#665338', backgroundColor: '#171B25' },
  reportTitle: { color: colors.textPrimary, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  reportText: { color: colors.textSecondary, fontSize: 11, lineHeight: 18, marginTop: 6, marginBottom: 8 },
  footer: { color: '#56647A', fontSize: 8, letterSpacing: 1.4, textAlign: 'center', marginTop: 30 },
});
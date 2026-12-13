import { useRef, useState } from 'react';
import { Alert, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';

import { getGitaCorpusMetadata, getVerseByReference } from '@/src/repositories/gita.repository';
import { colors } from '@/src/theme/colors';

export default function VerseCardScreen() {
  const { ref } = useLocalSearchParams<{ ref: string }>();
  const verse = getVerseByReference(ref ?? '');
  const cardRef = useRef<React.ElementRef<typeof View>>(null);
  const [language, setLanguage] = useState<'english' | 'hindi'>('english');
  const [exporting, setExporting] = useState(false);
  const source = getGitaCorpusMetadata();

  const shareCard = async () => {
    if (!cardRef.current || exporting) return;
    setExporting(true);
    try {
      const uri = await captureRef(cardRef.current, { format: 'png', quality: 1, result: 'tmpfile' });
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: `Bhagavad Gita ${verse?.ref}` });
      } else {
        await Share.share({ message: `Bhagavad Gita ${verse?.ref}\n${verse?.sanskrit}\n${language === 'english' ? verse?.english : verse?.hindi}\nShared from Vedora` });
      }
    } catch (error) {
      console.error('Could not export verse card:', error);
      Alert.alert('Could not share card', 'Please try again.');
    } finally {
      setExporting(false);
    }
  };

  if (!verse) {
    return <SafeAreaView style={styles.screen}><Pressable onPress={() => router.back()}><Text style={styles.back}>‹ BACK</Text></Pressable><Text style={styles.notFound}>Verse not found.</Text></SafeAreaView>;
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}><Text style={styles.back}>‹ BACK</Text></Pressable>
          <Text style={styles.headerTitle}>VERSE CARD</Text>
          <View style={{ width: 42 }} />
        </View>

        <View ref={cardRef} collapsable={false} style={styles.card}>
          <View style={styles.cardTop}>
            <Text style={styles.om}>ॐ</Text>
            <Text style={styles.cardEyebrow}>THE BHAGAVAD GITA</Text>
            <View style={styles.goldRule} />
          </View>
          <Text style={styles.sanskrit}>{verse.sanskrit}</Text>
          <Text style={styles.iast}>{verse.iast}</Text>
          <View style={styles.cardDivider}><View style={styles.dividerLine} /><Text style={styles.flower}>✦</Text><View style={styles.dividerLine} /></View>
          <Text style={styles.translation}>{language === 'english' ? verse.english : verse.hindi}</Text>
          <View style={styles.cardFooter}>
            <Text style={styles.reference}>BHAGAVAD GITA · {verse.ref}</Text>
            <Text style={styles.brand}>VEDORA</Text>
          </View>
        </View>

        <Text style={styles.source}>Text & translation: {source.publisher}</Text>
        <View style={styles.languageSwitch}>
          <Pressable onPress={() => setLanguage('english')} style={[styles.languageOption, language === 'english' && styles.languageActive]}><Text style={[styles.languageText, language === 'english' && styles.languageTextActive]}>ENGLISH</Text></Pressable>
          <Pressable onPress={() => setLanguage('hindi')} style={[styles.languageOption, language === 'hindi' && styles.languageActive]}><Text style={[styles.languageText, language === 'hindi' && styles.languageTextActive]}>हिन्दी</Text></Pressable>
        </View>
        <Pressable accessibilityRole="button" disabled={exporting} onPress={() => void shareCard()} style={[styles.shareButton, exporting && styles.disabled]}>
          <Text style={styles.shareText}>{exporting ? 'PREPARING CARD…' : '↗  SHARE IMAGE'}</Text>
        </Pressable>
        <Text style={styles.hint}>Exports a high-quality PNG. Share it to messages, social apps, or save it to your device.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 40, alignItems: 'center' },
  header: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  back: { color: colors.antiqueGold, fontSize: 10, letterSpacing: 1.5 },
  headerTitle: { color: colors.textSecondary, fontSize: 10, letterSpacing: 2 },
  card: { width: '100%', maxWidth: 380, minHeight: 500, paddingHorizontal: 25, paddingVertical: 30, justifyContent: 'space-between', backgroundColor: '#111A2B', borderWidth: 1, borderColor: '#80663D', borderRadius: 5, overflow: 'hidden' },
  cardTop: { alignItems: 'center' },
  om: { color: '#D4AF70', fontSize: 34, marginBottom: 8 },
  cardEyebrow: { color: '#D4AF70', fontSize: 9, letterSpacing: 3 },
  goldRule: { width: 54, height: 1, backgroundColor: '#80663D', marginTop: 17 },
  sanskrit: { color: '#F5E8D0', fontSize: 25, lineHeight: 43, textAlign: 'center', marginTop: 26 },
  iast: { color: '#A9B2C3', fontSize: 11, lineHeight: 19, fontStyle: 'italic', textAlign: 'center', marginTop: 16 },
  cardDivider: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, marginVertical: 22 },
  dividerLine: { width: 35, height: 1, backgroundColor: '#80663D' },
  flower: { color: '#D4AF70', fontSize: 12 },
  translation: { color: '#F0EEE8', fontSize: 16, lineHeight: 26, textAlign: 'center', flexGrow: 1 },
  cardFooter: { borderTopWidth: 1, borderTopColor: '#3A3540', paddingTop: 18, marginTop: 28, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  reference: { color: '#D4AF70', fontSize: 8, letterSpacing: 1.2 },
  brand: { color: '#F5E8D0', fontSize: 11, fontWeight: '700', letterSpacing: 2.5 },
  source: { width: '100%', maxWidth: 380, color: '#7F899B', fontSize: 9, lineHeight: 15, marginTop: 10 },
  languageSwitch: { flexDirection: 'row', alignSelf: 'center', backgroundColor: colors.surface, borderRadius: 20, padding: 4, marginTop: 22, marginBottom: 18 },
  languageOption: { borderRadius: 17, paddingVertical: 10, paddingHorizontal: 20 },
  languageActive: { backgroundColor: '#29344A' },
  languageText: { color: '#8390A5', fontSize: 9, letterSpacing: 1.1 },
  languageTextActive: { color: colors.textPrimary },
  shareButton: { width: '100%', maxWidth: 380, backgroundColor: '#D4AF70', borderRadius: 24, paddingVertical: 16, alignItems: 'center' },
  shareText: { color: '#111A2B', fontSize: 10, fontWeight: '700', letterSpacing: 1.5 },
  disabled: { opacity: 0.6 },
  hint: { maxWidth: 330, color: '#7F899B', fontSize: 10, lineHeight: 16, textAlign: 'center', marginTop: 12 },
  notFound: { color: colors.textPrimary, fontSize: 18, padding: 24 },
});
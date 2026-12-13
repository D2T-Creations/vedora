import { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, SafeAreaView, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

import { clearReadingHistory, getReminderPreferences, saveReminderPreferences, type ReminderPreferences } from '@/src/repositories/bookmark.repository';
import { cancelDailyReminder, scheduleDailyReminder } from '@/src/services/reminders';
import { colors } from '@/src/theme/colors';

const DEFAULT_PREFERENCES: ReminderPreferences = { enabled: false, hour: 8, minute: 0 };

function formatTime(hour: number, minute: number) {
  const period = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${String(minute).padStart(2, '0')} ${period}`;
}

export default function SettingsScreen() {
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useFocusEffect(useCallback(() => {
    let active = true;
    getReminderPreferences()
      .then((value) => { if (active) setPreferences(value); })
      .catch((error: unknown) => console.error('Could not load reminder settings:', error))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []));

  const confirmClearHistory = () => {
    Alert.alert(
      'Clear reading history?',
      'This removes your reading activity, streaks, chapter progress and last-read position from this device. Saved verses and reminder settings will stay.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear history',
          style: 'destructive',
          onPress: () => {
            void clearReadingHistory()
              .then(() => Alert.alert('Reading history cleared', 'Your saved verses and reminder settings were not changed.'))
              .catch((error: unknown) => {
                console.error('Could not clear reading history:', error);
                Alert.alert('Could not clear history', 'Please try again.');
              });
          },
        },
      ],
    );
  };

  const updateTime = async (minutesDelta: number) => {
    const totalMinutes = (preferences.hour * 60 + preferences.minute + minutesDelta + 1440) % 1440;
    const next = { ...preferences, hour: Math.floor(totalMinutes / 60), minute: totalMinutes % 60 };
    setPreferences(next);
    setMessage('');
    try {
      await saveReminderPreferences(next);
      if (next.enabled) {
        const scheduled = await scheduleDailyReminder(next.hour, next.minute);
        if (!scheduled) {
          const disabled = { ...next, enabled: false };
          setPreferences(disabled);
          await saveReminderPreferences(disabled);
          setMessage('Notifications are disabled. Allow them in system settings to use reminders.');
        } else {
          setMessage(`Daily reminder updated to ${formatTime(next.hour, next.minute)}.`);
        }
      }
    } catch (error) {
      console.error('Could not update reminder time:', error);
      setMessage('Could not update reminder. Please try again.');
    }
  };

  const toggleReminder = async (enabled: boolean) => {
    setSaving(true);
    setMessage('');
    try {
      if (enabled) {
        const scheduled = await scheduleDailyReminder(preferences.hour, preferences.minute);
        if (!scheduled) {
          setMessage('Notification permission was not granted. You can enable it in system settings.');
          return;
        }
      } else {
        await cancelDailyReminder();
      }
      const next = { ...preferences, enabled };
      await saveReminderPreferences(next);
      setPreferences(next);
      setMessage(enabled ? `Daily reminder set for ${formatTime(next.hour, next.minute)}.` : 'Daily reminders turned off.');
    } catch (error) {
      console.error('Could not change daily reminder:', error);
      Alert.alert('Reminder unavailable', 'Vedora could not update your reminder. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" hitSlop={8} onPress={() => router.back()}><Text style={styles.back}>‹ BACK</Text></Pressable>
        <Text style={styles.kicker}>MAKE SPACE FOR WISDOM</Text>
        <Text style={styles.title}>Settings.</Text>
        <Text style={styles.subtitle}>A gentle nudge, only when you want one.</Text>

        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.copy}>
              <Text style={styles.cardTitle}>Daily reading reminder</Text>
              <Text style={styles.cardDescription}>A quiet notification with a reminder to read today's verse.</Text>
            </View>
            {loading || saving ? <ActivityIndicator color={colors.saffron} accessibilityLabel="Updating reminder settings" /> : <Switch value={preferences.enabled} onValueChange={(value) => void toggleReminder(value)} trackColor={{ false: '#354158', true: '#8D642D' }} thumbColor={preferences.enabled ? colors.saffron : '#D8DCE4'} accessibilityRole="switch" accessibilityLabel="Enable daily reading reminder" accessibilityHint="Schedules or cancels your daily local notification" />}
          </View>
          <View style={styles.divider} />
          <Text style={styles.timeLabel}>REMIND ME EVERY DAY AT</Text>
          <View style={styles.timePicker}>
            <Pressable accessibilityRole="button" accessibilityLabel="Earlier by 15 minutes" onPress={() => void updateTime(-15)} style={styles.timeAdjust}><Text style={styles.adjustText}>−</Text></Pressable>
            <Text accessibilityLiveRegion="polite" accessibilityLabel={`Reminder time ${formatTime(preferences.hour, preferences.minute)}`} style={styles.time}>{formatTime(preferences.hour, preferences.minute)}</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Later by 15 minutes" onPress={() => void updateTime(15)} style={styles.timeAdjust}><Text style={styles.adjustText}>+</Text></Pressable>
          </View>
          <Text style={styles.helper}>Use + and − to adjust in 15-minute steps.</Text>
          {!!message && <Text accessibilityLiveRegion="polite" style={styles.message}>{message}</Text>}
        </View>

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>YOUR SPACE, YOUR PACE</Text>
          <Text style={styles.noteText}>Reminders are optional, stored on this device, and can be turned off anytime. Vedora does not send promotional notifications.</Text>
        </View>
        <Pressable accessibilityRole="link" onPress={() => router.push('/about')} style={styles.aboutLink}>
          <Text style={styles.aboutLinkText}>ABOUT VEDORA · SOURCES & CORRECTIONS →</Text>
        </Pressable>
        <Pressable accessibilityRole="link" onPress={() => router.push('/history')} style={styles.aboutLink}>
          <Text style={styles.aboutLinkText}>YOUR READING HISTORY →</Text>
        </Pressable>
        <Pressable accessibilityRole="link" onPress={() => router.push('/insights')} style={styles.aboutLink}>
          <Text style={styles.aboutLinkText}>YOUR READING INSIGHTS →</Text>
        </Pressable>
        <View style={styles.dataCard}>
          <Text style={styles.noteTitle}>LOCAL READING DATA</Text>
          <Text style={styles.noteText}>Reading history, streaks and your last-read position stay on this device. You can clear them without removing saved verses or reminder preferences.</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Clear reading history and progress" onPress={confirmClearHistory} style={styles.clearButton}>
            <Text style={styles.clearButtonText}>CLEAR READING HISTORY</Text>
          </Pressable>
        </View>
        <Text style={styles.footer}>VEDORA · ANCIENT WISDOM. EVERYDAY CLARITY.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 24, paddingTop: 14, paddingBottom: 32 },
  back: { color: colors.antiqueGold, fontSize: 10, letterSpacing: 1.5, marginBottom: 30 },
  kicker: { color: colors.saffron, fontSize: 9, letterSpacing: 1.8 },
  title: { color: colors.textPrimary, fontSize: 34, fontWeight: '700', letterSpacing: -1, marginTop: 8 },
  subtitle: { color: colors.textSecondary, fontSize: 13, lineHeight: 20, marginTop: 7, marginBottom: 28 },
  card: { padding: 19, borderRadius: 20, borderWidth: 1, borderColor: '#263149', backgroundColor: colors.surface },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  copy: { flex: 1 },
  cardTitle: { color: colors.textPrimary, fontSize: 15, fontWeight: '600' },
  cardDescription: { color: colors.textSecondary, fontSize: 12, lineHeight: 19, marginTop: 6 },
  divider: { height: 1, backgroundColor: '#29344A', marginVertical: 20 },
  timeLabel: { color: colors.saffron, fontSize: 9, letterSpacing: 1.5, textAlign: 'center' },
  timePicker: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 24, marginTop: 16 },
  timeAdjust: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#29344A', alignItems: 'center', justifyContent: 'center' },
  adjustText: { color: colors.antiqueGold, fontSize: 24, lineHeight: 27 },
  time: { color: colors.textPrimary, fontSize: 28, fontWeight: '600', minWidth: 112, textAlign: 'center', fontVariant: ['tabular-nums'] },
  helper: { color: '#718099', fontSize: 10, textAlign: 'center', marginTop: 12 },
  message: { color: colors.antiqueGold, fontSize: 11, lineHeight: 17, textAlign: 'center', marginTop: 15 },
  noteCard: { marginTop: 18, padding: 17, borderRadius: 18, backgroundColor: '#151C2B', borderWidth: 1, borderColor: '#29344A' },
  noteTitle: { color: colors.antiqueGold, fontSize: 9, letterSpacing: 1.4 },
  noteText: { color: colors.textSecondary, fontSize: 12, lineHeight: 20, marginTop: 8 },
  aboutLink: { minHeight: 48, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
  aboutLinkText: { color: colors.antiqueGold, fontSize: 9, letterSpacing: 1, fontWeight: '600' },
  dataCard: { marginTop: 16, padding: 17, borderRadius: 18, backgroundColor: colors.surface, borderWidth: 1, borderColor: '#263149' },
  clearButton: { minHeight: 44, marginTop: 14, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: '#8B4545', alignItems: 'center', justifyContent: 'center' },
  clearButtonText: { color: '#E7A3A3', fontSize: 9, fontWeight: '700', letterSpacing: 1.1 },
  footer: { color: '#56647A', fontSize: 8, letterSpacing: 1.4, textAlign: 'center', marginTop: 34 },
});
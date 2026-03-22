import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Switch, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Card from '../../components/Card';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { useAdminStore } from '../../store/adminStore';

const THRESHOLDS = ['30 min', '1 hr', '2 hrs'];

export default function SettingsScreen() {
  const { settings, updateSettings, overstayThreshold, setOverstayThreshold } = useAdminStore();
  const [maxDuration, setMaxDuration] = useState(settings.maxPassDuration);
  const [maxPasses, setMaxPasses] = useState(settings.maxSimultaneousPasses);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Society Details */}
        <Text style={styles.sectionTitle}>Society Details</Text>
        <Card>
          <InfoRow label="Name" value="Green Valley Residency" />
          <InfoRow label="Address" value="Sector 15, Powai, Mumbai" />
          <InfoRow label="Total Slots" value="120" />
        </Card>

        {/* Pass Settings */}
        <Text style={styles.sectionTitle}>Pass Settings</Text>
        <Card>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Max duration (hours)</Text>
            <View style={styles.stepper}>
              <Pressable onPress={() => setMaxDuration(Math.max(1, maxDuration - 1))} style={styles.stepBtn}>
                <Text style={styles.stepBtnText}>−</Text>
              </Pressable>
              <Text style={styles.stepValue}>{maxDuration}</Text>
              <Pressable onPress={() => setMaxDuration(Math.min(24, maxDuration + 1))} style={styles.stepBtn}>
                <Text style={styles.stepBtnText}>+</Text>
              </Pressable>
            </View>
          </View>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Max simultaneous passes</Text>
            <View style={styles.stepper}>
              <Pressable onPress={() => setMaxPasses(Math.max(1, maxPasses - 1))} style={styles.stepBtn}>
                <Text style={styles.stepBtnText}>−</Text>
              </Pressable>
              <Text style={styles.stepValue}>{maxPasses}</Text>
              <Pressable onPress={() => setMaxPasses(Math.min(10, maxPasses + 1))} style={styles.stepBtn}>
                <Text style={styles.stepBtnText}>+</Text>
              </Pressable>
            </View>
          </View>
          <ToggleRow label="Auto-expire passes" value={settings.autoExpire} onToggle={(v) => updateSettings({ autoExpire: v })} />
        </Card>

        {/* Overstay Settings */}
        <Text style={styles.sectionTitle}>Overstay Settings</Text>
        <Card>
          <Text style={styles.controlLabel}>Threshold</Text>
          <View style={styles.segmentRow}>
            {THRESHOLDS.map((t) => (
              <Pressable key={t} onPress={() => setOverstayThreshold(t === '30 min' ? 30 : t === '1 hr' ? 60 : 120)} style={[styles.segment, overstayThreshold === (t === '30 min' ? 30 : t === '1 hr' ? 60 : 120) && styles.segmentActive]}>
                <Text style={[styles.segmentText, overstayThreshold === (t === '30 min' ? 30 : t === '1 hr' ? 60 : 120) && styles.segmentTextActive]}>{t}</Text>
              </Pressable>
            ))}
          </View>
        </Card>

        {/* Notifications */}
        <Text style={styles.sectionTitle}>Notifications</Text>
        <Card>
          <ToggleRow label="Notify on entry" value={settings.notifyOnEntry} onToggle={(v) => updateSettings({ notifyOnEntry: v })} />
          <ToggleRow label="Notify on expiry" value={settings.notifyOnExpiry} onToggle={(v) => updateSettings({ notifyOnExpiry: v })} />
          <ToggleRow label="Notify on overstay" value={settings.notifyOnOverstay} onToggle={(v) => updateSettings({ notifyOnOverstay: v })} />
        </Card>

        {/* Data & Privacy */}
        <Text style={styles.sectionTitle}>Data & Privacy</Text>
        <Card>
          <Pressable style={styles.linkRow}><Text style={styles.linkText}>Export all data</Text></Pressable>
          <Pressable style={styles.linkRow}><Text style={[styles.linkText, { color: colors.danger }]}>Delete all data</Text></Pressable>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }) {
  return (
    <View style={infoStyles.row}>
      <Text style={infoStyles.label}>{label}</Text>
      <Text style={infoStyles.value}>{value}</Text>
    </View>
  );
}

function ToggleRow({ label, value, onToggle }) {
  return (
    <View style={toggleStyles.row}>
      <Text style={toggleStyles.label}>{label}</Text>
      <Switch value={value} onValueChange={onToggle} trackColor={{ true: colors.secondary, false: colors.neutralLight }} thumbColor={colors.white} />
    </View>
  );
}

const infoStyles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  label: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.neutralMid },
  value: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.primary },
});

const toggleStyles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  label: { fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutral },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutralBg },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl },
  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: colors.primary, marginTop: spacing.xl, marginBottom: spacing.md },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  settingLabel: { fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutral, flex: 1 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  stepBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.neutralBg, alignItems: 'center', justifyContent: 'center' },
  stepBtnText: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: colors.primary },
  stepValue: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: colors.primary, minWidth: 24, textAlign: 'center' },
  controlLabel: { fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutral, marginBottom: spacing.sm },
  segmentRow: { flexDirection: 'row', backgroundColor: colors.neutralBg, borderRadius: radius.md, overflow: 'hidden' },
  segment: { flex: 1, paddingVertical: spacing.md, alignItems: 'center' },
  segmentActive: { backgroundColor: colors.primary },
  segmentText: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.neutralMid },
  segmentTextActive: { color: colors.white },
  linkRow: { paddingVertical: spacing.md },
  linkText: { fontFamily: 'Inter_500Medium', fontSize: 14, color: colors.primary },
});

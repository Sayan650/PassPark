import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { mockPasses } from '../../utils/mockData';

const THRESHOLDS = ['30 min', '1 hr', '2 hrs'];

export default function OverstayScreen() {
  const [threshold, setThreshold] = useState('30 min');
  const [showResolved, setShowResolved] = useState(false);
  const overstays = mockPasses.filter((p) => p.overstayMinutes && p.overstayMinutes > 0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Threshold Setting */}
        <Text style={styles.settingLabel}>Auto-notify after</Text>
        <View style={styles.segmentRow}>
          {THRESHOLDS.map((t) => (
            <Pressable key={t} onPress={() => setThreshold(t)} style={[styles.segment, threshold === t && styles.segmentActive]}>
              <Text style={[styles.segmentText, threshold === t && styles.segmentTextActive]}>{t}</Text>
            </Pressable>
          ))}
        </View>

        {/* Overstay List */}
        {overstays.map((p) => (
          <Card key={p.id} style={styles.overstayCard}>
            <View style={styles.cardHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.vehicle}>{p.vehicleNumber}</Text>
                <Text style={styles.flat}>Flat {p.flat}</Text>
              </View>
              <Text style={styles.duration}>{p.overstayMinutes} min over</Text>
            </View>
            <View style={styles.actions}>
              <Button variant="warning" title="Alert Resident" onPress={() => {}} style={styles.actionBtn} />
              <Button variant="outlined" title="Call Guard" onPress={() => {}} style={styles.actionBtn} />
              <Button variant="success" title="Resolve" onPress={() => {}} style={styles.actionBtn} />
            </View>
          </Card>
        ))}

        {overstays.length === 0 && (
          <Card style={{ alignItems: 'center', paddingVertical: 40 }}>
            <Text style={styles.emptyText}>No overstays right now 🎉</Text>
          </Card>
        )}

        {/* Resolved Section */}
        <Pressable onPress={() => setShowResolved(!showResolved)} style={styles.resolvedToggle}>
          <Text style={styles.resolvedText}>Resolved (3)</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutralBg },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl },
  settingLabel: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.neutralMid, marginTop: spacing.lg, marginBottom: spacing.sm },
  segmentRow: { flexDirection: 'row', backgroundColor: colors.white, borderRadius: radius.md, overflow: 'hidden', marginBottom: spacing.xl },
  segment: { flex: 1, paddingVertical: spacing.md, alignItems: 'center' },
  segmentActive: { backgroundColor: colors.primary },
  segmentText: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.neutralMid },
  segmentTextActive: { color: colors.white },
  overstayCard: { borderLeftWidth: 3, borderLeftColor: colors.danger },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  vehicle: { fontFamily: 'Inter_600SemiBold', fontSize: 15, color: colors.primary },
  flat: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.neutralMid, marginTop: 2 },
  duration: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.danger },
  actions: { flexDirection: 'row', gap: spacing.sm },
  actionBtn: { flex: 1, minHeight: 36 },
  emptyText: { fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutralMid },
  resolvedToggle: { paddingVertical: spacing.lg, alignItems: 'center', marginTop: spacing.md },
  resolvedText: { fontFamily: 'Inter_500Medium', fontSize: 14, color: colors.neutralMid },
});

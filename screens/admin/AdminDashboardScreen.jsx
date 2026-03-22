import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import Card from '../../components/Card';
import StatTile from '../../components/StatTile';
import ProgressBar from '../../components/ProgressBar';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { colors } from '../../theme/colors';
import { spacing, radius, shadow } from '../../theme/spacing';
import { useAdminStore } from '../../store/adminStore';
import { usePassStore } from '../../store/passStore';
import { mockGateLog, mockPasses } from '../../utils/mockData';
import { getTimeAgo } from '../../utils/formatters';

export default function AdminDashboardScreen({ navigation }) {
  const { totalSlots, occupiedSlots, guardsOnDuty } = useAdminStore();
  const passes = usePassStore((s) => s.passes);

  const activePasses = passes.filter((p) => p.status === 'active' && new Date(p.expiresAt) > new Date());
  const overstays = passes.filter((p) => p.overstayMinutes && p.overstayMinutes > 0);
  const percentage = Math.round((occupiedSlots / totalSlots) * 100);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <Text style={styles.societyName}>Green Valley Residency</Text>
          <Pressable>
            <Ionicons name="notifications-outline" size={24} color={colors.neutral} />
          </Pressable>
        </View>
        <Text style={styles.lastUpdated}>Today · Last updated {getTimeAgo(new Date(Date.now() - 5 * 60000))}</Text>

        {/* Occupancy Card */}
        <View style={styles.occupancyCard}>
          <Text style={styles.occLabel}>Visitor Parking</Text>
          <Text style={styles.occNumber}>{occupiedSlots} / {totalSlots}</Text>
          <ProgressBar percentage={percentage} fillColor={colors.secondary} height={8} />
          <Text style={styles.occPercent}>{percentage}% occupied</Text>
        </View>

        {/* 2x2 Stat Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statsRow}>
            <StatTile label="Active Visitors" value={activePasses.length} valueColor={colors.secondary} />
            <View style={{ width: spacing.md }} />
            <StatTile label="Entries Today" value={12} />
          </View>
          <View style={{ height: spacing.md }} />
          <View style={styles.statsRow}>
            <StatTile
              label="Overstays"
              value={overstays.length}
              valueColor={overstays.length > 0 ? colors.danger : colors.primary}
              onPress={() => navigation.navigate('Overstay')}
            />
            <View style={{ width: spacing.md }} />
            <StatTile label="Guards on Duty" value={guardsOnDuty} />
          </View>
        </View>

        {/* Overstay Section */}
        {overstays.length > 0 && (
          <>
            <Text style={styles.overstayTitle}>⚠ Overstays</Text>
            {overstays.map((p) => (
              <Card key={p.id} style={styles.overstayCard}>
                <View style={styles.overstayRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.overstayVehicle}>{p.vehicleNumber}</Text>
                    <Text style={styles.overstayFlat}>Flat {p.flat}</Text>
                  </View>
                  <Text style={styles.overstayTime}>{p.overstayMinutes} min over</Text>
                </View>
                <Button variant="warning" title="Alert Resident" onPress={() => {}} style={styles.alertBtn} />
              </Card>
            ))}
          </>
        )}

        {/* Recent Activity */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {mockGateLog.slice(0, 5).map((entry) => (
          <View key={entry.id} style={styles.activityRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.activityVehicle}>{entry.vehicleNumber}</Text>
              <Text style={styles.activityName}>{entry.visitorName} · Flat {entry.flat}</Text>
            </View>
            <Text style={styles.activityTime}>{entry.entryTime}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutralBg },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.md },
  societyName: { fontFamily: 'Inter_700Bold', fontSize: 18, color: colors.primary },
  lastUpdated: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.neutralMid, marginTop: 2, marginBottom: spacing.xl },
  occupancyCard: {
    backgroundColor: colors.primary, borderRadius: radius.lg, padding: spacing.xl, marginBottom: spacing.xl,
  },
  occLabel: { fontFamily: 'Inter_500Medium', fontSize: 12, color: 'rgba(255,255,255,0.6)', letterSpacing: 0.4 },
  occNumber: { fontFamily: 'Inter_700Bold', fontSize: 32, color: colors.white, marginVertical: spacing.md },
  occPercent: { fontFamily: 'Inter_400Regular', fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: spacing.sm },
  statsGrid: { marginBottom: spacing.xl },
  statsRow: { flexDirection: 'row' },
  overstayTitle: { fontFamily: 'Inter_700Bold', fontSize: 16, color: colors.tertiary, marginBottom: spacing.md },
  overstayCard: { borderLeftWidth: 3, borderLeftColor: colors.danger },
  overstayRow: { flexDirection: 'row', alignItems: 'center' },
  overstayVehicle: { fontFamily: 'Inter_600SemiBold', fontSize: 15, color: colors.primary },
  overstayFlat: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.neutralMid, marginTop: 2 },
  overstayTime: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.danger },
  alertBtn: { marginTop: spacing.md },
  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: colors.primary, marginTop: spacing.xl, marginBottom: spacing.md },
  activityRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white,
    borderRadius: radius.md, padding: spacing.lg, marginBottom: spacing.sm,
  },
  activityVehicle: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.primary },
  activityName: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.neutralMid, marginTop: 2 },
  activityTime: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.neutralMid },
});

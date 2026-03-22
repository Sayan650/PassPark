import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Svg, { Rect, Text as SvgText, Line } from 'react-native-svg';
import Card from '../../components/Card';
import StatTile from '../../components/StatTile';
import Button from '../../components/Button';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { mockWeeklyEntries, mockHourlyEntries, mockTopFlats } from '../../utils/mockData';

const TIME_RANGES = ['This Week', 'This Month', 'Custom'];

export default function AnalyticsScreen() {
  const [range, setRange] = useState('This Week');
  const maxCount = Math.max(...mockWeeklyEntries.map((d) => d.count));
  const chartHeight = 160;
  const barWidth = 32;
  const gap = 12;
  const chartWidth = mockWeeklyEntries.length * (barWidth + gap);
  const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Range Picker */}
        <View style={styles.rangeRow}>
          {TIME_RANGES.map((r) => (
            <Pressable key={r} onPress={() => setRange(r)} style={[styles.rangePill, range === r && styles.rangePillActive]}>
              <Text style={[styles.rangeText, range === r && styles.rangeTextActive]}>{r}</Text>
            </Pressable>
          ))}
        </View>

        {/* Summary Stats */}
        <View style={styles.summaryRow}>
          <StatTile label="Total Visitors" value={190} />
          <View style={{ width: spacing.md }} />
          <StatTile label="Avg/Day" value={27} />
        </View>
        <View style={{ height: spacing.md }} />
        <View style={styles.summaryRow}>
          <StatTile label="Peak Occupancy" value="78%" valueColor={colors.tertiary} />
          <View style={{ width: spacing.md }} />
          <StatTile label="Overstay Incidents" value={4} valueColor={colors.danger} />
        </View>

        {/* Weekly Bar Chart */}
        <Text style={styles.sectionTitle}>Daily Entries</Text>
        <Card style={styles.chartCard}>
          <Svg width={chartWidth} height={chartHeight + 30} viewBox={`0 0 ${chartWidth} ${chartHeight + 30}`}>
            {mockWeeklyEntries.map((d, i) => {
              const barHeight = (d.count / maxCount) * chartHeight;
              const x = i * (barWidth + gap);
              const y = chartHeight - barHeight;
              const isToday = i === todayIndex;
              return (
                <React.Fragment key={i}>
                  <Rect x={x} y={y} width={barWidth} height={barHeight} rx={4} fill={isToday ? colors.primary : colors.secondary} />
                  <SvgText x={x + barWidth / 2} y={chartHeight + 18} textAnchor="middle" fontSize={11} fill={colors.neutralMid} fontFamily="Inter_500Medium">
                    {d.day}
                  </SvgText>
                  <SvgText x={x + barWidth / 2} y={y - 5} textAnchor="middle" fontSize={10} fill={colors.neutralMid}>
                    {d.count}
                  </SvgText>
                </React.Fragment>
              );
            })}
          </Svg>
        </Card>

        {/* Busiest Hours */}
        <Text style={styles.sectionTitle}>Busiest Hours</Text>
        <Card>
          {mockHourlyEntries.map((h, i) => {
            const maxH = Math.max(...mockHourlyEntries.map((e) => e.count));
            const pct = (h.count / maxH) * 100;
            const isHighlight = h.hour === '6PM' || h.hour === '8PM';
            return (
              <View key={i} style={styles.hourRow}>
                <Text style={styles.hourLabel}>{h.hour}</Text>
                <View style={styles.hourBarTrack}>
                  <View style={[styles.hourBarFill, { width: `${pct}%`, backgroundColor: isHighlight ? colors.tertiary : colors.secondary }]} />
                </View>
                <Text style={styles.hourCount}>{h.count}</Text>
              </View>
            );
          })}
        </Card>

        {/* Top Flats */}
        <Text style={styles.sectionTitle}>Top Active Flats</Text>
        <Card>
          {mockTopFlats.map((f, i) => (
            <View key={i} style={styles.flatRow}>
              <Text style={styles.rank}>#{i + 1}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.flatId}>Flat {f.flat} · {f.tower}</Text>
              </View>
              <Text style={styles.flatCount}>{f.entries} entries</Text>
            </View>
          ))}
        </Card>

        <Button variant="outlined" title="Download Full Report" onPress={() => {}} style={styles.downloadBtn} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutralBg },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl },
  rangeRow: { flexDirection: 'row', marginTop: spacing.md, gap: spacing.sm },
  rangePill: { paddingHorizontal: spacing.xl, paddingVertical: spacing.sm, borderRadius: radius.full, backgroundColor: colors.white },
  rangePillActive: { backgroundColor: colors.primary },
  rangeText: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.neutralMid },
  rangeTextActive: { color: colors.white },
  summaryRow: { flexDirection: 'row', marginTop: spacing.xl },
  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: colors.primary, marginTop: spacing.xxl, marginBottom: spacing.md },
  chartCard: { alignItems: 'center', paddingVertical: spacing.xl },
  hourRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm },
  hourLabel: { fontFamily: 'Inter_500Medium', fontSize: 11, color: colors.neutralMid, width: 40 },
  hourBarTrack: { flex: 1, height: 12, backgroundColor: colors.neutralLight, borderRadius: 6, overflow: 'hidden', marginHorizontal: spacing.sm },
  hourBarFill: { height: 12, borderRadius: 6 },
  hourCount: { fontFamily: 'Inter_500Medium', fontSize: 11, color: colors.neutralMid, width: 24, textAlign: 'right' },
  flatRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm },
  rank: { fontFamily: 'Inter_700Bold', fontSize: 14, color: colors.primary, width: 30 },
  flatId: { fontFamily: 'Inter_500Medium', fontSize: 14, color: colors.primary },
  flatCount: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.neutralMid },
  downloadBtn: { marginTop: spacing.xxl },
});

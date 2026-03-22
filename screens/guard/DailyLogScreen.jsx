import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, Pressable, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import SearchBar from '../../components/SearchBar';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { mockGateLog } from '../../utils/mockData';
import { formatDate } from '../../utils/formatters';

const FILTERS = ['All', 'In', 'Out', 'Denied'];

export default function DailyLogScreen() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const filteredLog = mockGateLog.filter((e) => {
    const matchFilter = filter === 'All' || e.status.toLowerCase() === filter.toLowerCase();
    const matchSearch = !search || e.visitorName.toLowerCase().includes(search.toLowerCase()) || e.vehicleNumber.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const getLogBadge = (status) => {
    if (status === 'in') return 'active';
    if (status === 'out') return 'expired';
    return 'denied';
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title}>Today's Log · Gate A</Text>
        <Text style={styles.date}>{formatDate(new Date())}</Text>
      </View>

      <View style={styles.searchRow}>
        <SearchBar value={search} onChangeText={setSearch} />
      </View>

      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <Pressable key={f} onPress={() => setFilter(f)} style={[styles.pill, filter === f && styles.pillActive]}>
            <Text style={[styles.pillText, filter === f && styles.pillTextActive]}>{f}</Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filteredLog}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
        renderItem={({ item }) => (
          <View style={styles.logRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.vehicleNum}>{item.vehicleNumber}</Text>
              <Text style={styles.visitorName}>{item.visitorName}</Text>
              <Text style={styles.flatInfo}>Flat {item.flat} · {item.gate} · {item.entryTime}</Text>
            </View>
            <Badge variant={getLogBadge(item.status)} label={item.status.charAt(0).toUpperCase() + item.status.slice(1)} />
          </View>
        )}
      />

      <View style={styles.bottom}>
        <Button variant="outlined" title="Export Log" onPress={() => {}} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutralBg },
  header: { paddingHorizontal: spacing.xl, marginTop: spacing.md },
  title: { fontFamily: 'Inter_700Bold', fontSize: 18, color: colors.primary },
  date: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.neutralMid, marginTop: 2 },
  searchRow: { paddingHorizontal: spacing.xl, marginTop: spacing.lg },
  filterRow: { flexDirection: 'row', paddingHorizontal: spacing.xl, marginTop: spacing.md, gap: spacing.sm },
  pill: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: radius.full, backgroundColor: colors.white },
  pillActive: { backgroundColor: colors.primary },
  pillText: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.neutralMid },
  pillTextActive: { color: colors.white },
  list: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.xxxl },
  logRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white,
    borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.md,
  },
  vehicleNum: { fontFamily: 'Inter_600SemiBold', fontSize: 15, color: colors.primary },
  visitorName: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.neutralMid, marginTop: 2 },
  flatInfo: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.neutralMid, marginTop: 2 },
  bottom: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl },
});

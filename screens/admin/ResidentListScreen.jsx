import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, Pressable, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import SearchBar from '../../components/SearchBar';
import AvatarCircle from '../../components/AvatarCircle';
import Badge from '../../components/Badge';
import { colors } from '../../theme/colors';
import { spacing, radius, shadow } from '../../theme/spacing';
import { useResidentStore } from '../../store/residentStore';

const FILTERS = ['All', 'Active', 'Suspended'];

export default function ResidentListScreen({ navigation }) {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const residents = useResidentStore((s) => s.residents);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const filtered = residents.filter((r) => {
    if (search && !r.name.toLowerCase().includes(search.toLowerCase()) && !r.flat.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const totalVehicles = residents.reduce((acc, r) => acc + (r.vehicles?.length || 0), 0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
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

      <Text style={styles.count}>{residents.length} residents · {totalVehicles} vehicles registered</Text>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
        renderItem={({ item }) => (
          <Pressable onPress={() => navigation.navigate('ResidentDetail', { residentId: item.id })} style={styles.row}>
            <AvatarCircle name={item.name} size={40} bgColor={colors.info} />
            <View style={styles.rowInfo}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.details}>Flat {item.flat} · {item.tower} · Slot {item.slot}</Text>
            </View>
            <Badge variant="active" />
          </Pressable>
        )}
      />

      {/* FAB */}
      <Pressable onPress={() => navigation.navigate('AddResident')} style={styles.fab}>
        <Text style={styles.fabIcon}>+</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutralBg },
  searchRow: { paddingHorizontal: spacing.xl, paddingTop: spacing.md },
  filterRow: { flexDirection: 'row', paddingHorizontal: spacing.xl, marginTop: spacing.md, gap: spacing.sm },
  pill: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: radius.full, backgroundColor: colors.white },
  pillActive: { backgroundColor: colors.primary },
  pillText: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.neutralMid },
  pillTextActive: { color: colors.white },
  count: { fontFamily: 'Inter_500Medium', fontSize: 12, color: colors.neutralMid, paddingHorizontal: spacing.xl, marginTop: spacing.md, letterSpacing: 0.3 },
  list: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: 80 },
  row: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white,
    borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.sm,
  },
  rowInfo: { flex: 1, marginLeft: spacing.md },
  name: { fontFamily: 'Inter_600SemiBold', fontSize: 15, color: colors.primary },
  details: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.neutralMid, marginTop: 2 },
  fab: {
    position: 'absolute', bottom: 24, right: 24, width: 56, height: 56, borderRadius: 28,
    backgroundColor: colors.secondary, alignItems: 'center', justifyContent: 'center', ...shadow.elevated,
  },
  fabIcon: { fontFamily: 'Inter_700Bold', fontSize: 28, color: colors.white, marginTop: -2 },
});

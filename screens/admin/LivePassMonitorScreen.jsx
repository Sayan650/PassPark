import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, Pressable, RefreshControl, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import SearchBar from '../../components/SearchBar';
import PassCard from '../../components/PassCard';
import SkeletonCard from '../../components/SkeletonCard';
import EmptyState from '../../components/EmptyState';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { usePassStore } from '../../store/passStore';

const FILTERS = ['All', 'Active', 'Expiring Soon', 'Expired Today'];

export default function LivePassMonitorScreen({ navigation }) {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const passes = usePassStore((s) => s.passes);
  const revokePass = usePassStore((s) => s.revokePass);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const filtered = passes.filter((p) => {
    const now = new Date();
    const matchSearch = !search || p.visitorName.toLowerCase().includes(search.toLowerCase()) || p.vehicleNumber.toLowerCase().includes(search.toLowerCase());
    if (!matchSearch) return false;
    if (filter === 'Active') return p.status === 'active' && new Date(p.expiresAt) > now;
    if (filter === 'Expiring Soon') {
      const timeLeft = new Date(p.expiresAt) - now;
      return p.status === 'active' && timeLeft > 0 && timeLeft < 15 * 60 * 1000;
    }
    if (filter === 'Expired Today') return p.status === 'expired' || new Date(p.expiresAt) <= now;
    return true;
  });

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

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
        ListEmptyComponent={<EmptyState icon="ticket-outline" title="No passes" subtitle="No passes match the current filter" />}
        renderItem={({ item, index }) => (
          <PassCard
            pass={item}
            index={index}
            onRevoke={() => {
              Alert.alert('Revoke Pass', 'Are you sure?', [
                { text: 'Cancel' },
                { text: 'Revoke', style: 'destructive', onPress: () => revokePass(item.id) },
              ]);
            }}
            onExtend={() => {}}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutralBg },
  searchRow: { paddingHorizontal: spacing.xl, paddingTop: spacing.md },
  filterRow: { flexDirection: 'row', paddingHorizontal: spacing.xl, marginTop: spacing.md, gap: spacing.sm, flexWrap: 'wrap' },
  pill: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: radius.full, backgroundColor: colors.white },
  pillActive: { backgroundColor: colors.primary },
  pillText: { fontFamily: 'Inter_500Medium', fontSize: 12, color: colors.neutralMid },
  pillTextActive: { color: colors.white },
  list: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.xxxl },
});

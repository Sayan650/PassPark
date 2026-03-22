import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, Pressable, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import PassCard from '../../components/PassCard';
import SkeletonCard from '../../components/SkeletonCard';
import EmptyState from '../../components/EmptyState';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { usePassStore } from '../../store/passStore';

const FILTERS = ['All', 'Active', 'Expired'];

export default function MyPassesScreen({ navigation }) {
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const passes = usePassStore((s) => s.passes);
  const revokePass = usePassStore((s) => s.revokePass);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const filteredPasses = passes.filter((p) => {
    if (filter === 'Active') return p.status === 'active' && new Date(p.expiresAt) > new Date();
    if (filter === 'Expired') return p.status === 'expired' || new Date(p.expiresAt) <= new Date();
    return true;
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      {/* Filter pills */}
      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <Pressable
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.filterPill, filter === f && styles.filterPillActive]}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
          </Pressable>
        ))}
      </View>

      {loading ? (
        <View style={styles.list}>
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </View>
      ) : (
        <FlatList
          data={filteredPasses}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
          ListEmptyComponent={<EmptyState icon="ticket-outline" title="No passes found" subtitle={`No ${filter.toLowerCase()} passes to show`} />}
          renderItem={({ item, index }) => (
            <PassCard
              pass={item}
              index={index}
              onRevoke={() => revokePass(item.id)}
              onExtend={() => {}}
              onPress={() => navigation.navigate('PassDetail', { passId: item.id })}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutralBg },
  filterRow: { flexDirection: 'row', paddingHorizontal: spacing.xl, paddingVertical: spacing.md, gap: spacing.sm },
  filterPill: { paddingHorizontal: spacing.xl, paddingVertical: spacing.sm, borderRadius: radius.full, backgroundColor: colors.white },
  filterPillActive: { backgroundColor: colors.primary },
  filterText: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.neutralMid },
  filterTextActive: { color: colors.white },
  list: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl },
});

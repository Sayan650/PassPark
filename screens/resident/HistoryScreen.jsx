import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Card from '../../components/Card';
import Badge from '../../components/Badge';
import EmptyState from '../../components/EmptyState';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { usePassStore } from '../../store/passStore';
import { formatDateTime } from '../../utils/formatters';

export default function HistoryScreen() {
  const passes = usePassStore((s) => s.passes);
  const expiredPasses = passes.filter((p) => p.status === 'expired' || p.status === 'revoked' || new Date(p.expiresAt) < new Date());

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <FlatList
        data={expiredPasses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState icon="history" title="No history" subtitle="Past passes will appear here" />}
        renderItem={({ item }) => (
          <Card>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.visitorName}</Text>
                <Text style={styles.vehicle}>{item.vehicleNumber}</Text>
                <Text style={styles.date}>{formatDateTime(item.issuedAt)}</Text>
              </View>
              <Badge variant={item.status === 'revoked' ? 'revoked' : 'expired'} />
            </View>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutralBg },
  list: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.xxxl },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  name: { fontFamily: 'Inter_600SemiBold', fontSize: 15, color: colors.primary },
  vehicle: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.neutralMid, marginTop: 2 },
  date: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.neutralMid, marginTop: 4 },
});

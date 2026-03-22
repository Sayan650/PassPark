import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AvatarCircle from '../../components/AvatarCircle';
import Card from '../../components/Card';
import StatTile from '../../components/StatTile';
import PassCard from '../../components/PassCard';
import SkeletonCard from '../../components/SkeletonCard';
import Button from '../../components/Button';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { usePassStore } from '../../store/passStore';
import { useResidentStore } from '../../store/residentStore';
import { getGreeting, formatDate } from '../../utils/formatters';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const resident = useResidentStore((s) => s.currentResident);
  const passes = usePassStore((s) => s.passes);
  const revokePass = usePassStore((s) => s.revokePass);

  const activePasses = passes.filter(
    (p) => p.status === 'active' && new Date(p.expiresAt) > new Date()
  );

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <Text style={styles.logo}>ParkPass</Text>
          <Pressable onPress={() => navigation.navigate('Profile')}>
            <AvatarCircle name={resident?.name || 'User'} size={40} bgColor={colors.primary} />
          </Pressable>
        </View>

        {/* Greeting */}
        <Text style={styles.greeting}>{getGreeting()}, {resident?.name?.split(' ')[0]} 👋</Text>
        <Text style={styles.date}>{formatDate(new Date())}</Text>

        {/* Flat info */}
        <Card style={styles.flatCard}>
          <View style={styles.flatRow}>
            <View style={styles.flatItem}>
              <Text style={styles.flatLabel}>Flat</Text>
              <Text style={styles.flatValue}>{resident?.flat}</Text>
            </View>
            <View style={styles.flatItem}>
              <Text style={styles.flatLabel}>Tower</Text>
              <Text style={styles.flatValue}>{resident?.tower}</Text>
            </View>
            <View style={styles.flatItem}>
              <Text style={styles.flatLabel}>Slot</Text>
              <Text style={styles.flatValue}>{resident?.slot}</Text>
            </View>
          </View>
        </Card>

        {/* Stat tiles */}
        <View style={styles.statsRow}>
          <StatTile
            label="Active Passes"
            value={activePasses.length}
            valueColor={activePasses.length > 0 ? colors.secondary : colors.primary}
          />
          <View style={{ width: spacing.md }} />
          <StatTile label="Entries Today" value={3} />
        </View>

        {/* Active passes section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Active Passes</Text>
          <Pressable onPress={() => navigation.navigate('MyPasses')}>
            <Text style={styles.seeAll}>See all</Text>
          </Pressable>
        </View>

        {loading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          activePasses.map((pass, i) => (
            <PassCard
              key={pass.id}
              pass={pass}
              index={i}
              onRevoke={() => revokePass(pass.id)}
              onExtend={() => {}}
              onPress={() => navigation.navigate('PassDetail', { passId: pass.id })}
            />
          ))
        )}

        {!loading && activePasses.length === 0 && (
          <Card style={{ alignItems: 'center', paddingVertical: 32 }}>
            <Text style={{ fontFamily: 'Inter_400Regular', color: colors.neutralMid }}>No active passes</Text>
          </Card>
        )}

        {/* New pass button */}
        <Button
          variant="primary"
          title="New Visitor Pass"
          onPress={() => navigation.navigate('CreatePass')}
          style={styles.newPassBtn}
          icon={<Ionicons name="add" size={20} color={colors.white} />}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutralBg },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.xxl,
  },
  logo: { fontFamily: 'Inter_700Bold', fontSize: 20, color: colors.primary },
  greeting: { fontFamily: 'Inter_700Bold', fontSize: 22, color: colors.primary },
  date: { fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutralMid, marginTop: 2, marginBottom: spacing.xl },
  flatCard: { backgroundColor: colors.neutralBg, borderWidth: 1, borderColor: colors.neutralLight },
  flatRow: { flexDirection: 'row', justifyContent: 'space-around' },
  flatItem: { alignItems: 'center' },
  flatLabel: { fontFamily: 'Inter_500Medium', fontSize: 11, color: colors.neutralMid, letterSpacing: 0.4 },
  flatValue: { fontFamily: 'Inter_700Bold', fontSize: 16, color: colors.primary, marginTop: 2 },
  statsRow: { flexDirection: 'row', marginBottom: spacing.xl },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: colors.primary },
  seeAll: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.secondary },
  newPassBtn: { marginTop: spacing.lg },
});

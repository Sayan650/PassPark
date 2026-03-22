import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Card from '../../components/Card';
import { colors } from '../../theme/colors';
import { spacing, radius, shadow } from '../../theme/spacing';
import { useAuthStore } from '../../store/authStore';
import { mockResidents } from '../../utils/mockData';

const roles = [
  { key: 'resident', icon: 'home-account', title: 'Resident', description: 'Manage visitor parking passes for your flat' },
  { key: 'guard', icon: 'shield-account', title: 'Security Guard', description: 'Scan & verify visitor passes at the gate' },
  { key: 'admin', icon: 'cog', title: 'Society Admin', description: 'Manage residents, slots, and monitor parking' },
];

export default function RoleSelectScreen({ navigation }) {
  const login = useAuthStore((s) => s.login);

  const handleSelect = (role) => {
    const user = role === 'resident' ? mockResidents[0] : role === 'guard' ? { name: 'Suresh Babu', gate: 'Gate A' } : { name: 'Admin' };
    login(user, role);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.title}>Select your role</Text>
      <Text style={styles.subtitle}>Choose how you want to use ParkPass</Text>

      <View style={styles.cards}>
        {roles.map((r) => (
          <Pressable key={r.key} onPress={() => handleSelect(r.key)}>
            <Card style={styles.card}>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name={r.icon} size={28} color={colors.primary} />
              </View>
              <Text style={styles.roleTitle}>{r.title}</Text>
              <Text style={styles.roleDesc}>{r.description}</Text>
            </Card>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.xl,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    color: colors.primary,
    marginTop: spacing.xxxl,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: colors.neutralMid,
    marginTop: spacing.sm,
    marginBottom: spacing.xxxl,
  },
  cards: {
    gap: spacing.md,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xl,
    ...shadow.elevated,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.neutralBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.lg,
  },
  roleTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    color: colors.primary,
    flex: 1,
  },
  roleDesc: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: colors.neutralMid,
    position: 'absolute',
    bottom: spacing.lg,
    left: 84,
    right: spacing.lg,
  },
});

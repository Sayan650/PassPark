import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Switch, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AvatarCircle from '../../components/AvatarCircle';
import Card from '../../components/Card';
import IconButton from '../../components/IconButton';
import Button from '../../components/Button';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { useResidentStore } from '../../store/residentStore';
import { useAuthStore } from '../../store/authStore';

export default function ProfileScreen({ navigation }) {
  const resident = useResidentStore((s) => s.currentResident);
  const logout = useAuthStore((s) => s.logout);
  const [notifications, setNotifications] = useState({ entry: true, expiry: true, overstay: false });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <AvatarCircle name={resident?.name || 'U'} size={72} bgColor={colors.primary} />
          <Text style={styles.name}>{resident?.name}</Text>
          <Text style={styles.flat}>Flat {resident?.flat} · {resident?.tower}</Text>
        </View>

        {/* Vehicles */}
        <Text style={styles.sectionTitle}>My Vehicles</Text>
        <Card>
          {resident?.vehicles?.map((v, i) => (
            <View key={i} style={styles.vehicleRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.vehicleNumber}>{v.number}</Text>
                <Text style={styles.vehicleType}>{v.type} · Slot {resident.slot}</Text>
              </View>
              <View style={styles.vehicleActions}>
                <IconButton variant="amber" icon="pencil" size={32} iconSize={16} onPress={() => {}} />
                <IconButton variant="danger" icon="delete" size={32} iconSize={16} onPress={() => {}} />
              </View>
            </View>
          ))}
          <Pressable style={styles.addVehicle}>
            <Text style={styles.addVehicleText}>+ Add vehicle</Text>
          </Pressable>
        </Card>

        {/* Notifications */}
        <Text style={styles.sectionTitle}>Notifications</Text>
        <Card>
          <ToggleRow label="Entry alerts" value={notifications.entry} onToggle={(v) => setNotifications({ ...notifications, entry: v })} />
          <ToggleRow label="Expiry warnings" value={notifications.expiry} onToggle={(v) => setNotifications({ ...notifications, expiry: v })} />
          <ToggleRow label="Overstay alerts" value={notifications.overstay} onToggle={(v) => setNotifications({ ...notifications, overstay: v })} />
        </Card>

        {/* Society Info */}
        <Text style={styles.sectionTitle}>Society</Text>
        <Card>
          <Text style={styles.societyName}>Green Valley Residency</Text>
          <Text style={styles.societyAddr}>Sector 15, Powai, Mumbai</Text>
        </Card>

        <Button variant="danger" title="Log out" onPress={logout} style={styles.logoutBtn} />
      </ScrollView>
    </SafeAreaView>
  );
}

function ToggleRow({ label, value, onToggle }) {
  return (
    <View style={toggleStyles.row}>
      <Text style={toggleStyles.label}>{label}</Text>
      <Switch value={value} onValueChange={onToggle} trackColor={{ true: colors.secondary, false: colors.neutralLight }} thumbColor={colors.white} />
    </View>
  );
}

const toggleStyles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  label: { fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutral },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutralBg },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl },
  avatarSection: { alignItems: 'center', paddingVertical: spacing.xxxl },
  name: { fontFamily: 'Inter_700Bold', fontSize: 20, color: colors.primary, marginTop: spacing.md },
  flat: { fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutralMid, marginTop: 2 },
  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: colors.primary, marginBottom: spacing.md, marginTop: spacing.xl },
  vehicleRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm },
  vehicleNumber: { fontFamily: 'Inter_600SemiBold', fontSize: 15, color: colors.primary },
  vehicleType: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.neutralMid, marginTop: 2 },
  vehicleActions: { flexDirection: 'row', gap: spacing.sm },
  addVehicle: { paddingVertical: spacing.md, marginTop: spacing.sm },
  addVehicleText: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: colors.secondary },
  societyName: { fontFamily: 'Inter_600SemiBold', fontSize: 15, color: colors.primary },
  societyAddr: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.neutralMid, marginTop: 2 },
  logoutBtn: { marginTop: spacing.xxxl },
});

import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Modal, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AvatarCircle from '../../components/AvatarCircle';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { useResidentStore } from '../../store/residentStore';

export default function ResidentDetailScreen({ route, navigation }) {
  const { residentId } = route.params;
  const residents = useResidentStore((s) => s.residents);
  const removeResident = useResidentStore((s) => s.removeResident);
  const resident = residents.find((r) => r.id === residentId);
  const [showSuspend, setShowSuspend] = useState(false);
  const [showRemove, setShowRemove] = useState(false);
  const [suspendReason, setSuspendReason] = useState('');
  const [removeConfirm, setRemoveConfirm] = useState('');

  if (!resident) return null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Profile */}
        <View style={styles.profileSection}>
          <AvatarCircle name={resident.name} size={72} bgColor={colors.info} />
          <Text style={styles.name}>{resident.name}</Text>
          <Text style={styles.details}>Flat {resident.flat} · {resident.tower}</Text>
        </View>

        {/* Info Card */}
        <Card>
          <InfoRow label="Phone" value={resident.phone} />
          <InfoRow label="Slot" value={resident.slot} />
          <InfoRow label="Passes this month" value="12" />
        </Card>

        {/* Vehicles */}
        <Text style={styles.sectionTitle}>Vehicles</Text>
        <Card>
          {resident.vehicles?.map((v, i) => (
            <View key={i} style={styles.vehicleRow}>
              <Text style={styles.vehicleNum}>{v.number}</Text>
              <Text style={styles.vehicleType}>{v.type} · Slot {resident.slot}</Text>
            </View>
          ))}
        </Card>

        {/* Actions */}
        <View style={styles.actions}>
          <Button variant="outlined" title="Edit Details" onPress={() => {}} style={styles.actionBtn} />
          <Button variant="outlined" title="Change Slot" onPress={() => {}} style={styles.actionBtn} />
        </View>
        <View style={styles.actions}>
          <Button variant="warning" title="Suspend" onPress={() => setShowSuspend(true)} style={styles.actionBtn} />
          <Button variant="danger" title="Remove" onPress={() => setShowRemove(true)} style={styles.actionBtn} />
        </View>
      </ScrollView>

      {/* Suspend Modal */}
      <Modal visible={showSuspend} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.bottomSheet}>
            <Text style={styles.sheetTitle}>Suspend Resident</Text>
            <Text style={styles.sheetSub}>Provide a reason for suspension</Text>
            <TextInput
              style={styles.textArea}
              value={suspendReason}
              onChangeText={setSuspendReason}
              placeholder="Reason…"
              placeholderTextColor={colors.neutralMid}
              multiline
            />
            <Button variant="warning" title="Confirm Suspension" onPress={() => { setShowSuspend(false); navigation.goBack(); }} />
            <Button variant="secondary" title="Cancel" onPress={() => setShowSuspend(false)} />
          </View>
        </View>
      </Modal>

      {/* Remove Modal */}
      <Modal visible={showRemove} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.bottomSheet}>
            <Text style={styles.sheetTitle}>Remove Resident</Text>
            <Text style={styles.sheetSub}>Type REMOVE to confirm</Text>
            <TextInput
              style={styles.confirmInput}
              value={removeConfirm}
              onChangeText={setRemoveConfirm}
              placeholder="Type REMOVE"
              placeholderTextColor={colors.neutralMid}
              autoCapitalize="characters"
            />
            <Button
              variant="danger"
              title="Remove Permanently"
              disabled={removeConfirm !== 'REMOVE'}
              onPress={() => { removeResident(residentId); setShowRemove(false); navigation.goBack(); }}
            />
            <Button variant="secondary" title="Cancel" onPress={() => setShowRemove(false)} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }) {
  return (
    <View style={infoStyles.row}>
      <Text style={infoStyles.label}>{label}</Text>
      <Text style={infoStyles.value}>{value}</Text>
    </View>
  );
}

const infoStyles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  label: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.neutralMid },
  value: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.primary },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutralBg },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl },
  profileSection: { alignItems: 'center', paddingVertical: spacing.xxxl },
  name: { fontFamily: 'Inter_700Bold', fontSize: 20, color: colors.primary, marginTop: spacing.md },
  details: { fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutralMid, marginTop: 2 },
  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: colors.primary, marginTop: spacing.xl, marginBottom: spacing.md },
  vehicleRow: { paddingVertical: spacing.sm },
  vehicleNum: { fontFamily: 'Inter_600SemiBold', fontSize: 15, color: colors.primary },
  vehicleType: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.neutralMid, marginTop: 2 },
  actions: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.md },
  actionBtn: { flex: 1 },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  bottomSheet: { backgroundColor: colors.white, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: spacing.xxl, paddingBottom: 48 },
  sheetTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: colors.primary },
  sheetSub: { fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutralMid, marginTop: spacing.sm, marginBottom: spacing.lg },
  textArea: {
    backgroundColor: colors.neutralBg, borderRadius: radius.md, padding: spacing.lg,
    height: 80, fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutral,
    textAlignVertical: 'top', marginBottom: spacing.lg,
  },
  confirmInput: {
    backgroundColor: colors.neutralBg, borderRadius: radius.md, paddingHorizontal: spacing.lg,
    height: 48, fontFamily: 'Inter_500Medium', fontSize: 16, color: colors.neutral, marginBottom: spacing.lg,
  },
});

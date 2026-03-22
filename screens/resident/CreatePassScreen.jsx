import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useForm, Controller } from 'react-hook-form';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { usePassStore } from '../../store/passStore';
import { useResidentStore } from '../../store/residentStore';
import { formatVehicleNumber } from '../../utils/formatters';

const VEHICLE_TYPES = ['Car', 'Bike', 'Other'];
const GATES = ['Gate A', 'Gate B', 'Main Gate'];
const ZONES = ['P1', 'P2', 'Visitor Lot'];
const DURATIONS = [
  { label: '2 hrs', hours: 2 },
  { label: '4 hrs', hours: 4 },
  { label: '8 hrs', hours: 8 },
  { label: 'Full Day', hours: 24 },
];

export default function CreatePassScreen({ navigation }) {
  const { control, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    defaultValues: { visitorName: '', vehicleNumber: '', vehicleType: 'Car', gate: 'Gate A', zone: 'P1', duration: 2, note: '' },
  });

  const [loading, setLoading] = useState(false);
  const [showGateDropdown, setShowGateDropdown] = useState(false);
  const [showZoneDropdown, setShowZoneDropdown] = useState(false);
  const addPass = usePassStore((s) => s.addPass);
  const resident = useResidentStore((s) => s.currentResident);
  const selectedType = watch('vehicleType');
  const selectedGate = watch('gate');
  const selectedZone = watch('zone');
  const selectedDuration = watch('duration');

  const onSubmit = (data) => {
    setLoading(true);
    setTimeout(() => {
      const now = new Date();
      const newPass = {
        id: 'P' + Date.now(),
        visitorName: data.visitorName,
        vehicleNumber: data.vehicleNumber,
        vehicleType: data.vehicleType,
        gate: data.gate,
        zone: data.zone,
        issuedBy: resident?.name || 'Resident',
        flat: resident?.flat || '4B',
        issuedAt: now,
        expiresAt: new Date(now.getTime() + data.duration * 3600000),
        status: 'active',
        note: data.note,
      };
      addPass(newPass);
      navigation.replace('PassReady', { passId: newPass.id });
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Visitor Name */}
          <Text style={styles.fieldLabel}>Visitor Name *</Text>
          <Controller
            control={control}
            name="visitorName"
            rules={{ required: 'Visitor name is required', minLength: { value: 2, message: 'Name too short' } }}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.visitorName && styles.inputError]}
                value={value}
                onChangeText={onChange}
                placeholder="Enter visitor name"
                placeholderTextColor={colors.neutralMid}
              />
            )}
          />
          {errors.visitorName && <Text style={styles.error}>{errors.visitorName.message}</Text>}

          {/* Vehicle Number */}
          <Text style={styles.fieldLabel}>Vehicle Number *</Text>
          <Controller
            control={control}
            name="vehicleNumber"
            rules={{ required: 'Vehicle number is required' }}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.vehicleNumber && styles.inputError]}
                value={value}
                onChangeText={(t) => onChange(formatVehicleNumber(t))}
                placeholder="MH 04 AB 1234"
                placeholderTextColor={colors.neutralMid}
                autoCapitalize="characters"
              />
            )}
          />
          {errors.vehicleNumber && <Text style={styles.error}>{errors.vehicleNumber.message}</Text>}

          {/* Vehicle Type */}
          <Text style={styles.fieldLabel}>Vehicle Type</Text>
          <View style={styles.pillRow}>
            {VEHICLE_TYPES.map((type) => (
              <Pressable
                key={type}
                onPress={() => setValue('vehicleType', type)}
                style={[styles.pill, selectedType === type && styles.pillSelected]}
              >
                <Text style={[styles.pillText, selectedType === type && styles.pillTextSelected]}>{type}</Text>
              </Pressable>
            ))}
          </View>

          {/* Entry Gate */}
          <Text style={styles.fieldLabel}>Entry Gate</Text>
          <Pressable onPress={() => setShowGateDropdown(!showGateDropdown)} style={styles.dropdown}>
            <Text style={styles.dropdownText}>{selectedGate}</Text>
          </Pressable>
          {showGateDropdown && (
            <Card style={styles.dropdownMenu}>
              {GATES.map((g) => (
                <Pressable key={g} onPress={() => { setValue('gate', g); setShowGateDropdown(false); }} style={styles.dropdownItem}>
                  <Text style={[styles.dropdownItemText, selectedGate === g && { color: colors.primary, fontFamily: 'Inter_600SemiBold' }]}>{g}</Text>
                </Pressable>
              ))}
            </Card>
          )}

          {/* Parking Zone */}
          <Text style={styles.fieldLabel}>Parking Zone</Text>
          <Pressable onPress={() => setShowZoneDropdown(!showZoneDropdown)} style={styles.dropdown}>
            <Text style={styles.dropdownText}>{selectedZone}</Text>
          </Pressable>
          {showZoneDropdown && (
            <Card style={styles.dropdownMenu}>
              {ZONES.map((z) => (
                <Pressable key={z} onPress={() => { setValue('zone', z); setShowZoneDropdown(false); }} style={styles.dropdownItem}>
                  <Text style={[styles.dropdownItemText, selectedZone === z && { color: colors.primary, fontFamily: 'Inter_600SemiBold' }]}>{z}</Text>
                </Pressable>
              ))}
            </Card>
          )}

          {/* Duration */}
          <Text style={styles.fieldLabel}>Duration</Text>
          <View style={styles.segmentRow}>
            {DURATIONS.map((d) => (
              <Pressable
                key={d.hours}
                onPress={() => setValue('duration', d.hours)}
                style={[styles.segment, selectedDuration === d.hours && styles.segmentSelected]}
              >
                <Text style={[styles.segmentText, selectedDuration === d.hours && styles.segmentTextSelected]}>{d.label}</Text>
              </Pressable>
            ))}
          </View>

          {/* Note to Guard */}
          <Text style={styles.fieldLabel}>Note to Guard (optional)</Text>
          <Controller
            control={control}
            name="note"
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={[styles.input, styles.multilineInput]}
                value={value}
                onChangeText={(t) => onChange(t.slice(0, 100))}
                placeholder="Any special instructions…"
                placeholderTextColor={colors.neutralMid}
                multiline
                maxLength={100}
              />
            )}
          />
        </ScrollView>

        <View style={styles.bottomBar}>
          <Button variant="primary" title="Generate Pass" onPress={handleSubmit(onSubmit)} loading={loading} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: 100 },
  fieldLabel: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.neutralMid, marginTop: spacing.xl, marginBottom: spacing.sm },
  input: {
    backgroundColor: colors.neutralBg, borderRadius: radius.md, paddingHorizontal: spacing.lg,
    fontFamily: 'Inter_400Regular', fontSize: 15, color: colors.neutral, height: 48,
  },
  inputError: { borderWidth: 1, borderColor: colors.danger },
  multilineInput: { height: 80, textAlignVertical: 'top', paddingTop: spacing.md },
  error: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.danger, marginTop: 4 },
  pillRow: { flexDirection: 'row', gap: spacing.sm },
  pill: {
    paddingHorizontal: spacing.xl, paddingVertical: spacing.md, borderRadius: radius.full,
    backgroundColor: colors.neutralBg,
  },
  pillSelected: { backgroundColor: colors.primary },
  pillText: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.neutralMid },
  pillTextSelected: { color: colors.white },
  dropdown: {
    backgroundColor: colors.neutralBg, borderRadius: radius.md, paddingHorizontal: spacing.lg,
    height: 48, justifyContent: 'center',
  },
  dropdownText: { fontFamily: 'Inter_400Regular', fontSize: 15, color: colors.neutral },
  dropdownMenu: { marginTop: -8 },
  dropdownItem: { paddingVertical: spacing.md },
  dropdownItemText: { fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutral },
  segmentRow: {
    flexDirection: 'row', backgroundColor: colors.neutralBg, borderRadius: radius.md, overflow: 'hidden',
  },
  segment: { flex: 1, paddingVertical: spacing.md, alignItems: 'center' },
  segmentSelected: { backgroundColor: colors.primary },
  segmentText: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.neutralMid },
  segmentTextSelected: { color: colors.white },
  bottomBar: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, paddingTop: spacing.md, backgroundColor: colors.white },
});

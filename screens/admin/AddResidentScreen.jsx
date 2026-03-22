import React from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useForm, Controller } from 'react-hook-form';
import Button from '../../components/Button';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { useResidentStore } from '../../store/residentStore';

export default function AddResidentScreen({ navigation }) {
  const { control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { name: '', flat: '', tower: 'Tower 1', slot: '', phone: '', vehicleNumber: '', vehicleType: 'Car' },
  });
  const addResident = useResidentStore((s) => s.addResident);

  const onSubmit = (data) => {
    const newResident = {
      id: String(Date.now()),
      name: data.name,
      flat: data.flat,
      tower: data.tower,
      slot: data.slot,
      phone: data.phone,
      vehicles: data.vehicleNumber ? [{ number: data.vehicleNumber, type: data.vehicleType }] : [],
    };
    addResident(newResident);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <Text style={styles.heading}>Add Resident</Text>

          <Field label="Full Name *" control={control} name="name" rules={{ required: 'Required' }} errors={errors} />
          <Field label="Flat Number *" control={control} name="flat" rules={{ required: 'Required' }} errors={errors} />
          <Field label="Tower *" control={control} name="tower" rules={{ required: 'Required' }} errors={errors} />
          <Field label="Parking Slot" control={control} name="slot" errors={errors} />
          <Field label="Phone Number *" control={control} name="phone" rules={{ required: 'Required' }} errors={errors} keyboardType="phone-pad" />
          <Field label="Vehicle Number" control={control} name="vehicleNumber" errors={errors} autoCapitalize="characters" />
        </ScrollView>

        <View style={styles.bottom}>
          <Button variant="primary" title="Add Resident" onPress={handleSubmit(onSubmit)} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({ label, control, name, rules, errors, ...inputProps }) {
  return (
    <View style={fieldStyles.container}>
      <Text style={fieldStyles.label}>{label}</Text>
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[fieldStyles.input, errors?.[name] && fieldStyles.inputError]}
            value={value}
            onChangeText={onChange}
            placeholder={label.replace(' *', '')}
            placeholderTextColor={colors.neutralMid}
            {...inputProps}
          />
        )}
      />
      {errors?.[name] && <Text style={fieldStyles.error}>{errors[name].message}</Text>}
    </View>
  );
}

const fieldStyles = StyleSheet.create({
  container: { marginBottom: spacing.lg },
  label: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.neutralMid, marginBottom: spacing.sm },
  input: {
    backgroundColor: colors.neutralBg, borderRadius: radius.md, paddingHorizontal: spacing.lg,
    height: 48, fontFamily: 'Inter_400Regular', fontSize: 15, color: colors.neutral,
  },
  inputError: { borderWidth: 1, borderColor: colors.danger },
  error: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.danger, marginTop: 4 },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: 100 },
  heading: { fontFamily: 'Inter_700Bold', fontSize: 22, color: colors.primary, marginTop: spacing.xxl, marginBottom: spacing.xxl },
  bottom: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, paddingTop: spacing.md, backgroundColor: colors.white },
});

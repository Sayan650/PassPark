import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import Button from '../../components/Button';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { useAuthStore } from '../../store/authStore';

export default function PhoneInputScreen({ navigation }) {
  const [phone, setPhone] = useState('');
  const setStorePhone = useAuthStore((s) => s.setPhone);

  const handleSend = () => {
    setStorePhone(phone);
    navigation.navigate('OTPVerify');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <Pressable onPress={() => navigation.goBack()} style={styles.back}>
        <Ionicons name="arrow-back" size={24} color={colors.neutral} />
      </Pressable>

      <Text style={styles.title}>Enter your phone number</Text>
      <Text style={styles.subtitle}>We'll send a verification code</Text>

      <View style={styles.inputRow}>
        <View style={styles.countryPill}>
          <Text style={styles.countryText}>+91 🇮🇳</Text>
        </View>
        <TextInput
          style={styles.phoneInput}
          value={phone}
          onChangeText={(t) => setPhone(t.replace(/[^0-9]/g, '').slice(0, 10))}
          keyboardType="phone-pad"
          maxLength={10}
          placeholder="Phone number"
          placeholderTextColor={colors.neutralMid}
        />
      </View>

      <View style={{ flex: 1 }} />

      <Button
        variant="primary"
        title="Send OTP"
        onPress={handleSend}
        disabled={phone.length < 10}
        style={styles.sendBtn}
      />

      <Text style={styles.terms}>
        By continuing, you agree to our Terms of Service and Privacy Policy
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.xl,
  },
  back: {
    marginTop: spacing.md,
    marginBottom: spacing.xxl,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    color: colors.primary,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: colors.neutralMid,
    marginTop: spacing.sm,
    marginBottom: spacing.xxxl,
  },
  inputRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  countryPill: {
    backgroundColor: colors.neutralBg,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    height: 52,
  },
  countryText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: colors.neutral,
  },
  phoneInput: {
    flex: 1,
    backgroundColor: colors.neutralBg,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: colors.neutral,
    height: 52,
  },
  sendBtn: {
    marginBottom: spacing.lg,
  },
  terms: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: colors.neutralMid,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
});

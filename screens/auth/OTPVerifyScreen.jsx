import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import OTPInput from '../../components/OTPInput';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { useAuthStore } from '../../store/authStore';

export default function OTPVerifyScreen({ navigation }) {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const phone = useAuthStore((s) => s.phone);

  useEffect(() => {
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [countdown]);

  useEffect(() => {
    if (otp.length === 6) {
      // Simulate verification — any 6-digit code works
      setTimeout(() => {
        navigation.replace('RoleSelect');
      }, 500);
    }
  }, [otp]);

  const handleResend = () => {
    setCountdown(30);
    setError(false);
    setOtp('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <Pressable onPress={() => navigation.goBack()} style={styles.back}>
        <Ionicons name="arrow-back" size={24} color={colors.neutral} />
      </Pressable>

      <Text style={styles.title}>Verify OTP</Text>
      <Text style={styles.subtitle}>
        Enter the 6-digit code sent to +91 {phone || '9876543210'}
      </Text>

      <View style={styles.otpContainer}>
        <OTPInput value={otp} onChange={setOtp} error={error} />
      </View>

      {error && <Text style={styles.errorText}>Invalid OTP. Please try again.</Text>}

      <View style={styles.resendRow}>
        {countdown > 0 ? (
          <Text style={styles.resendMuted}>Resend OTP in {countdown}s</Text>
        ) : (
          <Pressable onPress={handleResend}>
            <Text style={styles.resendLink}>Resend OTP</Text>
          </Pressable>
        )}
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
  },
  otpContainer: {
    marginTop: spacing.xxxl,
  },
  errorText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: colors.danger,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
  resendRow: {
    alignItems: 'center',
    marginTop: spacing.xxl,
  },
  resendMuted: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: colors.neutralMid,
  },
  resendLink: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: colors.primary,
  },
});

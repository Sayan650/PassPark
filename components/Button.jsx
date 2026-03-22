import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { colors } from '../theme/colors';
import { radius } from '../theme/spacing';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const VARIANT_STYLES = {
  primary: { bg: colors.primary, text: colors.white, border: 'transparent' },
  secondary: { bg: 'transparent', text: colors.primary, border: 'transparent' },
  inverted: { bg: colors.primary, text: colors.white, border: 'transparent' },
  outlined: { bg: colors.white, text: colors.primary, border: colors.primary },
  success: { bg: colors.secondary, text: colors.white, border: 'transparent' },
  danger: { bg: colors.danger, text: colors.white, border: 'transparent' },
  warning: { bg: colors.warning, text: colors.white, border: 'transparent' },
};

export default function Button({ variant = 'primary', title, onPress, disabled, loading, style, textStyle, icon, size = 'md' }) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const vs = VARIANT_STYLES[variant] || VARIANT_STYLES.primary;
  const heightVal = size === 'lg' ? 56 : 48;

  const handlePressIn = () => {
    scale.value = withTiming(0.97, { duration: 100 });
    opacity.value = withTiming(0.9, { duration: 100 });
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, { duration: 100 });
    opacity.value = withTiming(1, { duration: 100 });
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress && onPress();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={[
        styles.button,
        {
          backgroundColor: vs.bg,
          borderColor: vs.border,
          borderWidth: vs.border !== 'transparent' ? 1.5 : 0,
          minHeight: heightVal,
          opacity: disabled ? 0.4 : 1,
        },
        animatedStyle,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={vs.text} size="small" />
      ) : (
        <>
          {icon}
          <Text style={[styles.text, { color: vs.text }, textStyle]}>{title}</Text>
        </>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 8,
  },
  text: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },
});

import React, { useEffect } from 'react';
import { Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay, runOnJS } from 'react-native-reanimated';
import { colors } from '../theme/colors';
import { spacing, radius, shadow } from '../theme/spacing';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Toast({ message, visible, onHide, duration = 3000, type = 'success' }) {
  const insets = useSafeAreaInsets();
  const translateY = useSharedValue(-100);

  useEffect(() => {
    if (visible) {
      translateY.value = withTiming(0, { duration: 300 });
      translateY.value = withDelay(duration, withTiming(-100, { duration: 300 }, () => {
        if (onHide) runOnJS(onHide)();
      }));
    }
  }, [visible]);

  const bgColor = type === 'error' ? colors.danger : type === 'warning' ? colors.warning : colors.secondary;

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, { top: insets.top + 8, backgroundColor: bgColor }, animStyle]}>
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    zIndex: 9999,
    ...shadow.elevated,
  },
  text: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: colors.white,
    textAlign: 'center',
  },
});

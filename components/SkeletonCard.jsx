import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated';
import { colors } from '../theme/colors';
import { radius, spacing, shadow } from '../theme/spacing';

export default function SkeletonCard() {
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    opacity.value = withRepeat(withTiming(1, { duration: 800 }), -1, true);
  }, []);

  const animStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Animated.View style={[styles.bar, styles.barTitle, animStyle]} />
        <Animated.View style={[styles.bar, styles.badgePlaceholder, animStyle]} />
      </View>
      <Animated.View style={[styles.bar, styles.barSub, animStyle]} />
      <Animated.View style={[styles.bar, styles.barTimer, animStyle]} />
      <View style={styles.row}>
        <Animated.View style={[styles.bar, styles.barBtn, animStyle]} />
        <Animated.View style={[styles.bar, styles.barBtn, animStyle]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  bar: {
    backgroundColor: colors.neutralLight,
    borderRadius: radius.sm,
  },
  barTitle: { width: '50%', height: 16 },
  barSub: { width: '35%', height: 12, marginBottom: spacing.md },
  barTimer: { width: '40%', height: 28, marginBottom: spacing.md },
  badgePlaceholder: { width: 60, height: 20 },
  barBtn: { width: '47%', height: 40 },
});

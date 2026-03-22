import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { colors } from '../theme/colors';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const VARIANT_COLORS = {
  neutral: colors.neutral,
  success: colors.secondary,
  default: colors.primary,
  danger: colors.danger,
  amber: colors.warning,
};

export default function IconButton({ variant = 'default', icon, onPress, size = 40, iconSize = 20 }) {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => { scale.value = withTiming(0.93, { duration: 100 }); }}
      onPressOut={() => { scale.value = withTiming(1, { duration: 100 }); }}
      style={[
        styles.button,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: VARIANT_COLORS[variant] || colors.primary,
        },
        animStyle,
      ]}
    >
      <MaterialCommunityIcons name={icon} size={iconSize} color={colors.white} />
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

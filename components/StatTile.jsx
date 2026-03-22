import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import Card from './Card';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

export default function StatTile({ label, value, valueColor = colors.primary, onPress }) {
  return (
    <Pressable onPress={onPress} style={{ flex: 1 }}>
      <Card style={styles.card}>
        <Text style={[styles.value, { color: valueColor }]}>{value}</Text>
        <Text style={styles.label}>{label}</Text>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.lg,
    marginBottom: 0,
  },
  value: {
    fontFamily: 'Inter_700Bold',
    fontSize: 24,
  },
  label: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: colors.neutralMid,
    marginTop: 4,
  },
});

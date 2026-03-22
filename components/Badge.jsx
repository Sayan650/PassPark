import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { radius } from '../theme/spacing';

const BADGE_CONFIG = {
  active: { bg: '#BBF7D0', text: '#15803D', label: 'Active' },
  expiring: { bg: '#FEF3C7', text: '#B45309', label: 'Expiring Soon' },
  expired: { bg: '#FEE2E2', text: '#B91C1C', label: 'Expired' },
  revoked: { bg: '#FEE2E2', text: '#B91C1C', label: 'Revoked' },
  pending: { bg: '#FEF3C7', text: '#92400E', label: 'Pending' },
  denied: { bg: '#FEE2E2', text: '#B91C1C', label: 'Denied' },
};

export default function Badge({ variant = 'active', label: customLabel }) {
  const config = BADGE_CONFIG[variant] || BADGE_CONFIG.active;
  const displayLabel = customLabel || config.label;

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Text style={[styles.text, { color: config.text }]}>{displayLabel}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
  },
});

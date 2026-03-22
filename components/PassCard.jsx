import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Card from './Card';
import Badge from './Badge';
import CountdownTimer from './CountdownTimer';
import Button from './Button';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

export default function PassCard({ pass, index = 0, onExtend, onRevoke, onPress }) {
  const getStatus = () => {
    if (pass.status === 'revoked') return 'revoked';
    if (pass.status === 'expired' || new Date(pass.expiresAt) < new Date()) return 'expired';
    const timeLeft = new Date(pass.expiresAt) - new Date();
    if (timeLeft < 15 * 60 * 1000) return 'expiring';
    return 'active';
  };

  const status = getStatus();

  return (
    <Animated.View entering={FadeInDown.delay(index * 80).duration(400)}>
      <Card style={styles.card}>
        <View style={styles.topRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.visitorName}>{pass.visitorName}</Text>
            <Text style={styles.vehicleNumber}>{pass.vehicleNumber}</Text>
          </View>
          <Badge variant={status} />
        </View>

        {status !== 'expired' && status !== 'revoked' && (
          <CountdownTimer expiresAt={pass.expiresAt} style={styles.countdown} />
        )}

        {(status === 'active' || status === 'expiring') && (
          <View style={styles.actions}>
            <Button
              variant="outlined"
              title="Extend"
              onPress={onExtend}
              style={styles.actionBtn}
            />
            <Button
              variant="danger"
              title="Revoke"
              onPress={onRevoke}
              style={styles.actionBtn}
            />
          </View>
        )}
      </Card>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 0,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  visitorName: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    color: colors.primary,
  },
  vehicleNumber: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: colors.neutralMid,
    marginTop: 2,
  },
  countdown: {
    fontSize: 22,
    marginVertical: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  actionBtn: {
    flex: 1,
    minHeight: 40,
  },
});

import React, { useState, useEffect } from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function CountdownTimer({ expiresAt, style }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(expiresAt));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(expiresAt));
    }, 1000);
    return () => clearInterval(interval);
  }, [expiresAt]);

  const getColor = () => {
    if (timeLeft.total <= 0) return colors.danger;
    if (timeLeft.total < 15 * 60 * 1000) return colors.tertiary;
    return colors.secondary;
  };

  if (timeLeft.total <= 0) {
    return <Text style={[styles.timer, { color: colors.danger }, style]}>Expired</Text>;
  }

  return (
    <Text style={[styles.timer, { color: getColor() }, style]}>
      {timeLeft.display}
    </Text>
  );
}

function getTimeLeft(expiresAt) {
  const now = new Date();
  const exp = new Date(expiresAt);
  const total = exp - now;

  if (total <= 0) return { total: 0, display: '00:00:00' };

  const hours = Math.floor(total / (1000 * 60 * 60));
  const minutes = Math.floor((total % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((total % (1000 * 60)) / 1000);

  const pad = (n) => String(n).padStart(2, '0');
  return {
    total,
    display: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
  };
}

const styles = StyleSheet.create({
  timer: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 28,
    letterSpacing: 2,
  },
});

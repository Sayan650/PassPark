import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

export default function EventTimeline({ events = [] }) {
  return (
    <View style={styles.container}>
      {events.map((event, index) => {
        const isLast = index === events.length - 1;
        const dotColor = event.completed ? colors.secondary : colors.neutralLight;
        const textColor = event.completed ? colors.primary : colors.neutralMid;

        return (
          <View key={index} style={styles.row}>
            <View style={styles.left}>
              <View style={[styles.dot, { backgroundColor: dotColor }]} />
              {!isLast && (
                <View style={[styles.line, { backgroundColor: event.completed ? colors.secondary : colors.neutralLight }]} />
              )}
            </View>
            <View style={styles.content}>
              <Text style={[styles.title, { color: textColor }]}>{event.title}</Text>
              {event.timestamp && (
                <Text style={styles.timestamp}>{event.timestamp}</Text>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingLeft: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    minHeight: 48,
  },
  left: {
    alignItems: 'center',
    width: 24,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 4,
  },
  line: {
    width: 2,
    flex: 1,
    marginVertical: 2,
  },
  content: {
    flex: 1,
    paddingLeft: spacing.md,
    paddingBottom: spacing.lg,
  },
  title: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },
  timestamp: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: colors.neutralMid,
    marginTop: 2,
  },
});

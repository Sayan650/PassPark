import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Toast from '../../components/Toast';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { mockPasses } from '../../utils/mockData';
import { formatTime } from '../../utils/formatters';

export default function ScanResultValidScreen({ navigation }) {
  const scale = useSharedValue(0);
  const [showToast, setShowToast] = useState(false);
  const pass = mockPasses[0]; // Use first pass for demo

  React.useEffect(() => {
    scale.value = withSpring(1, { damping: 12, stiffness: 150 });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }, []);

  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const timeLeft = new Date(pass.expiresAt) - new Date();
  const minsLeft = Math.max(0, Math.floor(timeLeft / 60000));
  const hrsLeft = Math.floor(minsLeft / 60);
  const remMins = minsLeft % 60;

  const handleAllow = () => {
    setShowToast(true);
    setTimeout(() => navigation.goBack(), 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <Toast message="Logged ✓" visible={showToast} onHide={() => setShowToast(false)} />

      {/* Checkmark */}
      <Animated.View style={[styles.checkCircle, circleStyle]}>
        <MaterialCommunityIcons name="check" size={40} color={colors.white} />
      </Animated.View>
      <Text style={styles.validText}>PASS VALID</Text>
      <Text style={styles.issuedBy}>Issued by Flat {pass.flat} · Tower 2</Text>

      {/* Details Card */}
      <Card style={styles.card}>
        <View style={styles.row}>
          <View style={styles.col}>
            <Text style={styles.label}>Visitor</Text>
            <Text style={styles.value}>{pass.visitorName}</Text>
          </View>
          <View style={styles.col}>
            <Text style={styles.label}>Vehicle</Text>
            <Text style={styles.value}>{pass.vehicleNumber}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.col}>
            <Text style={styles.label}>Valid till</Text>
            <Text style={styles.value}>{formatTime(pass.expiresAt)}</Text>
          </View>
          <View style={styles.col}>
            <Badge variant="active" label={`${hrsLeft}h ${remMins}m left`} />
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.col}>
            <Text style={styles.label}>Gate</Text>
            <Text style={styles.value}>{pass.gate}</Text>
          </View>
          <View style={styles.col}>
            <Text style={styles.label}>Zone</Text>
            <Text style={styles.value}>{pass.zone}</Text>
          </View>
        </View>
        {pass.note && (
          <View style={styles.noteBox}>
            <MaterialCommunityIcons name="note-text" size={16} color={colors.tertiaryDark} />
            <Text style={styles.noteText}>{pass.note}</Text>
          </View>
        )}
      </Card>

      {/* Actions */}
      <View style={styles.actions}>
        <Button variant="success" title="ALLOW ENTRY + LOG" onPress={handleAllow} size="lg" />
        <Button variant="outlined" title="Deny Entry" onPress={() => navigation.goBack()} style={styles.denyBtn} textStyle={{ color: colors.danger }} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white, alignItems: 'center', paddingHorizontal: spacing.xl },
  checkCircle: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: colors.secondary,
    alignItems: 'center', justifyContent: 'center', marginTop: 60,
  },
  validText: { fontFamily: 'Inter_700Bold', fontSize: 28, color: colors.secondary, marginTop: spacing.xl },
  issuedBy: { fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutralMid, marginTop: spacing.sm },
  card: { width: '100%', marginTop: spacing.xxl },
  row: { flexDirection: 'row', marginBottom: spacing.lg },
  col: { flex: 1 },
  label: { fontFamily: 'Inter_500Medium', fontSize: 11, color: colors.neutralMid, letterSpacing: 0.4 },
  value: { fontFamily: 'Inter_600SemiBold', fontSize: 15, color: colors.primary, marginTop: 2 },
  noteBox: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: colors.tertiaryLight,
    padding: spacing.md, borderRadius: radius.sm,
  },
  noteText: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.tertiaryDark, flex: 1 },
  actions: { width: '100%', marginTop: spacing.xxl, gap: spacing.md },
  denyBtn: { borderColor: colors.danger },
});

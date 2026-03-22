import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TextInput, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Animated, { useSharedValue, useAnimatedStyle, withSequence, withTiming } from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';

const REASONS = ['PASS EXPIRED', 'PASS REVOKED', 'PASS NOT FOUND', 'WRONG GATE'];

export default function ScanResultInvalidScreen({ navigation }) {
  const shakeX = useSharedValue(0);
  const [showLog, setShowLog] = useState(false);
  const [logText, setLogText] = useState('');
  const reason = REASONS[Math.floor(Math.random() * REASONS.length)];

  React.useEffect(() => {
    shakeX.value = withSequence(
      withTiming(-15, { duration: 60 }),
      withTiming(15, { duration: 60 }),
      withTiming(-15, { duration: 60 }),
      withTiming(0, { duration: 60 })
    );
  }, []);

  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeX.value }],
  }));

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Red X */}
      <Animated.View style={[styles.xCircle, shakeStyle]}>
        <MaterialCommunityIcons name="close" size={40} color={colors.white} />
      </Animated.View>
      <Text style={styles.reasonText}>{reason}</Text>

      {/* Detail Card */}
      <Card style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Issued by</Text>
          <Text style={styles.value}>Flat 4B · Tower 2</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Original expiry</Text>
          <Text style={styles.value}>2:30 PM today</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Reason</Text>
          <Text style={[styles.value, { color: colors.danger }]}>
            {reason === 'PASS EXPIRED' && 'Pass has exceeded its valid duration'}
            {reason === 'PASS REVOKED' && 'Pass was revoked by the resident'}
            {reason === 'PASS NOT FOUND' && 'No matching pass found in the system'}
            {reason === 'WRONG GATE' && 'Pass is valid for a different gate'}
          </Text>
        </View>
      </Card>

      {/* Actions */}
      <View style={styles.actions}>
        <Button variant="primary" title="CALL RESIDENT" onPress={() => Linking.openURL('tel:9876543210')} />
        <Button variant="outlined" title="SCAN AGAIN" onPress={() => navigation.goBack()} />
      </View>

      <Button variant="secondary" title="Log incident" onPress={() => setShowLog(true)} style={styles.logLink} />

      {/* Log Modal */}
      <Modal visible={showLog} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.bottomSheet}>
            <Text style={styles.sheetTitle}>Log Incident</Text>
            <TextInput
              style={styles.textArea}
              value={logText}
              onChangeText={setLogText}
              placeholder="Describe the incident…"
              placeholderTextColor={colors.neutralMid}
              multiline
            />
            <Button variant="primary" title="Submit" onPress={() => { setShowLog(false); navigation.goBack(); }} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white, alignItems: 'center', paddingHorizontal: spacing.xl },
  xCircle: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: colors.danger,
    alignItems: 'center', justifyContent: 'center', marginTop: 60,
  },
  reasonText: { fontFamily: 'Inter_700Bold', fontSize: 24, color: colors.danger, marginTop: spacing.xl, textAlign: 'center' },
  card: { width: '100%', marginTop: spacing.xxl },
  row: { paddingVertical: spacing.sm },
  label: { fontFamily: 'Inter_500Medium', fontSize: 11, color: colors.neutralMid, letterSpacing: 0.4 },
  value: { fontFamily: 'Inter_500Medium', fontSize: 14, color: colors.primary, marginTop: 2 },
  actions: { width: '100%', marginTop: spacing.xxl, gap: spacing.md },
  logLink: { marginTop: spacing.md },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  bottomSheet: { backgroundColor: colors.white, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: spacing.xxl, paddingBottom: 48 },
  sheetTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: colors.primary, marginBottom: spacing.lg },
  textArea: {
    backgroundColor: colors.neutralBg, borderRadius: radius.md, padding: spacing.lg,
    height: 100, fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutral,
    textAlignVertical: 'top', marginBottom: spacing.lg,
  },
});

import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import StatTile from '../../components/StatTile';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';

export default function GuardHomeScreen({ navigation }) {
  const [showManual, setShowManual] = useState(false);
  const [manualCode, setManualCode] = useState('');
  const [scanCount, setScanCount] = useState(0);

  const handleScan = () => {
    // Alternate between valid and invalid for demo
    setTimeout(() => {
      if (scanCount % 2 === 0) {
        navigation.navigate('ScanResultValid');
      } else {
        navigation.navigate('ScanResultInvalid');
      }
      setScanCount(scanCount + 1);
    }, 1500);
  };

  const handleManualVerify = () => {
    setShowManual(false);
    navigation.navigate('ScanResultValid');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.societyName}>Green Valley Residency</Text>
        <View style={styles.guardInfo}>
          <Text style={styles.guardName}>Suresh · Gate A</Text>
          <Pressable onPress={() => navigation.navigate('DailyLog')} style={styles.logBtn}>
            <Ionicons name="list" size={22} color={colors.neutralMid} />
          </Pressable>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <StatTile label="Entries Today" value={12} />
        <View style={{ width: spacing.md }} />
        <StatTile label="Currently Parked" value={8} valueColor={colors.secondary} />
      </View>

      {/* Scan Area */}
      <View style={styles.scanSection}>
        <Pressable onPress={handleScan} style={styles.scanArea}>
          <MaterialCommunityIcons name="camera" size={48} color={colors.neutralMid} />
        </Pressable>
        <Text style={styles.scanText}>TAP TO SCAN QR</Text>
        <Pressable onPress={() => setShowManual(true)}>
          <Text style={styles.manualText}>Enter code manually</Text>
        </Pressable>
      </View>

      {/* Manual Entry Modal */}
      <Modal visible={showManual} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.bottomSheet}>
            <Text style={styles.sheetTitle}>Enter Pass Code</Text>
            <TextInput
              style={styles.codeInput}
              value={manualCode}
              onChangeText={setManualCode}
              placeholder="Enter pass code"
              placeholderTextColor={colors.neutralMid}
              autoCapitalize="characters"
            />
            <Button variant="primary" title="Verify" onPress={handleManualVerify} style={{ marginTop: spacing.lg }} />
            <Button variant="secondary" title="Cancel" onPress={() => setShowManual(false)} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutralBg },
  topBar: { paddingHorizontal: spacing.xl, marginTop: spacing.md, marginBottom: spacing.xxl },
  societyName: { fontFamily: 'Inter_700Bold', fontSize: 18, color: colors.primary },
  guardInfo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  guardName: { fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutralMid },
  logBtn: { padding: spacing.sm },
  statsRow: { flexDirection: 'row', paddingHorizontal: spacing.xl, marginBottom: spacing.xxxl },
  scanSection: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  scanArea: {
    width: 200, height: 200, borderRadius: radius.xl, borderWidth: 2, borderStyle: 'dashed',
    borderColor: colors.neutralLight, backgroundColor: colors.neutralBg, alignItems: 'center', justifyContent: 'center',
  },
  scanText: { fontFamily: 'Inter_700Bold', fontSize: 18, color: colors.primary, marginTop: spacing.xl },
  manualText: { fontFamily: 'Inter_400Regular', fontSize: 14, color: colors.neutralMid, marginTop: spacing.md },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  bottomSheet: { backgroundColor: colors.white, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: spacing.xxl, paddingBottom: 48 },
  sheetTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, color: colors.primary, marginBottom: spacing.lg },
  codeInput: {
    backgroundColor: colors.neutralBg, borderRadius: radius.md, paddingHorizontal: spacing.lg,
    height: 52, fontFamily: 'Inter_500Medium', fontSize: 18, color: colors.primary, textAlign: 'center', letterSpacing: 4,
  },
});

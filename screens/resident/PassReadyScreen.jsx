import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Modal, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import QRCode from 'react-native-qrcode-svg';
import Badge from '../../components/Badge';
import CountdownTimer from '../../components/CountdownTimer';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { usePassStore } from '../../store/passStore';
import { formatTime } from '../../utils/formatters';

export default function PassReadyScreen({ navigation, route }) {
  const { passId } = route.params;
  const pass = usePassStore((s) => s.passes.find((p) => p.id === passId));
  const [qrModal, setQrModal] = useState(false);

  if (!pass) return null;

  const isExpired = new Date(pass.expiresAt) < new Date();
  const hoursValid = Math.ceil((new Date(pass.expiresAt) - new Date(pass.issuedAt)) / 3600000);

  const handleShare = () => {
    const msg = `ParkPass: Visitor pass for ${pass.visitorName}, Vehicle: ${pass.vehicleNumber}. Valid till ${formatTime(pass.expiresAt)}. Show QR at gate.`;
    Linking.openURL(`https://wa.me/?text=${encodeURIComponent(msg)}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Pass Ready ✅</Text>

        <View style={styles.badgeRow}>
          <Badge variant={isExpired ? 'expired' : 'active'} label={isExpired ? 'Expired' : `Valid for ${hoursValid} hours`} />
        </View>

        {/* QR Card */}
        <Pressable onPress={() => setQrModal(true)}>
          <Card style={styles.qrCard}>
            <View style={isExpired ? styles.qrExpired : null}>
              <QRCode value={pass.id} size={200} />
            </View>
            {isExpired && <View style={styles.qrOverlay} />}
          </Card>
        </Pressable>

        {/* Timer */}
        <View style={styles.timerContainer}>
          <CountdownTimer expiresAt={pass.expiresAt} />
          <Text style={styles.expiresText}>Expires at {formatTime(pass.expiresAt)} today</Text>
        </View>

        {/* Details */}
        <View style={styles.divider} />
        <View style={styles.detailRow}>
          <View style={styles.detailCol}>
            <Text style={styles.detailLabel}>Visitor</Text>
            <Text style={styles.detailValue}>{pass.visitorName}</Text>
          </View>
          <View style={styles.detailCol}>
            <Text style={styles.detailLabel}>Vehicle</Text>
            <Text style={styles.detailValue}>{pass.vehicleNumber}</Text>
          </View>
        </View>
        <View style={styles.detailRow}>
          <View style={styles.detailCol}>
            <Text style={styles.detailLabel}>Zone</Text>
            <Text style={styles.detailValue}>{pass.zone}</Text>
          </View>
          <View style={styles.detailCol}>
            <Text style={styles.detailLabel}>Gate</Text>
            <Text style={styles.detailValue}>{pass.gate}</Text>
          </View>
        </View>

        {/* Actions */}
        {!isExpired ? (
          <>
            <Button variant="success" title="Share via WhatsApp" onPress={handleShare} style={styles.btn} />
            <Button variant="outlined" title="Copy pass link" onPress={() => {}} style={styles.btn} />
          </>
        ) : (
          <Button variant="primary" title="Generate New Pass" onPress={() => navigation.replace('CreatePass')} style={styles.btn} />
        )}

        <Text style={styles.muted}>Pass auto-expires at {formatTime(pass.expiresAt)}. Visitor must show QR at the gate.</Text>
      </ScrollView>

      {/* QR Full Screen Modal */}
      <Modal visible={qrModal} transparent animationType="fade">
        <Pressable style={styles.modalBg} onPress={() => setQrModal(false)}>
          <View style={styles.modalContent}>
            <QRCode value={pass.id} size={300} />
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl, alignItems: 'center' },
  title: { fontFamily: 'Inter_700Bold', fontSize: 22, color: colors.primary, marginTop: spacing.xxl },
  badgeRow: { marginTop: spacing.md, marginBottom: spacing.xxl },
  qrCard: { alignItems: 'center', paddingVertical: spacing.xxl },
  qrExpired: { opacity: 0.3 },
  qrOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(255,255,255,0.4)', borderRadius: radius.lg },
  timerContainer: { alignItems: 'center', marginVertical: spacing.xl },
  expiresText: { fontFamily: 'Inter_400Regular', fontSize: 13, color: colors.neutralMid, marginTop: spacing.sm },
  divider: { height: 1, backgroundColor: colors.neutralLight, width: '100%', marginVertical: spacing.xl },
  detailRow: { flexDirection: 'row', width: '100%', marginBottom: spacing.lg },
  detailCol: { flex: 1 },
  detailLabel: { fontFamily: 'Inter_500Medium', fontSize: 11, color: colors.neutralMid, letterSpacing: 0.4 },
  detailValue: { fontFamily: 'Inter_600SemiBold', fontSize: 15, color: colors.primary, marginTop: 2 },
  btn: { width: '100%', marginTop: spacing.md },
  muted: { fontFamily: 'Inter_400Regular', fontSize: 12, color: colors.neutralMid, textAlign: 'center', marginTop: spacing.xl },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', alignItems: 'center', justifyContent: 'center' },
  modalContent: { backgroundColor: colors.white, borderRadius: radius.xl, padding: spacing.xxxl },
});

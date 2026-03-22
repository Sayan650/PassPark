import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import QRCode from 'react-native-qrcode-svg';
import Badge from '../../components/Badge';
import Card from '../../components/Card';
import EventTimeline from '../../components/EventTimeline';
import Button from '../../components/Button';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { usePassStore } from '../../store/passStore';
import { formatTime, formatDateTime } from '../../utils/formatters';

export default function PassDetailScreen({ route, navigation }) {
  const { passId } = route.params;
  const pass = usePassStore((s) => s.passes.find((p) => p.id === passId));
  const revokePass = usePassStore((s) => s.revokePass);

  if (!pass) return null;

  const isExpired = pass.status === 'expired' || new Date(pass.expiresAt) < new Date();
  const isRevoked = pass.status === 'revoked';
  const status = isRevoked ? 'revoked' : isExpired ? 'expired' : 'active';

  const events = [
    { title: 'Pass generated', timestamp: formatDateTime(pass.issuedAt), completed: true },
    { title: 'Shared via WhatsApp', timestamp: '', completed: true },
    { title: `Scanned at ${pass.gate}`, timestamp: pass.scannedAt ? formatTime(pass.scannedAt) : '', completed: !!pass.scannedAt },
    { title: 'Vehicle exited', timestamp: '', completed: isExpired || isRevoked },
    { title: isRevoked ? 'Revoked' : 'Expired', timestamp: isExpired ? formatTime(pass.expiresAt) : '', completed: isExpired || isRevoked },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* QR Code */}
        <View style={styles.qrContainer}>
          <View style={isExpired || isRevoked ? styles.qrFaded : null}>
            <QRCode value={pass.id} size={180} />
          </View>
          {(isExpired || isRevoked) && <View style={styles.qrOverlay} />}
        </View>

        <View style={styles.badgeRow}>
          <Badge variant={status} />
        </View>

        {/* Details Card */}
        <Card>
          <DetailRow label="Visitor" value={pass.visitorName} />
          <DetailRow label="Vehicle" value={pass.vehicleNumber} />
          <DetailRow label="Gate" value={pass.gate} />
          <DetailRow label="Zone" value={pass.zone} />
          <DetailRow label="Issued by" value={`${pass.issuedBy} · Flat ${pass.flat}`} />
          <DetailRow label="Issued at" value={formatDateTime(pass.issuedAt)} />
          <DetailRow label="Expires at" value={formatDateTime(pass.expiresAt)} />
          {pass.note && <DetailRow label="Note" value={pass.note} />}
        </Card>

        {/* Timeline */}
        <Text style={styles.sectionTitle}>Activity</Text>
        <Card>
          <EventTimeline events={events} />
        </Card>

        {/* Actions */}
        {status === 'active' && (
          <View style={styles.actions}>
            <Button variant="outlined" title="Extend" onPress={() => {}} style={styles.actionBtn} />
            <Button variant="danger" title="Revoke" onPress={() => { revokePass(pass.id); navigation.goBack(); }} style={styles.actionBtn} />
          </View>
        )}
        {(isExpired || isRevoked) && (
          <Button variant="primary" title="Reissue pass" onPress={() => navigation.navigate('CreatePass')} style={styles.btn} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function DetailRow({ label, value }) {
  return (
    <View style={drStyles.row}>
      <Text style={drStyles.label}>{label}</Text>
      <Text style={drStyles.value}>{value}</Text>
    </View>
  );
}

const drStyles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  label: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.neutralMid },
  value: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.primary, textAlign: 'right', flex: 1, marginLeft: 16 },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutralBg },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl },
  qrContainer: { alignItems: 'center', marginTop: spacing.xxl, marginBottom: spacing.lg },
  qrFaded: { opacity: 0.3 },
  qrOverlay: { ...StyleSheet.absoluteFillObject },
  badgeRow: { alignItems: 'center', marginBottom: spacing.xl },
  sectionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: colors.primary, marginTop: spacing.xl, marginBottom: spacing.md },
  actions: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xl },
  actionBtn: { flex: 1 },
  btn: { marginTop: spacing.xl },
});

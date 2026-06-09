import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { CameraView, useCameraPermissions } from 'expo-camera';

const ScannerScreen = ({ navigation, route }: any) => {
  const { eventId } = route.params || {};
  const [permission, requestPermission] = useCameraPermissions();
  const [scanning, setScanning] = useState(true);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, []);

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (!scanning) return;
    setScanning(false);

    try {
      const parsed = JSON.parse(data);
      if (parsed.candidateId && parsed.eventId) {
        navigation.replace('Vote', {
          candidateId: parsed.candidateId,
          eventId: parsed.eventId,
        });
      }
    } catch {
      setScanning(true);
    }
  };

  if (!permission) {
    return (
      <LinearGradient colors={['#0A0A1A', '#12122A']} style={styles.center}>
        <ActivityIndicator color={Colors.primary} />
      </LinearGradient>
    );
  }

  if (!permission.granted) {
    return (
      <LinearGradient colors={['#0A0A1A', '#12122A']} style={styles.center}>
        <Ionicons name="camera-outline" size={64} color={Colors.textMuted} />
        <Text style={styles.permissionText}>Accès à la caméra requis</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Autoriser</Text>
        </TouchableOpacity>
      </LinearGradient>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.6)', 'transparent', 'rgba(0,0,0,0.6)']}
          style={styles.overlay}
        >
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="close" size={28} color={Colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.scanArea}>
            <View style={styles.scanFrame}>
              <View style={[styles.corner, styles.cornerTL]} />
              <View style={[styles.corner, styles.cornerTR]} />
              <View style={[styles.corner, styles.cornerBL]} />
              <View style={[styles.corner, styles.cornerBR]} />
              <Ionicons name="qr-code" size={64} color="rgba(255,255,255,0.3)" />
            </View>
            <Text style={styles.scanText}>
              Scannez le QR Code du candidat
            </Text>
          </View>

          <View style={styles.footer}>
            <View style={styles.handle} />
          </View>
        </LinearGradient>
      </CameraView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16, padding: 20 },
  permissionText: { fontSize: 16, color: Colors.text, textAlign: 'center' },
  button: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 14,
  },
  buttonText: { color: Colors.text, fontSize: 16, fontWeight: '700' },
  overlay: { flex: 1, justifyContent: 'space-between' },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  scanArea: {
    alignItems: 'center',
    gap: 20,
  },
  scanFrame: {
    width: 260,
    height: 260,
    justifyContent: 'center',
    alignItems: 'center',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: Colors.primary,
  },
  cornerTL: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4 },
  cornerTR: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4 },
  cornerBL: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4 },
  cornerBR: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4 },
  scanText: { fontSize: 16, color: Colors.text, fontWeight: '600' },
  footer: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.textMuted,
    opacity: 0.5,
  },
});

export default ScannerScreen;

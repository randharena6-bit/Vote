import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, Share,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../theme/colors';
import { candidatesService, Candidate } from '../services/candidates';
import { useAuth } from '../context/AuthContext';

const QRCodeScreen = ({ route }: any) => {
  const { user } = useAuth();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCandidateData();
  }, []);

  const loadCandidateData = async () => {
    try {
      const events = await (await import('../services/events')).eventsService.getActive();
      if (events.length > 0) {
        const candidates = await candidatesService.getByEvent(events[0].id);
        const myCandidate = candidates.find((c) => c.userId === user?.id);
        if (myCandidate) setCandidate(myCandidate);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    if (!candidate) return;
    try {
      await Share.share({
        message: `Votez pour moi ${candidate.firstName} ${candidate.lastName} ! \nScanner mon QR Code pour voter.`,
      });
    } catch {}
  };

  if (loading) {
    return (
      <LinearGradient colors={['#0A0A1A', '#12122A']} style={styles.center}>
        <ActivityIndicator color={Colors.primary} size="large" />
      </LinearGradient>
    );
  }

  if (!candidate) {
    return (
      <LinearGradient colors={['#0A0A1A', '#12122A']} style={styles.center}>
        <Ionicons name="qr-code-outline" size={64} color={Colors.textMuted} />
        <Text style={styles.noCandidateText}>
          Vous n'êtes pas encore candidat
        </Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#0A0A1A', '#12122A']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mon QR Code</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.qrContainer}>
          {candidate.qrCode ? (
            <View style={styles.qrPlaceholder}>
              <Ionicons name="qr-code" size={200} color={Colors.text} />
            </View>
          ) : (
            <View style={styles.qrPlaceholder}>
              <Ionicons name="qr-code-outline" size={200} color={Colors.textMuted} />
            </View>
          )}
        </View>

        <View style={styles.candidateInfo}>
          <Text style={styles.candidateName}>
            {candidate.firstName} {candidate.lastName}
          </Text>
          <Text style={styles.candidateNumber}>
            #{candidate.candidateNumber}
          </Text>
          <Text style={styles.voteCount}>
            {candidate.voteCount} votes
          </Text>
        </View>

        <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
          <Ionicons name="share-outline" size={20} color={Colors.text} />
          <Text style={styles.shareText}>Partager mon QR Code</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 },
  noCandidateText: { fontSize: 16, color: Colors.textMuted },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: { fontSize: 28, fontWeight: '900', color: Colors.text },
  card: {
    margin: 20,
    backgroundColor: Colors.card,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.medium,
  },
  qrContainer: {
    width: 240,
    height: 240,
    backgroundColor: Colors.text,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  qrPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  candidateInfo: { alignItems: 'center', marginBottom: 20 },
  candidateName: { fontSize: 24, fontWeight: '800', color: Colors.text },
  candidateNumber: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 4,
  },
  voteCount: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.accent,
    marginTop: 8,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
    ...Shadows.small,
  },
  shareText: { color: Colors.text, fontSize: 16, fontWeight: '700' },
});

export default QRCodeScreen;

import React, { useEffect, useState } from 'react';
import {
  View, Text, Image, TouchableOpacity, StyleSheet,
  ActivityIndicator, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Colors, Shadows } from '../theme/colors';
import { candidatesService, Candidate } from '../services/candidates';
import { votesService } from '../services/votes';

const VoteScreen = ({ route, navigation }: any) => {
  const { candidateId, eventId } = route.params || {};
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [voted, setVoted] = useState(false);
  const [proofPhoto, setProofPhoto] = useState<string | null>(null);

  useEffect(() => {
    loadCandidate();
  }, [candidateId]);

  const loadCandidate = async () => {
    try {
      const data = await candidatesService.getById(candidateId);
      setCandidate(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    if (!result.canceled && result.assets[0]) {
      setProofPhoto(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.7,
    });
    if (!result.canceled && result.assets[0]) {
      setProofPhoto(result.assets[0].uri);
    }
  };

  const handleVote = async () => {
    setVoting(true);
    try {
      await votesService.castVote(candidateId, proofPhoto || undefined);
      setVoted(true);
      Alert.alert(
        'Vote enregistré !',
        'Merci pour votre participation.',
        [{ text: 'OK', onPress: () => navigation.goBack() }],
      );
    } catch (err: any) {
      Alert.alert(
        'Erreur',
        err.response?.data?.message || 'Impossible de voter',
      );
    } finally {
      setVoting(false);
    }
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
        <Text style={styles.errorText}>Candidat introuvable</Text>
      </LinearGradient>
    );
  }

  if (voted) {
    return (
      <LinearGradient colors={['#0A0A1A', '#12122A']} style={styles.center}>
        <View style={styles.successIcon}>
          <Ionicons name="checkmark-circle" size={80} color={Colors.success} />
        </View>
        <Text style={styles.successTitle}>Vote confirmé !</Text>
        <Text style={styles.successText}>
          Vous avez voté pour {candidate.firstName} {candidate.lastName}
        </Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#0A0A1A', '#12122A']} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Voter</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.candidateSection}>
        <Image source={{ uri: candidate.photo }} style={styles.candidatePhoto} />
        <Text style={styles.candidateName}>
          {candidate.firstName} {candidate.lastName}
        </Text>
        <Text style={styles.candidateInfo}>
          {candidate.filiere} | {candidate.age} ans
        </Text>
      </View>

      <View style={styles.photoSection}>
        <Text style={styles.sectionTitle}>Photo de vote (optionnelle)</Text>
        <Text style={styles.sectionSubtitle}>
          Prenez une photo ou importez-en une comme preuve
        </Text>

        <View style={styles.photoActions}>
          <TouchableOpacity style={styles.photoButton} onPress={takePhoto}>
            <Ionicons name="camera" size={28} color={Colors.primary} />
            <Text style={styles.photoButtonText}>Prendre photo</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.photoButton} onPress={pickImage}>
            <Ionicons name="images" size={28} color={Colors.primary} />
            <Text style={styles.photoButtonText}>Galerie</Text>
          </TouchableOpacity>
        </View>

        {proofPhoto && (
          <View style={styles.previewContainer}>
            <Image source={{ uri: proofPhoto }} style={styles.preview} />
            <TouchableOpacity onPress={() => setProofPhoto(null)}>
              <Ionicons name="close-circle" size={24} color={Colors.error} />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <TouchableOpacity
        style={[styles.voteButton, voting && styles.voteButtonDisabled]}
        onPress={handleVote}
        disabled={voting}
      >
        <LinearGradient
          colors={['#6C63FF', '#4A42E0']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.voteGradient}
        >
          {voting ? (
            <ActivityIndicator color={Colors.text} />
          ) : (
            <>
              <Ionicons name="heart" size={22} color={Colors.text} />
              <Text style={styles.voteButtonText}>
                Voter pour {candidate.firstName}
              </Text>
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  errorText: { fontSize: 18, color: Colors.textMuted },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  title: { fontSize: 24, fontWeight: '800', color: Colors.text },
  candidateSection: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  candidatePhoto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.surfaceLight,
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  candidateName: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 16,
  },
  candidateInfo: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  photoSection: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.text },
  sectionSubtitle: { fontSize: 14, color: Colors.textMuted, marginTop: 4 },
  photoActions: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 16,
  },
  photoButton: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  photoButtonText: { fontSize: 14, color: Colors.textSecondary, fontWeight: '600' },
  previewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    gap: 12,
  },
  preview: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: Colors.surfaceLight,
  },
  voteButton: {
    margin: 20,
    ...Shadows.medium,
  },
  voteButtonDisabled: { opacity: 0.6 },
  voteGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 16,
    gap: 10,
  },
  voteButtonText: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  successIcon: { marginBottom: 16 },
  successTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.success,
    marginBottom: 8,
  },
  successText: { fontSize: 16, color: Colors.textSecondary, textAlign: 'center' },
});

export default VoteScreen;

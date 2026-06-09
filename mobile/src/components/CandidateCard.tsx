import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../theme/colors';

interface CandidateCardProps {
  firstName: string;
  lastName: string;
  photo: string;
  voteCount: number;
  gender: 'male' | 'female';
  filiere: string;
  rank?: number;
  onPress?: () => void;
}

const CandidateCard: React.FC<CandidateCardProps> = ({
  firstName, lastName, photo, voteCount, gender, filiere, rank, onPress,
}) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.card}>
    <Image source={{ uri: photo }} style={styles.photo} />
    {rank && (
      <View style={[styles.rankBadge, rank === 1 && styles.rankGold, rank === 2 && styles.rankSilver, rank === 3 && styles.rankBronze]}>
        <Text style={styles.rankText}>{rank}</Text>
      </View>
    )}
    <View style={styles.info}>
      <Text style={styles.name}>{firstName} {lastName}</Text>
      <Text style={styles.filiere}>{filiere}</Text>
      <View style={styles.voteRow}>
        <Ionicons
          name={gender === 'male' ? 'man' : 'woman'}
          size={14}
          color={gender === 'male' ? Colors.info : Colors.secondary}
        />
        <Text style={styles.voteCount}>{voteCount} votes</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 12,
    marginHorizontal: 20,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  photo: {
    width: 72,
    height: 72,
    borderRadius: 14,
    backgroundColor: Colors.surfaceLight,
  },
  rankBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.text,
  },
  rankGold: { backgroundColor: Colors.gold },
  rankSilver: { backgroundColor: Colors.silver },
  rankBronze: { backgroundColor: Colors.bronze },
  rankText: { fontSize: 12, fontWeight: '900', color: Colors.text },
  info: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
  filiere: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  voteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 6,
  },
  voteCount: {
    fontSize: 14,
    color: Colors.accent,
    fontWeight: '600',
  },
});

export default CandidateCard;

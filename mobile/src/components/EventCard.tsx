import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../theme/colors';

interface EventCardProps {
  name: string;
  date: string;
  location: string;
  candidateCount?: number;
  isActive?: boolean;
  onPress?: () => void;
}

const EventCard: React.FC<EventCardProps> = ({
  name, date, location, candidateCount, isActive, onPress,
}) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
    <LinearGradient
      colors={isActive ? ['#6C63FF', '#4A42E0'] : ['#1A1A3A', '#161638']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.topRow}>
        <View style={styles.badge}>
          <Ionicons
            name={isActive ? 'checkmark-circle' : 'time'}
            size={14}
            color={isActive ? Colors.success : Colors.textMuted}
          />
          <Text style={[styles.badgeText, isActive && styles.badgeActive]}>
            {isActive ? 'En cours' : 'Terminé'}
          </Text>
        </View>
      </View>

      <Text style={styles.name}>{name}</Text>

      <View style={styles.infoRow}>
        <Ionicons name="calendar-outline" size={14} color={Colors.textSecondary} />
        <Text style={styles.infoText}>
          {new Date(date).toLocaleDateString('fr-FR', {
            day: 'numeric', month: 'long', year: 'numeric',
          })}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="location-outline" size={14} color={Colors.textSecondary} />
        <Text style={styles.infoText}>{location}</Text>
      </View>

      {candidateCount !== undefined && (
        <View style={styles.footer}>
          <Ionicons name="people" size={16} color={Colors.primaryLight} />
          <Text style={styles.footerText}>{candidateCount} candidats</Text>
        </View>
      )}
    </LinearGradient>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Shadows.medium,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 12,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 4,
  },
  badgeText: { fontSize: 12, color: Colors.textMuted, fontWeight: '600' },
  badgeActive: { color: Colors.success },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 8,
  },
  infoText: { color: Colors.textSecondary, fontSize: 14 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    gap: 8,
  },
  footerText: { color: Colors.primaryLight, fontSize: 14, fontWeight: '600' },
});

export default EventCard;

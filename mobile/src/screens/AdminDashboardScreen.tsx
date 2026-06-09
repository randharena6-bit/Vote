import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  ActivityIndicator, RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../theme/colors';
import { eventsService, Event } from '../services/events';
import { candidatesService, Candidate } from '../services/candidates';
import { votesService } from '../services/votes';

const AdminDashboardScreen = ({ navigation }: any) => {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const eventsData = await eventsService.getAll();
      setEvents(eventsData);
      if (eventsData.length > 0 && !selectedEvent) {
        setSelectedEvent(eventsData[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (selectedEvent) {
      loadEventDetails();
    }
  }, [selectedEvent]);

  const loadEventDetails = async () => {
    if (!selectedEvent) return;
    try {
      const [candidatesData, statsData] = await Promise.all([
        candidatesService.getByEvent(selectedEvent.id),
        votesService.getStats(selectedEvent.id),
      ]);
      setCandidates(candidatesData);
      setStats(statsData);
    } catch (err) {
      console.error(err);
    }
  };

  const totalVotes = candidates.reduce((sum, c) => sum + c.voteCount, 0);

  const StatCard = ({ icon, label, value, color }: any) => (
    <LinearGradient
      colors={['#1A1A3A', '#161638']}
      style={styles.statCard}
    >
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={22} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </LinearGradient>
  );

  return (
    <LinearGradient colors={['#0A0A1A', '#12122A']} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Dashboard</Text>
        <TouchableOpacity onPress={loadEventDetails}>
          <Ionicons name="refresh" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator color={Colors.primary} style={styles.loader} />
      ) : (
        <ScrollView
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={fetchData} tintColor={Colors.primary} />
          }
          contentContainerStyle={styles.scroll}
        >
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.eventScroll}>
            {events.map((event) => (
              <TouchableOpacity
                key={event.id}
                style={[
                  styles.eventChip,
                  selectedEvent?.id === event.id && styles.eventChipActive,
                ]}
                onPress={() => setSelectedEvent(event)}
              >
                <Text
                  style={[
                    styles.eventChipText,
                    selectedEvent?.id === event.id && styles.eventChipTextActive,
                  ]}
                  numberOfLines={1}
                >
                  {event.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {selectedEvent && (
            <>
              <View style={styles.eventInfoCard}>
                <Text style={styles.eventName}>{selectedEvent.name}</Text>
                <View style={styles.eventMetaRow}>
                  <View style={styles.eventMeta}>
                    <Ionicons name="calendar-outline" size={14} color={Colors.textSecondary} />
                    <Text style={styles.eventMetaText}>
                      {new Date(selectedEvent.date).toLocaleDateString('fr-FR')}
                    </Text>
                  </View>
                  <View style={styles.eventMeta}>
                    <Ionicons name="location-outline" size={14} color={Colors.textSecondary} />
                    <Text style={styles.eventMetaText}>{selectedEvent.location}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.statsGrid}>
                <StatCard
                  icon="people"
                  label="Candidats"
                  value={candidates.length}
                  color={Colors.primary}
                />
                <StatCard
                  icon="heart"
                  label="Total Votes"
                  value={totalVotes}
                  color={Colors.secondary}
                />
                <StatCard
                  icon="camera"
                  label="Avec photo"
                  value={stats?.votesWithPhoto || 0}
                  color={Colors.accent}
                />
                <StatCard
                  icon="checkmark-circle"
                  label="Sans photo"
                  value={stats?.votesWithoutPhoto || 0}
                  color={Colors.warning}
                />
              </View>

              <Text style={styles.sectionTitle}>Candidats par votes</Text>
              {candidates
                .sort((a, b) => b.voteCount - a.voteCount)
                .map((candidate, index) => (
                  <LinearGradient
                    key={candidate.id}
                    colors={['#1A1A3A', '#161638']}
                    style={styles.candidateRow}
                  >
                    <View style={[styles.rankDot, {
                      backgroundColor: index === 0 ? Colors.gold : index === 1 ? Colors.silver : index === 2 ? Colors.bronze : Colors.textMuted,
                    }]}>
                      <Text style={styles.rankDotText}>{index + 1}</Text>
                    </View>
                    <View style={styles.candidateInfo}>
                      <Text style={styles.candidateName}>
                        {candidate.firstName} {candidate.lastName}
                      </Text>
                      <Text style={styles.candidateFiliere}>{candidate.filiere}</Text>
                    </View>
                    <View style={styles.candidateVotes}>
                      <Ionicons name="heart" size={14} color={Colors.secondary} />
                      <Text style={styles.candidateVoteCount}>{candidate.voteCount}</Text>
                    </View>
                  </LinearGradient>
                ))}
            </>
          )}
        </ScrollView>
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  title: { fontSize: 24, fontWeight: '800', color: Colors.text },
  loader: { marginTop: 40 },
  scroll: { paddingBottom: 100 },
  eventScroll: { paddingHorizontal: 20, marginBottom: 20 },
  eventChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.surfaceLight,
    marginRight: 10,
  },
  eventChipActive: { backgroundColor: Colors.primary },
  eventChipText: { fontSize: 14, color: Colors.textMuted, fontWeight: '600' },
  eventChipTextActive: { color: Colors.text },
  eventInfoCard: {
    marginHorizontal: 20,
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 20,
  },
  eventName: { fontSize: 20, fontWeight: '800', color: Colors.text, marginBottom: 10 },
  eventMetaRow: { gap: 6 },
  eventMeta: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  eventMetaText: { fontSize: 14, color: Colors.textSecondary },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    width: '47%',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  statIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: { fontSize: 28, fontWeight: '900', color: Colors.text },
  statLabel: { fontSize: 13, color: Colors.textSecondary, marginTop: 4 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  candidateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 4,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  rankDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankDotText: { fontSize: 12, fontWeight: '900', color: Colors.text },
  candidateInfo: { flex: 1 },
  candidateName: { fontSize: 15, fontWeight: '600', color: Colors.text },
  candidateFiliere: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
  candidateVotes: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  candidateVoteCount: { fontSize: 16, fontWeight: '800', color: Colors.secondary },
});

export default AdminDashboardScreen;

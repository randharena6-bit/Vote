import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  ActivityIndicator, RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { eventsService, Event } from '../services/events';

const EventsScreen = ({ navigation }: any) => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'finished'>('all');

  const fetchEvents = async () => {
    try {
      const data = await eventsService.getAll();
      setEvents(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const filteredEvents = events.filter((e) => {
    if (filter === 'active') return e.isActive && !e.isFinished;
    if (filter === 'finished') return e.isFinished;
    return true;
  });

  return (
    <LinearGradient colors={['#0A0A1A', '#12122A']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Événements</Text>
        <Text style={styles.count}>{filteredEvents.length} événement(s)</Text>
      </View>

      <View style={styles.filterRow}>
        {['all', 'active', 'finished'].map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterActive]}
            onPress={() => setFilter(f as any)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f === 'all' ? 'Tous' : f === 'active' ? 'En cours' : 'Terminés'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator color={Colors.primary} style={styles.loader} />
      ) : (
        <FlatList
          data={filteredEvents}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('CandidateProfile', { eventId: item.id })}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={item.isActive ? ['#1A1A3A', '#161638'] : ['#12122A', '#0E0E24']}
                style={styles.cardGradient}
              >
                <View style={styles.cardTop}>
                  <Text style={styles.cardName}>{item.name}</Text>
                  <View style={[styles.badge, item.isActive ? styles.badgeActive : styles.badgeFinished]}>
                    <Text style={[styles.badgeText, item.isActive ? styles.badgeActiveText : styles.badgeFinishedText]}>
                      {item.isActive ? 'En cours' : 'Terminé'}
                    </Text>
                  </View>
                </View>
                <View style={styles.cardInfo}>
                  <Ionicons name="calendar-outline" size={14} color={Colors.textSecondary} />
                  <Text style={styles.cardInfoText}>
                    {new Date(item.date).toLocaleDateString('fr-FR')}
                  </Text>
                </View>
                <View style={styles.cardInfo}>
                  <Ionicons name="location-outline" size={14} color={Colors.textSecondary} />
                  <Text style={styles.cardInfoText}>{item.location}</Text>
                </View>
                {item.candidates && (
                  <View style={styles.cardFooter}>
                    <Ionicons name="people" size={16} color={Colors.primaryLight} />
                    <Text style={styles.cardFooterText}>{item.candidates.length} candidats</Text>
                  </View>
                )}
              </LinearGradient>
            </TouchableOpacity>
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={fetchEvents} tintColor={Colors.primary} />
          }
          contentContainerStyle={styles.list}
        />
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 8,
  },
  title: { fontSize: 28, fontWeight: '900', color: Colors.text },
  count: { fontSize: 14, color: Colors.textMuted, marginTop: 4 },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 16,
  },
  filterBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.surfaceLight,
  },
  filterActive: { backgroundColor: Colors.primary },
  filterText: { fontSize: 14, color: Colors.textMuted, fontWeight: '600' },
  filterTextActive: { color: Colors.text },
  loader: { marginTop: 40 },
  list: { paddingBottom: 100 },
  card: { marginHorizontal: 20, marginVertical: 6 },
  cardGradient: {
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardName: { fontSize: 18, fontWeight: '700', color: Colors.text, flex: 1 },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeActive: { backgroundColor: 'rgba(0,212,170,0.15)' },
  badgeFinished: { backgroundColor: 'rgba(106,106,138,0.15)' },
  badgeText: { fontSize: 12, fontWeight: '600' },
  badgeActiveText: { color: Colors.success },
  badgeFinishedText: { color: Colors.textMuted },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  cardInfoText: { fontSize: 14, color: Colors.textSecondary },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 6,
  },
  cardFooterText: { color: Colors.primaryLight, fontSize: 14, fontWeight: '600' },
});

export default EventsScreen;

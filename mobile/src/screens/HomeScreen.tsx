import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  ActivityIndicator, RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../theme/colors';
import { eventsService, Event } from '../services/events';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

const HomeScreen = ({ navigation }: any) => {
  const { user, logout } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchEvents = async () => {
    try {
      const data = await eventsService.getActive();
      setEvents(data);
    } catch (err) {
      console.error('Failed to load events', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchEvents();
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bonjour';
    if (hour < 18) return 'Bon après-midi';
    return 'Bonsoir';
  };

  return (
    <LinearGradient colors={['#0A0A1A', '#12122A']} style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{getGreeting()},</Text>
          <Text style={styles.username}>{user?.firstName} {user?.lastName}</Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={22} color={Colors.textMuted} />
        </TouchableOpacity>
      </View>

      {user?.role === UserRole.ADMIN && (
        <TouchableOpacity
          style={styles.adminCard}
          onPress={() => navigation.navigate('AdminDashboard')}
        >
          <LinearGradient
            colors={['#6C63FF', '#FF6B9D']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.adminGradient}
          >
            <Ionicons name="shield-checkmark" size={24} color={Colors.text} />
            <View style={styles.adminTextWrap}>
              <Text style={styles.adminTitle}>Dashboard Admin</Text>
              <Text style={styles.adminSub}>Gérer les événements et les votes</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.text} />
          </LinearGradient>
        </TouchableOpacity>
      )}

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Événements en cours</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Events')}>
          <Text style={styles.seeAll}>Voir tout</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator color={Colors.primary} style={styles.loader} />
      ) : events.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="calendar-outline" size={48} color={Colors.textMuted} />
          <Text style={styles.emptyText}>Aucun événement actif</Text>
        </View>
      ) : (
        <FlatList
          data={events}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.eventCard}
              onPress={() => navigation.navigate('Events', { eventId: item.id })}
            >
              <LinearGradient
                colors={['#1A1A3A', '#161638']}
                style={styles.eventGradient}
              >
                <Text style={styles.eventName}>{item.name}</Text>
                <View style={styles.eventMeta}>
                  <Ionicons name="location-outline" size={14} color={Colors.textSecondary} />
                  <Text style={styles.eventLocation}>{item.location}</Text>
                </View>
                <View style={styles.eventMeta}>
                  <Ionicons name="people-outline" size={14} color={Colors.textSecondary} />
                  <Text style={styles.eventLocation}>
                    {item.candidates?.length || 0} candidats
                  </Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          )}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />}
          contentContainerStyle={styles.list}
        />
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
    paddingBottom: 20,
  },
  greeting: { fontSize: 16, color: Colors.textSecondary },
  username: { fontSize: 26, fontWeight: '900', color: Colors.text, marginTop: 2 },
  logoutBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  adminCard: { marginHorizontal: 20, marginBottom: 20 },
  adminGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 16,
    gap: 12,
    ...Shadows.glow,
  },
  adminTextWrap: { flex: 1 },
  adminTitle: { fontSize: 16, fontWeight: '700', color: Colors.text },
  adminSub: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: Colors.text },
  seeAll: { fontSize: 14, color: Colors.primary, fontWeight: '600' },
  loader: { marginTop: 60 },
  empty: { alignItems: 'center', marginTop: 60, gap: 12 },
  emptyText: { fontSize: 16, color: Colors.textMuted },
  list: { paddingBottom: 20 },
  eventCard: { marginHorizontal: 20, marginVertical: 6 },
  eventGradient: {
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  eventName: { fontSize: 18, fontWeight: '700', color: Colors.text, marginBottom: 8 },
  eventMeta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  eventLocation: { fontSize: 14, color: Colors.textSecondary },
});

export default HomeScreen;

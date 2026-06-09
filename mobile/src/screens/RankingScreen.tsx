import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, Image, StyleSheet,
  ActivityIndicator, RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../theme/colors';
import { candidatesService, Candidate, Ranking } from '../services/candidates';

const RankingScreen = ({ navigation }: any) => {
  const [ranking, setRanking] = useState<Ranking | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'king' | 'queen'>('king');

  const fetchRanking = async () => {
    try {
      const events = await (await import('../services/events')).eventsService.getActive();
      if (events.length > 0) {
        const data = await candidatesService.getRanking(events[0].id);
        setRanking(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRanking();
  }, []);

  const getMedalIcon = (index: number) => {
    switch (index) {
      case 0: return { name: 'medal', color: Colors.gold };
      case 1: return { name: 'medal', color: Colors.silver };
      case 2: return { name: 'medal', color: Colors.bronze };
      default: return { name: 'ellipse', color: Colors.textMuted };
    }
  };

  if (loading) {
    return (
      <LinearGradient colors={['#0A0A1A', '#12122A']} style={styles.center}>
        <ActivityIndicator color={Colors.primary} size="large" />
      </LinearGradient>
    );
  }

  const currentList = selectedTab === 'king' ? ranking?.king || [] : ranking?.queen || [];

  return (
    <LinearGradient colors={['#0A0A1A', '#12122A']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Classement</Text>
        <Text style={styles.subtitle}>En temps réel</Text>
      </View>

      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'king' && styles.tabActive]}
          onPress={() => setSelectedTab('king')}
        >
          <Ionicons name="man" size={18} color={selectedTab === 'king' ? Colors.text : Colors.textMuted} />
          <Text style={[styles.tabText, selectedTab === 'king' && styles.tabTextActive]}>
            Roi
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'queen' && styles.tabActive]}
          onPress={() => setSelectedTab('queen')}
        >
          <Ionicons name="woman" size={18} color={selectedTab === 'queen' ? Colors.text : Colors.textMuted} />
          <Text style={[styles.tabText, selectedTab === 'queen' && styles.tabTextActive]}>
            Reine
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={currentList}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => {
          const medal = getMedalIcon(index);
          return (
            <LinearGradient
              colors={index === 0 ? ['#1A1A3A', '#161638'] : ['#12122A', '#0E0E24']}
              style={[styles.rankCard, index === 0 && styles.topCard]}
            >
              <View style={[styles.rankBadge, { backgroundColor: medal.color }]}>
                <Text style={styles.rankNumber}>{index + 1}</Text>
              </View>
              <Image source={{ uri: item.photo }} style={styles.photo} />
              <View style={styles.info}>
                <Text style={styles.name}>{item.firstName} {item.lastName}</Text>
                <Text style={styles.filiere}>{item.filiere}</Text>
              </View>
              <View style={styles.voteBox}>
                <Ionicons name="heart" size={14} color={Colors.secondary} />
                <Text style={styles.voteCount}>{item.voteCount}</Text>
              </View>
            </LinearGradient>
          );
        }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="trophy-outline" size={48} color={Colors.textMuted} />
            <Text style={styles.emptyText}>Aucun classement disponible</Text>
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchRanking} tintColor={Colors.primary} />
        }
        contentContainerStyle={styles.list}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 8,
  },
  title: { fontSize: 28, fontWeight: '900', color: Colors.text },
  subtitle: { fontSize: 14, color: Colors.textMuted, marginTop: 4 },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginVertical: 16,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: Colors.surfaceLight,
    gap: 8,
  },
  tabActive: { backgroundColor: Colors.primary },
  tabText: { fontSize: 16, fontWeight: '600', color: Colors.textMuted },
  tabTextActive: { color: Colors.text },
  list: { paddingBottom: 100 },
  rankCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 5,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  topCard: {
    borderColor: Colors.primaryLight,
    ...Shadows.glow,
  },
  rankBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankNumber: {
    fontSize: 14,
    fontWeight: '900',
    color: Colors.text,
  },
  photo: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: Colors.surfaceLight,
  },
  info: { flex: 1, marginLeft: 14 },
  name: { fontSize: 16, fontWeight: '700', color: Colors.text },
  filiere: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  voteBox: {
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,107,157,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  voteCount: { fontSize: 16, fontWeight: '800', color: Colors.secondary },
  empty: { alignItems: 'center', marginTop: 60, gap: 12 },
  emptyText: { fontSize: 16, color: Colors.textMuted },
});

export default RankingScreen;

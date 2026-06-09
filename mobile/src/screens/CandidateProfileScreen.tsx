import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  ActivityIndicator, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../theme/colors';
import { candidatesService, Candidate } from '../services/candidates';

const CandidateProfileScreen = ({ route, navigation }: any) => {
  const { eventId } = route.params || {};
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [genderFilter, setGenderFilter] = useState<'all' | 'male' | 'female'>('all');

  const fetchCandidates = async () => {
    try {
      const data = await candidatesService.getByEvent(eventId);
      setCandidates(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (eventId) fetchCandidates();
  }, [eventId]);

  const filtered = candidates.filter((c) => {
    if (genderFilter === 'all') return true;
    return c.gender === genderFilter;
  });

  if (loading) {
    return (
      <LinearGradient colors={['#0A0A1A', '#12122A']} style={styles.center}>
        <ActivityIndicator color={Colors.primary} size="large" />
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#0A0A1A', '#12122A']} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Candidats</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Scanner', { eventId })}>
          <Ionicons name="scan-outline" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.filterRow}>
        {[
          { key: 'all', label: 'Tous', icon: 'people' },
          { key: 'male', label: 'Roi', icon: 'man' },
          { key: 'female', label: 'Reine', icon: 'woman' },
        ].map((f) => (
          <TouchableOpacity
            key={f.key}
            style={[styles.filterBtn, genderFilter === f.key && styles.filterActive]}
            onPress={() => setGenderFilter(f.key as any)}
          >
            <Ionicons
              name={f.icon as any}
              size={16}
              color={genderFilter === f.key ? Colors.text : Colors.textMuted}
            />
            <Text style={[styles.filterText, genderFilter === f.key && styles.filterTextActive]}>
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.candidateCard}
            onPress={() =>
              navigation.navigate('Vote', { candidateId: item.id, eventId })
            }
            activeOpacity={0.85}
          >
            <Image source={{ uri: item.photo }} style={styles.photo} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.firstName} {item.lastName}</Text>
              <Text style={styles.detail}>{item.filiere}</Text>
              <View style={styles.tagRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>{item.age} ans</Text>
                </View>
                <View style={[styles.tag, styles.tagGender]}>
                  <Ionicons
                    name={item.gender === 'male' ? 'man' : 'woman'}
                    size={12}
                    color={item.gender === 'male' ? Colors.info : Colors.secondary}
                  />
                  <Text style={[styles.tagText, { color: item.gender === 'male' ? Colors.info : Colors.secondary }]}>
                    {item.gender === 'male' ? 'Roi' : 'Reine'}
                  </Text>
                </View>
              </View>
              <View style={styles.voteRow}>
                <Ionicons name="heart" size={16} color={Colors.secondary} />
                <Text style={styles.voteCount}>{item.voteCount} votes</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.textMuted} />
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="person-outline" size={48} color={Colors.textMuted} />
            <Text style={styles.emptyText}>Aucun candidat</Text>
          </View>
        }
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  title: { fontSize: 24, fontWeight: '800', color: Colors.text },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 16,
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.surfaceLight,
    gap: 6,
  },
  filterActive: { backgroundColor: Colors.primary },
  filterText: { fontSize: 14, color: Colors.textMuted, fontWeight: '600' },
  filterTextActive: { color: Colors.text },
  list: { paddingBottom: 100 },
  candidateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    marginHorizontal: 20,
    marginVertical: 6,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  photo: {
    width: 64,
    height: 64,
    borderRadius: 14,
    backgroundColor: Colors.surfaceLight,
  },
  info: { flex: 1, marginLeft: 14 },
  name: { fontSize: 17, fontWeight: '700', color: Colors.text },
  detail: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  tagRow: { flexDirection: 'row', gap: 6, marginTop: 6 },
  tag: {
    backgroundColor: Colors.surfaceLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  tagGender: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(108,99,255,0.1)',
  },
  tagText: { fontSize: 12, color: Colors.textMuted },
  voteRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 },
  voteCount: { fontSize: 14, color: Colors.secondary, fontWeight: '600' },
  empty: { alignItems: 'center', marginTop: 60, gap: 12 },
  emptyText: { fontSize: 16, color: Colors.textMuted },
});

export default CandidateProfileScreen;

import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { useRandomUserContext } from '../contexts/UserContext';
import DetailRow from '../components/DetailRow';

export default function UserDetailScreen() {
  const { selectedUser: user } = useRandomUserContext();

  if (!user) return null;

  const fullName = `${user.name.title} ${user.name.first} ${user.name.last}`;
  const address = `${user.location.street.number} ${user.location.street.name}, ${user.location.city}, ${user.location.state}, ${user.location.country}`;
  const dob = new Date(user.dob.date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image source={{ uri: user.picture.large }} style={styles.avatar} />
      <Text style={styles.name}>{fullName}</Text>
      <Text style={styles.gender}>{user.gender} · {user.nat}</Text>

      <View style={styles.card}>
        <DetailRow label="Email" value={user.email} />
        <DetailRow label="Phone" value={user.phone} />
        <DetailRow label="Cell" value={user.cell} />
        <DetailRow label="Birthday" value={`${dob} (age ${user.dob.age})`} />
        <DetailRow label="Address" value={address} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  content: { alignItems: 'center', paddingBottom: 40, paddingTop: 32 },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 16 },
  name: { fontSize: 22, fontWeight: '700', color: '#1A1A2E', textAlign: 'center' },
  gender: { fontSize: 14, color: '#6B7280', marginTop: 4, marginBottom: 24, textTransform: 'capitalize' },
  card: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
});

import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { RandomUser } from '../types/user';

interface Props {
  user: RandomUser;
  onPress: (user: RandomUser) => void;
}

const UserCard: React.FC<Props> = ({ user, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={() => onPress(user)}>
    <Image source={{ uri: user.picture.medium }} style={styles.avatar} />
    <View style={styles.info}>
      <Text style={styles.name}>{user.name.first} {user.name.last}</Text>
      <Text style={styles.email}>{user.email}</Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  info: { marginLeft: 14, flex: 1 },
  name: { fontSize: 16, fontWeight: '600', color: '#1A1A2E' },
  email: { fontSize: 13, color: '#6B7280', marginTop: 2 },
});

export default UserCard;

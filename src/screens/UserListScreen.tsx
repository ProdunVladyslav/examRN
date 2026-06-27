import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useRandomUserContext } from '../contexts/UserContext';
import type { UserStackParamList } from '../navigation/types';
import { RandomUser } from '../types/user';
import UserCard from '../components/UserCard';

type Nav = NativeStackNavigationProp<UserStackParamList, 'UserList'>;

export default function UserListScreen() {
  const { filteredUsers, isLoading, error, fetchUsers, setSelectedUser, nameFilter, setNameFilter } =
    useRandomUserContext();
  const navigation = useNavigation<Nav>();

  useEffect(() => {
    fetchUsers();
  }, []);

  const handlePress = (user: RandomUser) => {
    setSelectedUser(user);
    navigation.navigate('UserDetail');
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4A90E2" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={fetchUsers}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search by name, email or city..."
        value={nameFilter}
        onChangeText={setNameFilter}
        clearButtonMode="while-editing"
      />
      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.login.uuid}
        renderItem={({ item }) => <UserCard user={item} onPress={handlePress} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<Text style={styles.emptyText}>No users found.</Text>}
        contentContainerStyle={filteredUsers.length === 0 ? styles.emptyContainer : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  searchInput: {
    margin: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDE3EC',
    fontSize: 14,
  },
  separator: { height: 1, backgroundColor: '#EEF1F5', marginLeft: 86 },
  errorText: { fontSize: 15, color: '#E53935', textAlign: 'center', marginBottom: 16 },
  retryBtn: {
    paddingHorizontal: 28,
    paddingVertical: 10,
    backgroundColor: '#4A90E2',
    borderRadius: 8,
  },
  retryText: { color: '#fff', fontWeight: '600' },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { color: '#9CA3AF', fontSize: 15 },
});

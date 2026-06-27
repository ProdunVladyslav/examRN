import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import UserListScreen from '../screens/UserListScreen';
import UserDetailScreen from '../screens/UserDetailScreen';
import type {UserStackParamList } from './types';

const Stack = createNativeStackNavigator<UserStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
        <Stack.Navigator>
            <Stack.Screen name="UserList" component={UserListScreen} options={{ title: 'Users' }} />
            <Stack.Screen name="UserDetail" component={UserDetailScreen} options={{ title: 'User Details' }} />
        </Stack.Navigator>
    </NavigationContainer>
  );
}
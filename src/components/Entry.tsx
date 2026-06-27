import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import { useRandomUserContext } from '../contexts/UserContext';

const Entry = () => {
    const { nameFilter, setNameFilter} = useRandomUserContext();

    return (
        <View style={styles.container}>
        <TextInput
            style={styles.input}
            placeholder='Name filter...'
            value={nameFilter}
            onChangeText={(newText) => setNameFilter(newText)}
        />
        </View>
    );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  input: { height: 40, borderColor: 'gray', borderWidth: 1, paddingLeft: 10 }
});

export default Entry;
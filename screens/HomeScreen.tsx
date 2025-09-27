import React from 'react';
import { View, Text, Button } from 'react-native';

const HomeScreen = ({ navigation }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Welcome to Que</Text>
    <Button title="Go to Tasks" onPress={() => navigation.navigate('Tasks')} />
  </View>
);

export default HomeScreen;

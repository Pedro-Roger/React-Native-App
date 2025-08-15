import React from 'react';
import { View } from 'react-native';

export default function RoboScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center',  flexDirection: 'column' , padding: 20, gap: 20}}>
      <View style={{ flex: 1, backgroundColor: 'red'}}></View>
      <View style={{ flex: 1, backgroundColor: 'blue'}}></View>
      <View style={{ flex: 1, backgroundColor: 'green'}}></View>
    </View>
  );
}
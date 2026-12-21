import React from 'react';
import { Stack } from 'expo-router';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface.background }} edges={['top', 'left', 'right', 'bottom']}>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.surface.background } }} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

import React from 'react';
import { router } from 'expo-router';
import { VoiceOnboardingScreen } from '../../../screens/VoiceOnboardingScreen';

export default function VoiceOnboardingRoute() {
  return <VoiceOnboardingScreen onBack={() => router.back()} onContinue={() => router.push('/conversation')} />;
}

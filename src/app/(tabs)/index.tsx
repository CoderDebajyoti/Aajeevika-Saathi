import React from 'react';
import { router } from 'expo-router';
import { WelcomeScreen } from '../../../screens/WelcomeScreen';

export default function HomeRoute() {
  return <WelcomeScreen onStartJourney={() => router.push('/voice-onboarding')} />;
}

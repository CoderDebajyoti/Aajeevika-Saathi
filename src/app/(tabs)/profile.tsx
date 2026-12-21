import React from 'react';
import { router } from 'expo-router';
import { ProfileScreen } from '../../../screens/ProfileScreen';

export default function ProfileRoute() {
  return <ProfileScreen onBack={() => router.back()} onContinue={() => router.push('/skills')} />;
}

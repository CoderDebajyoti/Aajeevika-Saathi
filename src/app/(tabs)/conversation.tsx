import React from 'react';
import { router } from 'expo-router';
import { ConversationScreen } from '../../../screens/ConversationScreen';

export default function ConversationRoute() {
  return <ConversationScreen onBack={() => router.back()} onComplete={() => router.push('/profile')} />;
}

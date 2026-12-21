import React from 'react';
import { router } from 'expo-router';
import { SkillLandscapeScreen } from '../../../screens/SkillLandscapeScreen';

export default function SkillsRoute() {
  return <SkillLandscapeScreen onBack={() => router.back()} onContinue={() => router.push('/recommendations')} />;
}

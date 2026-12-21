import React from 'react';
import { router } from 'expo-router';
import { LivelihoodRoadmapScreen } from '../../../screens/LivelihoodRoadmapScreen';

export default function RoadmapRoute() {
  return <LivelihoodRoadmapScreen onBack={() => router.back()} onRestart={() => router.replace('/')} />;
}

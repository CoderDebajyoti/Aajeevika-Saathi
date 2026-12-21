import React from 'react';
import { router } from 'expo-router';
import { NearbyOpportunitiesScreen } from '../../../screens/NearbyOpportunitiesScreen';

export default function OpportunitiesRoute() {
  return <NearbyOpportunitiesScreen onBack={() => router.back()} onContinueToRoadmap={() => router.push('/roadmap')} />;
}

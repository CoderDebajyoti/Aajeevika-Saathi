import React from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { PathwayDetailScreen } from '../../../screens/PathwayDetailScreen';
import { mockPathways } from '../../../data/prototypeData';

export default function PathwayDetailRoute() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const pathway = mockPathways.find(item => item.id === id) ?? mockPathways[0];

  return <PathwayDetailScreen pathway={pathway} onBack={() => router.back()} onFindOpportunities={() => router.push('/opportunities')} />;
}

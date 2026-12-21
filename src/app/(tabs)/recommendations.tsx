import React from 'react';
import { router } from 'expo-router';
import { RecommendationsScreen } from '../../../screens/RecommendationsScreen';

export default function RecommendationsRoute() {
  return (
    <RecommendationsScreen
      onBack={() => router.back()}
      onSelectPathway={pathway => router.push({ pathname: '/pathway-detail', params: { id: pathway.id } })}
    />
  );
}

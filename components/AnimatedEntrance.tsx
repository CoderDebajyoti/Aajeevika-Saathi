import React from 'react';
import { View, ViewStyle } from 'react-native';

interface AnimatedEntranceProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
  style?: ViewStyle;
}

/** Static layout wrapper retained for screen compatibility and reduced motion. */
export const AnimatedEntrance: React.FC<AnimatedEntranceProps> = ({ children, style }) => (
  <View style={style}>{children}</View>
);

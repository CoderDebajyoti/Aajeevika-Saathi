import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors } from '../theme/colors';
import { radii } from '../theme/radii';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

interface PrototypeNoticeProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const PrototypeNotice: React.FC<PrototypeNoticeProps> = ({ children, style }) => (
  <View style={[styles.container, style]}>
    <Text style={styles.label}>Prototype preview</Text>
    <Text style={styles.body}>{children}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border.medium,
    backgroundColor: colors.surface.cream,
    gap: 4,
  },
  label: {
    ...typography.caption,
    color: colors.navy[800],
    fontWeight: '800',
  },
  body: {
    ...typography.bodySmall,
    color: colors.navy[600],
  },
});

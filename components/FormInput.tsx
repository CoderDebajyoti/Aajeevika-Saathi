import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { colors } from '../theme/colors';
import { radii } from '../theme/radii';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

interface FormInputProps extends TextInputProps {
  label: string;
  error?: string;
  helperText?: string;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  error,
  helperText,
  style,
  accessibilityLabel,
  ...inputProps
}) => (
  <View style={styles.field}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      {...inputProps}
      accessibilityLabel={accessibilityLabel ?? label}
      style={[styles.input, error ? styles.inputError : undefined, style]}
      placeholderTextColor={colors.navy[400]}
      underlineColorAndroid="transparent"
    />
    {!!error && <Text style={styles.error}>{error}</Text>}
    {!error && !!helperText && <Text style={styles.helper}>{helperText}</Text>}
  </View>
);

const styles = StyleSheet.create({
  field: {
    gap: 6,
    marginBottom: spacing.sm,
  },
  label: {
    ...typography.caption,
    color: colors.navy[800],
    fontWeight: '700',
  },
  input: {
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border.medium,
    backgroundColor: colors.surface.card,
    color: colors.navy[900],
    fontFamily: typography.fontFamily,
    fontSize: 16,
  },
  inputError: {
    borderColor: '#B42318',
  },
  helper: {
    ...typography.caption,
    color: colors.navy[500],
  },
  error: {
    ...typography.caption,
    color: '#B42318',
  },
});

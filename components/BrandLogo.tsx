import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showTagline = true,
}) => {
  const iconSize = size === 'sm' ? 36 : size === 'md' ? 48 : 60;
  const titleSize = size === 'sm' ? 18 : size === 'md' ? 22 : 28;

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        {/* Flat sprout and voice mark using the core brand colors. */}
        <View style={[styles.iconWrapper, { width: iconSize, height: iconSize }]}>
          <Svg width={iconSize} height={iconSize} viewBox="0 0 64 64" fill="none">
            <Circle cx="32" cy="32" r="30" fill="#FFF8F1" stroke="#FED7AA" strokeWidth="1.5" />
            <Path d="M32 47V30" stroke={colors.green[700]} strokeWidth="3" strokeLinecap="round" />
            <Path
              d="M32 39C32 29 38 22 48 21C48 31 42 38 32 39Z"
              fill={colors.green[600]}
            />
            <Path
              d="M32 34C32 25 26 19 17 18C17 27 23 33 32 34Z"
              fill={colors.orange[500]}
            />
            <Circle cx="32" cy="16" r="3" fill={colors.orange[600]} />
            <Path
              d="M50 26C53 29 53 34 50 37"
              stroke={colors.navy[500]}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <Path
              d="M14 26C11 29 11 34 14 37"
              stroke={colors.navy[500]}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </Svg>
        </View>

        <View style={styles.textColumn}>
          <View style={styles.nameRow}>
            <Text style={[styles.brandTitlePrimary, { fontSize: titleSize }]}>Aajeevika </Text>
            <Text style={[styles.brandTitleSecondary, { fontSize: titleSize }]}>Saathi</Text>
          </View>
        </View>
      </View>

      {showTagline && (
        <View style={styles.taglineContainer}>
          <Text style={styles.tagline}>
            <Text style={styles.taglineVoice}>Your Voice</Text>
            <Text style={styles.taglineDot}> • </Text>
            <Text style={styles.taglineSkills}>Your Skills</Text>
            <Text style={styles.taglineDot}> • </Text>
            <Text style={styles.taglineTomorrow}>A Brighter Tomorrow</Text>
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  textColumn: {
    marginLeft: spacing.md,
    justifyContent: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandTitlePrimary: {
    ...typography.heroTitle,
    fontSize: 22,
    lineHeight: 28,
    color: colors.navy[900],
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  brandTitleSecondary: {
    ...typography.heroTitle,
    fontSize: 22,
    lineHeight: 28,
    color: colors.orange[600],
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  taglineContainer: {
    marginTop: 4,
    paddingLeft: spacing.xs,
  },
  tagline: {
    ...typography.caption,
    fontSize: 12,
    color: colors.navy[600],
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  taglineVoice: {
    color: colors.orange[600],
  },
  taglineSkills: {
    color: colors.green[700],
  },
  taglineTomorrow: {
    color: colors.navy[800],
  },
  taglineDot: {
    color: colors.orange[400],
    fontWeight: '700',
  },
});

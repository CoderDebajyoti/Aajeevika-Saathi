import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Mic, Waves, Sparkles, Volume2 } from 'lucide-react-native';
import { colors } from '../theme/colors';
import { radii } from '../theme/radii';
import { typography } from '../theme/typography';

export type VoiceState = 'idle' | 'listening' | 'thinking' | 'responding';

interface VoiceOrbProps {
  state?: VoiceState;
  onPress?: () => void;
  size?: number;
  showStatusLabel?: boolean;
}

const STATE_CONFIG = {
  idle: {
    label: 'Tap to preview voice mode',
    badge: 'Voice demo',
    color: colors.orange[700],
    tint: colors.orange[50],
    icon: Mic,
  },
  listening: {
    label: 'Demo listening state',
    badge: 'Listening preview',
    color: colors.green[700],
    tint: colors.green[50],
    icon: Waves,
  },
  thinking: {
    label: 'Demo processing state',
    badge: 'Processing preview',
    color: colors.cyan[700],
    tint: colors.cyan[50],
    icon: Sparkles,
  },
  responding: {
    label: 'Demo response state',
    badge: 'Response preview',
    color: colors.orange[700],
    tint: colors.orange[50],
    icon: Volume2,
  },
} as const;

export const VoiceOrb: React.FC<VoiceOrbProps> = ({
  state = 'idle',
  onPress,
  size = 170,
  showStatusLabel = true,
}) => {
  const config = STATE_CONFIG[state];
  const Icon = config.icon;
  const coreSize = Math.round(size * 0.68);

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        activeOpacity={0.82}
        onPress={onPress}
        disabled={!onPress}
        style={[styles.touchTarget, { width: size, height: size }]}
        accessibilityRole="button"
        accessibilityLabel={`${config.label}. Prototype only; no audio is recorded.`}
        accessibilityState={{ disabled: !onPress }}
      >
        <View
          style={[
            styles.outerCircle,
            { width: size, height: size, borderColor: config.color, backgroundColor: config.tint },
          ]}
        >
          <View
            style={[
              styles.core,
              { width: coreSize, height: coreSize, borderRadius: coreSize / 2, backgroundColor: config.color },
            ]}
          >
            <Icon size={Math.round(coreSize * 0.32)} color="#FFFFFF" strokeWidth={2.1} />
          </View>
        </View>
      </TouchableOpacity>

      {showStatusLabel && (
        <View style={styles.labelBlock}>
          <Text style={[styles.statusBadge, { color: config.color }]}>{config.badge}</Text>
          <Text style={styles.hintText}>{config.label}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  touchTarget: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  core: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelBlock: {
    alignItems: 'center',
    marginTop: 8,
    gap: 2,
  },
  statusBadge: {
    ...typography.caption,
    fontWeight: '800',
  },
  hintText: {
    ...typography.caption,
    color: colors.navy[600],
  },
});

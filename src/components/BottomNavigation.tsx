import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, usePathname } from 'expo-router';
import { BookOpen, House, MapPin, UserRound } from 'lucide-react-native';
import { colors } from '../../theme/colors';

const tabs = [
  { label: 'Home', path: '/', icon: House },
  { label: 'Skills', path: '/skills', icon: BookOpen },
  { label: 'Nearby', path: '/opportunities', icon: MapPin },
  { label: 'Profile', path: '/profile', icon: UserRound },
] as const;

export const BottomNavigation: React.FC = () => {
  const pathname = usePathname();
  const activeTab = pathname.includes('skills') || pathname.includes('recommendations') || pathname.includes('pathway-detail')
    ? 'Skills'
    : pathname.includes('opportunities') || pathname.includes('roadmap')
      ? 'Nearby'
      : pathname.includes('profile')
        ? 'Profile'
        : 'Home';

  return (
    <View style={styles.bar} accessibilityRole="tablist">
      {tabs.map(({ label, path, icon: Icon }) => {
        const active = activeTab === label;
        return (
          <Pressable
            key={label}
            onPress={() => router.replace(path)}
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected: active }}
            style={styles.tab}
          >
            <View style={[styles.iconWrap, active && styles.iconWrapActive]}>
              <Icon size={21} strokeWidth={active ? 2.5 : 2} color={active ? colors.orange[700] : colors.navy[500]} />
            </View>
            <Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: colors.surface.card,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border.medium,
    paddingHorizontal: 8,
  },
  tab: {
    flex: 1,
    minHeight: 58,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  iconWrap: {
    width: 34,
    height: 29,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: colors.orange[50],
  },
  label: {
    color: colors.navy[500],
    fontSize: 10,
    fontWeight: '600',
  },
  labelActive: {
    color: colors.orange[700],
    fontWeight: '800',
  },
});

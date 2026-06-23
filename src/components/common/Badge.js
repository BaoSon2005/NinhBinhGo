import { StyleSheet, Text, View } from 'react-native';

import { theme } from '../../theme';

const tones = {
  primary: { backgroundColor: theme.colors.primarySoft, color: theme.colors.primaryDark },
  secondary: { backgroundColor: theme.colors.secondarySoft, color: '#735100' },
  accent: { backgroundColor: theme.colors.accentSoft, color: theme.colors.accent },
  neutral: { backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textMuted },
};

export function Badge({ label, tone = 'primary', icon, style }) {
  const appearance = tones[tone] || tones.primary;
  return (
    <View style={[styles.container, { backgroundColor: appearance.backgroundColor }, style]}>
      {icon}
      <Text style={[styles.text, { color: appearance.color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: theme.radius.full,
    flexDirection: 'row',
    gap: theme.spacing[1],
    minHeight: 26,
    paddingHorizontal: theme.spacing[3],
  },
  text: {
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.caption,
  },
});

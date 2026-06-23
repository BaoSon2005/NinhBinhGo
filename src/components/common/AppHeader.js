import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { theme } from '../../theme';

export function AppHeader({ title, subtitle, onBack, rightAction, brand = false }) {
  return (
    <View style={styles.container}>
      {onBack ? (
        <Pressable
          accessibilityLabel="Quay lại"
          accessibilityRole="button"
          hitSlop={10}
          onPress={onBack}
          style={styles.iconButton}
        >
          <Ionicons color={theme.colors.text} name="arrow-back" size={22} />
        </Pressable>
      ) : brand ? (
        <View style={styles.brandMark}>
          <Ionicons color="#FFFFFF" name="leaf" size={16} />
        </View>
      ) : null}
      <View style={styles.copy}>
        <Text numberOfLines={1} style={[styles.title, brand && styles.brandTitle]}>
          {title}
        </Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      <View style={styles.action}>{rightAction}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing[3],
    minHeight: 52,
    paddingVertical: theme.spacing[2],
  },
  iconButton: { alignItems: 'center', justifyContent: 'center', minHeight: 40, minWidth: 40 },
  brandMark: {
    alignItems: 'center',
    backgroundColor: theme.colors.primaryDark,
    borderRadius: theme.radius.full,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  copy: { flex: 1 },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.titleSmall,
  },
  brandTitle: { color: theme.colors.primaryDark },
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
    marginTop: 1,
  },
  action: { alignItems: 'flex-end', minWidth: 34 },
});

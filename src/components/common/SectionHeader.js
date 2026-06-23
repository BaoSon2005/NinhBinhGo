import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../theme';

export function SectionHeader({ title, subtitle, actionLabel, onAction }) {
  return (
    <View style={styles.container}>
      <View style={styles.copy}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {actionLabel ? (
        <Pressable accessibilityRole="button" hitSlop={8} onPress={onAction}>
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing[3],
  },
  copy: { flex: 1, paddingRight: theme.spacing[3] },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.titleSmall,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
    marginTop: theme.spacing[1],
  },
  action: {
    color: theme.colors.primary,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.bodySmall,
  },
});

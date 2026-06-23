import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { theme } from '../../theme';
import { Button } from './Button';

export function EmptyState({
  title = 'Chưa có dữ liệu',
  description = 'Nội dung sẽ xuất hiện tại đây khi sẵn sàng.',
  icon = 'file-tray-outline',
  actionLabel,
  onAction,
  compact = false,
}) {
  return (
    <View style={[styles.container, compact && styles.compact]}>
      <View style={styles.iconWrap}>
        <Ionicons color={theme.colors.primary} name={icon} size={26} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {actionLabel ? (
        <Button onPress={onAction} size="sm" title={actionLabel} variant="outline" />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    padding: theme.spacing[6],
  },
  compact: { padding: theme.spacing[4] },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.full,
    height: 52,
    justifyContent: 'center',
    marginBottom: theme.spacing[3],
    width: 52,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.body,
    textAlign: 'center',
  },
  description: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.bodySmall,
    lineHeight: theme.typography.lineHeight.bodySmall,
    marginBottom: theme.spacing[4],
    marginTop: theme.spacing[2],
    textAlign: 'center',
  },
});

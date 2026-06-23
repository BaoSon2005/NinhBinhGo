import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { theme } from '../../theme';
import { Button } from './Button';

export function ErrorState({
  title = 'Không thể tải nội dung',
  description = 'Đã có lỗi xảy ra. Vui lòng thử lại sau ít phút.',
  retryLabel = 'Thử lại',
  onRetry,
  compact = false,
}) {
  return (
    <View accessibilityRole="alert" style={[styles.container, compact && styles.compact]}>
      <View style={styles.iconWrap}>
        <Ionicons color={theme.colors.danger} name="alert-circle-outline" size={26} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {onRetry ? <Button onPress={onRetry} size="sm" title={retryLabel} variant="outline" /> : null}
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
    backgroundColor: theme.colors.dangerSoft,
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

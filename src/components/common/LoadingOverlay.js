import { ActivityIndicator, Modal, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../theme';

export function LoadingOverlay({ visible, message = 'Đang xử lý…' }) {
  return (
    <Modal animationType="fade" statusBarTranslucent transparent visible={visible}>
      <View accessibilityRole="progressbar" style={styles.backdrop}>
        <View style={styles.card}>
          <ActivityIndicator color={theme.colors.primary} size="large" />
          <Text style={styles.message}>{message}</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    alignItems: 'center',
    backgroundColor: theme.colors.overlay,
    flex: 1,
    justifyContent: 'center',
    padding: theme.spacing[6],
  },
  card: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    gap: theme.spacing[3],
    minWidth: 180,
    padding: theme.spacing[6],
  },
  message: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.medium,
    fontSize: theme.typography.size.bodySmall,
  },
});

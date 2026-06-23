import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { theme } from '../../theme';

export function AppModal({ visible, title, description, onClose, children, footer }) {
  return (
    <Modal
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
      transparent
      visible={visible}
    >
      <View style={styles.backdrop}>
        <Pressable
          accessibilityLabel="Đóng hộp thoại"
          onPress={onClose}
          style={StyleSheet.absoluteFill}
        />
        <View accessibilityViewIsModal style={styles.card}>
          <View style={styles.header}>
            <View style={styles.copy}>
              <Text style={styles.title}>{title}</Text>
              {description ? <Text style={styles.description}>{description}</Text> : null}
            </View>
            <Pressable
              accessibilityLabel="Đóng"
              accessibilityRole="button"
              hitSlop={8}
              onPress={onClose}
              style={styles.close}
            >
              <Ionicons color={theme.colors.textMuted} name="close" size={22} />
            </Pressable>
          </View>
          <View style={styles.content}>{children}</View>
          {footer ? <View style={styles.footer}>{footer}</View> : null}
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
    padding: theme.spacing[4],
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    maxWidth: 520,
    overflow: 'hidden',
    width: '100%',
    ...theme.shadows.floating,
  },
  header: {
    alignItems: 'flex-start',
    borderBottomColor: theme.colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    padding: theme.spacing[4],
  },
  copy: { flex: 1, paddingRight: theme.spacing[3] },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.titleSmall,
  },
  description: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.bodySmall,
    lineHeight: theme.typography.lineHeight.bodySmall,
    marginTop: theme.spacing[1],
  },
  close: { alignItems: 'center', height: 36, justifyContent: 'center', width: 36 },
  content: { padding: theme.spacing[4] },
  footer: { borderTopColor: theme.colors.border, borderTopWidth: 1, padding: theme.spacing[4] },
});

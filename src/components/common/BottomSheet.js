import { useEffect, useState } from 'react';
import { Animated, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../theme';

export function BottomSheet({ visible, title, onClose, children, footer }) {
  const [translateY] = useState(() => new Animated.Value(560));

  useEffect(() => {
    if (visible) {
      translateY.setValue(560);
      Animated.spring(translateY, {
        bounciness: 2,
        speed: 18,
        toValue: 0,
        useNativeDriver: true,
      }).start();
    }
  }, [translateY, visible]);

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
          accessibilityLabel="Đóng bảng lựa chọn"
          onPress={onClose}
          style={styles.dismiss}
        />
        <Animated.View
          accessibilityViewIsModal
          style={[styles.sheet, { transform: [{ translateY }] }]}
        >
          <View style={styles.handle} />
          {title ? <Text style={styles.title}>{title}</Text> : null}
          <View style={styles.content}>{children}</View>
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { backgroundColor: theme.colors.overlay, flex: 1, justifyContent: 'flex-end' },
  dismiss: { flex: 1 },
  sheet: {
    alignSelf: 'center',
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: theme.radius.xl,
    borderTopRightRadius: theme.radius.xl,
    maxHeight: '88%',
    maxWidth: 720,
    paddingTop: theme.spacing[2],
    width: '100%',
  },
  handle: {
    alignSelf: 'center',
    backgroundColor: theme.colors.limestone,
    borderRadius: theme.radius.full,
    height: 4,
    marginBottom: theme.spacing[3],
    width: 44,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.titleSmall,
    paddingHorizontal: theme.spacing[4],
  },
  content: { padding: theme.spacing[4] },
  footer: { borderTopColor: theme.colors.border, borderTopWidth: 1, padding: theme.spacing[4] },
});

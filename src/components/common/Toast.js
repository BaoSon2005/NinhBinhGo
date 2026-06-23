import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { theme } from '../../theme';

const ToastContext = createContext(null);

const appearances = {
  success: { color: theme.colors.success, icon: 'checkmark-circle' },
  error: { color: theme.colors.danger, icon: 'alert-circle' },
  warning: { color: theme.colors.warning, icon: 'warning' },
  info: { color: theme.colors.info, icon: 'information-circle' },
};

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const insets = useSafeAreaInsets();
  const [opacity] = useState(() => new Animated.Value(0));
  const timer = useRef();

  const hide = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    Animated.timing(opacity, { duration: 180, toValue: 0, useNativeDriver: true }).start(() =>
      setToast(null),
    );
  }, [opacity]);

  const show = useCallback(
    ({ message, type = 'info', duration = 3200, actionLabel, onAction }) => {
      if (timer.current) clearTimeout(timer.current);
      setToast({ message, type, actionLabel, onAction });
      opacity.setValue(0);
      Animated.timing(opacity, { duration: 200, toValue: 1, useNativeDriver: true }).start();
      timer.current = setTimeout(hide, duration);
    },
    [hide, opacity],
  );

  const value = useMemo(() => ({ show, hide }), [hide, show]);
  const appearance = appearances[toast?.type] || appearances.info;

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toast ? (
        <Animated.View
          accessibilityLiveRegion="polite"
          accessibilityRole="alert"
          style={[styles.toast, { bottom: insets.bottom + 76, opacity }]}
        >
          <Ionicons color={appearance.color} name={appearance.icon} size={22} />
          <Text style={styles.message}>{toast.message}</Text>
          {toast.actionLabel ? (
            <Pressable
              onPress={() => {
                toast.onAction?.();
                hide();
              }}
            >
              <Text style={[styles.action, { color: appearance.color }]}>{toast.actionLabel}</Text>
            </Pressable>
          ) : null}
          <Pressable accessibilityLabel="Đóng thông báo" hitSlop={8} onPress={hide}>
            <Ionicons color={theme.colors.textMuted} name="close" size={20} />
          </Pressable>
        </Animated.View>
      ) : null}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast phải được dùng bên trong ToastProvider.');
  return context;
}

const styles = StyleSheet.create({
  toast: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: theme.spacing[2],
    left: theme.spacing[4],
    maxWidth: 560,
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[3],
    position: 'absolute',
    right: theme.spacing[4],
    ...theme.shadows.floating,
  },
  message: {
    color: theme.colors.text,
    flex: 1,
    fontFamily: theme.typography.family.medium,
    fontSize: theme.typography.size.bodySmall,
  },
  action: {
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.bodySmall,
  },
});

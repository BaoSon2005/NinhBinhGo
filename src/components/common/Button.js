import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../theme';

const variants = {
  primary: {
    container: { backgroundColor: theme.colors.primaryDark },
    text: { color: '#FFFFFF' },
    spinner: '#FFFFFF',
  },
  secondary: {
    container: { backgroundColor: theme.colors.secondarySoft },
    text: { color: theme.colors.primaryDark },
    spinner: theme.colors.primaryDark,
  },
  outline: {
    container: { backgroundColor: theme.colors.surface, borderColor: theme.colors.primary },
    text: { color: theme.colors.primaryDark },
    spinner: theme.colors.primary,
  },
  ghost: {
    container: { backgroundColor: 'transparent', borderColor: 'transparent' },
    text: { color: theme.colors.primary },
    spinner: theme.colors.primary,
  },
  danger: {
    container: { backgroundColor: theme.colors.danger },
    text: { color: '#FFFFFF' },
    spinner: '#FFFFFF',
  },
};

const sizes = {
  sm: { minHeight: 36, paddingHorizontal: theme.spacing[3] },
  md: { minHeight: 46, paddingHorizontal: theme.spacing[4] },
  lg: { minHeight: 52, paddingHorizontal: theme.spacing[5] },
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
  accessibilityLabel,
  testID,
}) {
  const appearance = variants[variant] || variants.primary;
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.container,
        appearance.container,
        sizes[size],
        fullWidth && styles.fullWidth,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={appearance.spinner} size="small" />
      ) : (
        <View style={styles.content}>
          {leftIcon}
          <Text style={[styles.text, appearance.text, textStyle]}>{title}</Text>
          {rightIcon}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: 'transparent',
    justifyContent: 'center',
  },
  fullWidth: { width: '100%' },
  content: { alignItems: 'center', flexDirection: 'row', gap: theme.spacing[2] },
  text: {
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.bodySmall,
    lineHeight: theme.typography.lineHeight.bodySmall,
  },
  pressed: { opacity: 0.82, transform: [{ scale: 0.99 }] },
  disabled: { opacity: 0.5 },
});

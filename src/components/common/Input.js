import { forwardRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { theme } from '../../theme';

export const Input = forwardRef(function Input(
  {
    label,
    error,
    helperText,
    leftIcon,
    rightIcon,
    onRightIconPress,
    containerStyle,
    inputStyle,
    accessibilityLabel,
    ...props
  },
  ref,
) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={containerStyle}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.field, focused && styles.focused, error && styles.invalid]}>
        {leftIcon}
        <TextInput
          ref={ref}
          accessibilityLabel={accessibilityLabel || label || props.placeholder}
          placeholderTextColor={theme.colors.textSubtle}
          selectionColor={theme.colors.primary}
          {...props}
          onBlur={(event) => {
            setFocused(false);
            props.onBlur?.(event);
          }}
          onFocus={(event) => {
            setFocused(true);
            props.onFocus?.(event);
          }}
          style={[styles.input, inputStyle]}
        />
        {rightIcon ? (
          <Pressable
            accessibilityRole={onRightIconPress ? 'button' : undefined}
            onPress={onRightIconPress}
            disabled={!onRightIconPress}
            hitSlop={8}
          >
            {rightIcon}
          </Pressable>
        ) : null}
      </View>
      {error || helperText ? (
        <Text style={[styles.helper, error && styles.error]}>{error || helperText}</Text>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  label: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.medium,
    fontSize: theme.typography.size.bodySmall,
    marginBottom: theme.spacing[2],
  },
  field: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: theme.spacing[2],
    minHeight: 46,
    paddingHorizontal: theme.spacing[3],
  },
  focused: { borderColor: theme.colors.primary, borderWidth: 1.5 },
  invalid: { borderColor: theme.colors.danger },
  input: {
    color: theme.colors.text,
    flex: 1,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.bodySmall,
    paddingVertical: theme.spacing[2],
  },
  helper: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
    marginTop: theme.spacing[1],
  },
  error: { color: theme.colors.danger },
});

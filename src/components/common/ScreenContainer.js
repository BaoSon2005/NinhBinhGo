import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useResponsiveLayout } from '../../hooks/useResponsiveLayout';
import { theme } from '../../theme';

export function ScreenContainer({
  children,
  scroll = true,
  keyboardAware = false,
  contentContainerStyle,
  style,
  refreshControl,
}) {
  const { horizontalPadding } = useResponsiveLayout();
  const contentStyle = [
    styles.content,
    { paddingHorizontal: horizontalPadding },
    contentContainerStyle,
  ];

  const body = scroll ? (
    <ScrollView
      contentContainerStyle={contentStyle}
      keyboardDismissMode="interactive"
      keyboardShouldPersistTaps="handled"
      refreshControl={refreshControl}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={contentStyle}>{children}</View>
  );

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.safeArea, style]}>
      {keyboardAware ? (
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboard}
        >
          {body}
        </KeyboardAvoidingView>
      ) : (
        body
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: theme.colors.background, flex: 1 },
  keyboard: { flex: 1 },
  content: {
    alignSelf: 'center',
    maxWidth: theme.layout.maxContentWidth,
    paddingBottom: theme.spacing[8],
    width: '100%',
  },
});

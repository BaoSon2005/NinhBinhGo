import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

import { theme } from '../../theme';

export function Skeleton({ width = '100%', height = 16, radius = theme.radius.sm, style }) {
  const [opacity] = useState(() => new Animated.Value(0.45));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          toValue: 1,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          toValue: 0.45,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      accessibilityLabel="Đang tải"
      style={[styles.block, { borderRadius: radius, height, opacity, width }, style]}
    />
  );
}

export function PlaceCardSkeleton() {
  return (
    <View style={styles.card}>
      <Skeleton height={120} radius={theme.radius.md} />
      <Skeleton height={16} style={styles.gap} width="72%" />
      <Skeleton height={12} style={styles.smallGap} width="48%" />
    </View>
  );
}

const styles = StyleSheet.create({
  block: { backgroundColor: theme.colors.skeleton },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing[3],
    width: 210,
  },
  gap: { marginTop: theme.spacing[3] },
  smallGap: { marginTop: theme.spacing[2] },
});

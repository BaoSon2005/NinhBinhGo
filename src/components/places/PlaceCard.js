import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';

import { theme } from '../../theme';
import { Badge } from '../common/Badge';

const blurhash = 'LFBWg#t7E2of00Rj%MRj~qofM{WB';

export function PlaceCard({ place, onPress, variant = 'grid', style }) {
  if (variant === 'hero') {
    return (
      <Pressable
        accessibilityLabel={`Khám phá ${place.name}`}
        accessibilityRole="button"
        onPress={() => onPress?.(place)}
        style={({ pressed }) => [styles.hero, pressed && styles.pressed, style]}
      >
        <Image
          cachePolicy="memory-disk"
          contentFit="cover"
          placeholder={{ blurhash }}
          source={{ uri: place.imageUrl }}
          style={StyleSheet.absoluteFill}
          transition={240}
        />
        <View style={styles.heroShade} />
        <View style={styles.heroContent}>
          <Badge label={place.category} tone="secondary" />
          <Text numberOfLines={2} style={styles.heroTitle}>
            {place.name}
          </Text>
          <View style={styles.heroAction}>
            <Text style={styles.heroActionText}>Khám phá ngay</Text>
            <Ionicons color="#FFFFFF" name="arrow-forward" size={14} />
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable
      accessibilityLabel={`${place.name}, cách ${place.distanceKm} km`}
      accessibilityRole="button"
      onPress={() => onPress?.(place)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed, style]}
    >
      <Image
        cachePolicy="memory-disk"
        contentFit="cover"
        placeholder={{ blurhash }}
        recyclingKey={place.id}
        source={{ uri: place.imageUrl }}
        style={styles.image}
        transition={180}
      />
      <View style={styles.cardContent}>
        <Text numberOfLines={2} style={styles.title}>
          {place.shortName}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons color={theme.colors.primary} name="location-outline" size={13} />
          <Text numberOfLines={1} style={styles.meta}>
            Cách bạn {place.distanceKm} km
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flex: 1,
    minWidth: 154,
    overflow: 'hidden',
    ...theme.shadows.card,
  },
  image: { backgroundColor: theme.colors.skeleton, height: 118, width: '100%' },
  cardContent: { gap: theme.spacing[1], padding: theme.spacing[3] },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.bodySmall,
    minHeight: 38,
  },
  metaRow: { alignItems: 'center', flexDirection: 'row', gap: 2 },
  meta: {
    color: theme.colors.textMuted,
    flex: 1,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
  },
  hero: {
    borderRadius: theme.radius.lg,
    height: 224,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  heroShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 35, 25, 0.30)',
  },
  heroContent: { gap: theme.spacing[2], padding: theme.spacing[4] },
  heroTitle: {
    color: '#FFFFFF',
    fontFamily: theme.typography.family.bold,
    fontSize: theme.typography.size.title,
    lineHeight: theme.typography.lineHeight.title,
    maxWidth: '88%',
  },
  heroAction: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primaryDark,
    borderRadius: theme.radius.full,
    flexDirection: 'row',
    gap: theme.spacing[1],
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[2],
  },
  heroActionText: {
    color: '#FFFFFF',
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.caption,
  },
  pressed: { opacity: 0.9 },
});

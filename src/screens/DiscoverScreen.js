import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import {
  AppHeader,
  EmptyState,
  ErrorState,
  Input,
  PlaceCardSkeleton,
  ScreenContainer,
  SectionHeader,
  useToast,
} from '../components/common';
import { PlaceCard } from '../components/places/PlaceCard';
import { useDiscoverScreen } from '../hooks/useDiscoverScreen';
import { useAppStore } from '../stores/appStore';
import { theme } from '../theme';

const categories = ['Tất cả', 'Di sản', 'Tuyến thuyền', 'Tâm linh', 'Trekking', 'Thiên nhiên'];

export function DiscoverScreen() {
  const discover = useDiscoverScreen();
  const setLastSelectedPlaceId = useAppStore((state) => state.setLastSelectedPlaceId);
  const toast = useToast();

  const openPlace = (place) => {
    setLastSelectedPlaceId(place.id);
    toast.show({
      message: `Đã lưu ${place.shortName} để bạn xem tiếp.`,
      type: 'success',
      actionLabel: 'Hoàn tác',
      onAction: () => setLastSelectedPlaceId(null),
    });
  };

  return (
    <ScreenContainer>
      <AppHeader
        brand
        rightAction={
          <Pressable
            accessibilityLabel="Thông báo"
            accessibilityRole="button"
            hitSlop={10}
            onPress={() => toast.show({ message: 'Bạn chưa có thông báo mới.', type: 'info' })}
          >
            <Ionicons color={theme.colors.text} name="notifications-outline" size={22} />
          </Pressable>
        }
        subtitle="Cẩm nang di sản"
        title="NinhBinhGo"
      />

      <View className="mb-4 mt-2 flex-row items-center justify-between">
        <View style={styles.greetingCopy}>
          <Text style={styles.eyebrow}>Chào buổi sáng, bạn nhé</Text>
          <Text style={styles.greeting}>Sẵn sàng khám phá?</Text>
        </View>
        <Pressable
          accessibilityLabel="Cập nhật thời tiết theo vị trí"
          accessibilityRole="button"
          onPress={() =>
            toast.show({
              message: 'Vị trí chỉ được hỏi khi bạn bật cảnh báo thời tiết.',
              type: 'info',
            })
          }
          style={styles.weather}
        >
          <Ionicons color={theme.colors.secondary} name="partly-sunny" size={20} />
          <View>
            <Text style={styles.weatherTitle}>Thời tiết</Text>
            <Text style={styles.weatherMeta}>Chạm để cập nhật</Text>
          </View>
        </Pressable>
      </View>

      <Input
        accessibilityLabel="Tìm kiếm điểm đến"
        leftIcon={<Ionicons color={theme.colors.textMuted} name="search" size={18} />}
        onChangeText={discover.setSearchText}
        placeholder="Tìm điểm đến, hoạt động…"
        returnKeyType="search"
        value={discover.searchText}
      />

      <View style={styles.heroWrap}>
        {discover.isLoading ? (
          <PlaceCardSkeleton />
        ) : discover.featuredPlace ? (
          <PlaceCard onPress={openPlace} place={discover.featuredPlace} variant="hero" />
        ) : null}
      </View>

      <ScrollView
        contentContainerStyle={styles.categories}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {categories.map((category) => {
          const selected = discover.selectedCategory === category;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected }}
              key={category}
              onPress={() => discover.setSelectedCategory(category)}
              style={[styles.category, selected && styles.categorySelected]}
            >
              <Text style={[styles.categoryText, selected && styles.categoryTextSelected]}>
                {category}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <SectionHeader
        actionLabel="Xem bản đồ"
        onAction={() =>
          toast.show({ message: 'Mở tab Bản đồ để xem các điểm gần bạn.', type: 'info' })
        }
        subtitle="Gợi ý nổi bật cho chuyến đi đầu tiên"
        title="Điểm đến nổi bật"
      />

      {discover.isError ? (
        <ErrorState compact onRetry={discover.refetch} />
      ) : discover.isLoading ? (
        <View style={styles.grid}>
          <PlaceCardSkeleton />
          <PlaceCardSkeleton />
        </View>
      ) : discover.places.length ? (
        <View style={styles.grid}>
          {discover.places.slice(0, 4).map((place) => (
            <PlaceCard key={place.id} onPress={openPlace} place={place} style={styles.gridItem} />
          ))}
        </View>
      ) : (
        <EmptyState
          actionLabel="Xóa bộ lọc"
          compact
          description="Thử một từ khóa hoặc nhóm trải nghiệm khác."
          icon="search-outline"
          onAction={() => {
            discover.setSearchText('');
            discover.setSelectedCategory('Tất cả');
          }}
          title="Không tìm thấy điểm phù hợp"
        />
      )}

      <View style={styles.communityCard}>
        <View style={styles.communityIcon}>
          <Ionicons color={theme.colors.accent} name="people" size={22} />
        </View>
        <View style={styles.communityCopy}>
          <Text style={styles.communityTitle}>Cộng đồng đang chia sẻ</Text>
          <Text style={styles.communityText}>
            Xem tình hình thực tế, mẹo di chuyển và trải nghiệm mới nhất tại Ninh Bình.
          </Text>
        </View>
        <Ionicons color={theme.colors.textMuted} name="chevron-forward" size={20} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  greetingCopy: { flex: 1 },
  eyebrow: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
  },
  greeting: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.bold,
    fontSize: theme.typography.size.title,
    marginTop: theme.spacing[1],
  },
  weather: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: theme.spacing[2],
    padding: theme.spacing[2],
  },
  weatherTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.caption,
  },
  weatherMeta: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: 9,
  },
  heroWrap: { marginTop: theme.spacing[4] },
  categories: { gap: theme.spacing[2], paddingVertical: theme.spacing[4] },
  category: {
    borderColor: theme.colors.border,
    borderRadius: theme.radius.full,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 32,
    paddingHorizontal: theme.spacing[3],
  },
  categorySelected: {
    backgroundColor: theme.colors.primaryDark,
    borderColor: theme.colors.primaryDark,
  },
  categoryText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.medium,
    fontSize: theme.typography.size.caption,
  },
  categoryTextSelected: { color: '#FFFFFF' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[3] },
  gridItem: { flexBasis: '46%' },
  communityCard: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: theme.spacing[3],
    marginTop: theme.spacing[6],
    padding: theme.spacing[4],
  },
  communityIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.accentSoft,
    borderRadius: theme.radius.full,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  communityCopy: { flex: 1 },
  communityTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.bodySmall,
  },
  communityText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
    lineHeight: theme.typography.lineHeight.caption,
    marginTop: theme.spacing[1],
  },
});

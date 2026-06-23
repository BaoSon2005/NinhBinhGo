import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import {
  AppHeader,
  BottomSheet,
  Button,
  ErrorState,
  ScreenContainer,
  SectionHeader,
  Skeleton,
  useToast,
} from '../components/common';
import { useCurrentLocation } from '../hooks/useCurrentLocation';
import { usePlacesQuery } from '../queries/placeQueries';
import { theme } from '../theme';

export function MapScreen() {
  const [permissionSheetVisible, setPermissionSheetVisible] = useState(false);
  const location = useCurrentLocation();
  const placesQuery = usePlacesQuery();
  const toast = useToast();

  const confirmLocation = async () => {
    setPermissionSheetVisible(false);
    const result = await location.locate();
    if (result) {
      toast.show({ message: 'Đã cập nhật vị trí hiện tại của bạn.', type: 'success' });
    }
  };

  return (
    <ScreenContainer>
      <AppHeader
        brand
        rightAction={<Ionicons color={theme.colors.text} name="layers-outline" size={22} />}
        subtitle="Điểm đến và tuyến tham quan"
        title="Bản đồ Ninh Bình"
      />

      <View style={styles.locationCard}>
        <View style={styles.locationIcon}>
          <Ionicons color={theme.colors.primary} name="navigate" size={24} />
        </View>
        <View style={styles.locationCopy}>
          <Text style={styles.locationTitle}>
            {location.location ? 'Đã xác định vị trí' : 'Khám phá quanh bạn'}
          </Text>
          <Text style={styles.locationDescription}>
            {location.location
              ? `Độ chính xác khoảng ${Math.round(location.location.coords.accuracy || 0)} m`
              : 'Vị trí giúp sắp xếp điểm đến gần nhất. NinhBinhGo chỉ hỏi quyền khi bạn chọn dùng.'}
          </Text>
        </View>
        <Button
          loading={location.isLoading}
          onPress={() => setPermissionSheetVisible(true)}
          size="sm"
          title={location.location ? 'Cập nhật' : 'Dùng vị trí'}
          variant="outline"
        />
      </View>

      {location.error === 'permission-denied' ? (
        <ErrorState
          compact
          description="Bạn chưa cấp quyền vị trí. Các điểm đến vẫn có thể xem theo khoảng cách từ trung tâm thành phố."
          onRetry={() => setPermissionSheetVisible(true)}
          retryLabel="Xem lại lợi ích"
          title="Không thể dùng vị trí"
        />
      ) : null}

      <View style={styles.mapPreview}>
        <View style={styles.riverOne} />
        <View style={styles.riverTwo} />
        <View style={[styles.marker, { left: '24%', top: '35%' }]}>
          <Ionicons color="#FFFFFF" name="boat" size={16} />
        </View>
        <View style={[styles.marker, { left: '62%', top: '22%' }]}>
          <Ionicons color="#FFFFFF" name="leaf" size={16} />
        </View>
        <View style={[styles.marker, { left: '50%', top: '62%' }]}>
          <Ionicons color="#FFFFFF" name="camera" size={16} />
        </View>
        <View style={styles.mapLegend}>
          <Text style={styles.mapLegendTitle}>Khu vực di sản Tràng An</Text>
          <Text style={styles.mapLegendText}>Bản đồ trực tuyến sẽ tự bật khi có Mapbox token.</Text>
        </View>
      </View>

      <SectionHeader
        subtitle="Khoảng cách mặc định tính từ trung tâm Ninh Bình"
        title="Điểm gần đây"
      />
      {placesQuery.isLoading ? (
        <View style={styles.list}>
          <Skeleton height={68} />
          <Skeleton height={68} />
          <Skeleton height={68} />
        </View>
      ) : (
        <View style={styles.list}>
          {(placesQuery.data || []).slice(0, 4).map((place, index) => (
            <Pressable
              accessibilityRole="button"
              key={place.id}
              onPress={() => toast.show({ message: `Đã chọn ${place.shortName}.`, type: 'info' })}
              style={styles.placeRow}
            >
              <View style={styles.placeOrder}>
                <Text style={styles.placeOrderText}>{index + 1}</Text>
              </View>
              <View style={styles.placeCopy}>
                <Text style={styles.placeName}>{place.name}</Text>
                <Text style={styles.placeMeta}>
                  {place.category} · {place.distanceKm} km
                </Text>
              </View>
              <Ionicons color={theme.colors.textMuted} name="chevron-forward" size={20} />
            </Pressable>
          ))}
        </View>
      )}

      <BottomSheet
        footer={
          <Button
            fullWidth
            loading={location.isLoading}
            onPress={confirmLocation}
            title="Tiếp tục"
          />
        }
        onClose={() => setPermissionSheetVisible(false)}
        title="Dùng vị trí để làm gì?"
        visible={permissionSheetVisible}
      >
        <View style={styles.permissionBody}>
          <View style={styles.permissionIcon}>
            <Ionicons color={theme.colors.primary} name="location-outline" size={28} />
          </View>
          <Text style={styles.permissionTitle}>Gợi ý đúng nơi, đúng lúc</Text>
          <Text style={styles.permissionText}>
            NinhBinhGo dùng vị trí khi ứng dụng đang mở để hiển thị khoảng cách, hỗ trợ chỉ đường và
            check-in. Bạn có thể thay đổi quyền bất cứ lúc nào trong cài đặt thiết bị.
          </Text>
        </View>
      </BottomSheet>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  locationCard: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: theme.spacing[3],
    marginVertical: theme.spacing[3],
    padding: theme.spacing[4],
  },
  locationIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.full,
    height: 46,
    justifyContent: 'center',
    width: 46,
  },
  locationCopy: { flex: 1 },
  locationTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.bodySmall,
  },
  locationDescription: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
    lineHeight: theme.typography.lineHeight.caption,
    marginTop: theme.spacing[1],
  },
  mapPreview: {
    backgroundColor: '#DDEADD',
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    height: 230,
    marginBottom: theme.spacing[6],
    overflow: 'hidden',
    position: 'relative',
  },
  riverOne: {
    backgroundColor: '#9FC9C4',
    borderRadius: 80,
    height: 58,
    left: '-8%',
    position: 'absolute',
    top: '30%',
    transform: [{ rotate: '-12deg' }],
    width: '118%',
  },
  riverTwo: {
    backgroundColor: '#78B2AD',
    borderRadius: 80,
    height: 22,
    left: '32%',
    position: 'absolute',
    top: '8%',
    transform: [{ rotate: '42deg' }],
    width: '62%',
  },
  marker: {
    alignItems: 'center',
    backgroundColor: theme.colors.primaryDark,
    borderColor: '#FFFFFF',
    borderRadius: theme.radius.full,
    borderWidth: 2,
    height: 34,
    justifyContent: 'center',
    position: 'absolute',
    width: 34,
  },
  mapLegend: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: theme.radius.md,
    bottom: theme.spacing[3],
    left: theme.spacing[3],
    padding: theme.spacing[3],
    position: 'absolute',
    right: theme.spacing[3],
  },
  mapLegendTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.bodySmall,
  },
  mapLegendText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
    marginTop: 2,
  },
  list: { gap: theme.spacing[2] },
  placeRow: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: theme.spacing[3],
    minHeight: 66,
    padding: theme.spacing[3],
  },
  placeOrder: {
    alignItems: 'center',
    backgroundColor: theme.colors.secondarySoft,
    borderRadius: theme.radius.full,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  placeOrderText: {
    color: theme.colors.primaryDark,
    fontFamily: theme.typography.family.bold,
    fontSize: theme.typography.size.bodySmall,
  },
  placeCopy: { flex: 1 },
  placeName: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.bodySmall,
  },
  placeMeta: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
    marginTop: 2,
  },
  permissionBody: { alignItems: 'center', paddingVertical: theme.spacing[2] },
  permissionIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.full,
    height: 60,
    justifyContent: 'center',
    marginBottom: theme.spacing[3],
    width: 60,
  },
  permissionTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.body,
  },
  permissionText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.bodySmall,
    lineHeight: theme.typography.lineHeight.bodySmall,
    marginTop: theme.spacing[2],
    textAlign: 'center',
  },
});

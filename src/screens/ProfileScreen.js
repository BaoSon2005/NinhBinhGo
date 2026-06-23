import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import {
  AppHeader,
  Badge,
  Button,
  ScreenContainer,
  SectionHeader,
  useToast,
} from '../components/common';
import { theme } from '../theme';

const menuGroups = [
  {
    title: 'Chuyến đi của tôi',
    items: [
      { icon: 'calendar-outline', label: 'Lịch trình đã lưu', detail: 'Xem được khi ngoại tuyến' },
      { icon: 'wallet-outline', label: 'Chi tiêu chuyến đi', detail: 'Theo dõi ngân sách' },
      { icon: 'download-outline', label: 'Nội dung đã tải', detail: 'Bản đồ, ảnh và audio' },
    ],
  },
  {
    title: 'Thành tích và tài khoản',
    items: [
      { icon: 'ribbon-outline', label: 'Huy hiệu của tôi', detail: '0 huy hiệu' },
      {
        icon: 'shield-checkmark-outline',
        label: 'Bảo mật',
        detail: 'Sinh trắc học và phiên đăng nhập',
      },
      {
        icon: 'settings-outline',
        label: 'Cài đặt ứng dụng',
        detail: 'Quyền riêng tư, dữ liệu và trợ giúp',
      },
    ],
  },
];

export function ProfileScreen() {
  const toast = useToast();

  return (
    <ScreenContainer>
      <AppHeader
        brand
        rightAction={<Ionicons color={theme.colors.text} name="settings-outline" size={22} />}
        subtitle="Dữ liệu và hành trình cá nhân"
        title="Cá nhân"
      />

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons color={theme.colors.primary} name="person-outline" size={30} />
        </View>
        <View style={styles.profileCopy}>
          <Text style={styles.profileName}>Khách du lịch</Text>
          <Text style={styles.profileText}>Đăng nhập để đồng bộ lịch trình trên mọi thiết bị.</Text>
        </View>
        <Badge label="Ngoại tuyến" tone="neutral" />
      </View>
      <Button
        fullWidth
        onPress={() =>
          toast.show({
            message: 'Kết nối Firebase Auth sẽ được bật ở phase tài khoản.',
            type: 'info',
          })
        }
        title="Đăng nhập hoặc tạo tài khoản"
      />

      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Điểm đã đi</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Check-in</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>0 MB</Text>
          <Text style={styles.statLabel}>Đã tải</Text>
        </View>
      </View>

      {menuGroups.map((group) => (
        <View key={group.title} style={styles.group}>
          <SectionHeader title={group.title} />
          <View style={styles.menuCard}>
            {group.items.map((item, index) => (
              <Pressable
                accessibilityRole="button"
                key={item.label}
                onPress={() => toast.show({ message: item.label, type: 'info' })}
                style={[styles.menuRow, index > 0 && styles.menuRowBorder]}
              >
                <View style={styles.menuIcon}>
                  <Ionicons color={theme.colors.primary} name={item.icon} size={20} />
                </View>
                <View style={styles.menuCopy}>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  <Text style={styles.menuDetail}>{item.detail}</Text>
                </View>
                <Ionicons color={theme.colors.textSubtle} name="chevron-forward" size={19} />
              </Pressable>
            ))}
          </View>
        </View>
      ))}

      <Text style={styles.version}>NinhBinhGo · Phiên bản 1.0.0</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: theme.spacing[3],
    marginBottom: theme.spacing[3],
    marginTop: theme.spacing[3],
    padding: theme.spacing[4],
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.full,
    height: 58,
    justifyContent: 'center',
    width: 58,
  },
  profileCopy: { flex: 1 },
  profileName: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.bold,
    fontSize: theme.typography.size.body,
  },
  profileText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
    lineHeight: theme.typography.lineHeight.caption,
    marginTop: theme.spacing[1],
  },
  stats: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.lg,
    flexDirection: 'row',
    marginVertical: theme.spacing[5],
    paddingVertical: theme.spacing[4],
  },
  statItem: { alignItems: 'center', flex: 1 },
  statValue: {
    color: theme.colors.primaryDark,
    fontFamily: theme.typography.family.bold,
    fontSize: theme.typography.size.titleSmall,
  },
  statLabel: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
    marginTop: 2,
  },
  statDivider: { backgroundColor: '#C6DCD3', height: 32, width: 1 },
  group: { marginBottom: theme.spacing[5] },
  menuCard: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  menuRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing[3],
    minHeight: 70,
    paddingHorizontal: theme.spacing[4],
  },
  menuRowBorder: { borderTopColor: theme.colors.border, borderTopWidth: 1 },
  menuIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.md,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  menuCopy: { flex: 1 },
  menuLabel: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.medium,
    fontSize: theme.typography.size.bodySmall,
  },
  menuDetail: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
    marginTop: 2,
  },
  version: {
    color: theme.colors.textSubtle,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
    textAlign: 'center',
  },
});

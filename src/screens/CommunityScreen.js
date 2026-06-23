import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { AppHeader, Button, ScreenContainer, SectionHeader, useToast } from '../components/common';
import { seedCommunityPosts } from '../data/seed/communityPosts';
import { theme } from '../theme';

export function CommunityScreen() {
  const toast = useToast();

  return (
    <ScreenContainer>
      <AppHeader
        brand
        rightAction={
          <Pressable
            accessibilityLabel="Tạo bài chia sẻ"
            onPress={() =>
              toast.show({
                message: 'Đăng nhập để chia sẻ trải nghiệm với cộng đồng.',
                type: 'info',
              })
            }
          >
            <Ionicons color={theme.colors.text} name="add-circle-outline" size={24} />
          </Pressable>
        }
        subtitle="Thông tin thực tế từ du khách"
        title="Cộng đồng"
      />

      <View style={styles.safetyCard}>
        <View style={styles.safetyIcon}>
          <Ionicons color={theme.colors.accent} name="megaphone-outline" size={24} />
        </View>
        <View style={styles.safetyCopy}>
          <Text style={styles.safetyTitle}>Phản hồi hiện trường</Text>
          <Text style={styles.safetyText}>
            Báo đường trơn, điểm đông hoặc thông tin chưa chính xác. Phản hồi được lưu khi mất mạng.
          </Text>
        </View>
        <Button
          onPress={() =>
            toast.show({
              message: 'Biểu mẫu phản hồi sẽ lưu nháp ngay trên thiết bị.',
              type: 'success',
            })
          }
          size="sm"
          title="Gửi tin"
          variant="outline"
        />
      </View>

      <SectionHeader
        subtitle="Chia sẻ gần đây quanh các điểm tham quan"
        title="Đang được quan tâm"
      />

      <View style={styles.posts}>
        {seedCommunityPosts.map((post) => (
          <View key={post.id} style={styles.post}>
            <View style={styles.postHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{post.initials}</Text>
              </View>
              <View style={styles.authorCopy}>
                <Text style={styles.author}>{post.author}</Text>
                <Text style={styles.time}>{post.timeLabel}</Text>
              </View>
              <Ionicons color={theme.colors.textMuted} name="ellipsis-horizontal" size={20} />
            </View>
            <Text style={styles.postContent}>{post.content}</Text>
            <View style={styles.engagement}>
              <Pressable
                onPress={() => toast.show({ message: 'Đã ghi nhận lượt thích.', type: 'success' })}
                style={styles.engagementItem}
              >
                <Ionicons color={theme.colors.primary} name="heart-outline" size={18} />
                <Text style={styles.engagementText}>{post.likes}</Text>
              </Pressable>
              <View style={styles.engagementItem}>
                <Ionicons color={theme.colors.textMuted} name="chatbubble-outline" size={17} />
                <Text style={styles.engagementText}>{post.comments}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  safetyCard: {
    alignItems: 'center',
    backgroundColor: theme.colors.accentSoft,
    borderRadius: theme.radius.lg,
    flexDirection: 'row',
    gap: theme.spacing[3],
    marginBottom: theme.spacing[6],
    marginTop: theme.spacing[3],
    padding: theme.spacing[4],
  },
  safetyIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.full,
    height: 46,
    justifyContent: 'center',
    width: 46,
  },
  safetyCopy: { flex: 1 },
  safetyTitle: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.bodySmall,
  },
  safetyText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
    lineHeight: theme.typography.lineHeight.caption,
    marginTop: 2,
  },
  posts: { gap: theme.spacing[3] },
  post: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    padding: theme.spacing[4],
    ...theme.shadows.card,
  },
  postHeader: { alignItems: 'center', flexDirection: 'row', gap: theme.spacing[3] },
  avatar: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.full,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  avatarText: {
    color: theme.colors.primaryDark,
    fontFamily: theme.typography.family.bold,
    fontSize: theme.typography.size.caption,
  },
  authorCopy: { flex: 1 },
  author: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.semibold,
    fontSize: theme.typography.size.bodySmall,
  },
  time: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.caption,
    marginTop: 1,
  },
  postContent: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.bodySmall,
    lineHeight: theme.typography.lineHeight.bodySmall,
    marginTop: theme.spacing[3],
  },
  engagement: { flexDirection: 'row', gap: theme.spacing[5], marginTop: theme.spacing[4] },
  engagementItem: { alignItems: 'center', flexDirection: 'row', gap: theme.spacing[1] },
  engagementText: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.medium,
    fontSize: theme.typography.size.caption,
  },
});

import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { useNetworkStatus } from '../../hooks/useNetworkStatus';
import { theme } from '../../theme';

export function OfflineBanner() {
  const { isOffline, isLoading } = useNetworkStatus();
  if (isLoading || !isOffline) return null;

  return (
    <View accessibilityLiveRegion="polite" style={styles.container}>
      <Ionicons color={theme.colors.warning} name="cloud-offline-outline" size={16} />
      <Text style={styles.text}>Đang ngoại tuyến · Nội dung đã lưu vẫn dùng được</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: theme.colors.warningSoft,
    flexDirection: 'row',
    gap: theme.spacing[2],
    justifyContent: 'center',
    minHeight: 34,
    paddingHorizontal: theme.spacing[3],
  },
  text: {
    color: '#674600',
    fontFamily: theme.typography.family.medium,
    fontSize: theme.typography.size.caption,
  },
});

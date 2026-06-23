import { Component } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { crashReportingService } from '../../services/analytics/crashReportingService';
import { theme } from '../../theme';
import { Button } from './Button';

export class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    crashReportingService.recordError(error, { componentStack: info.componentStack });
  }

  reset = () => this.setState({ error: null });

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <View accessibilityRole="alert" style={styles.container}>
        <View style={styles.iconWrap}>
          <Ionicons color={theme.colors.danger} name="leaf-outline" size={34} />
        </View>
        <Text style={styles.title}>NinhBinhGo vừa gặp sự cố</Text>
        <Text style={styles.description}>
          Chúng tôi đã ghi nhận lỗi. Bạn có thể thử tải lại màn hình để tiếp tục hành trình.
        </Text>
        <Button onPress={this.reset} title="Tải lại màn hình" />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    flex: 1,
    justifyContent: 'center',
    padding: theme.spacing[8],
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: theme.colors.dangerSoft,
    borderRadius: theme.radius.full,
    height: 72,
    justifyContent: 'center',
    marginBottom: theme.spacing[5],
    width: 72,
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.family.bold,
    fontSize: theme.typography.size.title,
    textAlign: 'center',
  },
  description: {
    color: theme.colors.textMuted,
    fontFamily: theme.typography.family.regular,
    fontSize: theme.typography.size.body,
    lineHeight: theme.typography.lineHeight.body,
    marginBottom: theme.spacing[5],
    marginTop: theme.spacing[3],
    maxWidth: 440,
    textAlign: 'center',
  },
});

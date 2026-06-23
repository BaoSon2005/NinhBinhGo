import { Platform } from 'react-native';

import { lightColors } from './colors';

export const spacing = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const typography = {
  family: {
    regular: 'BeVietnamPro_400Regular',
    medium: 'BeVietnamPro_500Medium',
    semibold: 'BeVietnamPro_600SemiBold',
    bold: 'BeVietnamPro_700Bold',
  },
  size: {
    caption: 11,
    bodySmall: 13,
    body: 15,
    titleSmall: 17,
    title: 21,
    display: 28,
  },
  lineHeight: {
    caption: 16,
    bodySmall: 19,
    body: 22,
    titleSmall: 24,
    title: 29,
    display: 36,
  },
};

export const shadows = {
  card: Platform.select({
    ios: {
      shadowColor: '#15201C',
      shadowOpacity: 0.08,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 4 },
    },
    android: { elevation: 2 },
    default: {},
  }),
  floating: Platform.select({
    ios: {
      shadowColor: '#15201C',
      shadowOpacity: 0.16,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 8 },
    },
    android: { elevation: 8 },
    default: {},
  }),
};

export const layout = {
  maxContentWidth: 720,
  horizontalPadding: spacing[4],
  tabBarHeight: 66,
  minTouchTarget: 44,
};

export const theme = {
  colors: lightColors,
  spacing,
  radius,
  typography,
  shadows,
  layout,
};

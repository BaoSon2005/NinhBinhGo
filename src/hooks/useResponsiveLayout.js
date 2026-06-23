import { useWindowDimensions } from 'react-native';

import { layout, spacing } from '../theme';

export function useResponsiveLayout() {
  const { width, height, fontScale } = useWindowDimensions();
  const isCompact = width < 360 || height < 700;
  const isTablet = width >= 768;
  const contentWidth = Math.min(width, layout.maxContentWidth);

  return {
    width,
    height,
    fontScale,
    isCompact,
    isTablet,
    contentWidth,
    horizontalPadding: isCompact ? spacing[3] : spacing[4],
    columns: isTablet ? 3 : 2,
  };
}

import { spacing, theme } from '../theme';

describe('design tokens', () => {
  it('tuân thủ hệ spacing đã thống nhất', () => {
    expect(Object.values(spacing)).toEqual([4, 8, 12, 16, 20, 24, 32]);
  });

  it('mặc định dùng bảng màu sáng Ninh Bình', () => {
    expect(theme.colors.primaryDark).toBe('#003F2D');
    expect(theme.colors.background).toBe('#F8F7F2');
  });
});

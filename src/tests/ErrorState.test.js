import { fireEvent, render } from '@testing-library/react-native';

import { ErrorState } from '../components/common/ErrorState';

describe('ErrorState', () => {
  it('hiển thị nội dung tiếng Việt và cho phép thử lại', async () => {
    const onRetry = jest.fn();
    const screen = await render(<ErrorState onRetry={onRetry} />);

    expect(screen.getByText('Không thể tải nội dung')).toBeTruthy();
    fireEvent.press(screen.getByText('Thử lại'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

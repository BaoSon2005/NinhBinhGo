import { fireEvent, render } from '@testing-library/react-native';

import { Button } from '../components/common/Button';

describe('Button', () => {
  it('gọi callback khi người dùng nhấn', async () => {
    const onPress = jest.fn();
    const screen = await render(<Button onPress={onPress} title="Tiếp tục" />);

    fireEvent.press(screen.getByText('Tiếp tục'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('không nhận tương tác khi bị vô hiệu hóa', async () => {
    const onPress = jest.fn();
    const screen = await render(<Button disabled onPress={onPress} title="Tiếp tục" />);

    fireEvent.press(screen.getByText('Tiếp tục'));

    expect(onPress).not.toHaveBeenCalled();
  });
});

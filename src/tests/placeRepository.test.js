import { placeRepository } from '../repositories/placeRepository';

describe('placeRepository seed adapter', () => {
  it('trả về dữ liệu điểm đến có cấu trúc dùng được khi chưa có Firebase', async () => {
    const places = await placeRepository.list();

    expect(places.length).toBeGreaterThanOrEqual(5);
    expect(places[0]).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        name: expect.any(String),
        imageUrl: expect.any(String),
      }),
    );
  });
});

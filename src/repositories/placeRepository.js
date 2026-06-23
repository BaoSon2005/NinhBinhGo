import { seedPlaces } from '../data/seed/places';

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

class SeedPlaceRepository {
  async list() {
    await wait(120);
    return seedPlaces;
  }

  async getById(placeId) {
    await wait(80);
    return seedPlaces.find((place) => place.id === placeId) || null;
  }
}

export const placeRepository = new SeedPlaceRepository();

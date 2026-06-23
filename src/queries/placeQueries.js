import { useQuery } from '@tanstack/react-query';

import { placeRepository } from '../repositories/placeRepository';

export const placeQueryKeys = {
  all: ['places'],
  detail: (placeId) => ['places', placeId],
};

export function usePlacesQuery() {
  return useQuery({
    queryKey: placeQueryKeys.all,
    queryFn: () => placeRepository.list(),
  });
}

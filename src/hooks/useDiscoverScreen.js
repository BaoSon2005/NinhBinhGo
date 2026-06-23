import { useMemo, useState } from 'react';

import { usePlacesQuery } from '../queries/placeQueries';

const normalize = (value) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export function useDiscoverScreen() {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const query = usePlacesQuery();

  const places = useMemo(() => {
    const keyword = normalize(searchText.trim());
    return (query.data || []).filter((place) => {
      const matchesCategory = selectedCategory === 'Tất cả' || place.category === selectedCategory;
      const matchesSearch =
        !keyword ||
        normalize(`${place.name} ${place.category} ${place.district}`).includes(keyword);
      return matchesCategory && matchesSearch;
    });
  }, [query.data, searchText, selectedCategory]);

  return {
    ...query,
    searchText,
    setSearchText,
    selectedCategory,
    setSelectedCategory,
    places,
    featuredPlace: places.find((place) => place.featured) || places[0],
  };
}

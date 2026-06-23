import { QueryClient } from '@tanstack/react-query';

import { APP_CACHE_VERSION } from '../constants/app';
import { mmkvService } from '../services/storage/mmkvService';

const QUERY_CACHE_KEY = 'query-cache';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 24 * 60 * 60 * 1000,
      retry: 2,
      refetchOnReconnect: true,
      refetchOnWindowFocus: false,
    },
    mutations: { retry: 1 },
  },
});

export const queryPersister = {
  persistClient: (client) => mmkvService.setJSON(QUERY_CACHE_KEY, client),
  restoreClient: () => mmkvService.getJSON(QUERY_CACHE_KEY, undefined),
  removeClient: () => mmkvService.remove(QUERY_CACHE_KEY),
};

export const queryPersistOptions = {
  persister: queryPersister,
  buster: APP_CACHE_VERSION,
  maxAge: 24 * 60 * 60 * 1000,
};

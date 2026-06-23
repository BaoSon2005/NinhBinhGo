import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ToastProvider } from '../components/common';
import { queryClient, queryPersistOptions } from '../queries/queryClient';

export function AppProviders({ children }) {
  return (
    <SafeAreaProvider>
      <PersistQueryClientProvider client={queryClient} persistOptions={queryPersistOptions}>
        <ToastProvider>{children}</ToastProvider>
      </PersistQueryClientProvider>
    </SafeAreaProvider>
  );
}

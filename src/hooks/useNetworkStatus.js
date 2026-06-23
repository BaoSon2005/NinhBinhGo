import { useEffect, useState } from 'react';

import { networkService } from '../services/network/networkService';

const initialState = {
  isConnected: true,
  isInternetReachable: true,
  type: 'UNKNOWN',
  isLoading: true,
};

export function useNetworkStatus() {
  const [state, setState] = useState(initialState);

  useEffect(() => {
    let mounted = true;
    networkService
      .getState()
      .then((next) => mounted && setState({ ...next, isLoading: false }))
      .catch(() => mounted && setState((current) => ({ ...current, isLoading: false })));

    const subscription = networkService.subscribe((next) => {
      if (mounted) setState({ ...next, isLoading: false });
    });

    return () => {
      mounted = false;
      subscription?.remove();
    };
  }, []);

  return {
    ...state,
    isOffline: !state.isConnected || !state.isInternetReachable,
  };
}

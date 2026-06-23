import * as Network from 'expo-network';

const normalize = (state) => ({
  type: state.type,
  isConnected: state.isConnected !== false,
  isInternetReachable: state.isInternetReachable !== false,
});

export const networkService = {
  async getState() {
    return normalize(await Network.getNetworkStateAsync());
  },
  subscribe(listener) {
    return Network.addNetworkStateListener((state) => listener(normalize(state)));
  },
};

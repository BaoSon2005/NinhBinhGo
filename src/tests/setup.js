import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native-mmkv', () => {
  const values = new Map();
  return {
    createMMKV: () => ({
      getString: (key) => values.get(key),
      remove: (key) => values.delete(key),
      set: (key, value) => values.set(key, value),
    }),
  };
});

jest.mock('expo-network', () => ({
  addNetworkStateListener: () => ({ remove: jest.fn() }),
  getNetworkStateAsync: jest.fn(async () => ({
    isConnected: true,
    isInternetReachable: true,
    type: 'WIFI',
  })),
}));

jest.mock('expo-splash-screen', () => ({
  hideAsync: jest.fn(async () => {}),
  preventAutoHideAsync: jest.fn(async () => {}),
}));

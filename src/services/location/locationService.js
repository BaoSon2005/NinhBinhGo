import * as Location from 'expo-location';

export const locationService = {
  getForegroundPermission: () => Location.getForegroundPermissionsAsync(),
  requestForegroundPermission: () => Location.requestForegroundPermissionsAsync(),
  getCurrentPosition: () =>
    Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
      mayShowUserSettingsDialog: true,
    }),
};

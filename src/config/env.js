const readPublicValue = (value, fallback = '') => {
  return typeof value === 'string' ? value.trim() : fallback;
};

export const env = Object.freeze({
  appEnv: readPublicValue(process.env.EXPO_PUBLIC_APP_ENV, 'development'),
  mapboxAccessToken: readPublicValue(process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN),
  weatherApiUrl: readPublicValue(process.env.EXPO_PUBLIC_WEATHER_API_URL),
  firebaseProjectId: readPublicValue(process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID),
});

export const isSeedMode = !env.firebaseProjectId;

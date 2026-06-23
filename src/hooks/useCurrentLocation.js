import { useState } from 'react';

import { crashReportingService } from '../services/analytics/crashReportingService';
import { locationService } from '../services/location/locationService';

export function useCurrentLocation() {
  const [state, setState] = useState({ location: null, error: null, isLoading: false });

  const locate = async () => {
    setState((current) => ({ ...current, error: null, isLoading: true }));
    try {
      let permission = await locationService.getForegroundPermission();
      if (!permission.granted) permission = await locationService.requestForegroundPermission();
      if (!permission.granted) {
        setState({ location: null, error: 'permission-denied', isLoading: false });
        return null;
      }
      const location = await locationService.getCurrentPosition();
      setState({ location, error: null, isLoading: false });
      return location;
    } catch (error) {
      crashReportingService.recordError(error, { feature: 'foreground-location' });
      setState({ location: null, error: 'unavailable', isLoading: false });
      return null;
    }
  };

  return { ...state, locate };
}

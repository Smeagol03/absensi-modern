export interface Location {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp: number;
}

export interface Geofence {
  id: string;
  name: string;
  center: {
    latitude: number;
    longitude: number;
  };
  radius: number; // meters
  tenantId: string;
  isActive: boolean;
}

export interface LocationResult {
  isWithinGeofence: boolean;
  distance?: number;
  error?: string;
}

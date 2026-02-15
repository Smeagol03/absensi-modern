import type { Geofence, Location, LocationResult } from './model';
import { calculateDistance } from '@/shared/lib/utils';

export class LocationService {
  static getCurrentPosition(): Promise<GeolocationPosition> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => resolve(position),
        (error) => {
          reject(new Error(`Geolocation error: ${error.message}`));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    });
  }

  static checkGeofence(
    currentLocation: Location,
    geofence: Geofence
  ): LocationResult {
    const distance = calculateDistance(
      currentLocation.latitude,
      currentLocation.longitude,
      geofence.center.latitude,
      geofence.center.longitude
    );

    if (distance * 1000 <= geofence.radius) {
      return {
        isWithinGeofence: true,
        distance: distance * 1000,
      };
    }

    return {
      isWithinGeofence: false,
      distance: distance * 1000,
    };
  }

  static formatCoordinates(latitude: number, longitude: number): string {
    return `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
  }

  static isWithinLocationLimit(
    latitude: number,
    longitude: number,
    maxLat: number,
    minLat: number,
    maxLon: number,
    minLon: number
  ): boolean {
    return (
      latitude >= minLat &&
      latitude <= maxLat &&
      longitude >= minLon &&
      longitude <= maxLon
    );
  }
}

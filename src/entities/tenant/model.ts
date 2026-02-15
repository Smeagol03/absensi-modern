export interface Tenant {
  $id: string;
  name: string;
  domain: string;
  settings: TenantSettings;
  createdAt: string;
  updatedAt: string;
}

export interface TenantSettings {
  workingHours: {
    start: string; // HH:mm format (e.g., "08:00")
    end: string;
  };
  gracePeriod: number; // minutes
  allowLateArrival: boolean;
  requireLocation: boolean;
  locationBoundary?: {
    latitude: number;
    longitude: number;
    radius: number; // meters
  };
}

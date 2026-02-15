import { z } from 'zod';
import { Tenant, TenantSettings } from './model';

export const tenantSettingsSchema = z.object({
  workingHours: z.object({
    start: z.string().regex(/^\d{2}:\d{2}$/),
    end: z.string().regex(/^\d{2}:\d{2}$/),
  }),
  gracePeriod: z.number().min(0),
  allowLateArrival: z.boolean(),
  requireLocation: z.boolean(),
  locationBoundary: z.object({
    latitude: z.number(),
    longitude: z.number(),
    radius: z.number(),
  }).optional(),
});

export const tenantSchema = z.object({
  $id: z.string(),
  name: z.string().min(2),
  domain: z.string().url(),
  settings: tenantSettingsSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
});

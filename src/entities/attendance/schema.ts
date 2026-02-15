import { z } from 'zod';
import { Attendance, AttendanceStatus } from './model';

export const attendanceLocationSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});

export const attendanceSchema = z.object({
  $id: z.string(),
  userId: z.string(),
  tenantId: z.string(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  checkInTime: z.string(),
  checkOutTime: z.string().optional(),
  location: attendanceLocationSchema,
  photoId: z.string().optional(),
  status: z.enum(['on-time', 'late', 'absent', 'on-leave']),
  notes: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const checkInSchema = z.object({
  location: attendanceLocationSchema,
  photo: z.any().optional(),
  notes: z.string().optional(),
});

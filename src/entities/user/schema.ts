import { z } from 'zod';
import { User, UserRole } from './model';

export const userSchema = z.object({
  $id: z.string(),
  email: z.string().email(),
  name: z.string().min(2),
  role: z.enum(['admin', 'manager', 'employee']),
  tenantId: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const loginCredentialsSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginCredentials = z.infer<typeof loginCredentialsSchema>;

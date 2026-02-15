export interface User {
  $id: string;
  email: string;
  name: string;
  role: UserRole;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
}

export type UserRole = 'admin' | 'manager' | 'employee';

export interface UserPreferences {
  role?: UserRole;
  tenantId?: string;
}

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AuthService, type User } from '@/app/services/auth.service';
import type { UserRole } from './model';

export function useCurrentUser() {
  const { data: user, isLoading, error, refetch } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => AuthService.getCurrentUser().then((res) => res.data!),
    retry: false,
  });

  return {
    user,
    isLoading,
    error,
    refetch,
  };
}

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { user, isLoading } = useCurrentUser();

  useEffect(() => {
    setIsAuthenticated(!!user);
  }, [user]);

  const logout = async () => {
    await AuthService.logout();
    setIsAuthenticated(false);
  };

  return {
    isAuthenticated,
    user,
    isLoading,
    logout,
  };
}

export function usePermissions() {
  const { user } = useCurrentUser();
  const role: UserRole = user?.role || 'employee';

  return {
    isAdmin: role === 'admin',
    isManager: role === 'manager' || role === 'admin',
    isEmployee: role === 'employee',
    role,
  };
}

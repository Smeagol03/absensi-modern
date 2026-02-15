import { createBrowserRouter, Navigate } from 'react-router-dom';
import { LoginPage } from '../pages/login/LoginPage';
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { AttendancePage } from '../pages/attendance/AttendancePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/dashboard',
    element: <DashboardPage />,
  },
  {
    path: '/attendance',
    element: <AttendancePage />,
  },
  // Fallback to dashboard
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
]);

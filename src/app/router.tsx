import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { AuthPage } from '@/pages/AuthPage';
import { BootstrapPage } from '@/pages/BootstrapPage';
import { HouseholdCreatePage } from '@/pages/HouseholdCreatePage';
import { ProfilesPage } from '@/pages/ProfilesPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { InventoryPage } from '@/pages/InventoryPage';
import { ShoppingPage } from '@/pages/ShoppingPage';

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/bootstrap" replace /> },
  { path: '/auth', element: <AuthPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      { path: '/bootstrap', element: <BootstrapPage /> },
      { path: '/household/create', element: <HouseholdCreatePage /> },
      { path: '/profiles', element: <ProfilesPage /> },
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/inventory', element: <InventoryPage /> },
      { path: '/shopping', element: <ShoppingPage /> },
    ],
  },
  { path: '*', element: <Navigate to="/bootstrap" replace /> },
]);

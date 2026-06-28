import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { FullPageLoader } from '../components/ui/Loader';
import DashboardLayout from '../layouts/DashboardLayout';
import AuthLayout from '../layouts/AuthLayout';
import ProtectedRoute from './ProtectedRoute';
import GuestRoute from './GuestRoute';

const LoginPage = lazy(() => import('../pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage'));
const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage'));
const PantryPage = lazy(() => import('../pages/pantry/PantryPage'));
const AddItemPage = lazy(() => import('../pages/pantry/AddItemPage'));
const EditItemPage = lazy(() => import('../pages/pantry/EditItemPage'));
const AnalyticsPage = lazy(() => import('../pages/analytics/AnalyticsPage'));
const ProfilePage = lazy(() => import('../pages/profile/ProfilePage'));
const NotFoundPage = lazy(() => import('../pages/error/NotFoundPage'));

function SuspenseWrapper({ children }) {
  return <Suspense fallback={<FullPageLoader />}>{children}</Suspense>;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Guest routes */}
      <Route
        element={
          <GuestRoute>
            <AuthLayout />
          </GuestRoute>
        }
      >
        <Route
          path="/login"
          element={<SuspenseWrapper><LoginPage /></SuspenseWrapper>}
        />
        <Route
          path="/register"
          element={<SuspenseWrapper><RegisterPage /></SuspenseWrapper>}
        />
      </Route>

      {/* Protected routes */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route
          path="/dashboard"
          element={<SuspenseWrapper><DashboardPage /></SuspenseWrapper>}
        />
        <Route
          path="/items"
          element={<SuspenseWrapper><PantryPage /></SuspenseWrapper>}
        />
        <Route
          path="/items/new"
          element={<SuspenseWrapper><AddItemPage /></SuspenseWrapper>}
        />
        <Route
          path="/items/:id/edit"
          element={<SuspenseWrapper><EditItemPage /></SuspenseWrapper>}
        />
        <Route
          path="/analytics"
          element={<SuspenseWrapper><AnalyticsPage /></SuspenseWrapper>}
        />
        <Route
          path="/profile"
          element={<SuspenseWrapper><ProfilePage /></SuspenseWrapper>}
        />
      </Route>

      {/* Redirects */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/404" element={<SuspenseWrapper><NotFoundPage /></SuspenseWrapper>} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}

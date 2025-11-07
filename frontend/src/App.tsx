import { Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AppLayout from './components/layout/AppLayout';
import HomePage from './pages/HomePage';
import RegisterPage from './pages/auth/RegisterPage';
import ConfirmEmailPage from './pages/auth/ConfirmEmailPage';
import LoginPage from './pages/auth/LoginPage';
import TenantSpacesPage from './pages/tenants/TenantSpacesPage';
import SpaceDetailPage from './pages/spaces/SpaceDetailPage';
import MyBookingsPage from './pages/bookings/MyBookingsPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProtectedRoute from './components/routing/ProtectedRoute';
import AdminRoute from './components/routing/AdminRoute';

const App = () => {
  return (
    <>
      <AppLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/confirm-email" element={<ConfirmEmailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/tenants/:slug/spaces" element={<TenantSpacesPage />} />
          <Route path="/tenants/:slug/spaces/:spaceId" element={<SpaceDetailPage />} />
          <Route
            path="/bookings"
            element={
              <ProtectedRoute>
                <MyBookingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/*"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppLayout>
      <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
    </>
  );
};

export default App;


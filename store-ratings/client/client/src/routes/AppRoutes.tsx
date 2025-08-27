
import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, RequireAuth, RequireRole } from '../contexts/AuthContext';

const Login = lazy(() => import('../screens/auth/Login'));
const Signup = lazy(() => import('../screens/auth/Signup'));
const ChangePassword = lazy(() => import('../screens/auth/ChangePassword'));
const Stores = lazy(() => import('../screens/normal/Stores'));
const OwnerDashboard = lazy(() => import('../screens/owner/OwnerDashboard'));
const AdminDashboard = lazy(() => import('../screens/admin/AdminDashboard'));
const AdminUsers = lazy(() => import('../screens/admin/AdminUsers'));
const AdminUserDetail = lazy(() => import('../screens/admin/AdminUserDetail'));
const AdminStores = lazy(() => import('../screens/admin/AdminStores'));
const AdminCreateStore = lazy(() => import('../screens/admin/AdminCreateStore'));
const AdminCreateUser = lazy(() => import('../screens/admin/AdminCreateUser'));

const client = new QueryClient();

function LoadingSpinner() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <QueryClientProvider client={client}>
      <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/change-password" element={<RequireAuth><ChangePassword /></RequireAuth>} />

              <Route path="/stores" element={<RequireAuth><Stores /></RequireAuth>} />
              <Route path="/owner" element={<RequireRole roles={['STORE_OWNER']}> <OwnerDashboard /> </RequireRole>} />

              <Route path="/admin" element={<RequireRole roles={['ADMIN']}> <AdminDashboard /> </RequireRole>} />
              <Route path="/admin/users" element={<RequireRole roles={['ADMIN']}> <AdminUsers /> </RequireRole>} />
              <Route path="/admin/users/:id" element={<RequireRole roles={['ADMIN']}> <AdminUserDetail /> </RequireRole>} />
              <Route path="/admin/users/create" element={<RequireRole roles={['ADMIN']}> <AdminCreateUser /> </RequireRole>} />
              <Route path="/admin/stores" element={<RequireRole roles={['ADMIN']}> <AdminStores /> </RequireRole>} />
              <Route path="/admin/stores/create" element={<RequireRole roles={['ADMIN']}> <AdminCreateStore /> </RequireRole>} />

              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}



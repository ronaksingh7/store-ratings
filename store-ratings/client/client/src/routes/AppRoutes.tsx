import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, RequireAuth, RequireRole } from '../contexts/AuthContext';
import Login from '../screens/auth/Login';
import Signup from '../screens/auth/Signup';
import ChangePassword from '../screens/auth/ChangePassword';
import Stores from '../screens/normal/Stores';
import OwnerDashboard from '../screens/owner/OwnerDashboard';
import AdminDashboard from '../screens/admin/AdminDashboard';
import AdminUsers from '../screens/admin/AdminUsers';
import AdminUserDetail from '../screens/admin/AdminUserDetail';
import AdminStores from '../screens/admin/AdminStores';
import AdminCreateStore from '../screens/admin/AdminCreateStore';
import AdminCreateUser from '../screens/admin/AdminCreateUser';

const client = new QueryClient();

export default function AppRoutes() {
  return (
    <QueryClientProvider client={client}>
      <AuthProvider>
        <BrowserRouter>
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
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}




import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import React, { useCallback } from 'react';

const Navbar = React.memo(function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const onLogout = useCallback(async () => {
    await logout();
    nav('/login');
  }, [logout, nav]);

  return (
    <header className="sticky top-0 z-10 backdrop-blur bg-gray-900/70 border-b border-white/10">
      <nav className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-4">
  <Link to="/stores" className="font-extrabold text-2xl md:text-3xl tracking-tight text-emerald-400 drop-shadow-lg hover:text-emerald-300 transition-colors" style={{fontFamily: 'Montserrat, sans-serif'}}>StoreMaster</Link>
        <div className="hidden sm:flex items-center gap-3 text-sm text-gray-300">
          <Link className="hover:text-white" to="/stores">Stores</Link>
          {user?.role === 'STORE_OWNER' && <Link className="hover:text-white" to="/owner">Owner</Link>}
          {user?.role === 'ADMIN' && (
            <>
              <Link className="hover:text-white" to="/admin">Dashboard</Link>
              <Link className="hover:text-white" to="/admin/users">Users</Link>
              <Link className="hover:text-white" to="/admin/stores">Manage Stores</Link>
            </>
          )}
        </div>
        <div className="ml-auto flex items-center gap-3">
          <Link className="text-sm text-gray-300 hover:text-white" to="/change-password">Change Password</Link>
          {user ? (
            <button onClick={onLogout} className="px-3 py-1.5 rounded-md text-sm bg-emerald-500 text-gray-900 font-semibold shadow hover:brightness-110">Logout</button>
          ) : (
            <Link className="px-3 py-1.5 rounded-md text-sm bg-emerald-500 text-gray-900 font-semibold shadow hover:brightness-110" to="/login">Login</Link>
          )}
        </div>
      </nav>
    </header>
  );
});

export default Navbar;



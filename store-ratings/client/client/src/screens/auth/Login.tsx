import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await login(email, password);
      if (res.role === 'ADMIN') nav('/admin');
      else if (res.role === 'STORE_OWNER') nav('/owner');
      else nav('/stores');
    } catch (err: any) {
      setError(err?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-gray-900/60 border border-white/10 backdrop-blur rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Login</h2>
        <form onSubmit={onSubmit} className="space-y-3">
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Email</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-primary/50" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Password</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-primary/50" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            disabled={loading}
            type="submit"
            className="w-full px-3 py-2 rounded-md bg-emerald-500 text-gray-900 font-semibold shadow ring-1 ring-emerald-500/30 hover:bg-emerald-400 disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="mt-3 text-sm text-gray-300">New here? <Link className="text-white" to="/signup">Create an account</Link></p>
      </div>
    </div>
  );
}



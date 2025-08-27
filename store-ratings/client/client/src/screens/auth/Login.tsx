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
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-gray-950 to-emerald-900 overflow-hidden relative">
      {/* Animated background shapes */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none select-none z-0">
        <div className="absolute animate-pulse bg-emerald-500/10 rounded-full blur-2xl" style={{width: 220, height: 220, top: -60, left: -60}} />
        <div className="absolute animate-pulse bg-emerald-400/10 rounded-full blur-2xl" style={{width: 160, height: 160, bottom: -40, right: -40}} />
        <div className="absolute animate-spin-slow bg-emerald-700/10 rounded-full blur-3xl" style={{width: 120, height: 120, top: '40%', left: '60%'}} />
      </div>
      {/* Brand logo/title */}
      <div className="z-10 flex flex-col items-center mb-6 mt-4">
        <svg width="48" height="48" fill="none" viewBox="0 0 24 24" className="mb-2"><circle cx="12" cy="12" r="10" fill="#10b981" opacity="0.15"/><path d="M7 13l3 3 7-7" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <span className="text-3xl font-extrabold text-emerald-400 tracking-tight drop-shadow-lg" style={{fontFamily: 'Montserrat, sans-serif'}}>StoreMaster</span>
      </div>
      <div className="w-full max-w-sm bg-gray-900/80 border border-emerald-500/20 shadow-2xl backdrop-blur rounded-2xl p-8 z-10 animate-fade-in-up">
        <h2 className="text-xl font-bold text-white mb-4 text-center">Login to your account</h2>
        <form onSubmit={onSubmit} className="space-y-3">
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Email</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Password</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            disabled={loading}
            type="submit"
            className="w-full px-3 py-2 rounded-md bg-emerald-500 text-gray-900 font-semibold shadow ring-1 ring-emerald-500/30 hover:bg-emerald-400 disabled:opacity-60 transition-all duration-200"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="mt-3 text-sm text-gray-300 text-center">New here? <Link className="text-emerald-400 hover:underline" to="/signup">Create an account</Link></p>
      </div>
    </div>
  );
}



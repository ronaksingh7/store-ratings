import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await signup({ name, email, address, password });
      setSuccess('Account created. Please login.');
      setTimeout(() => nav('/login'), 800);
    } catch (err: any) {
      setError(err?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-gray-900/60 border border-white/10 backdrop-blur rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Sign up</h2>
        <form onSubmit={onSubmit} className="grid gap-3">
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Name (20-60)</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" value={name} onChange={(e) => setName(e.target.value)} minLength={20} maxLength={60} required />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Email</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Address (max 400)</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" value={address} onChange={(e) => setAddress(e.target.value)} maxLength={400} />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Password</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <p className="text-xs text-gray-400">8-16 chars, 1 uppercase, 1 special</p>
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          {success && <p className="text-sm text-green-400">{success}</p>}
          <button disabled={loading} type="submit" className="w-full px-3 py-2 rounded-md bg-emerald-500 text-gray-900 font-semibold shadow ring-1 ring-emerald-500/30 hover:bg-emerald-400 disabled:opacity-60">{loading ? 'Creating...' : 'Create account'}</button>
        </form>
        <p className="mt-3 text-sm text-gray-300">Already have an account? <Link className="text-white" to="/login">Login</Link></p>
      </div>
    </div>
  );
}



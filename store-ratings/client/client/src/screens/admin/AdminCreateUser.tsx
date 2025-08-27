import { useState } from 'react';
import Navbar from '../../components/Navbar';
import HeroBanner from '../../components/HeroBanner';
import { createUser } from '../../api/admin';
import { useNavigate } from 'react-router-dom';

export default function AdminCreateUser() {
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'ADMIN' | 'NORMAL' | 'STORE_OWNER'>('STORE_OWNER');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await createUser({ name, email, address, password, role });
      nav('/admin/users');
    } catch (err: any) {
      setError(err?.message || 'Failed to create user');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <Navbar />
  <HeroBanner />
  <div className="max-w-2xl mx-auto p-4">
        <h2 className="text-xl font-semibold mb-3">Create User</h2>
        <form onSubmit={onSubmit} className="grid gap-3 bg-gray-900/60 border border-white/10 rounded-xl p-6">
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Name (20-60)</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" value={name} onChange={(e) => setName(e.target.value)} minLength={20} maxLength={60} required />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Email</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Address</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" value={address} onChange={(e) => setAddress(e.target.value)} maxLength={400} />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Password</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <p className="text-xs text-gray-400">8-16 chars, 1 uppercase, 1 special</p>
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Role</label>
            <select className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" value={role} onChange={(e) => setRole(e.target.value as any)}>
              <option value="STORE_OWNER">STORE_OWNER</option>
              <option value="NORMAL">NORMAL</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <div className="flex gap-2">
            <button disabled={loading} className="px-4 py-2 rounded-md bg-emerald-500 text-gray-900 font-semibold shadow ring-1 ring-emerald-500/30 hover:bg-emerald-400 disabled:opacity-60" type="submit">{loading ? 'Creating...' : 'Create user'}</button>
            <button type="button" onClick={() => nav(-1)} className="px-4 py-2 rounded-md border border-white/10">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}



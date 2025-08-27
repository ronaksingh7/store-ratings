import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import HeroBanner from '../../components/HeroBanner';
import { createStore, listUsers } from '../../api/admin';
import { useNavigate } from 'react-router-dom';

export default function AdminCreateStore() {
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [ownerId, setOwnerId] = useState<string>('');
  const [owners, setOwners] = useState<{ id: string; name: string; email: string }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await listUsers({ role: 'STORE_OWNER', limit: 100, page: 1 });
        setOwners(res.users.map(u => ({ id: u.id, name: u.name, email: u.email })));
      } catch (e) {
        // ignore
      }
    })();
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await createStore({ name, email, address, ownerId: ownerId || undefined });
      nav('/admin/stores');
    } catch (err: any) {
      setError(err?.message || 'Failed to create store');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <Navbar />
  <HeroBanner />
  <div className="max-w-2xl mx-auto p-4">
        <h2 className="text-xl font-semibold mb-3">Create Store</h2>
        <form onSubmit={onSubmit} className="grid gap-3 bg-gray-900/60 border border-white/10 rounded-xl p-6">
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Name</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Email</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Address</label>
            <input className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-300">Owner (optional)</label>
            <select className="w-full px-3 py-2 rounded-md border border-white/10 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50" value={ownerId} onChange={(e) => setOwnerId(e.target.value)}>
              <option value="">Unassigned</option>
              {owners.map(o => <option key={o.id} value={o.id}>{o.name} ({o.email})</option>)}
            </select>
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <div className="flex gap-2">
            <button disabled={loading} className="px-4 py-2 rounded-md bg-emerald-500 text-gray-900 font-semibold shadow ring-1 ring-emerald-500/30 hover:bg-emerald-400 disabled:opacity-60" type="submit">{loading ? 'Creating...' : 'Create store'}</button>
            <button type="button" onClick={() => nav(-1)} className="px-4 py-2 rounded-md border border-white/10">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}



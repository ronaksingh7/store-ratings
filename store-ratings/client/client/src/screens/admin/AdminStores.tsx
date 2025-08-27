import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Navbar from '../../components/Navbar';
import HeroBanner from '../../components/HeroBanner';
import type { AdminStoresResponse } from '../../api/admin';
import { listStoresAdmin } from '../../api/admin';
import Pagination from '../../components/Pagination';

export default function AdminStores() {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'email' | 'createdAt'>('createdAt');
  const [order, setOrder] = useState<'asc' | 'desc'>('desc');

  const qk = useMemo(() => ['admin-stores', { page, limit, search, sortBy, order }], [page, limit, search, sortBy, order]);
  const { data, isLoading, isError } = useQuery<AdminStoresResponse>({
    queryKey: qk,
    queryFn: () => listStoresAdmin({ page, limit, search: search || undefined, sortBy, order }),
  // keepPreviousData: true, // Removed to fix type errors
  });

  function toggle(field: 'name' | 'email' | 'createdAt') {
    if (sortBy === field) setOrder(order === 'asc' ? 'desc' : 'asc');
    else { setSortBy(field); setOrder('asc'); }
  }

  return (
    <div>
      <Navbar />
  <HeroBanner />
  <div className="max-w-6xl mx-auto p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold">Stores</h2>
          <a href="/admin/stores/create" className="px-3 py-2 rounded-md bg-emerald-500 text-gray-900 font-semibold shadow ring-1 ring-emerald-500/30 hover:bg-emerald-400">Create Store</a>
        </div>
        <div className="flex gap-2 mb-3">
          <input className="px-3 py-2 rounded-md border bg-gray-900/60 border-white/10" placeholder="Search name/email" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        </div>
        <div className="overflow-hidden rounded-xl border border-white/10 bg-gray-900/60 backdrop-blur">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-gray-300">
              <tr>
                <th className="text-left px-4 py-3 cursor-pointer" onClick={() => toggle('name')}>Name {sortBy === 'name' ? (order === 'asc' ? '▲' : '▼') : ''}</th>
                <th className="text-left px-4 py-3">Email</th>
                <th className="text-left px-4 py-3">Address</th>
                <th className="text-left px-4 py-3">Owner</th>
                <th className="text-left px-4 py-3">Avg Rating</th>
                <th className="text-left px-4 py-3 cursor-pointer" onClick={() => toggle('createdAt')}>Created {sortBy === 'createdAt' ? (order === 'asc' ? '▲' : '▼') : ''}</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && <tr><td className="px-4 py-6" colSpan={6}>Loading...</td></tr>}
              {isError && <tr><td className="px-4 py-6 text-red-400" colSpan={6}>Failed to load</td></tr>}
              {data?.stores?.length ? data.stores.map((s) => (
                <tr key={s.id} className="border-t border-white/10 transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg hover:bg-emerald-900/10">
                  <td className="px-4 py-3 font-medium">{s.name}</td>
                  <td className="px-4 py-3">{s.email}</td>
                  <td className="px-4 py-3">{s.address}</td>
                  <td className="px-4 py-3">{s.owner ? `${s.owner.name} (${s.owner.email})` : '—'}</td>
                  <td className="px-4 py-3">{s.avgRating}</td>
                  <td className="px-4 py-3">{new Date(s.createdAt).toLocaleString()}</td>
                </tr>
              )) : (!isLoading && <tr><td className="px-4 py-6" colSpan={6}>No stores found</td></tr>)}
            </tbody>
          </table>
        </div>
        <div className="mt-3">
          <Pagination page={data?.page || 1} limit={data?.limit || limit} total={data?.total || 0} onChange={setPage} />
        </div>
      </div>
    </div>
  );
}



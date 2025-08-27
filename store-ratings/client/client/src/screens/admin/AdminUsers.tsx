import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Navbar from '../../components/Navbar';
import HeroBanner from '../../components/HeroBanner';
import type { AdminUsersResponse } from '../../api/admin';
import { listUsers } from '../../api/admin';
import { Link } from 'react-router-dom';
import Pagination from '../../components/Pagination';

export default function AdminUsers() {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState<string>('');
  const [sortBy, setSortBy] = useState<'name' | 'email' | 'role' | 'createdAt'>('createdAt');
  const [order, setOrder] = useState<'asc' | 'desc'>('desc');

  const qk = useMemo(() => ['admin-users', { page, limit, search, role, sortBy, order }], [page, limit, search, role, sortBy, order]);
  const { data, isLoading, isError } = useQuery<AdminUsersResponse>({
    queryKey: qk,
    queryFn: () => listUsers({ page, limit, search: search || undefined, role: (role as any) || undefined, sortBy, order })
  });

  function toggle(field: 'name' | 'email' | 'role' | 'createdAt') {
    if (sortBy === field) setOrder(order === 'asc' ? 'desc' : 'asc');
    else { setSortBy(field); setOrder('asc'); }
  }

  return (
    <div>
      <Navbar />
  <HeroBanner />
  <div className="max-w-6xl mx-auto p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold">Users</h2>
          <Link to="/admin/users/create" className="px-3 py-2 rounded-md bg-emerald-500 text-gray-900 font-semibold shadow ring-1 ring-emerald-500/30 hover:bg-emerald-400">Create User</Link>
        </div>
        <div className="flex gap-2 mb-3">
          <input className="px-3 py-2 rounded-md border bg-gray-900/60 border-white/10" placeholder="Search name/email/address" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          <select className="px-3 py-2 rounded-md border bg-gray-900/60 border-white/10" value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }}>
            <option value="">All roles</option>
            <option value="ADMIN">ADMIN</option>
            <option value="NORMAL">NORMAL</option>
            <option value="STORE_OWNER">STORE_OWNER</option>
          </select>
        </div>
        <div className="overflow-hidden rounded-xl border border-white/10 bg-gray-900/60 backdrop-blur">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-gray-300">
              <tr>
                <th className="text-left px-4 py-3 cursor-pointer" onClick={() => toggle('name')}>Name {sortBy === 'name' ? (order === 'asc' ? '▲' : '▼') : ''}</th>
                <th className="text-left px-4 py-3 cursor-pointer" onClick={() => toggle('email')}>Email {sortBy === 'email' ? (order === 'asc' ? '▲' : '▼') : ''}</th>
                <th className="text-left px-4 py-3">Address</th>
                <th className="text-left px-4 py-3 cursor-pointer" onClick={() => toggle('role')}>Role {sortBy === 'role' ? (order === 'asc' ? '▲' : '▼') : ''}</th>
                <th className="text-left px-4 py-3 cursor-pointer" onClick={() => toggle('createdAt')}>Created {sortBy === 'createdAt' ? (order === 'asc' ? '▲' : '▼') : ''}</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && <tr><td className="px-4 py-6" colSpan={5}>Loading...</td></tr>}
              {isError && <tr><td className="px-4 py-6 text-red-400" colSpan={5}>Failed to load</td></tr>}
              {data?.users?.length ? data.users.map((u) => (
                <tr key={u.id} className="border-t border-white/10 transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg hover:bg-emerald-900/10">
                  <td className="px-4 py-3"><Link className="text-primary" to={`/admin/users/${u.id}`}>{u.name}</Link></td>
                  <td className="px-4 py-3">{u.email}</td>
                  <td className="px-4 py-3">{u.address}</td>
                  <td className="px-4 py-3">{u.role}</td>
                  <td className="px-4 py-3">{new Date(u.createdAt).toLocaleString()}</td>
                </tr>
              )) : (!isLoading && <tr><td className="px-4 py-6" colSpan={5}>No users found</td></tr>)}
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



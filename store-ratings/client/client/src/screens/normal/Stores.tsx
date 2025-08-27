import { useMemo, useState } from 'react';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { listStores, rateStore } from '../../api/stores';
import type { PaginatedStores } from '../../api/stores';

import Navbar from '../../components/Navbar';
import HeroBanner from '../../components/HeroBanner';
import Pagination from '../../components/Pagination';
import StarRating from '../../components/StarRating';

export default function Stores() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [searchName, setSearchName] = useState('');
  const [searchAddress, setSearchAddress] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'address' | 'createdAt'>('name');
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');

  const queryKey = useMemo(() => ['stores', { page, limit, searchName, searchAddress, sortBy, order }], [page, limit, searchName, searchAddress, sortBy, order]);

  const { data, isLoading, isError } = useQuery<PaginatedStores>({
    queryKey,
    queryFn: () => listStores({ page, limit, searchName, searchAddress, sortBy, order }),
  });

  const mutation = useMutation({
    mutationFn: ({ id, score }: { id: string; score: number }) => rateStore(id, score),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['stores'] });
    },
  });

  function toggleSort(field: 'name' | 'address' | 'createdAt') {
    if (sortBy === field) setOrder(order === 'asc' ? 'desc' : 'asc');
    else { setSortBy(field); setOrder('asc'); }
  }

  return (
    <div>
      <Navbar />
      <HeroBanner />
      <div className="max-w-6xl mx-auto p-4">
        <div className="flex items-end justify-between gap-3 mb-3">
          <h2 className="text-xl font-semibold">Stores</h2>
          <div className="flex gap-2">
            <input className="px-3 py-2 rounded-md border border-white/10 bg-gray-900/60 text-white placeholder:text-gray-400" placeholder="Search name" value={searchName} onChange={(e) => { setSearchName(e.target.value); setPage(1); }} />
            <input className="px-3 py-2 rounded-md border border-white/10 bg-gray-900/60 text-white placeholder:text-gray-400" placeholder="Search address" value={searchAddress} onChange={(e) => { setSearchAddress(e.target.value); setPage(1); }} />
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border border-white/10 bg-gray-900/60 backdrop-blur">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-gray-300">
              <tr>
                <th className="text-left px-4 py-3 cursor-pointer" onClick={() => toggleSort('name')}>Name {sortBy === 'name' ? (order === 'asc' ? '▲' : '▼') : ''}</th>
                <th className="text-left px-4 py-3 cursor-pointer" onClick={() => toggleSort('address')}>Address {sortBy === 'address' ? (order === 'asc' ? '▲' : '▼') : ''}</th>
                <th className="text-left px-4 py-3">Overall Rating</th>
                <th className="text-left px-4 py-3">Your Rating</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr><td className="px-4 py-6" colSpan={4}>Loading...</td></tr>
              )}
              {isError && (
                <tr><td className="px-4 py-6 text-red-600" colSpan={4}>Failed to load</td></tr>
              )}
              {data?.data?.length ? data.data.map((s) => (
                <tr key={s.id} className="border-t border-white/10 transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg hover:bg-emerald-900/10">
                  <td className="px-4 py-3 font-medium">{s.name}</td>
                  <td className="px-4 py-3">{s.address}</td>
                  <td className="px-4 py-3">{s.overallRating}</td>
                  <td className="px-4 py-3">
                    <StarRating value={s.userRating} onChange={(val) => mutation.mutate({ id: s.id, score: val })} />
                  </td>
                </tr>
              )) : (!isLoading && <tr><td className="px-4 py-6" colSpan={4}>No stores found</td></tr>)}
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



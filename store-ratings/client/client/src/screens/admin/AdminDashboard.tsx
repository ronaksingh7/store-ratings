import { useQuery } from '@tanstack/react-query';
import Navbar from '../../components/Navbar';
import HeroBanner from '../../components/HeroBanner';
import { getMetrics } from '../../api/admin';

export default function AdminDashboard() {
  const { data, isLoading, isError } = useQuery({ queryKey: ['metrics'], queryFn: getMetrics });

  return (
    <div>
      <Navbar />
  <HeroBanner />
  <div className="max-w-6xl mx-auto p-4">
        <h2 className="text-xl font-semibold mb-3">Admin Dashboard</h2>
        {isLoading && <p>Loading...</p>}
        {isError && <p className="text-red-400">Failed to load</p>}
        {data && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-white/10 bg-gray-900/60 p-4">
              <div className="text-sm text-gray-400">Users</div>
              <div className="text-2xl font-semibold">{data.users}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-gray-900/60 p-4">
              <div className="text-sm text-gray-400">Stores</div>
              <div className="text-2xl font-semibold">{data.stores}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-gray-900/60 p-4">
              <div className="text-sm text-gray-400">Ratings</div>
              <div className="text-2xl font-semibold">{data.ratings}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}



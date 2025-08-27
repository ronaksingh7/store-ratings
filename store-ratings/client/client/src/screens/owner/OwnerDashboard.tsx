import { useQuery } from '@tanstack/react-query';
import Navbar from '../../components/Navbar';
import HeroBanner from '../../components/HeroBanner';
import { api } from '../../api/client';

interface OwnerRatingsResponse {
  storeName: string;
  averageRating: number;
  ratings: { userName: string; userEmail: string; score: number; date: string; }[];
}

export default function OwnerDashboard() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['ownerRatings'],
    queryFn: () => api<OwnerRatingsResponse>('/owner/ratings'),
  });

  return (
    <div>
      <Navbar />
  <HeroBanner />
  <div className="max-w-5xl mx-auto p-4">
        <h2 className="text-xl font-semibold mb-3">Owner Dashboard</h2>
        {isLoading && <p>Loading...</p>}
        {isError && <p className="text-red-400">Failed to load</p>}
        {data && (
          <>
            <div className="grid gap-3 mb-3">
              <div className="flex items-center gap-3">
                <span className="text-gray-300">Store:</span>
                <span className="font-medium">{data.storeName}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-300">Average Rating:</span>
                <span className="font-medium text-primary">{data.averageRating}</span>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-gray-900/60 backdrop-blur">
              <table className="w-full text-sm">
                <thead className="bg-white/5 text-gray-300">
                  <tr>
                    <th className="text-left px-4 py-3">User Name</th>
                    <th className="text-left px-4 py-3">User Email</th>
                    <th className="text-left px-4 py-3">Score</th>
                    <th className="text-left px-4 py-3">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {data.ratings.map((r, i) => (
                    <tr key={i} className="border-t border-white/10">
                      <td className="px-4 py-3">{r.userName}</td>
                      <td className="px-4 py-3">{r.userEmail}</td>
                      <td className="px-4 py-3">{r.score}</td>
                      <td className="px-4 py-3">{new Date(r.date).toLocaleString()}</td>
                    </tr>
                  ))}
                  {!data.ratings.length && (
                    <tr><td className="px-4 py-6" colSpan={4}>No ratings yet</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}



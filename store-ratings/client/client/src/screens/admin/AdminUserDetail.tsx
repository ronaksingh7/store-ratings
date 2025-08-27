import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import HeroBanner from '../../components/HeroBanner';
import { getUserDetail } from '../../api/admin';

export default function AdminUserDetail() {
  const { id } = useParams();
  const { data, isLoading, isError } = useQuery({ queryKey: ['user', id], queryFn: () => getUserDetail(id!), enabled: !!id });

  return (
    <div>
      <Navbar />
  <HeroBanner />
  <div style={{ maxWidth: 800, margin: '20px auto' }}>
        <h2>User Detail</h2>
        {isLoading && <p>Loading...</p>}
        {isError && <p style={{ color: 'red' }}>Failed to load</p>}
        {data && (
          <div style={{ display: 'grid', gap: 8 }}>
            <div><strong>Name:</strong> {data.name}</div>
            <div><strong>Email:</strong> {data.email}</div>
            <div><strong>Address:</strong> {data.address}</div>
            <div><strong>Role:</strong> {data.role}</div>
            {data.role === 'STORE_OWNER' && (
              <div><strong>Store Rating:</strong> {data.storeRating ?? 'N/A'}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}



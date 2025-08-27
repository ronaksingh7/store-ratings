import { api } from './client';

export interface StoreListItem {
  id: string;
  name: string;
  address: string | null;
  overallRating: number;
  userRating: number | null;
}

export interface PaginatedStores {
  total: number;
  page: number;
  limit: number;
  data: StoreListItem[];
}

export function listStores(params: {
  page?: number;
  limit?: number;
  sortBy?: 'name' | 'address' | 'createdAt';
  order?: 'asc' | 'desc';
  searchName?: string;
  searchAddress?: string;
} = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && String(v).length) qs.append(k, String(v));
  });
  const q = qs.toString();
  return api<PaginatedStores>(`/stores${q ? `?${q}` : ''}`);
}

export function rateStore(storeId: string, score: number) {
  return api(`/stores/${storeId}/rating`, {
    method: 'PUT',
    body: JSON.stringify({ score }),
  });
}



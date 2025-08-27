import { api } from './client';

export interface Metrics { users: number; stores: number; ratings: number; }

export interface AdminUserListItem {
  id: string;
  name: string;
  email: string;
  address: string | null;
  role: 'ADMIN' | 'NORMAL' | 'STORE_OWNER';
  createdAt: string;
  avgStoreRating: number | null;
}

export interface AdminUsersResponse {
  total: number;
  page: number;
  limit: number;
  users: AdminUserListItem[];
}

export interface AdminStoreListItem {
  id: string;
  name: string;
  email: string | null;
  address: string | null;
  createdAt: string;
  owner: { id: string; name: string; email: string } | null;
  avgRating: number;
}

export interface AdminStoresResponse {
  total: number;
  page: number;
  limit: number;
  stores: AdminStoreListItem[];
}

export function getMetrics() {
  return api<Metrics>('/admin/metrics');
}

export function listUsers(params: { page?: number; limit?: number; sortBy?: 'name' | 'email' | 'role' | 'createdAt'; order?: 'asc' | 'desc'; search?: string; role?: 'ADMIN' | 'NORMAL' | 'STORE_OWNER'; } = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && String(v).length) qs.append(k, String(v));
  });
  const q = qs.toString();
  return api<AdminUsersResponse>(`/admin/users${q ? `?${q}` : ''}`);
}

export function getUserDetail(id: string) {
  return api<any>(`/admin/users/${id}`);
}

export function createUser(data: { name: string; email: string; address?: string; password: string; role: 'ADMIN' | 'NORMAL' | 'STORE_OWNER'; }) {
  return api(`/admin/users`, { method: 'POST', body: JSON.stringify(data) });
}

export function listStoresAdmin(params: { page?: number; limit?: number; sortBy?: 'name' | 'email' | 'createdAt'; order?: 'asc' | 'desc'; search?: string; } = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && String(v).length) qs.append(k, String(v));
  });
  const q = qs.toString();
  return api<AdminStoresResponse>(`/admin/stores${q ? `?${q}` : ''}`);
}

export function createStore(data: { name: string; email?: string; address?: string; ownerId?: string; }) {
  return api(`/admin/stores`, { method: 'POST', body: JSON.stringify(data) });
}



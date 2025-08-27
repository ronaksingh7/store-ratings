import { api } from './client';

export type Role = 'ADMIN' | 'NORMAL' | 'STORE_OWNER';

export interface SessionUser {
  id: string;
  role: Role;
}

export interface LoginResponse {
  id: string;
  name: string;
  role: Role;
}

export function login(email: string, password: string) {
  return api<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function signup(data: { name: string; email: string; address?: string; password: string; }) {
  return api<{ id: string; email: string; role: Role }>('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function me() {
  return api<SessionUser>('/auth/me');
}

export function changePassword(oldPassword: string, newPassword: string) {
  return api<{ message: string }>('/auth/change-password', {
    method: 'POST',
    body: JSON.stringify({ oldPassword, newPassword }),
  });
}

export function logout() {
  return api<{ message: string }>('/auth/logout', { method: 'POST' });
}



import { request } from '../api';
import type { User } from '../auth/types';

export async function getUsers() {
  return request<User[]>('/users');
}

export async function getUser(id: string) {
  return request<User>(`/users/${id}`);
}

export async function updateUser(id: string, data: Partial<User>) {
  return request<User>(`/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteUser(id: string) {
  return request(`/users/${id}`, {
    method: 'DELETE',
  });
}
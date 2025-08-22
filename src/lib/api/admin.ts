import { request } from '../api';
import type { AdminStats, AuditLog } from '../../types/admin';

export async function getAdminStats() {
  return request<AdminStats>('/admin/stats');
}

export async function getAuditLogs() {
  return request<AuditLog[]>('/admin/audit-logs');
}

export async function updateUserRole(userId: string, role: 'admin' | 'user') {
  return request(`/admin/users/${userId}/role`, {
    method: 'PUT',
    body: JSON.stringify({ role }),
  });
}
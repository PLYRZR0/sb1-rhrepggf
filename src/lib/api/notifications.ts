import { request } from '../api';
import type { Notification } from '../../types/notifications';

export async function getNotifications() {
  return request<Notification[]>('/notifications');
}

export async function markAsRead(id: string) {
  return request(`/notifications/${id}/read`, {
    method: 'POST',
  });
}

export async function markAllAsRead() {
  return request('/notifications/read-all', {
    method: 'POST',
  });
}

export async function deleteNotification(id: string) {
  return request(`/notifications/${id}`, {
    method: 'DELETE',
  });
}
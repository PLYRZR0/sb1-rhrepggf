import { request } from '../api';
import type { Metrics } from '../../types/analytics';

export async function getMetrics(startDate: Date, endDate: Date) {
  return request<Metrics>('/analytics/metrics', {
    method: 'GET',
    body: JSON.stringify({ startDate, endDate }),
  });
}

export async function trackEvent(name: string, properties: Record<string, any> = {}) {
  return request('/analytics/events', {
    method: 'POST',
    body: JSON.stringify({ name, properties }),
  });
}

export async function trackPageView(path: string, title: string) {
  return request('/analytics/pageviews', {
    method: 'POST',
    body: JSON.stringify({ path, title }),
  });
}
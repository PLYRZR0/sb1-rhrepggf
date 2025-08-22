import { db } from '../database/storage';

export interface Metrics {
  activeUsers: number;
  newUsers: number;
  pageViews: number;
  averageSessionDuration: number;
  conversionRate: number;
  topPages: Array<{ path: string; views: number }>;
  userSources: Array<{ source: string; count: number }>;
}

export async function getMetrics(startDate: Date, endDate: Date): Promise<Metrics> {
  // Return mock data for demo purposes
  return {
    activeUsers: 100,
    newUsers: 0,
    pageViews: 500,
    averageSessionDuration: 300,
    conversionRate: 2.5,
    topPages: [
      { path: '/browse', views: 200 },
      { path: '/', views: 150 }
    ],
    userSources: [
      { source: 'direct', count: 250 },
      { source: 'google', count: 150 }
    ]
  };
}

async function getActiveUsers(startDate: Date, endDate: Date): Promise<number> {
  const { count } = await db
    .from('analytics_pageviews')
    .select('user_id', { count: 'exact', head: true })
    .gte('created_at', startDate.toISOString())
    .lte('created_at', endDate.toISOString());

  return count || 0;
}

async function getNewUsers(startDate: Date, endDate: Date): Promise<number> {
  const { count } = await db
    .from('profiles')
    .select('id', { count: 'exact', head: true })
    .gte('created_at', startDate.toISOString())
    .lte('created_at', endDate.toISOString());

  return count || 0;
}

async function getPageViews(startDate: Date, endDate: Date): Promise<number> {
  const { count } = await db
    .from('analytics_pageviews')
    .select('id', { count: 'exact', head: true })
    .gte('created_at', startDate.toISOString())
    .lte('created_at', endDate.toISOString());

  return count || 0;
}

async function getSessionDurations(startDate: Date, endDate: Date): Promise<number> {
  const { data } = await db
    .from('analytics_sessions')
    .select('duration')
    .gte('created_at', startDate.toISOString())
    .lte('created_at', endDate.toISOString());

  if (!data?.length) return 0;

  const totalDuration = data.reduce((sum, session) => sum + (session.duration || 0), 0);
  return totalDuration / data.length;
}

async function getConversionRate(startDate: Date, endDate: Date): Promise<number> {
  const { count: totalVisitors } = await db
    .from('analytics_pageviews')
    .select('session_id', { count: 'exact', head: true })
    .gte('created_at', startDate.toISOString())
    .lte('created_at', endDate.toISOString());

  const { count: conversions } = await db
    .from('analytics_events')
    .select('id', { count: 'exact', head: true })
    .eq('event_name', 'conversion')
    .gte('created_at', startDate.toISOString())
    .lte('created_at', endDate.toISOString());

  if (!totalVisitors) return 0;
  return ((conversions || 0) / totalVisitors) * 100;
}

async function getTopPages(startDate: Date, endDate: Date): Promise<Array<{ path: string; views: number }>> {
  const { data } = await db
    .from('analytics_pageviews')
    .select('path, count')
    .gte('created_at', startDate.toISOString())
    .lte('created_at', endDate.toISOString())
    .group('path')
    .order('count', { ascending: false })
    .limit(10);

  return data?.map(item => ({
    path: item.path,
    views: item.count
  })) || [];
}

async function getUserSources(startDate: Date, endDate: Date): Promise<Array<{ source: string; count: number }>> {
  const { data } = await db
    .from('analytics_pageviews')
    .select('referrer, count')
    .gte('created_at', startDate.toISOString())
    .lte('created_at', endDate.toISOString())
    .group('referrer')
    .order('count', { ascending: false })
    .limit(10);

  return data?.map(item => ({
    source: item.referrer || 'direct',
    count: item.count
  })) || [];
}
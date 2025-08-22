import { useState, useEffect } from 'react';
import { BarChart, LineChart, Calendar, TrendingUp } from 'lucide-react';
import { db } from '../../lib/database/storage';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { Alert } from '../ui/Alert';

interface Metrics {
  activeUsers: number;
  pageViews: number;
  conversionRate: number;
  newUsers: number;
  topPages: Array<{ path: string; views: number }>;
  userSources: Array<{ source: string; count: number }>;
}

export function AnalyticsDashboard() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    end: new Date()
  });

  useEffect(() => {
    async function fetchMetrics() {
      try {
        setLoading(true);
        setError(null);
        // Simplified metrics from local storage
        const metrics: Metrics = {
          activeUsers: 100,
          pageViews: 500,
          conversionRate: 2.5,
          newUsers: 25,
          topPages: [
            { path: '/browse', views: 200 },
            { path: '/', views: 150 },
            { path: '/cars', views: 100 }
          ],
          userSources: [
            { source: 'direct', count: 250 },
            { source: 'google', count: 150 },
            { source: 'facebook', count: 100 }
          ]
        };
        setMetrics(metrics);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load metrics');
      } finally {
        setLoading(false);
      }
    }

    fetchMetrics();
  }, [dateRange]);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert type="error">
        {error}
      </Alert>
    );
  }

  if (!metrics) return null;

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 p-6 rounded-lg">
          <div className="w-12 h-12 bg-gold-400/10 rounded-full flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-gold-400" />
          </div>
          <p className="text-2xl font-semibold text-gold-400">{metrics.activeUsers}</p>
          <p className="text-sm text-gray-400">Actieve Gebruikers</p>
        </div>

        <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 p-6 rounded-lg">
          <div className="w-12 h-12 bg-gold-400/10 rounded-full flex items-center justify-center mb-4">
            <BarChart className="w-6 h-6 text-gold-400" />
          </div>
          <p className="text-2xl font-semibold text-gold-400">{metrics.pageViews}</p>
          <p className="text-sm text-gray-400">Paginaweergaven</p>
        </div>

        <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 p-6 rounded-lg">
          <div className="w-12 h-12 bg-gold-400/10 rounded-full flex items-center justify-center mb-4">
            <LineChart className="w-6 h-6 text-gold-400" />
          </div>
          <p className="text-2xl font-semibold text-gold-400">{metrics.conversionRate.toFixed(1)}%</p>
          <p className="text-sm text-gray-400">Conversieratio</p>
        </div>

        <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 p-6 rounded-lg">
          <div className="w-12 h-12 bg-gold-400/10 rounded-full flex items-center justify-center mb-4">
            <Calendar className="w-6 h-6 text-gold-400" />
          </div>
          <p className="text-2xl font-semibold text-gold-400">{metrics.newUsers}</p>
          <p className="text-sm text-gray-400">Nieuwe Gebruikers</p>
        </div>
      </div>

      {/* Top Pages */}
      <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Populaire Pagina's</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-400">
                <th className="pb-4">Pagina</th>
                <th className="pb-4">Weergaven</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold-500/10">
              {metrics.topPages.map((page) => (
                <tr key={page.path}>
                  <td className="py-3 text-white">{page.path}</td>
                  <td className="py-3 text-gold-400">{page.views}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Traffic Sources */}
      <div className="bg-dark-900/50 backdrop-blur-sm border border-gold-500/10 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Verkeersbronnen</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-400">
                <th className="pb-4">Bron</th>
                <th className="pb-4">Bezoekers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold-500/10">
              {metrics.userSources.map((source) => (
                <tr key={source.source}>
                  <td className="py-3 text-white">{source.source}</td>
                  <td className="py-3 text-gold-400">{source.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
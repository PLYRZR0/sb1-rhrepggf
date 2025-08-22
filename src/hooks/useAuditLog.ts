import { useState, useEffect } from 'react';
import { db } from '../lib/database/storage';
import type { AuditLog } from '../types/admin';

export function useAuditLog() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLogs() {
      try {
        setLoading(true);
        setError(null);
        const data = db.find<AuditLog>('audit_logs', {});
        setLogs(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Er is een fout opgetreden');
      } finally {
        setLoading(false);
      }
    }

    fetchLogs();
  }, []);

  return { logs, loading, error };
}
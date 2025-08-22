import { db } from '../database/storage';

const ALERT_THRESHOLDS = {
  failed_logins: 5,
  password_changes: 2,
  suspicious_ips: 3
};

export async function checkSecurityAlerts(userId: string) {
  const alerts = [];

  // Check failed login attempts
  const failedLogins = db.find('auth_events', event => 
    event.userId === userId && 
    event.type === 'login_failed' &&
    new Date(event.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000)
  ).length;

  if (failedLogins >= ALERT_THRESHOLDS.failed_logins) {
    alerts.push({
      type: 'warning',
      message: 'Multiple failed login attempts detected'
    });
  }

  // Check password changes
  const passwordChanges = db.find('auth_events', event =>
    event.userId === userId &&
    event.type === 'password_change' &&
    new Date(event.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000)
  ).length;

  if (passwordChanges >= ALERT_THRESHOLDS.password_changes) {
    alerts.push({
      type: 'warning',
      message: 'Multiple password changes in 24 hours'
    });
  }

  // Check suspicious IPs
  const sessions = db.find('auth_sessions', session =>
    session.userId === userId &&
    new Date(session.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000)
  );

  const uniqueIps = new Set(sessions.map(s => s.ipAddress));
  if (uniqueIps.size >= ALERT_THRESHOLDS.suspicious_ips) {
    alerts.push({
      type: 'warning',
      message: 'Logins from multiple IP addresses detected'
    });
  }

  // Send alerts
  if (alerts.length > 0) {
    alerts.forEach(alert => {
      db.insert('security_alerts', {
        userId,
        type: alert.type,
        message: alert.message,
        status: 'new',
        createdAt: new Date().toISOString()
      });
    });
  }
}
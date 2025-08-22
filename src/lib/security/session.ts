import { db } from '../database/storage';

const MAX_LOGIN_ATTEMPTS = 5;
const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes
const MAX_CONCURRENT_SESSIONS = 3;

export async function getLastSession(userId: string) {
  const sessions = db.find('auth_sessions', { userId });
  sessions.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  return sessions[0] || null;
}

export async function validateSession(userId: string, sessionId: string, ip: string) {
  const { data: session } = await supabase
    .from('auth_sessions')
    .select('created_at, ip')
    .eq('id', sessionId)
    .single();

  if (!session) return false;

  // Check session timeout
  const sessionAge = Date.now() - new Date(session.created_at).getTime();
  if (sessionAge > SESSION_TIMEOUT) {
    await invalidateSession(sessionId);
    return false;
  }

  // Validate IP
  if (session.ip !== ip) {
    await logSecurityEvent(userId, 'ip_mismatch', { sessionId, expectedIp: session.ip, actualIp: ip });
    return false;
  }

  return true;
}

export async function checkLoginAttempts(email: string): Promise<boolean> {
  const { count } = await supabase
    .from('auth_events')
    .select('*', { count: 'exact' })
    .eq('email', email)
    .eq('type', 'login_failed')
    .gt('created_at', new Date(Date.now() - 15 * 60 * 1000).toISOString());

  return (count || 0) < MAX_LOGIN_ATTEMPTS;
}

export async function enforceSessionLimit(userId: string) {
  const { data: sessions } = await supabase
    .from('auth_sessions')
    .select('id, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (sessions && sessions.length > MAX_CONCURRENT_SESSIONS) {
    // Invalidate oldest sessions
    const sessionsToInvalidate = sessions.slice(MAX_CONCURRENT_SESSIONS);
    for (const session of sessionsToInvalidate) {
      await invalidateSession(session.id);
    }
  }
}

export async function logSecurityEvent(
  userId: string,
  eventType: string,
  details: Record<string, any>
) {
  await supabase.from('security_events').insert({
    user_id: userId,
    event_type: eventType,
    details,
    ip_address: await fetch('https://api.ipify.org?format=json')
      .then(res => res.json())
      .then(data => data.ip),
    user_agent: navigator.userAgent
  });
}

export async function invalidateSession(sessionId: string) {
  await supabase
    .from('auth_sessions')
    .update({ invalidated: true })
    .eq('id', sessionId);
}
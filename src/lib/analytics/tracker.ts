import { supabase } from '../supabase';

interface TrackEvent {
  name: string;
  properties?: Record<string, any>;
  userId?: string;
}

interface PageView {
  path: string;
  title: string;
  referrer?: string;
  userId?: string;
}

export async function trackEvent({ name, properties = {}, userId }: TrackEvent) {
  if (!shouldTrack()) return;

  try {
    await supabase.from('analytics_events').insert({
      event_name: name,
      properties,
      user_id: userId,
      session_id: getSessionId(),
      user_agent: navigator.userAgent,
      ip_address: await getIpAddress()
    });
  } catch (error) {
    console.error('Failed to track event:', error);
  }
}

export async function trackPageView({ path, title, referrer, userId }: PageView) {
  if (!shouldTrack()) return;

  try {
    await supabase.from('analytics_pageviews').insert({
      path,
      title,
      referrer,
      user_id: userId,
      session_id: getSessionId(),
      user_agent: navigator.userAgent,
      ip_address: await getIpAddress()
    });
  } catch (error) {
    console.error('Failed to track pageview:', error);
  }
}

function shouldTrack(): boolean {
  return localStorage.getItem('cookie-consent') === 'accepted';
}

function getSessionId(): string {
  let sessionId = sessionStorage.getItem('analytics_session_id');
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem('analytics_session_id', sessionId);
  }
  return sessionId;
}

async function getIpAddress(): Promise<string> {
  try {
    const response = await fetch('https://api.ipify.org?format=json');
    const data = await response.json();
    return data.ip;
  } catch {
    return 'unknown';
  }
}